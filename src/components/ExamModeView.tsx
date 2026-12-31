import React, { useState } from 'react';
import { Calculator, FileText, Info, X, Minimize2, Maximize2 } from 'lucide-react';
import type { Question, QuestionAttempt, QuestionMedia } from '../types/qbank';
import { formatMinSec } from '../utils/formatters';
import { ClinicalMediaGraphic } from './Icons';

interface ExamModeViewProps {
  questions: Question[];
  attempts: Record<string, QuestionAttempt>;
  currentIndex: number;
  timeLeftSeconds: number;
  onSelectIndex: (idx: number) => void;
  onSelectOption: (questionId: string, optionId: string) => void;
  onClearResponse: (questionId: string) => void;
  onMarkForReviewAndNext: (questionId: string) => void;
  onSaveAndNext: () => void;
  onSubmitExam: () => void;
  onOpenMedia: (media: QuestionMedia) => void;
  onOpenImageUrl?: (url: string) => void;
}

export const ExamModeView: React.FC<ExamModeViewProps> = ({
  questions,
  attempts,
  currentIndex,
  timeLeftSeconds,
  onSelectIndex,
  onSelectOption,
  onClearResponse,
  onMarkForReviewAndNext,
  onSaveAndNext,
  onSubmitExam,
  onOpenMedia,
  onOpenImageUrl,
}) => {
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcMinimized, setCalcMinimized] = useState(false);
  const [calcDisplay, setCalcDisplay] = useState('0');
  const [calcMemory, setCalcMemory] = useState<number>(0);
  const [calcPrev, setCalcPrev] = useState<number | null>(null);
  const [calcOp, setCalcOp] = useState<string | null>(null);
  const [calcNewInput, setCalcNewInput] = useState(true);

  const [paperModalOpen, setPaperModalOpen] = useState(false);
  const [instructionsOpen, setInstructionsOpen] = useState(false);

  const question = questions[currentIndex];
  const attempt = attempts[question.id];

  // 5-state palette counts
  const counts = questions.reduce(
    (acc, q) => {
      const a = attempts[q.id];
      const hasAns = Boolean(a?.examSelectedOptionId);
      const isMarked = Boolean(a?.examMarkedForReview);
      const visited = Boolean(a?.examVisited);
      if (hasAns && isMarked) acc.ansMarked += 1;
      else if (isMarked) acc.marked += 1;
      else if (hasAns) acc.answered += 1;
      else if (visited) acc.notAnswered += 1;
      else acc.notVisited += 1;
      return acc;
    },
    { answered: 0, notAnswered: 0, notVisited: 0, marked: 0, ansMarked: 0 }
  );

  // Calculator logic
  const pressDigit = (d: string) => {
    if (calcNewInput) {
      setCalcDisplay(d === '.' ? '0.' : d);
      setCalcNewInput(false);
    } else {
      if (d === '.' && calcDisplay.includes('.')) return;
      setCalcDisplay(calcDisplay === '0' && d !== '.' ? d : calcDisplay + d);
    }
  };

  const evaluateOp = (a: number, b: number, op: string): number => {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '*') return a * b;
    if (op === '/') return b === 0 ? 0 : a / b;
    return b;
  };

  const pressOp = (op: string) => {
    const cur = parseFloat(calcDisplay);
    if (calcPrev !== null && calcOp && !calcNewInput) {
      const res = evaluateOp(calcPrev, cur, calcOp);
      setCalcDisplay(String(Number(res.toFixed(8))));
      setCalcPrev(res);
    } else {
      setCalcPrev(cur);
    }
    setCalcOp(op);
    setCalcNewInput(true);
  };

  const pressEquals = () => {
    if (calcPrev === null || !calcOp) return;
    const cur = parseFloat(calcDisplay);
    const res = evaluateOp(calcPrev, cur, calcOp);
    setCalcDisplay(String(Number(res.toFixed(8))));
    setCalcPrev(null);
    setCalcOp(null);
    setCalcNewInput(true);
  };

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
        backgroundColor: 'var(--color-background-secondary)',
      }}
    >
      {/* Exam Sub-header */}
      <div
        style={{
          height: 44,
          backgroundColor: 'var(--color-background-primary)',
          borderBottom: '1px solid var(--color-border-subtle)',
          padding: '0 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              backgroundColor: 'var(--color-background-accent)',
              color: '#fff',
              fontSize: 12,
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: 4,
            }}
          >
            Part A
          </span>
          <button
            type="button"
            onClick={() => setPaperModalOpen(true)}
            style={subHeaderBtnStyle}
          >
            <FileText size={13} />
            <span>Question Paper</span>
          </button>
          <button
            type="button"
            onClick={() => setInstructionsOpen(true)}
            style={subHeaderBtnStyle}
          >
            <Info size={13} />
            <span>Instructions</span>
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <button
            type="button"
            onClick={() => {
              setCalcOpen(true);
              setCalcMinimized(false);
            }}
            style={{
              backgroundColor: '#df9411',
              color: '#fff',
              border: 'none',
              borderRadius: 6,
              padding: '5px 12px',
              fontSize: 12,
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Calculator size={14} />
            <span>Open calculator</span>
          </button>

          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              color:
                timeLeftSeconds < 120
                  ? 'var(--color-text-error)'
                  : 'var(--color-text-primary)',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            Time Left: {formatMinSec(timeLeftSeconds)}
          </div>
        </div>
      </div>

      {/* Main Split Body */}
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* Left Question Area */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'var(--color-background-primary)',
            minWidth: 0,
          }}
        >
          <div style={{ flex: 1, overflowY: 'auto', padding: '22px 32px' }}>
            <div style={{ maxWidth: 800 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: 'var(--color-text-accent)',
                  marginBottom: 10,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span>Question No. {currentIndex + 1} of {questions.length}</span>
                {question.pyqTag && (
                  <span
                    style={{
                      fontSize: 11,
                      background: 'var(--color-background-accentSubtle)',
                      border: '1px solid var(--color-border-accentSubtle)',
                      padding: '2px 8px',
                      borderRadius: 12,
                    }}
                  >
                    {question.pyqTag}
                  </span>
                )}
              </div>

              <div
                style={{
                  fontSize: 16,
                  lineHeight: 1.62,
                  color: 'var(--color-text-primary)',
                  marginBottom: 18,
                  whiteSpace: 'pre-line',
                }}
              >
                {question.stem}
              </div>

              {question.imageUrls && question.imageUrls.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
                  {question.imageUrls.map((url, idx) => (
                    <img
                      key={idx}
                      src={url}
                      alt={`Question figure ${idx + 1}`}
                      onClick={() => onOpenImageUrl?.(url)}
                      style={{
                        maxWidth: 380,
                        maxHeight: 250,
                        borderRadius: 8,
                        border: '1px solid var(--color-border-subtle)',
                        cursor: 'zoom-in',
                        objectFit: 'contain',
                      }}
                    />
                  ))}
                </div>
              )}

              {question.media && (
                <div style={{ maxWidth: 400, marginBottom: 18 }}>
                  <ClinicalMediaGraphic media={question.media} compact />
                  <button
                    type="button"
                    onClick={() => onOpenMedia(question.media!)}
                    style={{
                      marginTop: 6,
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--color-text-accent)',
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    Enlarge image
                  </button>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {question.options.map((opt) => {
                  const selected = attempt?.examSelectedOptionId === opt.id;
                  return (
                    <label
                      key={opt.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: '12px 14px',
                        borderRadius: 8,
                        border: '1.5px solid',
                        borderColor: selected
                          ? 'var(--color-background-accent)'
                          : 'var(--color-border-subtle)',
                        backgroundColor: selected
                          ? 'var(--color-background-accentSubtle)'
                          : 'var(--color-background-primary)',
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="radio"
                        name={`exam-${question.id}`}
                        checked={selected}
                        onChange={() => onSelectOption(question.id, opt.id)}
                        style={{ accentColor: '#047a88' }}
                      />
                      <span style={{ fontWeight: 700, fontSize: 13 }}>{opt.id}.</span>
                      <span style={{ fontSize: 15 }}>{opt.text}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Exam Bottom Toolbar */}
          <div
            style={{
              height: 56,
              borderTop: '1px solid var(--color-border-subtle)',
              padding: '0 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: 'var(--color-background-primary)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                onClick={() => onMarkForReviewAndNext(question.id)}
                style={examSecondaryBtnStyle}
              >
                Mark for Review &amp; Next
              </button>
              <button
                type="button"
                onClick={() => onClearResponse(question.id)}
                style={examSecondaryBtnStyle}
              >
                Clear Response
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                onClick={onSaveAndNext}
                style={{
                  backgroundColor: 'var(--color-background-cta)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 6,
                  padding: '8px 16px',
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                Save and Next
              </button>
              <button
                type="button"
                onClick={onSubmitExam}
                style={{
                  backgroundColor: '#0b8363',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 6,
                  padding: '8px 18px',
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                Submit
              </button>
            </div>
          </div>
        </div>

        {/* Right Question Palette Sidebar */}
        <aside
          style={{
            width: 280,
            flexShrink: 0,
            borderLeft: '1px solid var(--color-border-subtle)',
            backgroundColor: 'var(--color-background-secondary)',
            display: 'flex',
            flexDirection: 'column',
            padding: 16,
            overflowY: 'auto',
          }}
        >
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>
            Candidate: SA&apos;AD HASHMI
          </div>

          {/* 5-state Legend */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 8,
              fontSize: 11,
              marginBottom: 16,
              background: 'var(--color-background-primary)',
              padding: 10,
              borderRadius: 8,
              border: '1px solid var(--color-border-subtle)',
            }}
          >
            <LegendChip color="#0b8363" count={counts.answered} label="Answered" />
            <LegendChip color="#dd3637" count={counts.notAnswered} label="Not Answered" />
            <LegendChip color="#a3b2bd" count={counts.notVisited} label="Not Visited" />
            <LegendChip color="#6b46c1" count={counts.marked} label="Marked" />
            <div style={{ gridColumn: '1 / -1' }}>
              <LegendChip
                color="#805ad5"
                count={counts.ansMarked}
                label="Answered & Marked for Review"
              />
            </div>
          </div>

          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: 'var(--color-text-secondary)',
              marginBottom: 8,
            }}
          >
            Question Palette
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {questions.map((q, idx) => {
              const a = attempts[q.id];
              const hasAns = Boolean(a?.examSelectedOptionId);
              const isMarked = Boolean(a?.examMarkedForReview);
              const visited = Boolean(a?.examVisited);

              let bg = '#e0e6eb';
              let color = '#1a1c1c';
              if (hasAns && isMarked) {
                bg = '#805ad5';
                color = '#fff';
              } else if (isMarked) {
                bg = '#6b46c1';
                color = '#fff';
              } else if (hasAns) {
                bg = '#0b8363';
                color = '#fff';
              } else if (visited) {
                bg = '#dd3637';
                color = '#fff';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  style={{
                    height: 36,
                    borderRadius: 6,
                    border:
                      idx === currentIndex
                        ? '2px solid var(--color-text-primary)'
                        : '1px solid transparent',
                    backgroundColor: bg,
                    color,
                    fontWeight: 700,
                    fontSize: 13,
                  }}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Floating Normal Calculator Dialog */}
      {calcOpen && (
        <div
          role="dialog"
          aria-label="Normal Calculator"
          style={{
            position: 'fixed',
            top: 96,
            right: 300,
            width: 248,
            backgroundColor: 'var(--color-background-elevated)',
            border: '1px solid var(--color-border-primary)',
            borderRadius: 8,
            boxShadow: 'var(--shadow-elevated)',
            zIndex: 90,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              backgroundColor: 'var(--color-topbar)',
              color: '#fff',
              padding: '7px 10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            <span>Normal Calculator</span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                onClick={() => setCalcMinimized((v) => !v)}
                style={{ background: 'transparent', border: 'none', color: '#fff', padding: 2 }}
              >
                {calcMinimized ? <Maximize2 size={13} /> : <Minimize2 size={13} />}
              </button>
              <button
                type="button"
                onClick={() => setCalcOpen(false)}
                style={{ background: 'transparent', border: 'none', color: '#fff', padding: 2 }}
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {!calcMinimized && (
            <div style={{ padding: 10 }}>
              <div
                style={{
                  background: 'var(--color-background-secondary)',
                  border: '1px solid var(--color-border-subtle)',
                  borderRadius: 4,
                  padding: '8px 10px',
                  textAlign: 'right',
                  fontSize: 18,
                  fontWeight: 700,
                  marginBottom: 8,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {calcDisplay}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 5 }}>
                <CalcBtn label="MC" onClick={() => setCalcMemory(0)} />
                <CalcBtn label="MR" onClick={() => setCalcDisplay(String(calcMemory))} />
                <CalcBtn
                  label="M+"
                  onClick={() => setCalcMemory((m) => m + parseFloat(calcDisplay || '0'))}
                />
                <CalcBtn
                  label="C"
                  accent
                  onClick={() => {
                    setCalcDisplay('0');
                    setCalcPrev(null);
                    setCalcOp(null);
                    setCalcNewInput(true);
                  }}
                />

                <CalcBtn label="7" onClick={() => pressDigit('7')} />
                <CalcBtn label="8" onClick={() => pressDigit('8')} />
                <CalcBtn label="9" onClick={() => pressDigit('9')} />
                <CalcBtn label="/" onClick={() => pressOp('/')} />

                <CalcBtn label="4" onClick={() => pressDigit('4')} />
                <CalcBtn label="5" onClick={() => pressDigit('5')} />
                <CalcBtn label="6" onClick={() => pressDigit('6')} />
                <CalcBtn label="*" onClick={() => pressOp('*')} />

                <CalcBtn label="1" onClick={() => pressDigit('1')} />
                <CalcBtn label="2" onClick={() => pressDigit('2')} />
                <CalcBtn label="3" onClick={() => pressDigit('3')} />
                <CalcBtn label="-" onClick={() => pressOp('-')} />

                <CalcBtn label="0" onClick={() => pressDigit('0')} />
                <CalcBtn label="." onClick={() => pressDigit('.')} />
                <CalcBtn
                  label="√"
                  onClick={() =>
                    setCalcDisplay(
                      String(Number(Math.sqrt(Math.max(0, parseFloat(calcDisplay))).toFixed(6)))
                    )
                  }
                />
                <CalcBtn label="+" onClick={() => pressOp('+')} />

                <div style={{ gridColumn: '1 / -1' }}>
                  <CalcBtn label="=" primary onClick={pressEquals} />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Question Paper Modal */}
      {paperModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            style={{
              width: 'min(720px, 95vw)',
              maxHeight: '80vh',
              background: 'var(--color-background-elevated)',
              borderRadius: 10,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                padding: '14px 18px',
                borderBottom: '1px solid var(--color-border-subtle)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <strong>Question Paper Overview</strong>
              <button
                type="button"
                onClick={() => setPaperModalOpen(false)}
                style={{ background: 'transparent', border: 'none', color: 'var(--color-text-primary)' }}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ padding: 18, overflowY: 'auto' }}>
              {questions.map((q, idx) => (
                <div
                  key={q.id}
                  style={{
                    paddingBottom: 12,
                    marginBottom: 12,
                    borderBottom: '1px solid var(--color-border-subtle)',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 4 }}>
                    Q{idx + 1}. ({q.system})
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
                    {q.stem}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Instructions Modal */}
      {instructionsOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            style={{
              width: 'min(520px, 95vw)',
              background: 'var(--color-background-elevated)',
              borderRadius: 10,
              padding: 20,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <strong>Exam Simulation Instructions</strong>
              <button
                type="button"
                onClick={() => setInstructionsOpen(false)}
                style={{ background: 'transparent', border: 'none', color: 'var(--color-text-primary)' }}
              >
                <X size={18} />
              </button>
            </div>
            <ul style={{ fontSize: 13, lineHeight: 1.6, paddingLeft: 18, margin: 0 }}>
              <li>Each question has a single best response.</li>
              <li>Use <strong>Save and Next</strong> to record your answer and advance.</li>
              <li>Use <strong>Mark for Review &amp; Next</strong> to flag questions for later review.</li>
              <li>Click <strong>Submit</strong> at any time to end the exam and view Session Analysis.</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

const LegendChip: React.FC<{ color: string; count: number; label: string }> = ({
  color,
  count,
  label,
}) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
    <span
      style={{
        width: 20,
        height: 20,
        borderRadius: 4,
        backgroundColor: color,
        color: '#fff',
        fontWeight: 700,
        fontSize: 11,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {count}
    </span>
    <span style={{ color: 'var(--color-text-secondary)' }}>{label}</span>
  </div>
);

const CalcBtn: React.FC<{
  label: string;
  onClick: () => void;
  primary?: boolean;
  accent?: boolean;
}> = ({ label, onClick, primary, accent }) => (
  <button
    type="button"
    onClick={onClick}
    style={{
      width: '100%',
      padding: '7px 0',
      borderRadius: 4,
      border: '1px solid var(--color-border-subtle)',
      backgroundColor: primary
        ? 'var(--color-background-cta)'
        : accent
          ? '#dd3637'
          : 'var(--color-background-secondary)',
      color: primary || accent ? '#fff' : 'var(--color-text-primary)',
      fontWeight: 700,
      fontSize: 13,
    }}
  >
    {label}
  </button>
);

const subHeaderBtnStyle: React.CSSProperties = {
  background: 'var(--color-background-secondary)',
  border: '1px solid var(--color-border-subtle)',
  borderRadius: 6,
  padding: '4px 10px',
  fontSize: 12,
  fontWeight: 600,
  color: 'var(--color-text-secondary)',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 5,
};

const examSecondaryBtnStyle: React.CSSProperties = {
  background: 'var(--color-background-secondary)',
  border: '1px solid var(--color-border-subtle)',
  borderRadius: 6,
  padding: '8px 14px',
  fontSize: 12,
  fontWeight: 700,
  color: 'var(--color-text-primary)',
};
