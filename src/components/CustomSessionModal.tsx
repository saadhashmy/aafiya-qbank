import React, { useState } from 'react';
import { X, Upload, Play } from 'lucide-react';
import type { Question, SessionMode } from '../types/qbank';

interface CustomSessionModalProps {
  open: boolean;
  onClose: () => void;
  allQuestions: Question[];
  currentMode: SessionMode;
  onStartSession: (config: {
    title: string;
    mode: SessionMode;
    questions: Question[];
  }) => void;
  onImportQuestions: (imported: Question[]) => void;
}

export const CustomSessionModal: React.FC<CustomSessionModalProps> = ({
  open,
  onClose,
  allQuestions,
  currentMode,
  onStartSession,
  onImportQuestions,
}) => {
  const [title, setTitle] = useState('Marrow PYQ · Custom Session');
  const [mode, setMode] = useState<SessionMode>(currentMode);
  const [selectedSystems, setSelectedSystems] = useState<string[]>([]);
  const [selectedExam, setSelectedExam] = useState<string>('ALL');
  const [selectedDifficulties, setSelectedDifficulties] = useState<number[]>([1, 2, 3, 4, 5]);
  const [count, setCount] = useState<number>(25);

  const [importOpen, setImportOpen] = useState(false);
  const [jsonInput, setJsonInput] = useState('');
  const [importError, setImportError] = useState<string | null>(null);

  if (!open) return null;

  const systems = Array.from(new Set(allQuestions.map((q) => q.system))).sort();

  const filtered = allQuestions.filter((q) => {
    if (selectedSystems.length > 0 && !selectedSystems.includes(q.system)) return false;
    if (selectedExam !== 'ALL') {
      const tag = (q.pyqTag || '').toUpperCase();
      if (selectedExam === 'INI') {
        if (!tag.includes('INI') && !tag.includes('AIIMS')) return false;
      } else if (!tag.includes(selectedExam)) {
        return false;
      }
    }
    if (!selectedDifficulties.includes(q.difficulty)) return false;
    return true;
  });

  const handleToggleSystem = (sys: string) => {
    setSelectedSystems((prev) =>
      prev.includes(sys) ? prev.filter((s) => s !== sys) : [...prev, sys]
    );
  };

  const handleToggleDifficulty = (d: number) => {
    setSelectedDifficulties((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]
    );
  };

  const handleImport = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      if (!arr.length || !arr[0].stem || !Array.isArray(arr[0].options)) {
        setImportError('JSON must be an array of question objects with "stem" and "options".');
        return;
      }
      onImportQuestions(arr);
      setImportError(null);
      setImportOpen(false);
      setJsonInput('');
    } catch {
      setImportError('Invalid JSON syntax.');
    }
  };

  return (
    <div
      role="dialog"
      aria-label="Create Custom Session"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 28, 0.6)',
        zIndex: 110,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        style={{
          width: 'min(880px, 96vw)',
          maxHeight: '90vh',
          backgroundColor: 'var(--color-background-elevated)',
          borderRadius: 10,
          boxShadow: 'var(--shadow-elevated)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 22px',
            borderBottom: '1px solid var(--color-border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 900 }}>Custom Session</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              onClick={() => setImportOpen((v) => !v)}
              style={{
                background: 'var(--color-background-accentSubtle)',
                color: 'var(--color-text-accent)',
                border: '1px solid var(--color-border-accentSubtle)',
                borderRadius: 6,
                padding: '6px 12px',
                fontSize: 12,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Upload size={13} />
              <span>{importOpen ? 'Back to Filters' : 'Add Your Questions (JSON)'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--color-text-tertiary)',
                padding: 4,
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 22 }}>
          {importOpen ? (
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>
                Paste your custom questions JSON
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: 'var(--color-text-tertiary)',
                  marginBottom: 10,
                }}
              >
                Each question supports: <code>id</code>, <code>system</code>,{' '}
                <code>discipline</code>, <code>topic</code>, <code>difficulty</code> (1–5),{' '}
                <code>stem</code>, <code>keyInfoPhrases</code>, <code>attendingTip</code>,{' '}
                <code>options</code>, <code>keyLearningPoint</code>, and{' '}
                <code>linkedArticleIds</code>.
              </div>
              <textarea
                rows={10}
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                placeholder='[{"id":"custom-1","system":"Cardiovascular System","discipline":"Internal Medicine","topic":"Arrhythmia","difficulty":3,"stem":"...","keyInfoPhrases":[],"attendingTip":"...","options":[{"id":"A","text":"...","isCorrect":true,"peerPercentage":75,"explanation":"..."}],"keyLearningPoint":"...","linkedArticleIds":[]}]'
                style={{
                  width: '100%',
                  padding: 12,
                  borderRadius: 8,
                  border: '1px solid var(--color-border-subtle)',
                  background: 'var(--color-background-secondary)',
                  color: 'var(--color-text-primary)',
                  fontFamily: 'monospace',
                  fontSize: 12,
                }}
              />
              {importError && (
                <div style={{ color: 'var(--color-text-error)', fontSize: 12, marginTop: 6 }}>
                  {importError}
                </div>
              )}
              <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={handleImport}
                  style={{
                    background: 'var(--color-background-cta)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 6,
                    padding: '8px 16px',
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  Import Questions
                </button>
              </div>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 22,
              }}
            >
              {/* Left: Systems */}
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>
                  Systems ({selectedSystems.length === 0 ? 'All' : selectedSystems.length})
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {systems.map((sys) => {
                    const checked = selectedSystems.includes(sys);
                    return (
                      <label
                        key={sys}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          padding: '8px 10px',
                          borderRadius: 6,
                          border: '1px solid var(--color-border-subtle)',
                          background: checked
                            ? 'var(--color-background-accentSubtle)'
                            : 'var(--color-background-primary)',
                          fontSize: 13,
                          cursor: 'pointer',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleToggleSystem(sys)}
                        />
                        <span>{sys}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Right: Session Criteria */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontWeight: 700,
                      fontSize: 13,
                      marginBottom: 6,
                    }}
                  >
                    Session title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      borderRadius: 6,
                      border: '1px solid var(--color-border-subtle)',
                      background: 'var(--color-background-primary)',
                      color: 'var(--color-text-primary)',
                      fontSize: 13,
                    }}
                  />
                </div>

                <div>
                  <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
                    PYQ Exam Tag
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {[
                      { id: 'ALL', label: 'All' },
                      { id: 'NEET PG', label: 'NEET PG' },
                      { id: 'INI', label: 'INI (AIIMS + INI-CET)' },
                    ].map((ex) => {
                      const active = selectedExam === ex.id;
                      return (
                        <button
                          key={ex.id}
                          type="button"
                          onClick={() => setSelectedExam(ex.id)}
                          style={{
                            padding: '5px 10px',
                            borderRadius: 6,
                            border: '1px solid',
                            borderColor: active
                              ? 'var(--color-background-accent)'
                              : 'var(--color-border-subtle)',
                            background: active
                              ? 'var(--color-background-accentSubtle)'
                              : 'var(--color-background-primary)',
                            color: active
                              ? 'var(--color-text-accent)'
                              : 'var(--color-text-secondary)',
                            fontWeight: 700,
                            fontSize: 12,
                          }}
                        >
                          {ex.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
                    Difficulty (Hammers)
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {[1, 2, 3, 4, 5].map((d) => {
                      const active = selectedDifficulties.includes(d);
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => handleToggleDifficulty(d)}
                          style={{
                            flex: 1,
                            padding: '7px 0',
                            borderRadius: 6,
                            border: '1px solid',
                            borderColor: active
                              ? 'var(--color-background-accent)'
                              : 'var(--color-border-subtle)',
                            background: active
                              ? 'var(--color-background-accentSubtle)'
                              : 'var(--color-background-primary)',
                            color: active
                              ? 'var(--color-text-accent)'
                              : 'var(--color-text-secondary)',
                            fontWeight: 700,
                            fontSize: 13,
                          }}
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontWeight: 700,
                      fontSize: 13,
                      marginBottom: 6,
                    }}
                  >
                    <span>Question count</span>
                    <span>
                      {Math.min(count, filtered.length)} / {filtered.length} matching
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={Math.max(1, filtered.length)}
                    value={Math.min(count, Math.max(1, filtered.length))}
                    onChange={(e) => setCount(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#047a88' }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        <div
          style={{
            padding: '14px 22px',
            borderTop: '1px solid var(--color-border-subtle)',
            backgroundColor: 'var(--color-background-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          {/* Study Mode vs Exam Mode */}
          <div
            style={{
              display: 'inline-flex',
              background: 'var(--color-background-primary)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 8,
              padding: 3,
            }}
          >
            {(['study', 'exam'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                style={{
                  border: 'none',
                  borderRadius: 6,
                  padding: '6px 14px',
                  fontSize: 13,
                  fontWeight: 700,
                  background: mode === m ? 'var(--color-background-accent)' : 'transparent',
                  color: mode === m ? '#fff' : 'var(--color-text-secondary)',
                }}
              >
                {m === 'study' ? 'Study mode' : 'Exam mode'}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={filtered.length === 0}
            onClick={() => {
              onStartSession({
                title: title.trim() || 'Custom session',
                mode,
                questions: filtered.slice(0, Math.min(count, filtered.length)),
              });
              onClose();
            }}
            style={{
              backgroundColor:
                filtered.length === 0
                  ? 'var(--color-background-placeholder)'
                  : 'var(--color-background-cta)',
              color: '#fff',
              border: 'none',
              borderRadius: 6,
              padding: '9px 22px',
              fontSize: 14,
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Play size={14} />
            <span>Start ({Math.min(count, filtered.length)} questions)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
