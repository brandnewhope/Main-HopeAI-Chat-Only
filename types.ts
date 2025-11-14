import { DevotionalProgress } from './data/devotionals';

export type ConnectionState = 'IDLE' | 'CONNECTING' | 'CONNECTED' | 'ERROR' | 'CLOSING';

export interface TranscriptEntry {
  id: string;
  sender: 'user' | 'model';
  text: string;
  isFinal: boolean;
}

export interface HopeTrackerAnswers {
  overallFeeling: string;
  stressLevel: number;
  peaceLevel: number;
  emotions: string;
  hardThing: string;
  peaceOrJoy: string;
  devotionalTruth: string;
  godsLove: string;
  thankfulThings: string;
  growth: string;
}

export interface ReflectionAnswers {
    notice: string;
    understand: string;
    truth: string;
    renew: string;
    act: string;
}

export interface DevotionalReflection {
  seriesTitle: string;
  day: number;
  devotionalTitle: string;
  questionsAndAnswers: { question: string; answer: string }[];
}

export interface PrayerReflection {
  prayerTitle: string;
  prayerText: string;
  userResponse: string;
}

export interface ChatReflection {
  title: string;
  transcript: TranscriptEntry[];
}


export interface JournalEntry {
  id:string;
  date: string;
  trackerAnswers?: HopeTrackerAnswers;
  reflectionAnswers?: ReflectionAnswers;
  devotionalReflection?: DevotionalReflection;
  prayerReflection?: PrayerReflection;
  chatReflection?: ChatReflection;
  summary: string;
  streakCount?: number;
}

export interface User {
  firstName: string;
  lastName: string;
  email: string;
  profilePicture?: string;
  timezone: string;
}

export interface DailyActivity {
  chat: boolean;
  devotional: boolean;
  reflection: boolean;
}

export interface StreakData {
  currentStreak: number;
  lastActivityDate: string; // YYYY-MM-DD
  today: DailyActivity;
}