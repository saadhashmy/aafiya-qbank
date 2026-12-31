import { useState, useEffect, useCallback } from 'react';
import { SAMPLE_QUESTIONS } from './data/questions';
import type {
  HighlightColor,
  Question,
  QuestionAttempt,
  QuestionMedia,
  SessionMode,
  SplitViewState,
  ThemeMode,
  UserProfile,
} from './types/qbank';
import { getQuestionStatus } from './utils/formatters';
import { TopBar } from './components/TopBar';
import { ProfileAuthView } from './components/ProfileAuthView';
import { HomeDashboardView } from './components/HomeDashboardView';
import { ConnectedTopicsView } from './components/ConnectedTopicsView';
import { Sidebar } from './components/Sidebar';
import { StudyQuestionView } from './components/StudyQuestionView';
import { SplitViewDrawer } from './components/SplitViewDrawer';
import { MediaViewerModal } from './components/MediaViewerModal';
import { ExamModeView } from './components/ExamModeView';
import { SessionAnalysisView } from './components/SessionAnalysisView';
import { CustomSessionModal } from './components/CustomSessionModal';

function createEmptyAttempt(questionId: string): QuestionAttempt {
  return {
    questionId,
    selectedOptionIds: [],
    examSelectedOptionId: null,
    examMarkedForReview: false,
    examVisited: false,
    struckOptionIds: [],
    hintUsed: false,
    keyInfoActive: false,
    marked: false,
    notes: '',
    highlights: [],
    timeSpentSeconds: 0,
    showAllExplanations: false,
    answerRevealed: false,
  };
}

export function App() {
  const [allQuestions, setAllQuestions] = useState<Question[]>(SAMPLE_QUESTIONS);
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>(SAMPLE_QUESTIONS);
  const [sessionTitle, setSessionTitle] = useState('Custom session · Dec 31');
  const [mode, setMode] = useState<SessionMode>('study');
  const [activeView, setActiveView] = useState<'home' | 'connected' | 'session' | 'analysis'>('home');

  const [currentIndex, setCurrentIndex] = useState(0);
  const [attempts, setAttempts] = useState<Record<string, QuestionAttempt>>(() => {
    try {
      const saved = localStorage.getItem('aafiya_attempts_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    const initial: Record<string, QuestionAttempt> = {};
    for (const q of SAMPLE_QUESTIONS) {
      initial[q.id] = createEmptyAttempt(q.id);
    }
    initial[SAMPLE_QUESTIONS[0].id].examVisited = true;
    return initial;
  });

  useEffect(() => {
    try {
      localStorage.setItem('aafiya_attempts_v1', JSON.stringify(attempts));
    } catch {
      // ignore storage quota errors
    }
  }, [attempts]);

  // UI & Preferences
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('aafiya_active_profile');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [savedProfile, setSavedProfile] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('aafiya_saved_profile');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [timerHidden, setTimerHidden] = useState(false);
  const [timerPaused, setTimerPaused] = useState(false);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [examTimeLeft, setExamTimeLeft] = useState(SAMPLE_QUESTIONS.length * 90);

  // Drawers & Modals
  const [splitView, setSplitView] = useState<SplitViewState>(null);
  const [activeMedia, setActiveMedia] = useState<QuestionMedia | null>(null);
  const [activeImageUrl, setActiveImageUrl] = useState<string | null>(null);
  const [customModalOpen, setCustomModalOpen] = useState(false);

  // Persistent daily solved counts (for Analytics daily grid)
  const [dailyCounts, setDailyCounts] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('amboss_daily_counts');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Load 5,140 Marrow PYQs in the background
  useEffect(() => {
    let cancelled = false;
    fetch('./data/marrow_pyq.json')
      .then((res) => (res.ok ? res.json() : []))
      .then((pyqs: Question[]) => {
        if (cancelled || !Array.isArray(pyqs) || pyqs.length === 0) return;
        const combined = [...SAMPLE_QUESTIONS, ...pyqs];
        setAllQuestions(combined);
        setSessionQuestions(combined);
        setSessionTitle(`All Questions (${combined.length})`);
        setExamTimeLeft(combined.length * 90);
      })
      .catch(() => {
        // Fallback silently to sample questions if fetch fails
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Resolve system dark mode
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
  );
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return;
    const listener = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  const isDark = theme === 'dark' || (theme === 'system' && systemDark);
  useEffect(() => {
    document.documentElement.classList.toggle('isDarkmodeActive', isDark);
  }, [isDark]);

  const currentQuestion = sessionQuestions[currentIndex] ?? sessionQuestions[0];
  const currentAttempt =
    attempts[currentQuestion.id] ?? createEmptyAttempt(currentQuestion.id);

  const currentStatus = getQuestionStatus(currentAttempt, currentQuestion);
  const isCurrentResolved =
    currentStatus === 'correct' ||
    currentStatus === 'correct_hint' ||
    currentStatus === 'incorrect_revealed';

  // Timers
  useEffect(() => {
    if (activeView !== 'session') return;
    const interval = window.setInterval(() => {
      if (mode === 'study') {
        if (!timerPaused && !isCurrentResolved) {
          setSessionSeconds((s) => s + 1);
          setAttempts((prev) => {
            const cur = prev[currentQuestion.id] ?? createEmptyAttempt(currentQuestion.id);
            return {
              ...prev,
              [currentQuestion.id]: {
                ...cur,
                timeSpentSeconds: cur.timeSpentSeconds + 1,
              },
            };
          });
        }
      } else {
        setSessionSeconds((s) => s + 1);
        setExamTimeLeft((t) => (t > 0 ? t - 1 : 0));
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activeView, mode, timerPaused, isCurrentResolved, currentQuestion.id]);

  const updateAttempt = useCallback(
    (questionId: string, updater: (prev: QuestionAttempt) => QuestionAttempt) => {
      setAttempts((prev) => {
        const base = prev[questionId] ?? createEmptyAttempt(questionId);
        return { ...prev, [questionId]: updater(base) };
      });
    },
    []
  );

  // Study Mode Handlers
  const handleSelectOption = useCallback(
    (optionId: string) => {
      const q = currentQuestion;
      const opt = q.options.find((o) => o.id === optionId);
      if (!opt) return;

      const wasUnanswered = (attempts[q.id]?.selectedOptionIds.length ?? 0) === 0;

      updateAttempt(q.id, (prev) => {
        if (prev.selectedOptionIds.includes(optionId) || prev.answerRevealed) return prev;
        const nextSelected = [...prev.selectedOptionIds, optionId];
        const nextRevealed = opt.isCorrect ? true : prev.answerRevealed;
        return {
          ...prev,
          selectedOptionIds: nextSelected,
          answerRevealed: nextRevealed,
          keyInfoActive: opt.isCorrect ? true : prev.keyInfoActive,
        };
      });

      if (wasUnanswered) {
        const todayKey = new Date().toISOString().slice(0, 10);
        setDailyCounts((prev) => {
          const next = { ...prev, [todayKey]: (prev[todayKey] ?? 0) + 1 };
          try {
            localStorage.setItem('amboss_daily_counts', JSON.stringify(next));
          } catch {
            // ignore storage errors
          }
          return next;
        });
      }
    },
    [currentQuestion, attempts, updateAttempt]
  );

  const handleToggleStrike = (optionId: string) => {
    updateAttempt(currentQuestion.id, (prev) => ({
      ...prev,
      struckOptionIds: prev.struckOptionIds.includes(optionId)
        ? prev.struckOptionIds.filter((id) => id !== optionId)
        : [...prev.struckOptionIds, optionId],
    }));
  };

  const handleToggleKeyInfo = useCallback(() => {
    updateAttempt(currentQuestion.id, (prev) => ({
      ...prev,
      keyInfoActive: !prev.keyInfoActive,
    }));
  }, [currentQuestion.id, updateAttempt]);

  const handleToggleHint = useCallback(() => {
    updateAttempt(currentQuestion.id, (prev) => ({
      ...prev,
      hintUsed: true,
    }));
  }, [currentQuestion.id, updateAttempt]);

  const handleToggleMark = () => {
    updateAttempt(currentQuestion.id, (prev) => ({
      ...prev,
      marked: !prev.marked,
    }));
  };

  const handleShowAnswer = useCallback(() => {
    updateAttempt(currentQuestion.id, (prev) => ({
      ...prev,
      answerRevealed: true,
      keyInfoActive: true,
    }));
  }, [currentQuestion.id, updateAttempt]);

  const handleToggleShowAllExplanations = useCallback(() => {
    updateAttempt(currentQuestion.id, (prev) => ({
      ...prev,
      showAllExplanations: !prev.showAllExplanations,
    }));
  }, [currentQuestion.id, updateAttempt]);

  const handleResetQuestion = () => {
    setAttempts((prev) => ({
      ...prev,
      [currentQuestion.id]: createEmptyAttempt(currentQuestion.id),
    }));
  };

  const goToIndex = useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= sessionQuestions.length) return;
      setCurrentIndex(idx);
      const targetQ = sessionQuestions[idx];
      updateAttempt(targetQ.id, (prev) => ({ ...prev, examVisited: true }));
    },
    [sessionQuestions, updateAttempt]
  );

  // Minimal Escape handler for closing modals/drawers
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeMedia || activeImageUrl) {
          setActiveMedia(null);
          setActiveImageUrl(null);
        } else if (customModalOpen) setCustomModalOpen(false);
        else if (splitView) setSplitView(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeMedia, activeImageUrl, customModalOpen, splitView]);

  const handleSubmitExam = () => {
    // Convert exam selections into study-graded attempts for Session Analysis
    setAttempts((prev) => {
      const next = { ...prev };
      for (const q of sessionQuestions) {
        const a = next[q.id] ?? createEmptyAttempt(q.id);
        if (a.examSelectedOptionId) {
          next[q.id] = {
            ...a,
            selectedOptionIds: [a.examSelectedOptionId],
            answerRevealed: true,
          };
        }
      }
      return next;
    });
    setMode('study');
    setActiveView('analysis');
  };

  const handleStartCustomSession = (config: {
    title: string;
    mode: SessionMode;
    questions: Question[];
  }) => {
    setSessionTitle(config.title);
    setMode(config.mode);
    setSessionQuestions(config.questions);
    setAttempts((prev) => {
      const next = { ...prev };
      for (const q of config.questions) {
        if (!next[q.id]) {
          next[q.id] = createEmptyAttempt(q.id);
        } else if (config.mode === 'exam') {
          next[q.id] = {
            ...next[q.id],
            examSelectedOptionId: null,
            examMarkedForReview: false,
            examVisited: false,
          };
        }
      }
      if (config.questions[0]) {
        next[config.questions[0].id] = {
          ...(next[config.questions[0].id] ?? createEmptyAttempt(config.questions[0].id)),
          examVisited: true,
        };
      }
      return next;
    });
    setCurrentIndex(0);
    setSessionSeconds(0);
    setExamTimeLeft(config.questions.length * 90);
    setActiveView('session');
  };

  const handleRepeatSession = () => {
    setAttempts((prev) => {
      const next = { ...prev };
      for (const q of sessionQuestions) {
        next[q.id] = createEmptyAttempt(q.id);
      }
      if (sessionQuestions[0]) {
        next[sessionQuestions[0].id].examVisited = true;
      }
      return next;
    });
    setMode('study');
    setCurrentIndex(0);
    setSessionSeconds(0);
    setActiveView('session');
  };

  if (!userProfile) {
    return (
      <ProfileAuthView
        existingProfile={savedProfile}
        onComplete={(profile) => {
          setUserProfile(profile);
          setSavedProfile(profile);
          try {
            localStorage.setItem('aafiya_active_profile', JSON.stringify(profile));
            localStorage.setItem('aafiya_saved_profile', JSON.stringify(profile));
          } catch {
            // ignore
          }
        }}
      />
    );
  }

  return (
    <div
      style={{
        height: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        backgroundColor: 'var(--color-background-primary)',
        color: 'var(--color-text-primary)',
      }}
    >
      <TopBar
        userProfile={userProfile}
        onLogout={() => {
          setUserProfile(null);
          try {
            localStorage.removeItem('aafiya_active_profile');
          } catch {
            // ignore
          }
        }}
        activeView={activeView}
        onOpenHome={() => setActiveView('home')}
        onOpenConnectedTopics={() => setActiveView('connected')}
        onOpenCustomSession={() => setCustomModalOpen(true)}
        onOpenAnalysis={() => setActiveView('analysis')}
        onOpenSearch={(q) =>
          setSplitView({ type: 'search', query: q ?? '', tab: 'Overview' })
        }
        theme={theme}
        onChangeTheme={setTheme}
      />

      {activeView === 'home' ? (
        <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
          <HomeDashboardView
            allQuestions={allQuestions}
            attempts={attempts}
            onStartTopicSession={(title, qs) =>
              handleStartCustomSession({ title, mode: 'study', questions: qs })
            }
            onOpenCustomSession={() => setCustomModalOpen(true)}
            onOpenConnectedTopics={() => setActiveView('connected')}
          />
          <SplitViewDrawer state={splitView} onChangeState={setSplitView} />
        </div>
      ) : activeView === 'connected' ? (
        <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
          <ConnectedTopicsView
            allQuestions={allQuestions}
            onStartTopicSession={(title, qs) =>
              handleStartCustomSession({ title, mode: 'study', questions: qs })
            }
          />
          <SplitViewDrawer state={splitView} onChangeState={setSplitView} />
        </div>
      ) : activeView === 'analysis' ? (
        <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
          <SessionAnalysisView
            sessionTitle={sessionTitle}
            userProfile={userProfile}
            allQuestions={allQuestions}
            sessionQuestions={sessionQuestions}
            attempts={attempts}
            dailyCounts={dailyCounts}
            totalSessionSeconds={sessionSeconds}
            onResumeSession={(idx = 0) => {
              setCurrentIndex(idx);
              setActiveView('session');
            }}
            onStartTargetedSession={(title, qs) =>
              handleStartCustomSession({ title, mode: 'study', questions: qs })
            }
            onRepeatSession={handleRepeatSession}
          />
          <SplitViewDrawer state={splitView} onChangeState={setSplitView} />
        </div>
      ) : mode === 'exam' ? (
        <ExamModeView
          questions={sessionQuestions}
          attempts={attempts}
          currentIndex={currentIndex}
          timeLeftSeconds={examTimeLeft}
          onSelectIndex={goToIndex}
          onSelectOption={(qid, oid) =>
            updateAttempt(qid, (prev) => ({
              ...prev,
              examSelectedOptionId: oid,
              examVisited: true,
            }))
          }
          onClearResponse={(qid) =>
            updateAttempt(qid, (prev) => ({
              ...prev,
              examSelectedOptionId: null,
            }))
          }
          onMarkForReviewAndNext={(qid) => {
            updateAttempt(qid, (prev) => ({
              ...prev,
              examMarkedForReview: !prev.examMarkedForReview,
              examVisited: true,
            }));
            if (currentIndex < sessionQuestions.length - 1) {
              goToIndex(currentIndex + 1);
            }
          }}
          onSaveAndNext={() => {
            if (currentIndex < sessionQuestions.length - 1) {
              goToIndex(currentIndex + 1);
            }
          }}
          onSubmitExam={handleSubmitExam}
          onOpenMedia={(media) => setActiveMedia(media)}
          onOpenImageUrl={(url) => setActiveImageUrl(url)}
        />
      ) : (
        <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
          <Sidebar
            sessionTitle={sessionTitle}
            questions={sessionQuestions}
            attempts={attempts}
            currentIndex={currentIndex}
            onSelectQuestion={goToIndex}
            collapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
            timerHidden={timerHidden}
            onToggleTimerHidden={() => setTimerHidden((v) => !v)}
            timerPaused={timerPaused}
            onToggleTimerPaused={() => setTimerPaused((v) => !v)}
            sessionSeconds={sessionSeconds}
            questionSeconds={currentAttempt.timeSpentSeconds}
            isCurrentResolved={isCurrentResolved}
          />

          <StudyQuestionView
            question={currentQuestion}
            attempt={currentAttempt}
            hasPrev={currentIndex > 0}
            hasNext={currentIndex < sessionQuestions.length - 1}
            isSplitViewOpen={Boolean(splitView)}
            onSelectOption={handleSelectOption}
            onToggleStrike={handleToggleStrike}
            onToggleKeyInfo={handleToggleKeyInfo}
            onToggleHint={handleToggleHint}
            onToggleMark={handleToggleMark}
            onSaveNote={(notes) =>
              updateAttempt(currentQuestion.id, (prev) => ({ ...prev, notes }))
            }
            onAddHighlight={(text, color: HighlightColor) =>
              updateAttempt(currentQuestion.id, (prev) => ({
                ...prev,
                highlights: [
                  ...prev.highlights,
                  { id: `${Date.now()}`, text, color },
                ],
              }))
            }
            onClearHighlights={() =>
              updateAttempt(currentQuestion.id, (prev) => ({
                ...prev,
                highlights: [],
              }))
            }
            onShowAnswer={handleShowAnswer}
            onToggleShowAllExplanations={handleToggleShowAllExplanations}
            onResetQuestion={handleResetQuestion}
            onPrev={() => goToIndex(currentIndex - 1)}
            onNext={() => goToIndex(currentIndex + 1)}
            onExitSession={() => setActiveView('analysis')}
            onOpenArticle={(articleId) =>
              setSplitView({ type: 'article', articleId })
            }
            onOpenMedia={(media) => setActiveMedia(media)}
            onOpenImageUrl={(url) => setActiveImageUrl(url)}
          />

          <SplitViewDrawer state={splitView} onChangeState={setSplitView} />
        </div>
      )}

      <MediaViewerModal
        media={activeMedia}
        imageUrl={activeImageUrl}
        onClose={() => {
          setActiveMedia(null);
          setActiveImageUrl(null);
        }}
        canShowDescription={mode === 'study' && isCurrentResolved}
      />

      <CustomSessionModal
        open={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
        allQuestions={allQuestions}
        currentMode={mode}
        onStartSession={handleStartCustomSession}
        onImportQuestions={(imported) => {
          setAllQuestions((prev) => [...prev, ...imported]);
        }}
      />
    </div>
  );
}

export default App;
