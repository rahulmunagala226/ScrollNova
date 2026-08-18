import type { KnowledgeGap } from "@/types";

export const mockKnowledgeGaps: KnowledgeGap[] = [
  {
    id: "gap-001",
    skill: "Database Indexes (B-Trees)",
    careerImpact: "Critical",
    description:
      "You've scrolled through multiple PostgreSQL reels, but quiz performance showed a gap in understanding B-Tree structures and index seek vs scan speeds.",
    sourceReel: "Postgres Indexing Secrets in 60s",
    status: "Open",
    xpReward: 300,
  },
  {
    id: "gap-002",
    skill: "CORS & Web Security Headers",
    careerImpact: "High",
    description:
      "Your attention score was high on a web vulnerability short. However, you haven't completed the active module detailing Cross-Origin Resource Sharing (CORS) configurations.",
    sourceReel: "How hackers exploit CORS rules",
    status: "Open",
    xpReward: 250,
  },
  {
    id: "gap-003",
    skill: "Next.js Edge Middleware Routing",
    careerImpact: "Medium",
    description:
      "Scrolled middleware deployment clips last Tuesday. A gap exists regarding execution order relative to static file resolution.",
    sourceReel: "Next.js Middleware Tips",
    status: "Open",
    xpReward: 200,
  },
  {
    id: "gap-004",
    skill: "Git Rebase vs Merge Workflow",
    careerImpact: "Low",
    description:
      "Briefly checked a Git rebase short. Test your understanding of commit squashes and linear histories.",
    sourceReel: "Rebase like a Senior Engineer",
    status: "Resolved",
    xpReward: 150,
    resolvedAt: "2026-08-16T12:00:00Z",
  },
];
