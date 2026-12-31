import React, { useState, useRef } from 'react';
import {
  ListFilter,
  HelpCircle,
  Pencil,
  Flag,
  Star,
  MoreHorizontal,
  Check,
  Minus,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Eye,
  EyeOff,
  ChevronsUpDown,
  Highlighter,
  Maximize2,
  BookOpen,
  MessageSquareWarning,
  Share2,
  Bookmark,
} from 'lucide-react';
import type {
  HighlightColor,
  Question,
  QuestionAttempt,
  QuestionMedia,
} from '../types/qbank';
import { LIBRARY_ARTICLES } from '../data/libraryArticles';
import { getQuestionStatus } from '../utils/formatters';
import { ClinicalMediaGraphic, DoctorAvatar } from './Icons';
import { LinkedText, RichExplanation, StemParagraph } from './RichText';

interface StudyQuestionViewProps {
  question: Question;
  attempt: QuestionAttempt;
  hasPrev: boolean;
  hasNext: boolean;
  isSplitViewOpen: boolean;
  onSelectOption: (optionId: string) => void;
  onToggleStrike: (optionId: string) => void;
  onToggleKeyInfo: () => void;
  onToggleHint: () => void;
  onToggleMark: () => void;
  onSaveNote: (note: string) => void;
  onAddHighlight: (text: string, color: HighlightColor) => void;
  onClearHighlights: () => void;
  onShowAnswer: () => void;
  onToggleShowAllExplanations: () => void;
  onResetQuestion: () => void;
  onPrev: () => void;
  onNext: () => void;
  onExitSession: () => void;
  onOpenArticle: (articleId: string) => void;
  onOpenMedia: (media: QuestionMedia) => void;
  onOpenImageUrl?: (url: string) => void;
}

export const StudyQuestionView: React.FC<StudyQuestionViewProps> = ({
  question,
  attempt,
  hasPrev,
  hasNext,
  isSplitViewOpen,
  onSelectOption,
  onToggleStrike,
  onToggleKeyInfo,
  onToggleHint,
  onToggleMark,
  onSaveNote,
  onAddHighlight,
  onClearHighlights,
  onShowAnswer,
  onToggleShowAllExplanations,
  onResetQuestion,
  onPrev,
  onNext,
  onExitSession,
  onOpenArticle,
  onOpenMedia,
  onOpenImageUrl,
}) => {
  const [fontSize, setFontSize] = useState(16);
  const [fontPopoverOpen, setFontPopoverOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState(attempt.notes);
  const [hideStats, setHideStats] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [highlightMode, setHighlightMode] = useState(false);
  const [activeHlColor, setActiveHlColor] = useState<HighlightColor>('yellow');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const stemRef = useRef<HTMLDivElement>(null);

  // Keep note draft synced when switching questions
  React.useEffect(() => {
    setNoteDraft(attempt.notes);
    setNotesOpen(false);
  }, [question.id, attempt.notes]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2200);
  };

  const status = getQuestionStatus(attempt, question);
  const correctOption = question.options.find((o) => o.isCorrect);
  const isResolved =
    status === 'correct' || status === 'correct_hint' || status === 'incorrect_revealed';
  const hasIncorrectAttempt = status === 'incorrect_first';

  const handleStemMouseUp = () => {
    if (!highlightMode) return;
    const sel = window.getSelection();
    const text = sel?.toString().trim();
    if (text && text.length > 1) {
      onAddHighlight(text, activeHlColor);
      sel?.removeAllRanges();
    }
  };

  const paragraphs = question.stem.split('\n\n');

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0,
        backgroundColor: 'var(--color-background-primary)',
        position: 'relative',
      }}
    >
      {/* Scrollable Question Canvas */}
      <div className="qbank-study-canvas" style={{ flex: 1, overflowY: 'auto', padding: '16px 36px 40px' }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          {/* Top-right AA Font Size & Highlight Controls */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
              minHeight: 28,
            }}
          >
            {/* Status Badges */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              {attempt.hintUsed && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    backgroundColor: 'var(--color-qbank-answer-explanation-hint)',
                    color: '#9c6506',
                    border: '1px solid var(--color-border-warningSubtle)',
                    borderRadius: 14,
                    padding: '3px 10px',
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                  }}
                >
                  <Check size={12} strokeWidth={3} />
                  <span>HINT USED</span>
                </span>
              )}
              {question.pyqTag && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    backgroundColor: 'var(--color-background-accentSubtle)',
                    color: 'var(--color-text-accent)',
                    border: '1px solid var(--color-border-accentSubtle)',
                    borderRadius: 14,
                    padding: '3px 10px',
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.03em',
                  }}
                >
                  {question.pyqTag}
                </span>
              )}
              <span
                style={{
                  fontSize: 12,
                  color: 'var(--color-text-tertiary)',
                  fontWeight: 600,
                }}
              >
                {question.system} · {question.topic}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6, position: 'relative' }}>
              {/* Highlighter Toggle */}
              <button
                type="button"
                onClick={() => setHighlightMode((v) => !v)}
                title="Toggle text highlighter (Shift+H)"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '4px 8px',
                  borderRadius: 6,
                  border: '1px solid',
                  borderColor: highlightMode
                    ? 'var(--color-background-accent)'
                    : 'transparent',
                  backgroundColor: highlightMode
                    ? 'var(--color-background-accentSubtle)'
                    : 'transparent',
                  color: highlightMode
                    ? 'var(--color-text-accent)'
                    : 'var(--color-text-tertiary)',
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                <Highlighter size={14} />
                {highlightMode && <span>Highlight On</span>}
              </button>

              {highlightMode && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  {(
                    [
                      { id: 'yellow', bg: '#f3eb75' },
                      { id: 'blue', bg: '#99e6ff' },
                      { id: 'green', bg: '#a7ffa1' },
                      { id: 'pink', bg: '#feb2ea' },
                    ] as const
                  ).map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActiveHlColor(c.id)}
                      title={`Highlight ${c.id}`}
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        backgroundColor: c.bg,
                        border:
                          activeHlColor === c.id
                            ? '2px solid var(--color-text-primary)'
                            : '1px solid var(--color-border-primary)',
                        padding: 0,
                      }}
                    />
                  ))}
                  {attempt.highlights.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearHighlights}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: 'var(--color-text-tertiary)',
                        fontSize: 11,
                        fontWeight: 700,
                      }}
                    >
                      Clear
                    </button>
                  )}
                </div>
              )}

              {/* AA Font Size Control */}
              <button
                type="button"
                onClick={() => setFontPopoverOpen((v) => !v)}
                aria-label="Change font size"
                title="Change font size"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--color-text-tertiary)',
                  fontWeight: 800,
                  fontSize: 13,
                  padding: '4px 8px',
                  borderRadius: 6,
                }}
              >
                AA
              </button>

              {fontPopoverOpen && (
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 'calc(100% + 6px)',
                    background: 'var(--color-background-elevated)',
                    border: '1px solid var(--color-border-subtle)',
                    boxShadow: 'var(--shadow-elevated)',
                    borderRadius: 8,
                    padding: '6px 8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    zIndex: 30,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setFontSize((s) => Math.max(13, s - 1))}
                    style={{
                      border: '1px solid var(--color-border-subtle)',
                      background: 'var(--color-background-secondary)',
                      color: 'var(--color-text-primary)',
                      borderRadius: 4,
                      width: 28,
                      height: 28,
                      fontWeight: 700,
                    }}
                  >
                    −
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontSize(16)}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: 'var(--color-text-secondary)',
                      fontSize: 12,
                      fontWeight: 700,
                      padding: '0 6px',
                    }}
                  >
                    Reset ({fontSize}px)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontSize((s) => Math.min(22, s + 1))}
                    style={{
                      border: '1px solid var(--color-border-subtle)',
                      background: 'var(--color-background-secondary)',
                      color: 'var(--color-text-primary)',
                      borderRadius: 4,
                      width: 28,
                      height: 28,
                      fontWeight: 700,
                    }}
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Question Stem */}
          <div
            ref={stemRef}
            onMouseUp={handleStemMouseUp}
            role="region"
            aria-label="Question Text"
            style={{
              fontSize,
              lineHeight: 1.62,
              color: 'var(--color-text-primary)',
              marginBottom: 18,
              userSelect: 'text',
            }}
          >
            {paragraphs.map((para, idx) => (
              <StemParagraph
                key={idx}
                paragraph={para}
                keyInfoPhrases={question.keyInfoPhrases}
                keyInfoActive={attempt.keyInfoActive}
                userHighlights={attempt.highlights}
              />
            ))}
          </div>

          {/* Stem External Images (PYQ) */}
          {question.imageUrls && question.imageUrls.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
              {question.imageUrls.map((url, idx) => (
                <div
                  key={idx}
                  style={{
                    maxWidth: 420,
                    border: '1px solid var(--color-border-subtle)',
                    borderRadius: 8,
                    padding: 8,
                    backgroundColor: 'var(--color-background-secondary)',
                  }}
                >
                  <img
                    src={url}
                    alt={`Question figure ${idx + 1}`}
                    onClick={() => onOpenImageUrl?.(url)}
                    style={{
                      maxWidth: '100%',
                      maxHeight: 280,
                      borderRadius: 6,
                      display: 'block',
                      cursor: 'zoom-in',
                      objectFit: 'contain',
                    }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 6 }}>
                    <button
                      type="button"
                      onClick={() => onOpenImageUrl?.(url)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        background: 'var(--color-background-primary)',
                        border: '1px solid var(--color-border-subtle)',
                        borderRadius: 6,
                        padding: '4px 10px',
                        fontSize: 12,
                        fontWeight: 700,
                        color: 'var(--color-text-accent)',
                      }}
                    >
                      <Maximize2 size={12} />
                      <span>Enlarge view</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Stem Clinical Media (if present) */}
          {question.media && (
            <div
              style={{
                marginBottom: 20,
                maxWidth: 420,
                border: '1px solid var(--color-border-subtle)',
                borderRadius: 8,
                padding: 10,
                backgroundColor: 'var(--color-background-secondary)',
              }}
            >
              <ClinicalMediaGraphic media={question.media} compact />
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 8,
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {question.media.title}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenMedia(question.media!)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    background: 'var(--color-background-primary)',
                    border: '1px solid var(--color-border-subtle)',
                    borderRadius: 6,
                    padding: '4px 10px',
                    fontSize: 12,
                    fontWeight: 700,
                    color: 'var(--color-text-accent)',
                  }}
                >
                  <Maximize2 size={12} />
                  <span>Enlarge view</span>
                </button>
              </div>
            </div>
          )}

          {/* Question Action Bar */}
          <div
            role="region"
            aria-label="Question Action Bar"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: '1px solid var(--color-border-subtle)',
              borderBottom: '1px solid var(--color-border-subtle)',
              padding: '2px 0',
              marginBottom: 16,
              flexWrap: 'wrap',
              gap: 4,
            }}
          >
            {/* Left Group: KEY INFO & ATTENDING TIP */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <button
                type="button"
                aria-pressed={attempt.keyInfoActive}
                onClick={onToggleKeyInfo}
                title="Highlight key exam info (Shift+K)"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: 'transparent',
                  border: 'none',
                  borderBottom: attempt.keyInfoActive
                    ? '2px solid var(--color-highlight-keyinfo)'
                    : '2px solid transparent',
                  padding: '10px 4px',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  color: attempt.keyInfoActive
                    ? 'var(--color-text-primary)'
                    : 'var(--color-text-tertiary)',
                }}
              >
                <ListFilter size={15} />
                <span>KEY INFO</span>
              </button>

              <button
                type="button"
                aria-pressed={attempt.hintUsed}
                onClick={onToggleHint}
                title="Show Attending Tip (Shift+T)"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: 'transparent',
                  border: 'none',
                  borderBottom: attempt.hintUsed
                    ? '2px solid var(--color-background-accent)'
                    : '2px solid transparent',
                  padding: '10px 4px',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  color: attempt.hintUsed
                    ? 'var(--color-text-accent)'
                    : 'var(--color-text-tertiary)',
                }}
              >
                <HelpCircle size={15} />
                <span>ATTENDING TIP</span>
              </button>
            </div>

            {/* Right Group: ADD NOTES, MARK, GET ANKI CARDS, MORE */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, position: 'relative' }}>
              {!isSplitViewOpen && (
                <>
                  <button
                    type="button"
                    onClick={() => setNotesOpen((v) => !v)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      background: 'transparent',
                      border: 'none',
                      padding: '8px 4px',
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                      color:
                        notesOpen || attempt.notes
                          ? 'var(--color-text-accent)'
                          : 'var(--color-text-tertiary)',
                    }}
                  >
                    <Pencil size={14} />
                    <span>{attempt.notes ? 'EDIT NOTES' : 'ADD NOTES'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleMark}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      background: 'transparent',
                      border: 'none',
                      padding: '8px 4px',
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                      color: attempt.marked
                        ? 'var(--color-text-accent)'
                        : 'var(--color-text-tertiary)',
                    }}
                  >
                    <Flag
                      size={14}
                      fill={attempt.marked ? 'var(--color-text-accent)' : 'none'}
                    />
                    <span>{attempt.marked ? 'MARKED' : 'MARK'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => showToast('Anki deck sync requires AnkiConnect add-on')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      background: 'transparent',
                      border: 'none',
                      padding: '8px 4px',
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                      color: 'var(--color-text-quaternary)',
                    }}
                  >
                    <Star size={14} />
                    <span>GET ANKI CARDS</span>
                  </button>
                </>
              )}

              <button
                type="button"
                aria-label="More actions"
                onClick={() => setMoreOpen((v) => !v)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  background: 'transparent',
                  border: 'none',
                  padding: '8px 4px',
                  color: 'var(--color-text-tertiary)',
                }}
              >
                <MoreHorizontal size={16} />
              </button>

              {moreOpen && (
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 'calc(100% + 4px)',
                    width: 190,
                    background: 'var(--color-background-elevated)',
                    border: '1px solid var(--color-border-subtle)',
                    borderRadius: 8,
                    boxShadow: 'var(--shadow-elevated)',
                    padding: 6,
                    zIndex: 35,
                  }}
                >
                  {isSplitViewOpen && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setNotesOpen((v) => !v);
                          setMoreOpen(false);
                        }}
                        style={dropdownItemStyle}
                      >
                        <Pencil size={14} />
                        <span>{attempt.notes ? 'Edit notes' : 'Add notes'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onToggleMark();
                          setMoreOpen(false);
                        }}
                        style={dropdownItemStyle}
                      >
                        <Flag size={14} />
                        <span>{attempt.marked ? 'Unmark' : 'Mark'}</span>
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setMoreOpen(false);
                      showToast('Question saved to your collection');
                    }}
                    style={dropdownItemStyle}
                  >
                    <Bookmark size={14} />
                    <span>Save to collection</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMoreOpen(false);
                      navigator.clipboard?.writeText(window.location.href);
                      showToast('Session link copied');
                    }}
                    style={dropdownItemStyle}
                  >
                    <Share2 size={14} />
                    <span>Share</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMoreOpen(false);
                      showToast('Feedback recorded — thank you!');
                    }}
                    style={dropdownItemStyle}
                  >
                    <MessageSquareWarning size={14} />
                    <span>Give feedback</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Inline Notes Editor */}
          {notesOpen && (
            <div
              style={{
                border: '1px solid var(--color-border-subtle)',
                borderRadius: 8,
                padding: 12,
                marginBottom: 16,
                background: 'var(--color-background-secondary)',
              }}
            >
              <textarea
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Write your personal study note for this question..."
                rows={3}
                style={{
                  width: '100%',
                  border: '1px solid var(--color-border-subtle)',
                  borderRadius: 6,
                  padding: 10,
                  fontSize: 13,
                  background: 'var(--color-background-primary)',
                  color: 'var(--color-text-primary)',
                  resize: 'vertical',
                }}
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: 8,
                  marginTop: 8,
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setNoteDraft(attempt.notes);
                    setNotesOpen(false);
                  }}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--color-text-secondary)',
                    fontSize: 12,
                    fontWeight: 700,
                    padding: '6px 12px',
                  }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSaveNote(noteDraft);
                    setNotesOpen(false);
                    showToast('Note saved');
                  }}
                  style={{
                    background: 'var(--color-background-cta)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 6,
                    fontSize: 12,
                    fontWeight: 700,
                    padding: '6px 14px',
                  }}
                >
                  Save
                </button>
              </div>
            </div>
          )}

          {/* Attending Tip Callout */}
          {attempt.hintUsed && (
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 14,
                padding: '14px 16px',
                borderRadius: 8,
                backgroundColor: 'var(--color-background-secondary)',
                border: '1px solid var(--color-border-subtle)',
                marginBottom: 18,
              }}
            >
              <DoctorAvatar size={40} />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontStyle: 'italic',
                    fontSize: 14,
                    lineHeight: 1.55,
                    color: 'var(--color-text-primary)',
                  }}
                >
                  <LinkedText text={question.attendingTip} onOpenArticle={onOpenArticle} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
                  <button
                    type="button"
                    onClick={() => showToast('Thanks for your feedback on this Attending Tip!')}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--color-text-tertiary)',
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                    }}
                  >
                    GIVE FEEDBACK
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Answer Options */}
          <div
            role="region"
            aria-label="Answer Options"
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            {question.options.map((opt) => {
              const isStruck = attempt.struckOptionIds.includes(opt.id);
              const isSelected = attempt.selectedOptionIds.includes(opt.id);
              const showAsCorrect = isResolved && opt.isCorrect;
              const showAsIncorrect = isSelected && !opt.isCorrect;

              const isCorrectWithHint = showAsCorrect && status === 'correct_hint';
              const isExpanded =
                attempt.showAllExplanations || showAsCorrect || showAsIncorrect;

              let titleBg = 'var(--color-background-primary)';
              let expBg = 'var(--color-background-primary)';
              let borderColor = 'var(--color-border-subtle)';
              let leftAccentColor = 'transparent';

              if (showAsCorrect) {
                titleBg = isCorrectWithHint
                  ? 'var(--color-qbank-answer-title-hint)'
                  : 'var(--color-qbank-answer-title-correct)';
                expBg = isCorrectWithHint
                  ? 'var(--color-qbank-answer-explanation-hint)'
                  : 'var(--color-qbank-answer-explanation-correct)';
                borderColor = isCorrectWithHint
                  ? 'var(--color-qbank-answer-border-hint)'
                  : 'var(--color-qbank-answer-border-correct)';
                leftAccentColor = isCorrectWithHint
                  ? 'var(--color-qbank-answer-indicator-hint)'
                  : 'var(--color-qbank-answer-indicator-correct)';
              } else if (showAsIncorrect) {
                titleBg = 'var(--color-qbank-answer-title-incorrect)';
                expBg = 'var(--color-qbank-answer-explanation-incorrect)';
                borderColor = 'var(--color-qbank-answer-border-incorrect)';
                leftAccentColor = 'var(--color-qbank-answer-indicator-incorrect)';
              }

              return (
                <div
                  key={opt.id}
                  style={{
                    border: `1px solid ${borderColor}`,
                    borderLeft:
                      leftAccentColor !== 'transparent'
                        ? `4px solid ${leftAccentColor}`
                        : `1px solid ${borderColor}`,
                    borderRadius: 8,
                    overflow: 'hidden',
                    backgroundColor: expBg,
                    transition: 'border-color 0.15s ease',
                  }}
                >
                  {/* Option Header Row */}
                  <div
                    onClick={() => {
                      if (!isStruck && !isResolved) onSelectOption(opt.id);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '11px 14px',
                      backgroundColor: titleBg,
                      cursor: isStruck || isResolved ? 'default' : 'pointer',
                      gap: 12,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1 }}>
                      {/* Letter Circle */}
                      <span
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 12,
                          fontWeight: 700,
                          flexShrink: 0,
                          border:
                            showAsCorrect || showAsIncorrect
                              ? 'none'
                              : '1.5px solid var(--color-border-primary)',
                          backgroundColor: showAsCorrect
                            ? isCorrectWithHint
                              ? 'var(--color-qbank-answer-indicator-hint)'
                              : 'var(--color-qbank-answer-indicator-correct)'
                            : showAsIncorrect
                              ? 'var(--color-qbank-answer-indicator-incorrect)'
                              : 'transparent',
                          color:
                            showAsCorrect || showAsIncorrect
                              ? '#ffffff'
                              : 'var(--color-text-secondary)',
                        }}
                      >
                        {opt.id}
                      </span>

                      <span
                        style={{
                          fontSize: Math.max(14, fontSize - 1),
                          fontWeight: showAsCorrect ? 700 : 500,
                          color: isStruck
                            ? 'var(--color-text-quaternary)'
                            : 'var(--color-text-primary)',
                          textDecoration: isStruck ? 'line-through' : 'none',
                        }}
                      >
                        {opt.text}
                      </span>
                    </div>

                    {/* Right side: Peer % & Strike/Status Icon */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                      {isResolved && !hideStats && (
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: 700,
                            color: 'var(--color-text-tertiary)',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                          title="Percentage of peers who selected this option"
                        >
                          {opt.peerPercentage}%
                        </span>
                      )}

                      {showAsCorrect ? (
                        <Check
                          size={18}
                          strokeWidth={2.5}
                          color={
                            isCorrectWithHint
                              ? 'var(--color-qbank-answer-indicator-hint)'
                              : 'var(--color-qbank-answer-indicator-correct)'
                          }
                        />
                      ) : showAsIncorrect ? (
                        <Minus
                          size={18}
                          strokeWidth={2.5}
                          color="var(--color-qbank-answer-indicator-incorrect)"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleStrike(opt.id);
                          }}
                          title={isStruck ? 'Remove strikethrough' : 'Cross out option'}
                          aria-label={isStruck ? 'Remove strikethrough' : 'Cross out option'}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: isStruck
                              ? 'var(--color-text-primary)'
                              : 'var(--color-text-quaternary)',
                            padding: '2px 4px',
                            fontSize: 15,
                            lineHeight: 1,
                          }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Expanded Explanation */}
                  {isExpanded && (
                    <div
                      style={{
                        padding: '14px 18px 16px 50px',
                        fontSize: 14,
                        lineHeight: 1.62,
                        color: 'var(--color-text-primary)',
                        borderTop: '1px solid rgba(0,0,0,0.05)',
                      }}
                    >
                      <div style={{ marginBottom: opt.isCorrect ? 12 : 0 }}>
                        <RichExplanation text={opt.explanation} onOpenArticle={onOpenArticle} />
                      </div>

                      {opt.isCorrect &&
                        question.explanationImageUrls &&
                        question.explanationImageUrls.length > 0 && (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
                            {question.explanationImageUrls.map((url, idx) => (
                              <img
                                key={idx}
                                src={url}
                                alt={`Explanation figure ${idx + 1}`}
                                onClick={() => onOpenImageUrl?.(url)}
                                style={{
                                  maxWidth: 320,
                                  maxHeight: 220,
                                  borderRadius: 6,
                                  border: '1px solid var(--color-border-subtle)',
                                  cursor: 'zoom-in',
                                  backgroundColor: '#fff',
                                  objectFit: 'contain',
                                }}
                              />
                            ))}
                          </div>
                        )}

                      {opt.isCorrect && (
                        <>
                          {/* Key Learning Point */}
                          <div
                            style={{
                              padding: '10px 12px',
                              borderRadius: 6,
                              backgroundColor: 'rgba(255,255,255,0.55)',
                              border: '1px solid rgba(11, 131, 99, 0.2)',
                              marginBottom: 14,
                              fontSize: 13.5,
                              color: '#1a1c1c',
                            }}
                          >
                            <strong style={{ color: 'var(--color-text-success)' }}>
                              Key learning point:{' '}
                            </strong>
                            <LinkedText
                              text={question.keyLearningPoint}
                              onOpenArticle={onOpenArticle}
                            />
                          </div>

                          {/* Linked AMBOSS Library Chips */}
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              flexWrap: 'wrap',
                              gap: 8,
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                              {question.linkedArticleIds.map((aid) => {
                                const art = LIBRARY_ARTICLES[aid];
                                if (!art) return null;
                                return (
                                  <button
                                    key={aid}
                                    type="button"
                                    onClick={() => onOpenArticle(aid)}
                                    style={{
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: 6,
                                      padding: '5px 10px',
                                      borderRadius: 6,
                                      border: '1px solid var(--color-border-subtle)',
                                      backgroundColor: 'var(--color-background-primary)',
                                      color: 'var(--color-text-primary)',
                                      fontSize: 12,
                                      fontWeight: 700,
                                    }}
                                  >
                                    <BookOpen size={13} color="var(--color-text-accent)" />
                                    <span>{art.title}</span>
                                  </button>
                                );
                              })}
                            </div>

                            <button
                              type="button"
                              onClick={() => showToast('Explanation feedback noted')}
                              style={{
                                background: 'transparent',
                                border: 'none',
                                color: 'var(--color-text-tertiary)',
                                fontSize: 11,
                                fontWeight: 700,
                                letterSpacing: '0.04em',
                              }}
                            >
                              GIVE FEEDBACK
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Action Footer under Answer Options */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: 16,
              paddingTop: 8,
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <div>
              {hasIncorrectAttempt && !isResolved && (
                <button
                  type="button"
                  onClick={onShowAnswer}
                  title="Reveal answer (Shift+A)"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--color-text-accent)',
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                  }}
                >
                  <Check size={14} />
                  <span>SHOW ANSWER</span>
                </button>
              )}
              {isResolved && (
                <button
                  type="button"
                  onClick={onToggleShowAllExplanations}
                  title="Expand/collapse all explanations (Shift+X)"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--color-text-secondary)',
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                  }}
                >
                  <ChevronsUpDown size={14} />
                  <span>
                    {attempt.showAllExplanations
                      ? 'HIDE ALL EXPLANATIONS'
                      : 'SHOW ALL EXPLANATIONS'}
                  </span>
                </button>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <button
                type="button"
                disabled={
                  attempt.selectedOptionIds.length === 0 &&
                  !attempt.hintUsed &&
                  !attempt.answerRevealed
                }
                onClick={onResetQuestion}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  background: 'transparent',
                  border: 'none',
                  color:
                    attempt.selectedOptionIds.length > 0 || attempt.hintUsed
                      ? 'var(--color-text-secondary)'
                      : 'var(--color-text-quaternary)',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                }}
              >
                <RotateCcw size={13} />
                <span>RESET QUESTION</span>
              </button>

              <button
                type="button"
                disabled={!isResolved}
                onClick={() => setHideStats((v) => !v)}
                title="Toggle peer statistics (Shift+S)"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  background: 'transparent',
                  border: 'none',
                  color: isResolved
                    ? 'var(--color-text-secondary)'
                    : 'var(--color-text-quaternary)',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                }}
              >
                {hideStats ? <Eye size={14} /> : <EyeOff size={14} />}
                <span>{hideStats ? 'SHOW STATS' : 'HIDE STATS'}</span>
              </button>
            </div>
          </div>

          {correctOption && isResolved && (
            <div style={{ height: 12 }} />
          )}
        </div>
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div
          style={{
            position: 'fixed',
            bottom: 70,
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#314554',
            color: '#fff',
            padding: '8px 16px',
            borderRadius: 6,
            fontSize: 13,
            fontWeight: 600,
            boxShadow: 'var(--shadow-elevated)',
            zIndex: 110,
          }}
        >
          {toastMsg}
        </div>
      )}

      {/* Bottom Navigation Bar */}
      <div
        role="group"
        aria-label="Split-view spaces bottom navigation bar"
        style={{
          height: 54,
          borderTop: '1px solid var(--color-border-subtle)',
          backgroundColor: 'var(--color-background-primary)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          alignItems: 'center',
          flexShrink: 0,
        }}
      >
        <button
          type="button"
          onClick={onExitSession}
          style={{
            height: '100%',
            background: 'transparent',
            border: 'none',
            borderRight: '1px solid var(--color-border-subtle)',
            color: 'var(--color-text-secondary)',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.06em',
          }}
        >
          EXIT SESSION
        </button>

        <button
          type="button"
          disabled={!hasPrev}
          onClick={onPrev}
          style={{
            height: '100%',
            background: 'transparent',
            border: 'none',
            borderRight: '1px solid var(--color-border-subtle)',
            color: hasPrev ? 'var(--color-text-secondary)' : 'var(--color-text-quaternary)',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.06em',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 4,
            cursor: hasPrev ? 'pointer' : 'not-allowed',
          }}
        >
          <ChevronLeft size={15} />
          <span>PREVIOUS</span>
        </button>

        <button
          type="button"
          disabled={!hasNext}
          onClick={onNext}
          style={{
            height: '100%',
            background: isResolved
              ? 'var(--color-background-cta)'
              : 'transparent',
            border: 'none',
            color: isResolved
              ? '#ffffff'
              : hasNext
                ? 'var(--color-text-secondary)'
                : 'var(--color-text-quaternary)',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.06em',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 4,
            cursor: hasNext ? 'pointer' : 'not-allowed',
          }}
        >
          <span>{isResolved ? 'NEXT' : 'SKIP'}</span>
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
};

const dropdownItemStyle: React.CSSProperties = {
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  background: 'transparent',
  border: 'none',
  padding: '7px 10px',
  borderRadius: 6,
  fontSize: 13,
  fontWeight: 600,
  color: 'var(--color-text-primary)',
  textAlign: 'left',
};
