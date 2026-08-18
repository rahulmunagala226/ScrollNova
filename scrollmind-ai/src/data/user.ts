import type { UserProfile } from "@/types";

export const mockUser: UserProfile = {
  id: "user-001",
  name: "John Doe",
  initials: "JD",
  role: "Self Learner",
  streakDays: 5,
  totalXP: 1240,
  joinedAt: "2026-07-01",
  linkedAccounts: ["tiktok", "youtube"],
  dailyGoalMins: 30,
  interests: ["Next.js & React", "System Design", "UI/UX & Figma", "Docker & Kubernetes"],
};
