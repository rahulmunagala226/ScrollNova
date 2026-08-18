// ─── Core domain types for ScrollNova ─────────────────────────────────────

export type SkillLevel = "Beginner" | "Intermediate" | "Advanced" | "Expert";
export type CareerImpact = "Critical" | "High" | "Medium" | "Low";
export type FeedSource = "tiktok" | "instagram" | "youtube" | "manual";
export type GapStatus = "Open" | "In Progress" | "Resolved";

// ─── User ──────────────────────────────────────────────────────────────────

export interface UserProfile {
  id: string;
  name: string;
  initials: string;
  role: string;
  streakDays: number;
  totalXP: number;
  joinedAt: string;
  linkedAccounts: FeedSource[];
  dailyGoalMins: number;
  interests: string[];
}

// ─── Reels / Videos ────────────────────────────────────────────────────────

export interface Reel {
  id: string;
  source: FeedSource;
  title: string;
  creator: string;
  description: string;
  tags: string[];
  durationSec: number;
  watchedSec: number;
  attentionScore: number; // 0–100
  skills: string[];
  takeaways: string[];
  xpEarned: number;
  watchedAt: string;
  bgGradient: string;
}

// ─── Skills ────────────────────────────────────────────────────────────────

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: SkillLevel;
  progressPct: number;
  xpEarned: number;
  relatedTags: string[];
  lastUpdated: string;
}

// ─── Knowledge Gaps ────────────────────────────────────────────────────────

export interface KnowledgeGap {
  id: string;
  skill: string;
  careerImpact: CareerImpact;
  description: string;
  sourceReel: string;
  status: GapStatus;
  xpReward: number;
  resolvedAt?: string;
}

// ─── Career Paths ──────────────────────────────────────────────────────────

export interface CareerRole {
  id: string;
  title: string;
  matchPct: number;
  salaryRange: string;
  trend: string;
  description: string;
  acquiredSkills: string[];
  missingSkills: string[];
  isPrimary?: boolean;
}

// ─── Recommendations ───────────────────────────────────────────────────────

export interface Lesson {
  id: string;
  category: string;
  title: string;
  description: string;
  durationMins: number;
  xpReward: number;
  difficulty: SkillLevel;
  progressPct: number;
  locked: boolean;
  type: "lesson" | "quiz" | "sandbox";
}

// ─── Analytics ─────────────────────────────────────────────────────────────

export interface WeeklyDataPoint {
  day: string;
  passiveMins: number;
  activeMins: number;
  xpEarned: number;
}

export interface CategoryBreakdown {
  name: string;
  value: number;
  color: string;
}

export interface InterestNode {
  id: string;
  label: string;
  x: number;
  y: number;
  size: number;
  fill: string;
  parent?: string;
  desc: string;
  timeSpentHrs?: number;
  level?: SkillLevel;
}

// ─── Daily Quests ──────────────────────────────────────────────────────────

export interface Quest {
  id: string;
  label: string;
  completed: boolean;
  xpReward: number;
  unlocks?: string;
}

// ─── API Response Wrappers ─────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}
