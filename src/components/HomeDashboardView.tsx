import React, { useMemo, useState } from 'react';
import {
  Flame,
  Play,
  Layers,
  Search,
  X,
  PlusCircle,
  Link2,
  Check,
  ArrowLeft,
  ChevronRight,
} from 'lucide-react';
import type { Question, QuestionAttempt } from '../types/qbank';
import {
  CONNECTED_TOPICS,
  FIRST_AID_SYSTEMS,
  SUBJECT_TAXONOMY,
} from '../data/curriculumTaxonomy';
import { getQuestionStatus } from '../utils/formatters';

interface HomeDashboardViewProps {
  allQuestions: Question[];
  attempts: Record<string, QuestionAttempt>;
  onStartTopicSession: (title: string, questions: Question[]) => void;
  onOpenCustomSession: () => void;
  onOpenConnectedTopics: () => void;
}

interface SubtopicCell {
  coreTopic: string;
  subtopic: string;
  questions: Question[];
  neetCount: number;
  iniCount: number;
  completedCount: number;
  isCompleted: boolean;
  connectedConditions: Array<{ id: string; title: string; questions: Question[] }>;
  connectedSystems: string[];
}

interface CoreRow {
  coreTopic: string;
  cells: SubtopicCell[];
}

interface GroupBucket {
  name: string;
  section?: 'General Principles' | 'Organ Systems';
  description?: string;
  questions: Question[];
  rows: CoreRow[];
  totalSubtopics: number;
  populatedSubtopics: number;
  completedSubtopics: number;
}

function getHeatColor(count: number, maxCount: number): string {
  if (count <= 0) return 'var(--color-background-secondary-hover)';
  const ratio = count / Math.max(1, maxCount);
  if (ratio >= 0.7) return '#054f57';
  if (ratio >= 0.45) return '#047a88';
  if (ratio >= 0.25) return '#0aa6b8';
  if (ratio >= 0.1) return '#85d3dc';
  return '#cdeef2';
}

export const HomeDashboardView: React.FC<HomeDashboardViewProps> = ({
  allQuestions,
  attempts,
  onStartTopicSession,
  onOpenCustomSession,
  onOpenConnectedTopics,
}) => {
  const [groupBy, setGroupBy] = useState<'subject' | 'system'>('subject');
  const [searchQuery, setSearchQuery] = useState('');
  const [examFilter, setExamFilter] = useState<'ALL' | 'NEET PG' | 'INI'>('ALL');
  const [expandedGroupName, setExpandedGroupName] = useState<string | null>(null);
  const [hoveredCell, setHoveredCell] = useState<{
    group: string;
    cell: SubtopicCell;
  } | null>(null);
  const [emptyCellModal, setEmptyCellModal] = useState<{
    group: string;
    cell: SubtopicCell;
  } | null>(null);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allQuestions.filter((item) => {
      if (examFilter !== 'ALL') {
        const tag = (item.pyqTag || '').toUpperCase();
        if (examFilter === 'INI') {
          if (!tag.includes('INI') && !tag.includes('AIIMS')) return false;
        } else if (!tag.includes(examFilter)) {
          return false;
        }
      }
      if (q) {
        return (
          item.discipline.toLowerCase().includes(q) ||
          item.system.toLowerCase().includes(q) ||
          item.topic.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allQuestions, examFilter, searchQuery]);

  const buildCellMeta = (
    coreTopic: string,
    subtopic: string,
    qs: Question[]
  ): SubtopicCell => {
    let neetCount = 0;
    let iniCount = 0;
    let completedCount = 0;
    const sysSet = new Set<string>();

    for (const item of qs) {
      const tag = (item.pyqTag || '').toUpperCase();
      if (tag.includes('NEET')) neetCount += 1;
      else if (tag.includes('INI') || tag.includes('AIIMS')) iniCount += 1;
      sysSet.add(item.system);
      const st = getQuestionStatus(attempts[item.id], item);
      if (st !== 'unanswered') completedCount += 1;
    }

    const isCompleted = qs.length > 0 && completedCount === qs.length;

    // Find connected conditions for this subtopic
    const subLower = subtopic.toLowerCase();
    const connectedConditions: Array<{ id: string; title: string; questions: Question[] }> = [];
    for (const ct of CONNECTED_TOPICS) {
      const matchesSub = ct.links.some((l) =>
        l.keywords.some((kw) => subLower.includes(kw) || kw.includes(subLower.split(' ')[0]))
      );
      if (matchesSub) {
        const matchedQs = allQuestions.filter((q) => {
          const blob = `${q.topic} ${q.stem} ${q.keyLearningPoint}`.toLowerCase();
          return ct.links.some(
            (l) => l.subject === q.discipline && l.keywords.some((kw) => blob.includes(kw))
          );
        });
        connectedConditions.push({
          id: ct.id,
          title: ct.title.split('—')[0].trim(),
          questions: matchedQs,
        });
      }
    }

    return {
      coreTopic,
      subtopic,
      questions: qs,
      neetCount,
      iniCount,
      completedCount,
      isCompleted,
      connectedConditions: connectedConditions.slice(0, 3),
      connectedSystems: Array.from(sysSet).slice(0, 3),
    };
  };

  const { groups, globalMaxCellCount } = useMemo(() => {
    let maxT = 1;
    const built: GroupBucket[] = [];
    const qFilter = searchQuery.trim().toLowerCase();

    if (groupBy === 'subject') {
      const bySubjTopic = new Map<string, Map<string, Question[]>>();
      for (const q of filteredQuestions) {
        if (!bySubjTopic.has(q.discipline)) bySubjTopic.set(q.discipline, new Map());
        const tMap = bySubjTopic.get(q.discipline)!;
        if (!tMap.has(q.topic)) tMap.set(q.topic, []);
        tMap.get(q.topic)!.push(q);
      }

      for (const [subjName, coreGroups] of Object.entries(SUBJECT_TAXONOMY)) {
        const tMap = bySubjTopic.get(subjName) ?? new Map<string, Question[]>();
        const subjQs: Question[] = [];
        const rows: CoreRow[] = [];
        let totalSubtopics = 0;
        let populatedSubtopics = 0;
        let completedSubtopics = 0;

        for (const cg of coreGroups) {
          const cells: SubtopicCell[] = [];
          for (const sub of cg.subtopics) {
            if (
              qFilter &&
              !subjName.toLowerCase().includes(qFilter) &&
              !cg.coreTopic.toLowerCase().includes(qFilter) &&
              !sub.toLowerCase().includes(qFilter)
            ) {
              continue;
            }
            const qs = tMap.get(sub) ?? [];
            totalSubtopics += 1;
            if (qs.length > 0) populatedSubtopics += 1;
            if (qs.length > maxT) maxT = qs.length;
            subjQs.push(...qs);

            const cell = buildCellMeta(cg.coreTopic, sub, qs);
            if (cell.isCompleted) completedSubtopics += 1;
            cells.push(cell);
          }
          if (cells.length > 0) {
            rows.push({ coreTopic: cg.coreTopic, cells });
          }
        }

        if (rows.length > 0) {
          built.push({
            name: subjName,
            questions: subjQs,
            rows,
            totalSubtopics,
            populatedSubtopics,
            completedSubtopics,
          });
        }
      }
      built.sort((a, b) => b.questions.length - a.questions.length);
    } else {
      const sysMap = new Map<string, Map<string, Question[]>>();
      for (const q of filteredQuestions) {
        if (!sysMap.has(q.system)) sysMap.set(q.system, new Map());
        const tMap = sysMap.get(q.system)!;
        if (!tMap.has(q.topic)) tMap.set(q.topic, []);
        tMap.get(q.topic)!.push(q);
      }

      for (const sysDef of FIRST_AID_SYSTEMS) {
        if (
          qFilter &&
          !sysDef.name.toLowerCase().includes(qFilter) &&
          !sysDef.description.toLowerCase().includes(qFilter)
        ) {
          const tMapCheck = sysMap.get(sysDef.name);
          if (!tMapCheck || tMapCheck.size === 0) continue;
        }
        const tMap = sysMap.get(sysDef.name) ?? new Map<string, Question[]>();
        const sysQs: Question[] = [];
        const cells: SubtopicCell[] = [];
        let completedSubtopics = 0;

        for (const [topic, qs] of tMap.entries()) {
          if (qs.length > maxT) maxT = qs.length;
          sysQs.push(...qs);
          const cell = buildCellMeta(sysDef.section, topic, qs);
          if (cell.isCompleted) completedSubtopics += 1;
          cells.push(cell);
        }
        cells.sort((a, b) => b.questions.length - a.questions.length);

        const basicCells = cells.filter((c) =>
          c.questions.some((q) => ['Anatomy', 'Physiology', 'Biochemistry'].includes(q.discipline))
        );
        const pathMicroCells = cells.filter(
          (c) =>
            !basicCells.includes(c) &&
            c.questions.some((q) => ['Pathology', 'Microbiology'].includes(q.discipline))
        );
        const clinicalCells = cells.filter(
          (c) => !basicCells.includes(c) && !pathMicroCells.includes(c)
        );

        const rows: CoreRow[] = [];
        if (basicCells.length > 0) rows.push({ coreTopic: 'Basic Science', cells: basicCells });
        if (pathMicroCells.length > 0)
          rows.push({ coreTopic: 'Path & Micro', cells: pathMicroCells });
        if (clinicalCells.length > 0)
          rows.push({ coreTopic: 'Clinical & Drugs', cells: clinicalCells });
        if (rows.length === 0) rows.push({ coreTopic: 'Subtopics', cells: [] });

        built.push({
          name: sysDef.name,
          section: sysDef.section,
          description: sysDef.description,
          questions: sysQs,
          rows,
          totalSubtopics: cells.length,
          populatedSubtopics: cells.length,
          completedSubtopics,
        });
      }
    }

    return { groups: built, globalMaxCellCount: maxT };
  }, [filteredQuestions, groupBy, searchQuery, attempts]);

  const expandedGroup = expandedGroupName
    ? groups.find((g) => g.name === expandedGroupName) ?? null
    : null;

  // Full-Page Expanded Subject / System View
  if (expandedGroup) {
    return (
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          backgroundColor: 'var(--color-background-secondary)',
          padding: '22px 28px 48px',
        }}
      >
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 18,
            }}
          >
            <div>
              <button
                type="button"
                onClick={() => setExpandedGroupName(null)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--color-text-accent)',
                  fontSize: 13,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: 0,
                  marginBottom: 6,
                }}
              >
                <ArrowLeft size={15} />
                <span>
                  Back to all {groupBy === 'subject' ? '19 Subjects' : 'First Aid Systems'}
                </span>
              </button>
              <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>
                {expandedGroup.name}
              </h1>
              <div style={{ fontSize: 13, color: 'var(--color-text-tertiary)', marginTop: 3 }}>
                {expandedGroup.questions.length} Questions · {expandedGroup.populatedSubtopics}/
                {expandedGroup.totalSubtopics} Subtopics Active ·{' '}
                {expandedGroup.completedSubtopics} Completed
              </div>
            </div>

            <button
              type="button"
              disabled={expandedGroup.questions.length === 0}
              onClick={() =>
                onStartTopicSession(
                  `${expandedGroup.name} · Knowledge-Linked (${expandedGroup.questions.length} Qs)`,
                  expandedGroup.questions
                )
              }
              style={{
                background: 'var(--color-background-cta)',
                color: '#fff',
                border: 'none',
                borderRadius: 8,
                padding: '9px 18px',
                fontSize: 13,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Play size={14} />
              <span>Practice All ({expandedGroup.questions.length} Qs)</span>
            </button>
          </div>

          {/* Core Topics & Subtopics List with Heatmap & Connections */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {expandedGroup.rows.map((row) => (
              <div
                key={row.coreTopic}
                style={{
                  backgroundColor: 'var(--color-background-primary)',
                  border: '1px solid var(--color-border-subtle)',
                  borderRadius: 10,
                  padding: 18,
                }}
              >
                <h2
                  style={{
                    margin: '0 0 12px 0',
                    fontSize: 15,
                    fontWeight: 800,
                    color: 'var(--color-text-primary)',
                    borderBottom: '1px solid var(--color-border-subtle)',
                    paddingBottom: 8,
                  }}
                >
                  {row.coreTopic}
                </h2>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
                    gap: 10,
                  }}
                >
                  {row.cells.map((cell) => {
                    const bg = getHeatColor(cell.questions.length, globalMaxCellCount);
                    return (
                      <div
                        key={cell.subtopic}
                        style={{
                          border: '1px solid var(--color-border-subtle)',
                          borderRadius: 8,
                          padding: 12,
                          backgroundColor: 'var(--color-background-secondary)',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <div
                          onClick={() => {
                            if (cell.questions.length > 0) {
                              onStartTopicSession(
                                `${expandedGroup.name} · ${cell.subtopic} (${cell.questions.length} Qs)`,
                                cell.questions
                              );
                            } else {
                              setEmptyCellModal({ group: expandedGroup.name, cell });
                            }
                          }}
                          style={{ cursor: 'pointer' }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 8,
                              marginBottom: 4,
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <span
                                style={{
                                  width: 14,
                                  height: 14,
                                  borderRadius: 3,
                                  backgroundColor: bg,
                                  border: '1px solid rgba(0,0,0,0.08)',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  flexShrink: 0,
                                }}
                              >
                                {cell.isCompleted && (
                                  <Check size={10} strokeWidth={3.5} color="#ffffff" />
                                )}
                              </span>
                              <span style={{ fontWeight: 700, fontSize: 13.5 }}>
                                {cell.subtopic}
                              </span>
                            </div>

                            <span
                              style={{
                                fontSize: 12,
                                fontWeight: 700,
                                color:
                                  cell.questions.length > 0
                                    ? 'var(--color-text-accent)'
                                    : 'var(--color-text-quaternary)',
                              }}
                            >
                              {cell.questions.length} Qs
                            </span>
                          </div>

                          <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>
                            NEET PG: {cell.neetCount} · INI: {cell.iniCount}
                            {cell.completedCount > 0 &&
                              ` · Solved ${cell.completedCount}/${cell.questions.length}`}
                          </div>
                        </div>

                        {/* Connected Systems & Conditions */}
                        {(cell.connectedSystems.length > 0 ||
                          cell.connectedConditions.length > 0) && (
                          <div
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: 5,
                              paddingTop: 6,
                              borderTop: '1px solid var(--color-border-subtle)',
                            }}
                          >
                            {cell.connectedSystems.map((sys) => (
                              <span
                                key={sys}
                                style={{
                                  fontSize: 10.5,
                                  padding: '2px 7px',
                                  borderRadius: 10,
                                  background: 'var(--color-background-primary)',
                                  border: '1px solid var(--color-border-subtle)',
                                  color: 'var(--color-text-secondary)',
                                }}
                              >
                                {sys}
                              </span>
                            ))}
                            {cell.connectedConditions.map((cond) => (
                              <button
                                key={cond.id}
                                type="button"
                                onClick={() =>
                                  cond.questions.length > 0 &&
                                  onStartTopicSession(
                                    `${cond.title} (${cond.questions.length} Qs)`,
                                    cond.questions
                                  )
                                }
                                style={{
                                  fontSize: 10.5,
                                  fontWeight: 700,
                                  padding: '2px 7px',
                                  borderRadius: 10,
                                  background: 'var(--color-background-accentSubtle)',
                                  border: '1px solid var(--color-border-accentSubtle)',
                                  color: 'var(--color-text-accent)',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: 3,
                                }}
                              >
                                <Link2 size={9} />
                                <span>{cond.title}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const renderGroupCard = (grp: GroupBucket) => (
    <div
      key={grp.name}
      style={{
        backgroundColor: 'var(--color-background-primary)',
        border: '1px solid var(--color-border-subtle)',
        borderRadius: 10,
        padding: 13,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 8,
            marginBottom: 9,
          }}
        >
          <button
            type="button"
            onClick={() => setExpandedGroupName(grp.name)}
            style={{
              background: 'transparent',
              border: 'none',
              padding: 0,
              textAlign: 'left',
              color: 'var(--color-text-primary)',
            }}
            title={`Expand ${grp.name} topics & subtopics`}
          >
            <h3
              style={{
                margin: 0,
                fontSize: 14.5,
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <span>{grp.name}</span>
              <ChevronRight size={14} color="var(--color-text-accent)" />
            </h3>
            <div style={{ fontSize: 11.5, color: 'var(--color-text-tertiary)', marginTop: 2 }}>
              {grp.questions.length} Qs · {grp.populatedSubtopics}/{grp.totalSubtopics} topics
              {grp.completedSubtopics > 0 && ` · ${grp.completedSubtopics} ✓`}
            </div>
          </button>

          <button
            type="button"
            disabled={grp.questions.length === 0}
            onClick={() =>
              onStartTopicSession(
                `${grp.name} · Knowledge-Linked (${grp.questions.length} Qs)`,
                grp.questions
              )
            }
            style={{
              background: 'var(--color-background-accentSubtle)',
              color: 'var(--color-text-accent)',
              border: '1px solid var(--color-border-accentSubtle)',
              borderRadius: 6,
              padding: '4px 9px',
              fontSize: 11,
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              flexShrink: 0,
            }}
          >
            <Play size={10} />
            <span>Practice All</span>
          </button>
        </div>

        {/* Compact 2D Heatmap Matrix */}
        <div
          style={{
            backgroundColor: 'var(--color-background-secondary)',
            borderRadius: 8,
            padding: '8px 10px',
            display: 'flex',
            flexDirection: 'column',
            gap: 5,
          }}
        >
          {grp.rows.map((row) => (
            <div key={row.coreTopic} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  width: 108,
                  flexShrink: 0,
                  fontSize: 10.5,
                  fontWeight: 600,
                  color: 'var(--color-text-tertiary)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
                title={row.coreTopic}
              >
                {row.coreTopic}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3.5, flex: 1 }}>
                {row.cells.length === 0 ? (
                  <span style={{ fontSize: 10.5, color: 'var(--color-text-quaternary)' }}>
                    No matching topics
                  </span>
                ) : (
                  row.cells.map((cell) => {
                    const bg = cell.isCompleted
                      ? '#0b8363'
                      : getHeatColor(cell.questions.length, globalMaxCellCount);
                    return (
                      <button
                        key={cell.subtopic}
                        type="button"
                        onMouseEnter={() => setHoveredCell({ group: grp.name, cell })}
                        onMouseLeave={() => setHoveredCell(null)}
                        onClick={() => {
                          if (cell.questions.length > 0) {
                            onStartTopicSession(
                              `${grp.name} · ${cell.subtopic} (${cell.questions.length} Qs)`,
                              cell.questions
                            );
                          } else {
                            setEmptyCellModal({ group: grp.name, cell });
                          }
                        }}
                        title={`${cell.subtopic}: ${cell.questions.length} Qs${cell.isCompleted ? ' (Completed ✓)' : ''}`}
                        style={{
                          width: 14,
                          height: 14,
                          borderRadius: 3,
                          border: '1px solid rgba(0,0,0,0.08)',
                          backgroundColor: bg,
                          padding: 0,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {cell.isCompleted && (
                          <Check size={9} strokeWidth={3.5} color="#ffffff" />
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const generalPrinciplesGroups = groups.filter((g) => g.section === 'General Principles');
  const organSystemGroups = groups.filter((g) => g.section === 'Organ Systems');

  return (
    <div
      style={{
        flex: 1,
        overflowY: 'auto',
        backgroundColor: 'var(--color-background-secondary)',
        padding: '20px 26px 48px',
      }}
    >
      <div style={{ maxWidth: 1360, margin: '0 auto' }}>
        {/* Header Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 14,
            marginBottom: 14,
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
              <Flame size={14} />
              <span>Knowledge-Linked PYQ Heatmap</span>
            </div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 900 }}>
              {filteredQuestions.length.toLocaleString()} Questions ·{' '}
              {groupBy === 'subject'
                ? `${groups.length} MBBS Subjects`
                : 'First Aid Systems Arrangement'}
            </h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                backgroundColor: 'var(--color-background-primary)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: 8,
                padding: '6px 10px',
              }}
            >
              <Search size={14} color="var(--color-text-tertiary)" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter subject or subtopic..."
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--color-text-primary)',
                  fontSize: 13,
                  width: 175,
                  outline: 'none',
                }}
              />
            </div>

            <div
              style={{
                display: 'inline-flex',
                background: 'var(--color-background-primary)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: 8,
                padding: 3,
              }}
            >
              {(
                [
                  { id: 'subject', label: 'Subjects (19)' },
                  { id: 'system', label: 'First Aid Systems' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setGroupBy(tab.id);
                    setExpandedGroupName(null);
                  }}
                  style={{
                    border: 'none',
                    borderRadius: 6,
                    padding: '6px 12px',
                    fontSize: 12,
                    fontWeight: 700,
                    background:
                      groupBy === tab.id ? 'var(--color-background-accent)' : 'transparent',
                    color: groupBy === tab.id ? '#fff' : 'var(--color-text-secondary)',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenConnectedTopics}
              style={{
                background: 'var(--color-background-accentSubtle)',
                color: 'var(--color-text-accent)',
                border: '1px solid var(--color-border-accentSubtle)',
                borderRadius: 8,
                padding: '7px 13px',
                fontSize: 12,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Link2 size={14} />
              <span>Connected Topics</span>
            </button>

            <button
              type="button"
              onClick={onOpenCustomSession}
              style={{
                background: 'var(--color-background-cta)',
                color: '#fff',
                border: 'none',
                borderRadius: 8,
                padding: '8px 14px',
                fontSize: 12,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Layers size={14} />
              <span>Custom Session</span>
            </button>
          </div>
        </div>

        {/* Exam Filter + Live Hover Bar + Legend */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            backgroundColor: 'var(--color-background-primary)',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: 10,
            padding: '10px 16px',
            marginBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-text-tertiary)' }}>
              PYQ Exam:
            </span>
            {(
              [
                { id: 'ALL', label: 'All Exams' },
                { id: 'NEET PG', label: 'NEET PG' },
                { id: 'INI', label: 'INI' },
              ] as const
            ).map((ex) => {
              const active = examFilter === ex.id;
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setExamFilter(ex.id)}
                  style={{
                    border: '1px solid',
                    borderColor: active
                      ? 'var(--color-background-accent)'
                      : 'var(--color-border-subtle)',
                    background: active
                      ? 'var(--color-background-accentSubtle)'
                      : 'var(--color-background-primary)',
                    color: active ? 'var(--color-text-accent)' : 'var(--color-text-secondary)',
                    borderRadius: 14,
                    padding: '3px 11px',
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {ex.label}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            {hoveredCell ? (
              <div style={{ fontSize: 12, color: 'var(--color-text-primary)' }}>
                <span style={{ color: 'var(--color-text-tertiary)' }}>
                  {hoveredCell.group} › {hoveredCell.cell.coreTopic} ›{' '}
                </span>
                <strong>{hoveredCell.cell.subtopic}</strong> —{' '}
                {hoveredCell.cell.questions.length > 0 ? (
                  <>
                    <strong style={{ color: 'var(--color-text-accent)' }}>
                      {hoveredCell.cell.questions.length} Qs
                    </strong>{' '}
                    <span style={{ color: 'var(--color-text-tertiary)' }}>
                      (NEET PG: {hoveredCell.cell.neetCount} · INI: {hoveredCell.cell.iniCount})
                    </span>
                  </>
                ) : (
                  <span style={{ color: 'var(--color-text-tertiary)' }}>
                    0 Qs (Click to inspect topic &amp; add questions)
                  </span>
                )}
              </div>
            ) : (
              <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>
                Click any subject/system title to expand full topic list · ✓ = Completed
              </span>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11 }}>
              <span style={{ color: 'var(--color-text-tertiary)', marginRight: 3 }}>Less</span>
              {[
                'var(--color-background-secondary-hover)',
                '#cdeef2',
                '#85d3dc',
                '#0aa6b8',
                '#047a88',
                '#054f57',
              ].map((col, idx) => (
                <span
                  key={idx}
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: 2.5,
                    backgroundColor: col,
                    border: '1px solid rgba(0,0,0,0.06)',
                    display: 'inline-block',
                  }}
                />
              ))}
              <span style={{ color: 'var(--color-text-tertiary)', marginLeft: 3 }}>More</span>
            </div>
          </div>
        </div>

        {/* Grid Content */}
        {groupBy === 'subject' ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
              gap: 14,
            }}
          >
            {groups.map(renderGroupCard)}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div>
              <h2
                style={{
                  margin: '0 0 10px 0',
                  fontSize: 15,
                  fontWeight: 800,
                  color: 'var(--color-text-secondary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                General Principles (First Aid Section II)
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
                  gap: 14,
                }}
              >
                {generalPrinciplesGroups.map(renderGroupCard)}
              </div>
            </div>

            <div>
              <h2
                style={{
                  margin: '0 0 10px 0',
                  fontSize: 15,
                  fontWeight: 800,
                  color: 'var(--color-text-secondary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                Organ Systems (First Aid Section III)
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
                  gap: 14,
                }}
              >
                {organSystemGroups.map(renderGroupCard)}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Empty Subtopic Modal */}
      {emptyCellModal && (
        <div
          role="dialog"
          aria-label="Subtopic Details"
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
              width: 'min(440px, 95vw)',
              backgroundColor: 'var(--color-background-elevated)',
              borderRadius: 10,
              boxShadow: 'var(--shadow-elevated)',
              padding: 20,
            }}
          >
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
                {emptyCellModal.group} › {emptyCellModal.cell.coreTopic}
              </span>
              <button
                type="button"
                onClick={() => setEmptyCellModal(null)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--color-text-tertiary)',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <h3 style={{ margin: '0 0 8px 0', fontSize: 18, fontWeight: 900 }}>
              {emptyCellModal.cell.subtopic}
            </h3>
            <p
              style={{
                margin: '0 0 16px 0',
                fontSize: 13,
                lineHeight: 1.55,
                color: 'var(--color-text-secondary)',
              }}
            >
              This MBBS syllabus subtopic currently has <strong>0 PYQs</strong> in the current
              filter. You can add custom questions to this subtopic anytime via JSON import.
            </p>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                type="button"
                onClick={() => setEmptyCellModal(null)}
                style={{
                  background: 'transparent',
                  border: '1px solid var(--color-border-subtle)',
                  color: 'var(--color-text-secondary)',
                  borderRadius: 6,
                  padding: '7px 14px',
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmptyCellModal(null);
                  onOpenCustomSession();
                }}
                style={{
                  background: 'var(--color-background-cta)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 6,
                  padding: '7px 14px',
                  fontSize: 12,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <PlusCircle size={14} />
                <span>Add Questions (JSON)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
