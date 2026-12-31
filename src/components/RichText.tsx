import React from 'react';
import { parseLinkedText } from '../utils/formatters';
import type { UserHighlight } from '../types/qbank';

export const LinkedText: React.FC<{
  text: string;
  onOpenArticle: (articleId: string) => void;
}> = ({ text, onOpenArticle }) => {
  const tokens = parseLinkedText(text);
  return (
    <>
      {tokens.map((tok, i) =>
        tok.type === 'link' && tok.articleId ? (
          <span
            key={i}
            role="button"
            tabIndex={0}
            className="amboss-term-link"
            onClick={(e) => {
              e.stopPropagation();
              onOpenArticle(tok.articleId!);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenArticle(tok.articleId!);
              }
            }}
            title="Open in AMBOSS Split View"
          >
            {tok.value}
          </span>
        ) : (
          <React.Fragment key={i}>{renderInlineRichTokens(tok.value)}</React.Fragment>
        )
      )}
    </>
  );
};

/**
 * Renders **bold** spans and colored arrows (→, ➔, ↑, ↓, ▸) inline.
 */
function renderInlineRichTokens(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|→|➔|↑|↓)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong
          key={idx}
          style={{
            fontWeight: 800,
            color: 'var(--color-text-primary)',
          }}
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part === '→' || part === '➔') {
      return (
        <span
          key={idx}
          style={{
            color: 'var(--color-text-accent)',
            fontWeight: 800,
            margin: '0 2px',
          }}
        >
          {part}
        </span>
      );
    }
    if (part === '↑') {
      return (
        <span key={idx} style={{ color: '#0b8363', fontWeight: 800 }}>
          ↑
        </span>
      );
    }
    if (part === '↓') {
      return (
        <span key={idx} style={{ color: '#dd3637', fontWeight: 800 }}>
          ↓
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const CALLOUT_PREFIX_RE = /^(Note|Mnemonic|Mechanism|Clinical Clue|Remember|Key Point|Treatment|Diagnosis|Ref|Important)\s*:/i;

/**
 * Rich structured explanation renderer supporting **bold**, colored arrows,
 * callout badges, tight bullet points, and pipe-delimited tables.
 */
export const RichExplanation: React.FC<{
  text: string;
  onOpenArticle: (articleId: string) => void;
}> = ({ text, onOpenArticle }) => {
  const lines = text.split('\n');
  const blocks: Array<
    | { kind: 'table'; rows: string[][] }
    | { kind: 'line'; text: string }
  > = [];

  let i = 0;
  while (i < lines.length) {
    const ln = lines[i].trim();
    if (!ln) {
      i += 1;
      continue;
    }
    if (ln.startsWith('|') && ln.endsWith('|')) {
      const tableRows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const rowStr = lines[i].trim();
        // Skip markdown separator row | --- | --- |
        if (!/^\|[\s\-:|]+\|$/.test(rowStr)) {
          const cells = rowStr
            .slice(1, -1)
            .split('|')
            .map((c) => c.trim());
          tableRows.push(cells);
        }
        i += 1;
      }
      if (tableRows.length > 0) {
        blocks.push({ kind: 'table', rows: tableRows });
      }
    } else {
      blocks.push({ kind: 'line', text: ln });
      i += 1;
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      {blocks.map((blk, bIdx) => {
        if (blk.kind === 'table') {
          const [header, ...bodyRows] = blk.rows;
          return (
            <div
              key={bIdx}
              style={{
                overflowX: 'auto',
                margin: '6px 0',
                borderRadius: 6,
                border: '1px solid var(--color-border-subtle)',
              }}
            >
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: 12.5,
                  backgroundColor: 'var(--color-background-primary)',
                }}
              >
                <thead>
                  <tr style={{ backgroundColor: 'var(--color-background-accentSubtle)' }}>
                    {header.map((cell, cIdx) => (
                      <th
                        key={cIdx}
                        style={{
                          textAlign: 'left',
                          padding: '7px 10px',
                          fontWeight: 800,
                          color: 'var(--color-text-accent)',
                          borderBottom: '1px solid var(--color-border-accentSubtle)',
                        }}
                      >
                        <LinkedText text={cell} onOpenArticle={onOpenArticle} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bodyRows.map((r, rIdx) => (
                    <tr
                      key={rIdx}
                      style={{
                        backgroundColor:
                          rIdx % 2 === 1 ? 'var(--color-background-secondary)' : 'transparent',
                      }}
                    >
                      {r.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          style={{
                            padding: '6px 10px',
                            borderTop: '1px solid var(--color-border-subtle)',
                            color: 'var(--color-text-primary)',
                          }}
                        >
                          <LinkedText text={cell} onOpenArticle={onOpenArticle} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        const ln = blk.text;
        const isBullet = ln.startsWith('▸') || ln.startsWith('•') || ln.startsWith('- ');
        const cleanBullet = isBullet ? ln.replace(/^[▸•\-]\s*/, '') : ln;
        const calloutMatch = cleanBullet.match(CALLOUT_PREFIX_RE);

        if (isBullet) {
          return (
            <div
              key={bIdx}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 7,
                paddingLeft: 8,
                lineHeight: 1.5,
              }}
            >
              <span
                style={{
                  color: 'var(--color-text-accent)',
                  fontWeight: 900,
                  marginTop: 1,
                  flexShrink: 0,
                }}
              >
                ▸
              </span>
              <span>
                <LinkedText text={cleanBullet} onOpenArticle={onOpenArticle} />
              </span>
            </div>
          );
        }

        if (calloutMatch) {
          const badge = calloutMatch[1];
          const rest = cleanBullet.slice(calloutMatch[0].length).trim();
          return (
            <div
              key={bIdx}
              style={{
                backgroundColor: 'rgba(4, 122, 136, 0.07)',
                borderLeft: '3px solid var(--color-background-accent)',
                padding: '6px 10px',
                borderRadius: '0 6px 6px 0',
                lineHeight: 1.5,
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  fontSize: 11,
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  color: 'var(--color-text-accent)',
                  marginRight: 6,
                }}
              >
                {badge}:
              </span>
              <LinkedText text={rest} onOpenArticle={onOpenArticle} />
            </div>
          );
        }

        return (
          <p key={bIdx} style={{ margin: 0, lineHeight: 1.52 }}>
            <LinkedText text={ln} onOpenArticle={onOpenArticle} />
          </p>
        );
      })}
    </div>
  );
};

/**
 * Renders a stem paragraph with both Key Info phrase underlines and personal user highlights.
 */
export const StemParagraph: React.FC<{
  paragraph: string;
  keyInfoPhrases: string[];
  keyInfoActive: boolean;
  userHighlights: UserHighlight[];
}> = ({ paragraph, keyInfoPhrases, keyInfoActive, userHighlights }) => {
  interface Span {
    start: number;
    end: number;
    kind: 'keyinfo' | 'user';
    color?: UserHighlight['color'];
  }

  const spans: Span[] = [];

  if (keyInfoActive) {
    for (const phrase of keyInfoPhrases) {
      if (!phrase) continue;
      let idx = paragraph.indexOf(phrase);
      while (idx !== -1) {
        spans.push({ start: idx, end: idx + phrase.length, kind: 'keyinfo' });
        idx = paragraph.indexOf(phrase, idx + phrase.length);
      }
    }
  }

  for (const hl of userHighlights) {
    if (!hl.text) continue;
    let idx = paragraph.indexOf(hl.text);
    while (idx !== -1) {
      spans.push({ start: idx, end: idx + hl.text.length, kind: 'user', color: hl.color });
      idx = paragraph.indexOf(hl.text, idx + hl.text.length);
    }
  }

  if (spans.length === 0) {
    return <p style={{ margin: '0 0 14px 0' }}>{paragraph}</p>;
  }

  const boundaries = new Set<number>([0, paragraph.length]);
  for (const s of spans) {
    boundaries.add(s.start);
    boundaries.add(s.end);
  }
  const sortedPoints = Array.from(boundaries).sort((a, b) => a - b);

  const nodes: React.ReactNode[] = [];
  for (let i = 0; i < sortedPoints.length - 1; i++) {
    const start = sortedPoints[i];
    const end = sortedPoints[i + 1];
    const slice = paragraph.slice(start, end);
    if (!slice) continue;

    const activeSpans = spans.filter((s) => s.start <= start && s.end >= end);
    const hasKeyInfo = activeSpans.some((s) => s.kind === 'keyinfo');
    const userSpan = [...activeSpans].reverse().find((s) => s.kind === 'user');

    const classes: string[] = [];
    if (hasKeyInfo) classes.push('amboss-key-info amboss-key-info--active');
    if (userSpan?.color) classes.push(`amboss-user-hl-${userSpan.color}`);

    if (classes.length === 0) {
      nodes.push(<React.Fragment key={i}>{slice}</React.Fragment>);
    } else {
      nodes.push(
        <span key={i} className={classes.join(' ')}>
          {slice}
        </span>
      );
    }
  }

  return <p style={{ margin: '0 0 14px 0' }}>{nodes}</p>;
};
