export type QuitStyle = "cold_turkey" | "gradual" | "scheduled" | "accountability";

export interface AddictionGoal {
  name: string;
  targetDate: string;
  progress: number;
}

export interface Addiction {
  id: string;
  title: string;
  difficulty: "low" | "medium" | "high";
  quitStyle: QuitStyle;
  why: string;
  triggers: string[];
  currentStreak: number;
  longestStreak: number;
  relapses: number;
  urgeLevel: number;
  timeSavedHours: number;
  moneySaved: number;
  healthImprovements: string[];
  goals: AddictionGoal[];
}

export interface DailyCheckIn {
  day: string;
  mood: number;
  energy: number;
  stress: number;
  confidence: number;
  sleep: number;
  cravings: number;
}

export interface RelapseEntry {
  day: string;
  trigger: string;
  emotion: string;
  location: string;
  time: string;
  intensity: number;
  reason: string;
}

export interface UrgePoint {
  hour: string;
  value: number;
}

export interface AiInsight {
  title: string;
  insight: string;
  action: string;
}
