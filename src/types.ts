export type GradeLevel = 'grade-1-2' | 'grade-3-4' | 'grade-5-6' | 'grade-7-8';

export interface GradeLevelInfo {
  id: GradeLevel;
  name: string;
  ageGroup: string;
  stageTitle: string;
  badge: string;
  icon: string;
  defaultFontSize: number;
  defaultLineHeight: number;
  defaultLetterSpacing: number;
  defaultSpeechRate: number;
  recommendedMaxWords: number;
  description: string;
}

export interface TrickyWord {
  word: string;
  syllables?: string;
  simpleDefinition: string;
  exampleSentence: string;
  synonym?: string;
  funTip?: string;
}

export interface ComprehensionQuestion {
  question: string;
  options: string[];
  correctOptionIndex: number;
  friendlyHint: string;
  explanation: string;
}

export interface ListeningCheckpoint {
  sentenceIndex: number;
  title: string;
  description: string;
  category: 'duygu-tonlama' | 'anahtar-olay' | 'onemli-kelime' | string;
  reflectionPrompt?: string;
}

export interface SimplifiedReadingData {
  title?: string;
  icon?: string;
  summary?: string;
  gradeLevel?: GradeLevel;
  teacherNote: string;
  simplifiedSentences: string[];
  trickyWords: TrickyWord[];
  comprehensionQuestion: ComprehensionQuestion;
  listeningCheckpoints?: ListeningCheckpoint[];
}

export type ThemeType = 'cream' | 'butter' | 'mint' | 'sky' | 'slate';
export type FontType = 'lexend' | 'comic' | 'atkinson' | 'sans';
export type ActiveAppMode = 'interactive' | 'silent' | 'audiobook' | 'creator' | 'games';

export interface ReadingPreferences {
  theme: ThemeType;
  fontFamily: FontType;
  fontSize: number; // in px: 18, 20, 22, 26, 30
  lineHeight: number; // 1.6, 1.8, 2.1, 2.4
  letterSpacing: number; // in px: 0, 1, 2, 3
  wordSpacing: number; // in px: 0, 2, 4, 8
  bionicEnabled: boolean;
  syllableHighlighting: boolean;
  readingRulerEnabled: boolean;
  readingRulerHeight: number; // 40px, 60px, 80px
  speechRate: number; // 0.7, 0.85, 1.0, 1.15
  focusMode: boolean; // highlights one sentence at a time
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface SampleStory {
  id: string;
  title: string;
  category: string;
  gradeLevel: GradeLevel;
  levelLabel: string;
  ageLabel: string;
  icon: string;
  summary: string;
  rawText: string;
  listeningCheckpoints?: ListeningCheckpoint[];
}
