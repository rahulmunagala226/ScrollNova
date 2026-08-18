import type { Lesson } from "@/types";

export const mockLessons: Lesson[] = [
  {
    id: "lesson-001",
    category: "Web Development",
    title: "Deep Dive into React Server Components (RSC)",
    description:
      "Since you scrolled through 3 reels about React 19's server components, this micro-lesson covers streaming, data fetching, and SSR differences.",
    durationMins: 5,
    xpReward: 250,
    difficulty: "Intermediate",
    progressPct: 0,
    locked: false,
    type: "lesson",
  },
  {
    id: "lesson-002",
    category: "System Design",
    title: "Eventual Consistency in Distributed Systems",
    description:
      "Triggered by your attention score on system architecture shorts. Learn how databases synchronize data across nodes and what CAP theorem implies.",
    durationMins: 8,
    xpReward: 350,
    difficulty: "Advanced",
    progressPct: 25,
    locked: false,
    type: "lesson",
  },
  {
    id: "lesson-003",
    category: "CSS & Design",
    title: "Tailwind CSS v4 Container Queries & Directives",
    description:
      "Learn how to use the new CSS parsing engine, custom @theme variables, and container-queries. Tailored from CSS design scroll tags.",
    durationMins: 4,
    xpReward: 150,
    difficulty: "Beginner",
    progressPct: 0,
    locked: false,
    type: "lesson",
  },
  {
    id: "quiz-001",
    category: "Web Development",
    title: "Quiz: React Server Components",
    description:
      "Test your understanding of React 19 server actions and client boundaries. Earn 150 XP and increase your Career Match Fit index.",
    durationMins: 3,
    xpReward: 150,
    difficulty: "Intermediate",
    progressPct: 0,
    locked: false,
    type: "quiz",
  },
  {
    id: "lesson-004",
    category: "DevOps & Cloud",
    title: "Dockerizing Node.js Apps with Multi-stage Builds",
    description:
      "Unlock this lesson by completing the Docker basic scroll pathway. Learn how to decrease image size from 1 GB to 80 MB.",
    durationMins: 10,
    xpReward: 400,
    difficulty: "Intermediate",
    progressPct: 0,
    locked: true,
    type: "sandbox",
  },
];
