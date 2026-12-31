import React, { useState } from 'react';
import { X, BookOpen, ChevronDown, ChevronRight, Search, FileText } from 'lucide-react';
import type { SplitViewState } from '../types/qbank';
import { LIBRARY_ARTICLES } from '../data/libraryArticles';

interface SplitViewDrawerProps {
  state: SplitViewState;
  onChangeState: (next: SplitViewState) => void;
}

const SEARCH_TABS = ['Overview', 'Articles', 'Drugs', 'Media', 'Guidelines'] as const;

export const SplitViewDrawer: React.FC<SplitViewDrawerProps> = ({
  state,
  onChangeState,
}) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    summary: true,
    overview: true,
  });

  if (!state) return null;

  const toggleSection = (id: string) =>
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));

  const allArticles = Object.values(LIBRARY_ARTICLES);

  return (
    <aside
      aria-label="Aafiya Knowledge Library Split View"
      className="qbank-split-drawer"
      style={{
        width: '44%',
        minWidth: 360,
        maxWidth: 640,
        borderLeft: '1px solid var(--color-border-subtle)',
        backgroundColor: 'var(--color-background-primary)',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
      }}
    >
      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
        {state.type === 'article' ? (
          (() => {
            const article = LIBRARY_ARTICLES[state.articleId];
            if (!article) {
              return (
                <div style={{ color: 'var(--color-text-tertiary)', fontSize: 14 }}>
                  Article not found.
                </div>
              );
            }
            return (
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 10,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: 'var(--color-text-accent)',
                      background: 'var(--color-background-accentSubtle)',
                      padding: '3px 8px',
                      borderRadius: 4,
                    }}
                  >
                    {article.category} · Last edited {article.lastEdited}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeState({ type: 'search', query: '', tab: 'Overview' })
                    }
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--color-text-accent)',
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    All Library Articles
                  </button>
                </div>

                <h1
                  style={{
                    margin: '0 0 4px 0',
                    fontSize: 22,
                    fontWeight: 900,
                    color: 'var(--color-text-primary)',
                  }}
                >
                  {article.title}
                </h1>
                <div
                  style={{
                    fontSize: 13,
                    color: 'var(--color-text-tertiary)',
                    marginBottom: 18,
                  }}
                >
                  {article.subtitle}
                </div>

                {/* Summary Accordion */}
                <div
                  style={{
                    border: '1px solid var(--color-border-subtle)',
                    borderRadius: 8,
                    marginBottom: 12,
                    overflow: 'hidden',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => toggleSection('summary')}
                    style={{
                      width: '100%',
                      padding: '11px 14px',
                      background: 'var(--color-background-secondary)',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontWeight: 700,
                      fontSize: 14,
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    <span>Summary</span>
                    {openSections['summary'] ? (
                      <ChevronDown size={16} />
                    ) : (
                      <ChevronRight size={16} />
                    )}
                  </button>
                  {openSections['summary'] && (
                    <div
                      style={{
                        padding: '12px 14px',
                        fontSize: 14,
                        lineHeight: 1.6,
                        color: 'var(--color-text-secondary)',
                      }}
                    >
                      {article.summary}
                    </div>
                  )}
                </div>

                {/* Article Sections */}
                {article.sections.map((sec) => {
                  const isOpen = openSections[sec.id] ?? true;
                  return (
                    <div
                      key={sec.id}
                      style={{
                        border: '1px solid var(--color-border-subtle)',
                        borderRadius: 8,
                        marginBottom: 12,
                        overflow: 'hidden',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => toggleSection(sec.id)}
                        style={{
                          width: '100%',
                          padding: '11px 14px',
                          background: 'var(--color-background-secondary)',
                          border: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontWeight: 700,
                          fontSize: 14,
                          color: 'var(--color-text-primary)',
                        }}
                      >
                        <span>{sec.title}</span>
                        {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      </button>
                      {isOpen && (
                        <div
                          style={{
                            padding: '12px 14px',
                            fontSize: 14,
                            lineHeight: 1.6,
                            color: 'var(--color-text-secondary)',
                          }}
                        >
                          {sec.content}
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* References */}
                <div style={{ marginTop: 18 }}>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      color: 'var(--color-text-tertiary)',
                      marginBottom: 6,
                    }}
                  >
                    References
                  </div>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: 18,
                      fontSize: 12,
                      color: 'var(--color-text-tertiary)',
                      lineHeight: 1.6,
                    }}
                  >
                    {article.references.map((ref, idx) => (
                      <li key={idx}>{ref}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })()
        ) : (
          /* Search Mode inside Split View */
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'var(--color-background-search-input)',
                borderRadius: 8,
                padding: '8px 12px',
                marginBottom: 14,
              }}
            >
              <Search size={15} color="var(--color-text-tertiary)" />
              <input
                type="text"
                value={state.query}
                onChange={(e) =>
                  onChangeState({ ...state, query: e.target.value })
                }
                placeholder="Search AMBOSS Library..."
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--color-text-primary)',
                  fontSize: 14,
                  width: '100%',
                  outline: 'none',
                }}
                autoFocus
              />
            </div>

            {/* Tabs */}
            <div
              style={{
                display: 'flex',
                gap: 14,
                borderBottom: '1px solid var(--color-border-subtle)',
                marginBottom: 14,
              }}
            >
              {SEARCH_TABS.map((tab) => {
                const active = state.tab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => onChangeState({ ...state, tab })}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      borderBottom: active
                        ? '2px solid var(--color-background-accent)'
                        : '2px solid transparent',
                      padding: '6px 2px 8px',
                      fontSize: 13,
                      fontWeight: active ? 700 : 500,
                      color: active
                        ? 'var(--color-text-accent)'
                        : 'var(--color-text-tertiary)',
                    }}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Filtered Results */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {allArticles
                .filter((a) => {
                  if (state.tab === 'Drugs' && a.category !== 'Drug') return false;
                  if (state.tab === 'Guidelines' && a.category !== 'Guideline') return false;
                  if (state.tab === 'Articles' && a.category !== 'Article') return false;
                  const q = state.query.trim().toLowerCase();
                  if (!q) return true;
                  return (
                    a.title.toLowerCase().includes(q) ||
                    a.subtitle.toLowerCase().includes(q) ||
                    a.summary.toLowerCase().includes(q)
                  );
                })
                .map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() =>
                      onChangeState({ type: 'article', articleId: article.id })
                    }
                    style={{
                      textAlign: 'left',
                      padding: '12px 14px',
                      borderRadius: 8,
                      border: '1px solid var(--color-border-subtle)',
                      background: 'var(--color-background-primary)',
                      display: 'flex',
                      gap: 10,
                      alignItems: 'flex-start',
                    }}
                  >
                    <FileText
                      size={16}
                      color="var(--color-text-accent)"
                      style={{ marginTop: 2, flexShrink: 0 }}
                    />
                    <div>
                      <div
                        style={{
                          fontWeight: 700,
                          fontSize: 14,
                          color: 'var(--color-text-primary)',
                          marginBottom: 2,
                        }}
                      >
                        {article.title}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: 'var(--color-text-tertiary)',
                          marginBottom: 4,
                        }}
                      >
                        {article.subtitle}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: 'var(--color-text-secondary)',
                          lineHeight: 1.45,
                        }}
                      >
                        {article.summary.slice(0, 120)}...
                      </div>
                    </div>
                  </button>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Persistent Dark Slate Bottom Bar (#314554) */}
      <div
        style={{
          height: 54,
          backgroundColor: 'var(--color-background-contrast)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 18px',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, opacity: 0.9 }}>
          <BookOpen size={15} />
          <span>AMBOSS Knowledge Library · Split View</span>
        </div>
        <button
          type="button"
          onClick={() => onChangeState(null)}
          style={{
            background: 'rgba(255,255,255,0.12)',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 6,
            padding: '6px 14px',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.04em',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <X size={14} />
          <span>CLOSE</span>
        </button>
      </div>
    </aside>
  );
};
