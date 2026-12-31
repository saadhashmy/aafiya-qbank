import React, { useMemo, useState } from 'react';
import { Link2, Play, ArrowRight, Search } from 'lucide-react';
import type { Question } from '../types/qbank';
import { CONNECTED_TOPICS } from '../data/curriculumTaxonomy';

interface ConnectedTopicsViewProps {
  allQuestions: Question[];
  onStartTopicSession: (title: string, questions: Question[]) => void;
}

const STAGE_ORDER: Record<string, number> = {
  Anatomy: 1,
  Physiology: 1,
  Biochemistry: 1,
  Pathology: 2,
  Microbiology: 2,
  'Forensic Medicine': 3,
  'Community Medicine': 3,
  Pharmacology: 4,
  Medicine: 5,
  Pediatrics: 5,
  Psychiatry: 5,
  Dermatology: 5,
  Ophthalmology: 5,
  ENT: 5,
  Surgery: 6,
  Orthopedics: 6,
  'Obstetrics & Gynecology': 6,
  Radiology: 7,
  Anesthesia: 7,
};

export const ConnectedTopicsView: React.FC<ConnectedTopicsViewProps> = ({
  allQuestions,
  onStartTopicSession,
}) => {
  const [query, setQuery] = useState('');

  const computedTopics = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return CONNECTED_TOPICS.filter((ct) => {
      if (!qLower) return true;
      return (
        ct.title.toLowerCase().includes(qLower) ||
        ct.category.toLowerCase().includes(qLower) ||
        ct.summary.toLowerCase().includes(qLower) ||
        ct.links.some((l) => l.subject.toLowerCase().includes(qLower))
      );
    }).map((ct) => {
      const linkBuckets = ct.links.map((link) => {
        const matched = allQuestions.filter((q) => {
          if (q.discipline !== link.subject) return false;
          const optsText = q.options.map((o) => o.text).join(' ');
          const blob = `${q.topic} ${q.stem} ${optsText} ${q.keyLearningPoint}`.toLowerCase();
          return link.keywords.some((kw) => blob.includes(kw));
        });
        return { ...link, questions: matched };
      });

      // Deduplicate and order by Basic Science -> Path/Micro -> Pharma -> Clinical
      const seen = new Set<string>();
      const allMatched: Question[] = [];
      for (const b of linkBuckets) {
        for (const q of b.questions) {
          if (!seen.has(q.id)) {
            seen.add(q.id);
            allMatched.push(q);
          }
        }
      }
      allMatched.sort(
        (a, b) =>
          (STAGE_ORDER[a.discipline] ?? 5) - (STAGE_ORDER[b.discipline] ?? 5) ||
          a.difficulty - b.difficulty
      );

      return { ...ct, linkBuckets, allMatched };
    });
  }, [allQuestions, query]);

  return (
    <div
      style={{
        flex: 1,
        overflowY: 'auto',
        backgroundColor: 'var(--color-background-secondary)',
        padding: '22px 28px 48px',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 14,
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
              <Link2 size={14} />
              <span>Integrated Cross-Subject Knowledge Chains</span>
            </div>
            <h1 style={{ margin: 0, fontSize: 23, fontWeight: 900 }}>
              High-Yield Connected Topics
            </h1>
            <p style={{ margin: '4px 0 0 0', fontSize: 13, color: 'var(--color-text-tertiary)' }}>
              Master one disease or concept continuously across Anatomy, Physiology, Pathology,
              Microbiology, Pharmacology &amp; Clinical subjects.
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              backgroundColor: 'var(--color-background-primary)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 8,
              padding: '7px 12px',
            }}
          >
            <Search size={14} color="var(--color-text-tertiary)" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search TB, Tinea, STI, Malaria..."
              style={{
                border: 'none',
                background: 'transparent',
                color: 'var(--color-text-primary)',
                fontSize: 13,
                width: 210,
                outline: 'none',
              }}
            />
          </div>
        </div>

        {/* Connected Topic Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(440px, 100%), 1fr))',
            gap: 16,
          }}
        >
          {computedTopics.map((ct) => (
            <div
              key={ct.id}
              style={{
                backgroundColor: 'var(--color-background-primary)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: 10,
                padding: 18,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 10,
                    marginBottom: 8,
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: 'var(--color-text-accent)',
                        background: 'var(--color-background-accentSubtle)',
                        padding: '2px 8px',
                        borderRadius: 4,
                      }}
                    >
                      {ct.category}
                    </span>
                    <h3 style={{ margin: '6px 0 4px 0', fontSize: 16, fontWeight: 800 }}>
                      {ct.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    disabled={ct.allMatched.length === 0}
                    onClick={() =>
                      onStartTopicSession(
                        `${ct.title} (${ct.allMatched.length} Qs)`,
                        ct.allMatched
                      )
                    }
                    style={{
                      background:
                        ct.allMatched.length > 0
                          ? 'var(--color-background-cta)'
                          : 'var(--color-background-placeholder)',
                      color: '#fff',
                      border: 'none',
                      borderRadius: 6,
                      padding: '6px 12px',
                      fontSize: 12,
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      flexShrink: 0,
                    }}
                  >
                    <Play size={12} />
                    <span>Solve Chain ({ct.allMatched.length})</span>
                  </button>
                </div>

                <p
                  style={{
                    margin: '0 0 12px 0',
                    fontSize: 13,
                    lineHeight: 1.5,
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {ct.summary}
                </p>

                {/* Cross-Subject Chain Steps */}
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
                  {ct.linkBuckets.map((b, idx) => (
                    <React.Fragment key={b.subject}>
                      <button
                        type="button"
                        disabled={b.questions.length === 0}
                        onClick={() =>
                          onStartTopicSession(
                            `${ct.title} · ${b.subject} (${b.questions.length} Qs)`,
                            b.questions
                          )
                        }
                        title={b.angle}
                        style={{
                          textAlign: 'left',
                          padding: '6px 10px',
                          borderRadius: 6,
                          border: '1px solid var(--color-border-subtle)',
                          background:
                            b.questions.length > 0
                              ? 'var(--color-background-secondary)'
                              : 'transparent',
                          opacity: b.questions.length > 0 ? 1 : 0.55,
                        }}
                      >
                        <div
                          style={{
                            fontSize: 12,
                            fontWeight: 700,
                            color: 'var(--color-text-primary)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                          }}
                        >
                          <span>{b.subject}</span>
                          <span
                            style={{
                              fontSize: 10.5,
                              color: 'var(--color-text-accent)',
                            }}
                          >
                            {b.questions.length}
                          </span>
                        </div>
                        <div style={{ fontSize: 10.5, color: 'var(--color-text-tertiary)' }}>
                          {b.angle}
                        </div>
                      </button>
                      {idx < ct.linkBuckets.length - 1 && (
                        <ArrowRight size={13} color="var(--color-text-quaternary)" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
