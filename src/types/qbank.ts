export type ThemeMode = 'light' | 'dark' | 'system';
export type UnitSystem = 'SI' | 'US' | 'Both';
export type SessionMode = 'study' | 'exam';
export type HighlightColor = 'yellow' | 'blue' | 'green' | 'pink';

export interface UserProfile {
  nickname: string;
  email: string;
  password?: string;
  role: string;
}

export interface AnswerOption {
  id: string; // 'A', 'B', 'C', 'D', 'E'
  text: string;
  isCorrect: boolean;
  peerPercentage: number;
  explanation: string; // Supports [[ArticleId|Display Term]] inline links
}

export interface QuestionMedia {
  id: string;
  title: string;
  caption: string;
  type: 'ecg' | 'cxr' | 'nephron' | 'eeg' | 'ct';
  overlayLabels: Array<{
    x: number; // percentage 0-100
    y: number; // percentage 0-100
    label: string;
    detail: string;
  }>;
}

export interface Question {
  id: string;
  system: string;
  discipline: string;
  topic: string;
  pyqTag?: string;
  difficulty: 1 | 2 | 3 | 4 | 5; // 1-5 hammers
  stem: string; // Paragraphs separated by \n\n
  keyInfoPhrases: string[]; // Exact substrings in stem highlighted by Key Info
  attendingTip: string; // Supports [[ArticleId|Display Term]]
  options: AnswerOption[];
  keyLearningPoint: string; // Supports [[ArticleId|Display Term]]
  linkedArticleIds: string[];
  media?: QuestionMedia;
  imageUrls?: string[];
  explanationImageUrls?: string[];
}

export type QuestionStatus =
  | 'unanswered'
  | 'correct'
  | 'correct_hint'
  | 'incorrect_first'
  | 'incorrect_revealed';

export interface UserHighlight {
  id: string;
  text: string;
  color: HighlightColor;
}

export interface QuestionAttempt {
  questionId: string;
  selectedOptionIds: string[]; // ordered history of selections in study mode
  examSelectedOptionId: string | null; // single active choice in exam mode
  examMarkedForReview: boolean;
  examVisited: boolean;
  struckOptionIds: string[];
  hintUsed: boolean;
  keyInfoActive: boolean;
  marked: boolean;
  notes: string;
  highlights: UserHighlight[];
  timeSpentSeconds: number;
  showAllExplanations: boolean;
  answerRevealed: boolean;
}

export interface LibraryArticleSection {
  id: string;
  title: string;
  content: string;
}

export interface LibraryArticle {
  id: string;
  title: string;
  subtitle: string;
  category: 'Article' | 'Drug' | 'Guideline';
  lastEdited: string;
  summary: string;
  sections: LibraryArticleSection[];
  references: string[];
}

export interface LabValueItem {
  id: string;
  name: string;
  category: 'Serum & Plasma' | 'Hematology & Coagulation' | 'Urine' | 'CSF & ABG';
  siRange: string;
  usRange: string;
  note?: string;
}

export type SplitViewState =
  | null
  | { type: 'search'; query: string; tab: 'Overview' | 'Articles' | 'Drugs' | 'Media' | 'Guidelines' }
  | { type: 'article'; articleId: string };
