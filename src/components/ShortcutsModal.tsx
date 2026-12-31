import React from 'react';
import { X, Keyboard } from 'lucide-react';

export const ShortcutsModal: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => {
  if (!open) return null;

  const items = [
    ['Ctrl + /', 'Search AMBOSS content (Split View)'],
    ['Shift + K', 'Toggle Key Info highlights'],
    ['Shift + T', 'Toggle Attending Tip'],
    ['Shift + A', 'Reveal answer'],
    ['Shift + X', 'Expand / collapse all explanations'],
    ['Shift + L', 'Toggle Lab Values drawer'],
    ['A – E', 'Select answer option'],
    ['← / →', 'Previous / Next question'],
    ['Esc', 'Close active drawer or modal'],
  ];

  return (
    <div
      role="dialog"
      aria-label="Keyboard Shortcuts"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 28, 0.55)',
        zIndex: 120,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        style={{
          width: 'min(460px, 95vw)',
          backgroundColor: 'var(--color-background-elevated)',
          borderRadius: 10,
          boxShadow: 'var(--shadow-elevated)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '14px 18px',
            borderBottom: '1px solid var(--color-border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
            <Keyboard size={16} color="var(--color-text-accent)" />
            <span>Keyboard shortcuts</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: 'var(--color-text-tertiary)' }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '12px 18px 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {items.map(([key, desc]) => (
            <div
              key={key}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 13,
                padding: '4px 0',
                borderBottom: '1px solid var(--color-border-subtle)',
              }}
            >
              <span style={{ color: 'var(--color-text-secondary)' }}>{desc}</span>
              <kbd
                style={{
                  background: 'var(--color-background-secondary)',
                  border: '1px solid var(--color-border-subtle)',
                  borderRadius: 4,
                  padding: '2px 7px',
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {key}
              </kbd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
