import type { Addiction, AiInsight, DailyCheckIn, RelapseEntry, UrgePoint } from "@/lib/types";

export const addictions: Addiction[] = [
  {
    id: "doomscrolling",
    title: "Doomscrolling",
    difficulty: "high",
    quitStyle: "gradual",
    why: "I want better focus, calmer evenings, and more meaningful time.",
    triggers: ["late-night loneliness", "work stress", "bedtime phone habit"],
    currentStreak: 11,
    longestStreak: 25,
    relapses: 4,
    urgeLevel: 5,
    timeSavedHours: 19,
    moneySaved: 0,
    healthImprovements: ["sleep quality +18%", "screen time -2.4h/day"],
    goals: [
      { name: "No social apps after 10pm", targetDate: "2026-05-31", progress: 78 },
      { name: "Two phone-free mornings weekly", targetDate: "2026-06-15", progress: 62 },
    ],
  },
  {
    id: "vaping",
    title: "Vaping",
    difficulty: "high",
    quitStyle: "accountability",
    why: "Breathing easier and reducing anxiety loops.",
    triggers: ["commute", "social breaks", "caffeine spikes"],
    currentStreak: 8,
    longestStreak: 14,
    relapses: 6,
    urgeLevel: 6,
    timeSavedHours: 13,
    moneySaved: 84,
    healthImprovements: ["resting heart rate improved", "morning cough reduced"],
    goals: [
      { name: "Nicotine-free weekdays", targetDate: "2026-05-30", progress: 71 },
      { name: "Switch to breathing reset routine", targetDate: "2026-06-10", progress: 54 },
    ],
  },
];

export const urgeHeatmap: UrgePoint[] = [
  { hour: "06:00", value: 2 },
  { hour: "08:00", value: 3 },
  { hour: "10:00", value: 4 },
  { hour: "12:00", value: 6 },
  { hour: "14:00", value: 5 },
  { hour: "16:00", value: 7 },
  { hour: "18:00", value: 8 },
  { hour: "20:00", value: 6 },
  { hour: "22:00", value: 9 },
];

export const checkIns: DailyCheckIn[] = [
  { day: "Mon", mood: 7, energy: 6, stress: 5, confidence: 7, sleep: 7, cravings: 5 },
  { day: "Tue", mood: 8, energy: 7, stress: 4, confidence: 8, sleep: 7, cravings: 4 },
  { day: "Wed", mood: 6, energy: 5, stress: 7, confidence: 6, sleep: 6, cravings: 7 },
  { day: "Thu", mood: 8, energy: 7, stress: 4, confidence: 8, sleep: 8, cravings: 4 },
  { day: "Fri", mood: 7, energy: 6, stress: 6, confidence: 7, sleep: 7, cravings: 6 },
  { day: "Sat", mood: 8, energy: 8, stress: 3, confidence: 8, sleep: 8, cravings: 4 },
  { day: "Sun", mood: 9, energy: 8, stress: 2, confidence: 9, sleep: 8, cravings: 3 },
];

export const relapses: RelapseEntry[] = [
  {
    day: "2026-05-02",
    trigger: "Work stress",
    emotion: "Overwhelmed",
    location: "Home desk",
    time: "22:40",
    intensity: 8,
    reason: "Kept scrolling to avoid thinking about deadlines.",
  },
  {
    day: "2026-05-09",
    trigger: "Social pressure",
    emotion: "Anxious",
    location: "Cafe",
    time: "16:15",
    intensity: 6,
    reason: "Everyone else was vaping and I caved in.",
  },
];

export const aiInsights: AiInsight[] = [
  {
    title: "Night-time risk window",
    insight: "Relapse probability rises after 9:30pm when stress remains above 6/10.",
    action: "Start 10-minute wind-down routine at 9:00pm and lock high-trigger apps.",
  },
  {
    title: "Sleep-protection effect",
    insight: "Cravings drop by ~30% on days with 7+ hours sleep.",
    action: "Protect bedtime and avoid caffeine after 2pm.",
  },
  {
    title: "Exercise as urge breaker",
    insight: "A 15-minute walk within 20 minutes of cravings lowers intensity from 8→5.",
    action: "Use panic button to launch fast movement protocol.",
  },
];
