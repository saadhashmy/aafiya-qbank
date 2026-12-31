import React, { useState, useMemo } from 'react';
import { X, Search, FlaskConical } from 'lucide-react';
import { LAB_VALUES } from '../data/labValues';
import type { LabValueItem, UnitSystem } from '../types/qbank';

interface LabValuesDrawerProps {
  open: boolean;
  onClose: () => void;
  units: UnitSystem;
  onChangeUnits: (u: UnitSystem) => void;
}

const CATEGORIES: Array<'All' | LabValueItem['category']> = [
  'All',
  'Serum & Plasma',
  'Hematology & Coagulation',
  'Urine',
  'CSF & ABG',
];

export const LabValuesDrawer: React.FC<LabValuesDrawerProps> = ({
  open,
  onClose,
  units,
  onChangeUnits,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | LabValueItem['category']>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LAB_VALUES.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.siRange.toLowerCase().includes(q) ||
        item.usRange.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Laboratory Reference Values"
      style={{
        position: 'fixed',
        top: 48,
        right: 0,
        bottom: 0,
        width: 440,
        maxWidth: '95vw',
        backgroundColor: 'var(--color-background-elevated)',
        borderLeft: '1px solid var(--color-border-subtle)',
        boxShadow: 'var(--shadow-elevated)',
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '14px 18px',
          borderBottom: '1px solid var(--color-border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FlaskConical size={18} color="var(--color-text-accent)" />
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Lab Values</h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              display: 'flex',
              background: 'var(--color-background-secondary)',
              borderRadius: 6,
              padding: 2,
            }}
          >
            {(['SI', 'US', 'Both'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => onChangeUnits(u)}
                style={{
                  border: 'none',
                  borderRadius: 4,
                  padding: '3px 8px',
                  fontSize: 11,
                  fontWeight: units === u ? 700 : 500,
                  background: units === u ? 'var(--color-background-primary)' : 'transparent',
                  color: units === u ? 'var(--color-text-accent)' : 'var(--color-text-secondary)',
                }}
              >
                {u}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Lab Values"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--color-text-tertiary)',
              padding: 4,
            }}
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Search & Categories */}
      <div style={{ padding: '12px 18px', borderBottom: '1px solid var(--color-border-subtle)' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: 'var(--color-background-search-input)',
            borderRadius: 6,
            padding: '7px 10px',
            marginBottom: 10,
          }}
        >
          <Search size={14} color="var(--color-text-tertiary)" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lab test (e.g., Troponin, Na, D-dimer)..."
            style={{
              border: 'none',
              background: 'transparent',
              color: 'var(--color-text-primary)',
              fontSize: 13,
              width: '100%',
              outline: 'none',
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                style={{
                  border: '1px solid',
                  borderColor: active
                    ? 'var(--color-background-accent)'
                    : 'var(--color-border-subtle)',
                  background: active
                    ? 'var(--color-background-accentSubtle)'
                    : 'var(--color-background-primary)',
                  color: active ? 'var(--color-text-accent)' : 'var(--color-text-secondary)',
                  borderRadius: 16,
                  padding: '4px 10px',
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 18px 18px' }}>
        {filtered.length === 0 ? (
          <div
            style={{
              padding: 28,
              textAlign: 'center',
              color: 'var(--color-text-tertiary)',
              fontSize: 13,
            }}
          >
            No matching lab tests found.
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr
                style={{
                  borderBottom: '1px solid var(--color-border-subtle)',
                  color: 'var(--color-text-tertiary)',
                  fontSize: 11,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                <th style={{ textAlign: 'left', padding: '8px 4px' }}>Test</th>
                {(units === 'SI' || units === 'Both') && (
                  <th style={{ textAlign: 'right', padding: '8px 4px' }}>SI Reference</th>
                )}
                {(units === 'US' || units === 'Both') && (
                  <th style={{ textAlign: 'right', padding: '8px 4px' }}>US Reference</th>
                )}
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  style={{ borderBottom: '1px solid var(--color-border-subtle)' }}
                >
                  <td style={{ padding: '9px 4px' }}>
                    <div style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>
                      {item.category}
                    </div>
                  </td>
                  {(units === 'SI' || units === 'Both') && (
                    <td
                      style={{
                        textAlign: 'right',
                        padding: '9px 4px',
                        color: 'var(--color-text-secondary)',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {item.siRange}
                    </td>
                  )}
                  {(units === 'US' || units === 'Both') && (
                    <td
                      style={{
                        textAlign: 'right',
                        padding: '9px 4px',
                        color: 'var(--color-text-secondary)',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {item.usRange}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
