import React from 'react';
import {
  PanelLeftClose,
  PanelLeftOpen,
  Check,
  X,
  Flag,
  Eye,
  EyeOff,
  Play,
  Pause,
} from 'lucide-react';
import type { Question, QuestionAttempt } from '../types/qbank';
import {
  formatMinSec,
  formatSessionHoursMinutes,
  getQuestionStatus,
} from '../utils/formatters';
import { HammerRating } from './Icons';

interface SidebarProps {
  sessionTitle: string;
  questions: Question[];
  attempts: Record<string, QuestionAttempt>;
  currentIndex: number;
  onSelectQuestion: (idx: number) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  timerHidden: boolean;
  onToggleTimerHidden: () => void;
  timerPaused: boolean;
  onToggleTimerPaused: () => void;
  sessionSeconds: number;
  questionSeconds: number;
  isCurrentResolved: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  sessionTitle,
  questions,
  attempts,
  currentIndex,
  onSelectQuestion,
  collapsed,
  onToggleCollapse,
  timerHidden,
  onToggleTimerHidden,
  timerPaused,
  onToggleTimerPaused,
  sessionSeconds,
  questionSeconds,
  isCurrentResolved,
}) => {
  const counts = questions.reduce(
    (acc, q) => {
      const st = getQuestionStatus(attempts[q.id], q);
      if (st === 'correct') acc.correct += 1;
      else if (st === 'correct_hint') acc.correctHint += 1;
      else if (st === 'incorrect_first' || st === 'incorrect_revealed') acc.incorrect += 1;
      else acc.unanswered += 1;
      return acc;
    },
    { correct: 0, correctHint: 0, incorrect: 0, unanswered: 0 }
  );

  const answeredCount = counts.correct + counts.correctHint + counts.incorrect;
  const total = questions.length || 1;

  return (
    <aside
      aria-label="Section navigation"
      className={`qbank-sidebar-responsive ${collapsed ? 'is-collapsed' : ''}`}
      style={{
        width: collapsed ? 64 : 264,
        flexShrink: 0,
        borderRight: '1px solid var(--color-border-subtle)',
        backgroundColor: 'var(--color-background-primary)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'width 0.16s ease',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: collapsed ? '12px 10px' : '14px 14px 10px',
          borderBottom: '1px solid var(--color-border-subtle)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'space-between',
            gap: 8,
            marginBottom: collapsed ? 0 : 10,
          }}
        >
          {!collapsed && (
            <h5
              style={{
                margin: 0,
                fontSize: 14,
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
              title={sessionTitle}
            >
              {sessionTitle}
            </h5>
          )}
          <button
            type="button"
            onClick={onToggleCollapse}
            title={collapsed ? 'Expand side navigation' : 'Collapse side navigation'}
            aria-label={collapsed ? 'Expand side navigation' : 'Collapse side navigation'}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--color-text-tertiary)',
              padding: 4,
              borderRadius: 4,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
          </button>
        </div>

        {!collapsed && (
          <>
            <div
              style={{
                fontSize: 12,
                color: 'var(--color-text-tertiary)',
                fontWeight: 600,
                marginBottom: 6,
              }}
            >
              {answeredCount}/{questions.length}
            </div>
            {/* Segmented Progress Bar */}
            <div
              style={{
                height: 4,
                width: '100%',
                borderRadius: 3,
                backgroundColor: 'var(--color-background-placeholder)',
                display: 'flex',
                overflow: 'hidden',
              }}
            >
              {counts.correct > 0 && (
                <div
                  style={{
                    width: `${(counts.correct / total) * 100}%`,
                    backgroundColor: 'var(--color-qbank-answer-indicator-correct)',
                  }}
                />
              )}
              {counts.correctHint > 0 && (
                <div
                  style={{
                    width: `${(counts.correctHint / total) * 100}%`,
                    backgroundColor: 'var(--color-qbank-answer-indicator-hint)',
                  }}
                />
              )}
              {counts.incorrect > 0 && (
                <div
                  style={{
                    width: `${(counts.incorrect / total) * 100}%`,
                    backgroundColor: 'var(--color-qbank-answer-indicator-incorrect)',
                  }}
                />
              )}
            </div>
          </>
        )}
      </div>

      {/* Question List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '6px 0' }}>
        {questions.map((q, idx) => {
          const attempt = attempts[q.id];
          const status = getQuestionStatus(attempt, q);
          const isCurrent = idx === currentIndex;
          const isMarked = Boolean(attempt?.marked);

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onSelectQuestion(idx)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: collapsed ? 'center' : 'space-between',
                gap: 8,
                padding: collapsed ? '9px 6px' : '8px 14px',
                border: 'none',
                borderLeft: isCurrent
                  ? '3px solid var(--color-background-accent)'
                  : '3px solid transparent',
                backgroundColor: isCurrent
                  ? 'var(--color-background-secondary-hover)'
                  : 'transparent',
                color: 'var(--color-text-primary)',
                textAlign: 'left',
                transition: 'background-color 0.1s ease',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 9,
                  minWidth: 0,
                  flex: 1,
                }}
              >
                {/* Status Indicator */}
                {status === 'correct' && (
                  <span
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-qbank-answer-indicator-correct)',
                      color: '#fff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Check size={11} strokeWidth={3} />
                  </span>
                )}
                {status === 'correct_hint' && (
                  <span
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-qbank-answer-indicator-hint)',
                      color: '#fff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Check size={11} strokeWidth={3} />
                  </span>
                )}
                {(status === 'incorrect_first' || status === 'incorrect_revealed') && (
                  <span
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-qbank-answer-indicator-incorrect)',
                      color: '#fff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <X size={11} strokeWidth={3} />
                  </span>
                )}
                {status === 'unanswered' && (
                  <span
                    style={{
                      width: 18,
                      height: 18,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {isCurrent && !collapsed ? (
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          backgroundColor: 'var(--color-text-secondary)',
                        }}
                      />
                    ) : collapsed ? (
                      <span style={{ fontSize: 12, fontWeight: isCurrent ? 700 : 500 }}>
                        {idx + 1}
                      </span>
                    ) : null}
                  </span>
                )}

                {!collapsed && (
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 13,
                        fontWeight: isCurrent ? 700 : 500,
                        color: isCurrent
                          ? 'var(--color-text-primary)'
                          : 'var(--color-text-secondary)',
                      }}
                    >
                      <span>{idx + 1}</span>
                      {(isCurrent || status !== 'unanswered') && (
                        <span
                          style={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            fontWeight: isCurrent ? 600 : 400,
                          }}
                        >
                          {q.stem}
                        </span>
                      )}
                    </div>
                    {(isCurrent || status !== 'unanswered') && (
                      <div style={{ marginTop: 2 }}>
                        <HammerRating difficulty={q.difficulty} size={11} />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {!collapsed && isMarked && (
                <Flag
                  size={13}
                  fill="var(--color-text-secondary)"
                  color="var(--color-text-secondary)"
                  style={{ flexShrink: 0 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Timer Bar */}
      <div
        style={{
          height: 54,
          borderTop: '1px solid var(--color-border-subtle)',
          padding: collapsed ? '0 8px' : '0 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          backgroundColor: 'var(--color-background-primary)',
          flexShrink: 0,
        }}
      >
        <button
          type="button"
          onClick={onToggleTimerHidden}
          title={timerHidden ? 'Show timer' : 'Hide timer'}
          aria-label={timerHidden ? 'Show timer' : 'Hide timer'}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--color-text-tertiary)',
            padding: 6,
            borderRadius: 4,
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          {timerHidden ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>

        {!collapsed && !timerHidden && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ lineHeight: 1.15 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-text-primary)' }}>
                {formatSessionHoursMinutes(sessionSeconds)}
              </div>
              <div
                style={{
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  color: 'var(--color-text-tertiary)',
                }}
              >
                SESSION
              </div>
            </div>
            <div style={{ lineHeight: 1.15 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-text-primary)' }}>
                {formatMinSec(questionSeconds)}
              </div>
              <div
                style={{
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  color: 'var(--color-text-tertiary)',
                }}
              >
                QUESTION
              </div>
            </div>
          </div>
        )}

        {!collapsed && (
          <button
            type="button"
            disabled={isCurrentResolved}
            onClick={onToggleTimerPaused}
            title={
              isCurrentResolved
                ? 'Timer paused on answered question'
                : timerPaused
                  ? 'Resume timer'
                  : 'Pause timer'
            }
            style={{
              background: 'transparent',
              border: 'none',
              color: isCurrentResolved
                ? 'var(--color-text-quaternary)'
                : 'var(--color-text-tertiary)',
              padding: 6,
              borderRadius: 4,
              display: 'inline-flex',
              alignItems: 'center',
              cursor: isCurrentResolved ? 'not-allowed' : 'pointer',
            }}
          >
            {timerPaused || isCurrentResolved ? <Play size={15} /> : <Pause size={15} />}
          </button>
        )}
      </div>
    </aside>
  );
};
