export type MoralCategory = 'kejujuran' | 'kasih-sayang' | 'sedekah' | 'amanah' | 'syukur';

export type FontSizeOption = 'normal' | 'large' | 'extra-large';

export interface QuizOption {
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface ChapterQuiz {
  question: string;
  options: QuizOption[];
}

export interface Chapter {
  id: string;
  chapterNumber: number;
  title: string;
  paragraphs: string[];
  audioNarrationSummary: string;
  moralTakeaway: string;
  tadabburReflection: string;
  kindnessMission: string;
  quiz: ChapterQuiz;
  quickQuestions: string[];
}

export interface Story {
  id: string;
  title: string;
  subtitle: string;
  category: MoralCategory;
  categoryLabel: string;
  themeColor: string;
  accentBg: string;
  iconName: string;
  estimatedMinutes: number;
  targetAge: string;
  summary: string;
  coverBadge: string;
  chapters: Chapter[];
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  isUnlocked: boolean;
  unlockedAt?: string;
}

export interface TadabburJournalEntry {
  id: string;
  timestamp: string;
  storyId: string;
  storyTitle: string;
  chapterTitle: string;
  question: string;
  ustadzAnswer: string;
  kindnessMission: string;
  isMissionCompleted: boolean;
}

export interface UserProfile {
  name: string;
  grade: string;
  avatar: string;
  stars: number;
  readingStreak: number;
  lastReadDate?: string;
  completedStories: string[];
  completedChapters: string[];
  fontSize: FontSizeOption;
  autoSpeechNarration: boolean;
}
