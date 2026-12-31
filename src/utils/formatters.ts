import type { Question, QuestionAttempt, QuestionStatus } from '../types/qbank';

export function formatSessionHoursMinutes(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  return `${hours}h ${String(mins).padStart(2, '0')}m`;
}

export function formatMinSec(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getQuestionStatus(
  attempt: QuestionAttempt | undefined,
  question: Question
): QuestionStatus {
  if (!attempt || (attempt.selectedOptionIds.length === 0 && !attempt.answerRevealed)) {
    return 'unanswered';
  }
  const correctOpt = question.options.find((o) => o.isCorrect);
  if (!correctOpt) return 'unanswered';

  const firstChoice = attempt.selectedOptionIds[0];
  const hasPickedCorrect = attempt.selectedOptionIds.includes(correctOpt.id);

  if (firstChoice === correctOpt.id) {
    return attempt.hintUsed ? 'correct_hint' : 'correct';
  }
  if (attempt.answerRevealed || hasPickedCorrect) {
    return 'incorrect_revealed';
  }
  return 'incorrect_first';
}

export interface TextToken {
  type: 'text' | 'link';
  value: string;
  articleId?: string;
}

export function parseLinkedText(input: string): TextToken[] {
  const tokens: TextToken[] = [];
  const regex = /\[\[([a-zA-Z0-9_-]+)\|([^\]]+)\]\]/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: input.slice(lastIndex, match.index) });
    }
    tokens.push({
      type: 'link',
      articleId: match[1],
      value: match[2],
    });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', value: input.slice(lastIndex) });
  }

  return tokens;
}
