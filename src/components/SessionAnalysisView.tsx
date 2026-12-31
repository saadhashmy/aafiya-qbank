import React, { useMemo, useState } from 'react';
import {
  RotateCcw,
  Play,
  Check,
  X,
  Target,
  TrendingUp,
  Calendar,
  Sparkles,
  Trophy,
} from 'lucide-react';
import type { Question, QuestionAttempt, UserProfile } from '../types/qbank';
import {
  formatMinSec,
  formatSessionHoursMinutes,
  getQuestionStatus,
} from '../utils/formatters';
import { HammerRating } from './Icons';

interface SessionAnalysisViewProps {
  sessionTitle: string;
  userProfile: UserProfile;
  allQuestions: Question[];
  sessionQuestions: Question[];
  attempts: Record<string, QuestionAttempt>;
  dailyCounts: Record<string, number>;
  totalSessionSeconds: number;
  onResumeSession: (questionIndex?: number) => void;
  onStartTargetedSession: (title: string, questions: Question[]) => void;
  onRepeatSession: () => void;
}

interface AreaStat {
  name: string;
  solved: number;
  correct: number;
  incorrect: number;
  totalAvailable: number;
  accuracy: number;
  questions: Question[];
}

function getDailyBoxColor(count: number): string {
  if (count <= 0) return 'var(--color-background-secondary-hover)';
  if (count >= 40) return '#054f57';
  if (count >= 20) return '#047a88';
  if (count >= 10) return '#0aa6b8';
  if (count >= 4) return '#85d3dc';
  return '#cdeef2';
}

function getMasteryBoxColor(stat: AreaStat): string {
  if (stat.solved === 0) return 'var(--color-background-secondary-hover)';
  if (stat.accuracy >= 80) return '#0b8363'; // Strong (emerald)
  if (stat.accuracy >= 65) return '#047a88'; // Solid (teal)
  if (stat.accuracy >= 45) return '#df9411'; // Developing (amber)
  return '#dd3637'; // Weak (coral red)
}

export const SessionAnalysisView: React.FC<SessionAnalysisViewProps> = ({
  sessionTitle,
  userProfile,
  allQuestions,
  sessionQuestions,
  attempts,
  dailyCounts,
  totalSessionSeconds,
  onResumeSession,
  onStartTargetedSession,
  onRepeatSession,
}) => {
  const [masteryTab, setMasteryTab] = useState<'subjects' | 'systems'>('subjects');
  const [hoveredDay, setHoveredDay] = useState<{ date: string; count: number } | null>(null);
  const [hoveredArea, setHoveredArea] = useState<AreaStat | null>(null);

  // Only solved/attempted questions across the bank
  const { solvedItems, stats, subjectStats, systemStats, weakQuestions } = useMemo(() => {
    const solved: Array<{ question: Question; attempt: QuestionAttempt; status: string; sessionIdx: number }> = [];
    const sCounts = { correct: 0, correctHint: 0, incorrect: 0 };

    const subjMap = new Map<string, { solved: number; correct: number; incorrect: number; total: number; qs: Question[] }>();
    const sysMap = new Map<string, { solved: number; correct: number; incorrect: number; total: number; qs: Question[] }>();
    const weakQs: Question[] = [];

    const sessionIndexMap = new Map<string, number>();
    sessionQuestions.forEach((q, idx) => sessionIndexMap.set(q.id, idx));

    for (const q of allQuestions) {
      if (!subjMap.has(q.discipline)) {
        subjMap.set(q.discipline, { solved: 0, correct: 0, incorrect: 0, total: 0, qs: [] });
      }
      if (!sysMap.has(q.system)) {
        sysMap.set(q.system, { solved: 0, correct: 0, incorrect: 0, total: 0, qs: [] });
      }
      const sEntry = subjMap.get(q.discipline)!;
      const sysEntry = sysMap.get(q.system)!;
      sEntry.total += 1;
      sEntry.qs.push(q);
      sysEntry.total += 1;
      sysEntry.qs.push(q);

      const att = attempts[q.id];
      const st = getQuestionStatus(att, q);
      if (st !== 'unanswered' && att) {
        solved.push({
          question: q,
          attempt: att,
          status: st,
          sessionIdx: sessionIndexMap.get(q.id) ?? -1,
        });

        sEntry.solved += 1;
        sysEntry.solved += 1;

        if (st === 'correct') {
          sCounts.correct += 1;
          sEntry.correct += 1;
          sysEntry.correct += 1;
        } else if (st === 'correct_hint') {
          sCounts.correctHint += 1;
          sEntry.correct += 1;
          sysEntry.correct += 1;
        } else {
          sCounts.incorrect += 1;
          sEntry.incorrect += 1;
          sysEntry.incorrect += 1;
          weakQs.push(q);
        }
      }
    }

    const toAreaStats = (
      m: Map<string, { solved: number; correct: number; incorrect: number; total: number; qs: Question[] }>
    ): AreaStat[] =>
      Array.from(m.entries())
        .map(([name, v]) => ({
          name,
          solved: v.solved,
          correct: v.correct,
          incorrect: v.incorrect,
          totalAvailable: v.total,
          accuracy: v.solved > 0 ? Math.round((v.correct / v.solved) * 100) : 0,
          questions: v.qs,
        }))
        .sort((a, b) => b.solved - a.solved || b.totalAvailable - a.totalAvailable);

    return {
      solvedItems: solved,
      stats: sCounts,
      subjectStats: toAreaStats(subjMap),
      systemStats: toAreaStats(sysMap),
      weakQuestions: weakQs,
    };
  }, [allQuestions, sessionQuestions, attempts]);

  const totalSolved = solvedItems.length;
  const accuracyPct =
    totalSolved > 0
      ? Math.round(((stats.correct + stats.correctHint) / totalSolved) * 100)
      : 0;
  const avgSec =
    totalSolved > 0
      ? Math.round(
          solvedItems.reduce((sum, x) => sum + (x.attempt.timeSpentSeconds || 0), 0) /
            totalSolved
        )
      : 0;

  // Default Exam Dates (from user's calendar: May 22, Jul 25, Aug 30, Nov 1, 2027)
  const [examDates, setExamDates] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('amboss_exam_dates');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      '2027-05-22': 'Exam Date (May 22, 2027)',
      '2027-07-25': 'Exam Date (Jul 25, 2027)',
      '2027-08-30': 'Exam Date (Aug 30, 2027)',
      '2027-11-01': 'Exam Date (Nov 1, 2027)',
    };
  });
  const [editExamMode, setEditExamMode] = useState(false);

  const toggleExamDate = (iso: string, label: string) => {
    setExamDates((prev) => {
      const next = { ...prev };
      if (next[iso]) delete next[iso];
      else next[iso] = `Exam Date (${label})`;
      try {
        localStorage.setItem('amboss_exam_dates', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  // Build Dec 2026 -> Dec 2027 month-by-month calendar grid (Mon..Sun columns)
  const calendarMonths = useMemo(() => {
    const months: Array<{
      key: string;
      label: string;
      weeks: Array<Array<{ iso: string; label: string; count: number; isExam: boolean; isToday: boolean } | null>>;
    }> = [];

    const todayIso = new Date().toISOString().slice(0, 10);
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    // Dec 2026 (year=2026, month=11) through Dec 2027 (year=2027, month=11)
    const monthList: Array<[number, number]> = [[2026, 11]];
    for (let m = 0; m < 12; m++) monthList.push([2027, m]);

    for (const [yr, mo] of monthList) {
      const firstDay = new Date(Date.UTC(yr, mo, 1));
      const daysInMonth = new Date(Date.UTC(yr, mo + 1, 0)).getUTCDate();
      // Monday = 0 .. Sunday = 6
      const startCol = (firstDay.getUTCDay() + 6) % 7;

      const cells: Array<{ iso: string; label: string; count: number; isExam: boolean; isToday: boolean } | null> = [];
      for (let i = 0; i < startCol; i++) cells.push(null);
      for (let d = 1; d <= daysInMonth; d++) {
        const iso = `${yr}-${String(mo + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        cells.push({
          iso,
          label: `${monthNames[mo]} ${d}, ${yr}`,
          count: dailyCounts[iso] ?? 0,
          isExam: Boolean(examDates[iso]),
          isToday: iso === todayIso,
        });
      }

      const weeks: typeof months[0]['weeks'] = [];
      for (let i = 0; i < cells.length; i += 7) {
        const row = cells.slice(i, i + 7);
        while (row.length < 7) row.push(null);
        weeks.push(row);
      }

      months.push({
        key: `${yr}-${mo}`,
        label: `${monthNames[mo]} ${yr}`,
        weeks,
      });
    }
    return months;
  }, [dailyCounts, examDates]);

  const todayKey = new Date().toISOString().slice(0, 10);
  const solvedToday = dailyCounts[todayKey] ?? 0;
  const activeDaysCount = Object.values(dailyCounts).filter((c) => c > 0).length;
  const totalStudiedAllDays = Object.values(dailyCounts).reduce((a, b) => a + b, 0);

  // Days to go until the next upcoming exam date
  const daysToGo = useMemo(() => {
    const todayMs = Date.parse(todayKey + 'T00:00:00Z');
    const upcoming = Object.keys(examDates)
      .sort()
      .map((iso) => Math.ceil((Date.parse(iso + 'T00:00:00Z') - todayMs) / 86400000))
      .filter((diff) => diff >= 0);
    return upcoming.length > 0 ? upcoming[0] : null;
  }, [examDates, todayKey]);

  const activeAreas = masteryTab === 'subjects' ? subjectStats : systemStats;
  const weakAreas = activeAreas
    .filter((a) => a.solved > 0 && a.accuracy < 65)
    .sort((a, b) => a.accuracy - b.accuracy);
  const strongAreas = activeAreas
    .filter((a) => a.solved > 0 && a.accuracy >= 75)
    .sort((a, b) => b.accuracy - a.accuracy);

  const leaderboard = useMemo(() => {
    const userPoints = (stats.correct + stats.correctHint) * 4 - stats.incorrect;
    const peers = [
      { name: 'Dr. Aanya Sharma', role: 'INI-CET Ranker', solved: 412, accuracy: 86, points: 1416, isYou: false },
      { name: 'Dr. Kabir Mehta', role: 'NEET PG Aspirant', solved: 318, accuracy: 79, points: 1005, isYou: false },
      { name: 'Dr. Zara Khan', role: 'MBBS Final Year', solved: 205, accuracy: 74, points: 607, isYou: false },
      { name: 'Dr. Rohan Verma', role: 'Intern', solved: 94, accuracy: 68, points: 256, isYou: false },
      {
        name: userProfile.nickname || 'Dr. Student',
        role: userProfile.role || 'Aspirant',
        solved: totalSolved,
        accuracy: accuracyPct,
        points: Math.max(0, userPoints),
        isYou: true,
      },
    ];
    return peers.sort((a, b) => b.points - a.points || b.solved - a.solved);
  }, [userProfile, totalSolved, accuracyPct, stats]);

  return (
    <div
      style={{
        flex: 1,
        overflowY: 'auto',
        backgroundColor: 'var(--color-background-secondary)',
        padding: '24px 28px 48px',
      }}
    >
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 20,
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 12,
                fontWeight: 700,
                color: 'var(--color-text-accent)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: 4,
              }}
            >
              <Sparkles size={14} />
              <span>Performance &amp; Mastery Analytics</span>
            </div>
            <h1 style={{ margin: 0, fontSize: 23, fontWeight: 900 }}>
              Your Learning Progress
            </h1>
            <div style={{ fontSize: 12.5, color: 'var(--color-text-tertiary)', marginTop: 2 }}>
              Active session: {sessionTitle}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {weakQuestions.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  onStartTargetedSession(
                    `Weak Area Review (${weakQuestions.length} Qs)`,
                    weakQuestions
                  )
                }
                style={{
                  background: '#dd3637',
                  border: 'none',
                  color: '#fff',
                  borderRadius: 6,
                  padding: '8px 15px',
                  fontSize: 12.5,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Target size={14} />
                <span>Review Incorrect ({weakQuestions.length})</span>
              </button>
            )}

            <button
              type="button"
              onClick={onRepeatSession}
              style={{
                background: 'var(--color-background-primary)',
                border: '1px solid var(--color-border-subtle)',
                color: 'var(--color-text-primary)',
                borderRadius: 6,
                padding: '8px 14px',
                fontSize: 12.5,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <RotateCcw size={14} />
              <span>Repeat session</span>
            </button>

            <button
              type="button"
              onClick={() => onResumeSession(0)}
              style={{
                background: 'var(--color-background-cta)',
                border: 'none',
                color: '#fff',
                borderRadius: 6,
                padding: '8px 16px',
                fontSize: 12.5,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Play size={14} />
              <span>Resume session</span>
            </button>
          </div>
        </div>

        {/* 4 Motivating KPI Cards (No Streaks!) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 14,
            marginBottom: 20,
          }}
        >
          <KpiCard
            label="Total Questions Solved"
            value={`${totalSolved}`}
            sub={`${solvedToday} solved today`}
          />
          <KpiCard
            label="Overall Accuracy"
            value={totalSolved > 0 ? `${accuracyPct}%` : '—'}
            sub={`${stats.correct + stats.correctHint} correct · ${stats.incorrect} incorrect`}
          />
          <KpiCard
            label="Avg Pace / Question"
            value={totalSolved > 0 ? formatMinSec(avgSec) : '00:00'}
            sub={`Session time: ${formatSessionHoursMinutes(totalSessionSeconds)}`}
          />
          <KpiCard
            label="Focus Opportunity"
            value={weakAreas.length > 0 ? weakAreas[0].name : strongAreas[0]?.name ?? 'Start Solving'}
            sub={
              weakAreas.length > 0
                ? `${weakAreas[0].accuracy}% accuracy — boost this next!`
                : strongAreas.length > 0
                  ? `${strongAreas[0].accuracy}% mastery — strong momentum`
                  : 'Solve any topic to unlock insights'
            }
          />
        </div>

        {/* Full-Width Learning Activity & Exam Calendar (Dec 2026 -> Dec 2027) */}
        <div
          style={{
            backgroundColor: 'var(--color-background-primary)',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: 10,
            padding: '16px 20px',
            marginBottom: 18,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              marginBottom: 14,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Calendar size={16} color="var(--color-text-accent)" />
              <span style={{ fontWeight: 800, fontSize: 15 }}>
                Learning activity · {totalStudiedAllDays} studied on {activeDaysCount}{' '}
                {activeDaysCount === 1 ? 'day' : 'days'}
              </span>
              {hoveredDay && (
                <span
                  style={{
                    fontSize: 12,
                    color: 'var(--color-text-accent)',
                    fontWeight: 700,
                    marginLeft: 8,
                  }}
                >
                  {hoveredDay.date}: {hoveredDay.count} Qs
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                onClick={() => setEditExamMode((v) => !v)}
                style={{
                  background: editExamMode
                    ? 'rgba(221, 54, 55, 0.12)'
                    : 'var(--color-background-secondary)',
                  color: editExamMode ? '#dd3637' : 'var(--color-text-secondary)',
                  border: '1px solid',
                  borderColor: editExamMode ? '#dd3637' : 'var(--color-border-subtle)',
                  borderRadius: 6,
                  padding: '4px 10px',
                  fontSize: 11.5,
                  fontWeight: 700,
                }}
              >
                {editExamMode ? 'Done Editing Exams' : 'Edit Exam Dates'}
              </button>

              {daysToGo !== null && (
                <span
                  style={{
                    backgroundColor: '#fde8e8',
                    color: '#c02725',
                    border: '1px solid #f5c2c2',
                    borderRadius: 16,
                    padding: '4px 12px',
                    fontSize: 12,
                    fontWeight: 800,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {daysToGo} days to go
                </span>
              )}
            </div>
          </div>

          {/* Dec 2026 -> Dec 2027 Month Grid */}
          <div
            style={{
              display: 'flex',
              gap: 14,
              overflowX: 'auto',
              paddingBottom: 6,
            }}
          >
            {calendarMonths.map((month) => (
              <div key={month.key} style={{ flexShrink: 0 }}>
                <div
                  style={{
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: 'var(--color-text-secondary)',
                    marginBottom: 6,
                  }}
                >
                  {month.label}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  {month.weeks.map((week, wIdx) => (
                    <div key={wIdx} style={{ display: 'flex', gap: 3 }}>
                      {week.map((cell, cIdx) => {
                        if (!cell) {
                          return <div key={cIdx} style={{ width: 11, height: 11 }} />;
                        }
                        const bg = cell.isExam
                          ? '#dd3637'
                          : getDailyBoxColor(cell.count);
                        return (
                          <button
                            key={cell.iso}
                            type="button"
                            onMouseEnter={() =>
                              setHoveredDay({
                                date: cell.isExam ? `${cell.label} (EXAM)` : cell.label,
                                count: cell.count,
                              })
                            }
                            onMouseLeave={() => setHoveredDay(null)}
                            onClick={() => {
                              if (editExamMode) toggleExamDate(cell.iso, cell.label);
                            }}
                            title={`${cell.label}: ${cell.count} Qs${cell.isExam ? ' · EXAM DATE' : ''}`}
                            style={{
                              width: 11,
                              height: 11,
                              padding: 0,
                              borderRadius: 2.5,
                              backgroundColor: bg,
                              border: cell.isToday
                                ? '1.5px solid #047a88'
                                : '1px solid rgba(0,0,0,0.05)',
                              cursor: editExamMode ? 'pointer' : 'default',
                            }}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>

                {/* m t w t f s s weekday labels */}
                <div
                  style={{
                    display: 'flex',
                    gap: 3,
                    marginTop: 4,
                  }}
                >
                  {['m', 't', 'w', 't', 'f', 's', 's'].map((wd, i) => (
                    <span
                      key={i}
                      style={{
                        width: 11,
                        textAlign: 'center',
                        fontSize: 9,
                        color: 'var(--color-text-tertiary)',
                      }}
                    >
                      {wd}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Legend: Exam + Less -> More */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: 14,
              marginTop: 10,
              fontSize: 11,
              color: 'var(--color-text-tertiary)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: 2.5,
                  backgroundColor: '#dd3637',
                  display: 'inline-block',
                }}
              />
              <span>Exam</span>
            </span>

            <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <span>Less</span>
              {[
                'var(--color-background-secondary-hover)',
                '#cdeef2',
                '#85d3dc',
                '#0aa6b8',
                '#047a88',
                '#054f57',
              ].map((c, i) => (
                <span
                  key={i}
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: 2.5,
                    backgroundColor: c,
                    display: 'inline-block',
                  }}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>

        {/* Subject & System Mastery Grid */}
        <div
          style={{
            marginBottom: 22,
          }}
        >

          {/* Subject & System Mastery Heatmap Grid */}
          <div
            style={{
              backgroundColor: 'var(--color-background-primary)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 10,
              padding: 18,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                marginBottom: 12,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 800, fontSize: 15 }}>
                <TrendingUp size={16} color="var(--color-text-accent)" />
                <span>Weak &amp; Strong Areas Grid</span>
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  background: 'var(--color-background-secondary)',
                  borderRadius: 6,
                  padding: 2,
                }}
              >
                {(
                  [
                    { id: 'subjects', label: 'Subjects' },
                    { id: 'systems', label: 'Systems' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setMasteryTab(t.id)}
                    style={{
                      border: 'none',
                      borderRadius: 4,
                      padding: '4px 10px',
                      fontSize: 11.5,
                      fontWeight: 700,
                      background:
                        masteryTab === t.id ? 'var(--color-background-primary)' : 'transparent',
                      color:
                        masteryTab === t.id
                          ? 'var(--color-text-accent)'
                          : 'var(--color-text-secondary)',
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
                gap: 7,
                backgroundColor: 'var(--color-background-secondary)',
                borderRadius: 8,
                padding: 10,
              }}
            >
              {activeAreas.map((area) => {
                const bg = getMasteryBoxColor(area);
                const isUntouched = area.solved === 0;
                return (
                  <button
                    key={area.name}
                    type="button"
                    onMouseEnter={() => setHoveredArea(area)}
                    onMouseLeave={() => setHoveredArea(null)}
                    onClick={() =>
                      onStartTargetedSession(
                        `${area.name} · Practice (${area.questions.length} Qs)`,
                        area.questions
                      )
                    }
                    style={{
                      textAlign: 'left',
                      padding: '7px 9px',
                      borderRadius: 6,
                      border: '1px solid rgba(0,0,0,0.06)',
                      backgroundColor: bg,
                      color: isUntouched ? 'var(--color-text-secondary)' : '#ffffff',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11.5,
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {area.name}
                    </div>
                    <div style={{ fontSize: 10.5, opacity: isUntouched ? 0.75 : 0.92 }}>
                      {area.solved > 0 ? `${area.accuracy}% (${area.solved} Qs)` : `0/${area.totalAvailable} Qs`}
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: 10,
                fontSize: 11,
                color: 'var(--color-text-tertiary)',
                flexWrap: 'wrap',
                gap: 6,
              }}
            >
              <span>
                {hoveredArea
                  ? `${hoveredArea.name}: ${hoveredArea.correct}✓ / ${hoveredArea.incorrect}×`
                  : 'Click any box to practice that subject/system'}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span><Dot color="#dd3637" /> &lt;45% Weak</span>
                <span><Dot color="#df9411" /> 45–64%</span>
                <span><Dot color="#047a88" /> 65–79%</span>
                <span><Dot color="#0b8363" /> ≥80% Strong</span>
              </div>
            </div>
          </div>
        </div>

        {/* Leaderboard + Solved Questions Breakdown */}
        <div
          style={{
            backgroundColor: 'var(--color-background-primary)',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: 10,
            padding: 18,
            marginBottom: 22,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 15 }}>
              <Trophy size={16} color="#df9411" />
              <span>Aafiya Peer Leaderboard</span>
            </div>
            <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>
              Earn +4 pts per correct answer · Climb the ranks!
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {leaderboard.map((entry, idx) => (
              <div
                key={entry.name + idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '9px 14px',
                  borderRadius: 8,
                  border: entry.isYou
                    ? '1.5px solid var(--color-background-accent)'
                    : '1px solid var(--color-border-subtle)',
                  backgroundColor: entry.isYou
                    ? 'var(--color-background-accentSubtle)'
                    : 'var(--color-background-secondary)',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      backgroundColor:
                        idx === 0
                          ? '#df9411'
                          : idx === 1
                            ? '#7b8e9d'
                            : idx === 2
                              ? '#b87333'
                              : 'var(--color-background-primary)',
                      color: idx < 3 ? '#fff' : 'var(--color-text-secondary)',
                      fontWeight: 800,
                      fontSize: 12,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 13.5 }}>
                      {entry.name}{' '}
                      {entry.isYou && (
                        <span
                          style={{
                            fontSize: 10.5,
                            backgroundColor: 'var(--color-background-accent)',
                            color: '#fff',
                            padding: '1px 6px',
                            borderRadius: 10,
                            marginLeft: 4,
                          }}
                        >
                          YOU
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>
                      {entry.role}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 12.5 }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700 }}>{entry.solved} Qs</div>
                    <div style={{ fontSize: 10.5, color: 'var(--color-text-tertiary)' }}>
                      {entry.accuracy}% acc
                    </div>
                  </div>
                  <div
                    style={{
                      minWidth: 64,
                      textAlign: 'right',
                      fontWeight: 900,
                      color: 'var(--color-text-accent)',
                    }}
                  >
                    {entry.points} pts
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Solved Questions Breakdown Table (ONLY solved questions, never all 5,148!) */}
        <div
          style={{
            backgroundColor: 'var(--color-background-primary)',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: 10,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '14px 20px',
              borderBottom: '1px solid var(--color-border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontWeight: 800, fontSize: 15 }}>
              Solved Questions ({solvedItems.length})
            </span>
            <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>
              Showing only questions you have attempted
            </span>
          </div>

          {solvedItems.length === 0 ? (
            <div
              style={{
                padding: '36px 20px',
                textAlign: 'center',
                color: 'var(--color-text-tertiary)',
                fontSize: 14,
              }}
            >
              No questions solved yet. Pick any subject or subtopic from the Heatmap to begin!
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr
                  style={{
                    backgroundColor: 'var(--color-background-secondary)',
                    color: 'var(--color-text-tertiary)',
                    fontSize: 11,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  <th style={{ textAlign: 'left', padding: '10px 16px' }}>Question &amp; Topic</th>
                  <th style={{ textAlign: 'left', padding: '10px 12px' }}>Subject / System</th>
                  <th style={{ textAlign: 'left', padding: '10px 12px' }}>Status</th>
                  <th style={{ textAlign: 'left', padding: '10px 12px' }}>Difficulty</th>
                  <th style={{ textAlign: 'right', padding: '10px 16px' }}>Time spent</th>
                </tr>
              </thead>
              <tbody>
                {solvedItems.map(({ question: q, attempt: a, status: st, sessionIdx }) => (
                  <tr
                    key={q.id}
                    onClick={() => {
                      if (sessionIdx >= 0) onResumeSession(sessionIdx);
                      else onStartTargetedSession(`${q.discipline} · ${q.topic}`, [q]);
                    }}
                    style={{
                      borderTop: '1px solid var(--color-border-subtle)',
                      cursor: 'pointer',
                    }}
                  >
                    <td style={{ padding: '12px 16px', maxWidth: 420 }}>
                      <div style={{ fontWeight: 700 }}>{q.topic}</div>
                      <div
                        style={{
                          fontSize: 12,
                          color: 'var(--color-text-tertiary)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {q.stem}
                      </div>
                    </td>
                    <td style={{ padding: '12px 12px', fontSize: 12, color: 'var(--color-text-secondary)' }}>
                      <div>{q.discipline}</div>
                      <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>{q.system}</div>
                    </td>
                    <td style={{ padding: '12px 12px' }}>
                      {st === 'correct' && (
                        <span style={{ color: '#0b8363', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <Check size={14} /> Correct
                        </span>
                      )}
                      {st === 'correct_hint' && (
                        <span style={{ color: '#df9411', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <Check size={14} /> Hint used
                        </span>
                      )}
                      {(st === 'incorrect_first' || st === 'incorrect_revealed') && (
                        <span style={{ color: '#dd3637', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <X size={14} /> Incorrect
                        </span>
                      )}
                    </td>
                    <td style={{ padding: '12px 12px' }}>
                      <HammerRating difficulty={q.difficulty} />
                    </td>
                    <td style={{ padding: '12px 16px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                      {formatMinSec(a.timeSpentSeconds ?? 0)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

const KpiCard: React.FC<{ label: string; value: string; sub?: string }> = ({
  label,
  value,
  sub,
}) => (
  <div
    style={{
      backgroundColor: 'var(--color-background-primary)',
      border: '1px solid var(--color-border-subtle)',
      borderRadius: 10,
      padding: '15px 18px',
    }}
  >
    <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)', marginBottom: 4 }}>
      {label}
    </div>
    <div style={{ fontSize: 21, fontWeight: 900, color: 'var(--color-text-primary)' }}>
      {value}
    </div>
    {sub && (
      <div style={{ fontSize: 11.5, color: 'var(--color-text-tertiary)', marginTop: 4 }}>
        {sub}
      </div>
    )}
  </div>
);

const Dot: React.FC<{ color: string }> = ({ color }) => (
  <span
    style={{
      width: 8,
      height: 8,
      borderRadius: 2,
      backgroundColor: color,
      display: 'inline-block',
      marginRight: 3,
    }}
  />
);
