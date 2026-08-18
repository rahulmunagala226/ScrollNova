import type { Quest } from "@/types";

export const mockQuests: Quest[] = [
  {
    id: "quest-001",
    label: "Watch 10 mins of Tech content",
    completed: true,
    xpReward: 100,
  },
  {
    id: "quest-002",
    label: "Identify 1 Knowledge Gap",
    completed: true,
    xpReward: 150,
  },
  {
    id: "quest-003",
    label: "Complete Tailwind Quiz",
    completed: false,
    xpReward: 200,
    unlocks: "Career Match Boost",
  },
  {
    id: "quest-004",
    label: "Review 3 Recommendations",
    completed: false,
    xpReward: 120,
  },
];
