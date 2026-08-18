import type { CareerRole } from "@/types";

export const mockCareerRoles: CareerRole[] = [
  {
    id: "role-001",
    title: "Senior Frontend Engineer (React/Next.js focus)",
    matchPct: 88,
    salaryRange: "$120,000 – $145,000 / yr",
    trend: "High Demand",
    description:
      "Build robust frontend web apps using modern frameworks. Your scroll logs indicate massive focus on React 19, server rendering, and interface CSS.",
    acquiredSkills: [
      "React 19 Components",
      "State Management",
      "Glassmorphic Styling Layouts",
      "Responsive Tailwind Grid",
    ],
    missingSkills: [
      "Next.js Edge Middleware",
      "Web Accessibility (WCAG)",
      "Frontend CI/CD Pipelines",
    ],
    isPrimary: true,
  },
  {
    id: "role-002",
    title: "Fullstack Software Engineer",
    matchPct: 74,
    salaryRange: "$130,000 – $160,000 / yr",
    trend: "Growing",
    description:
      "Write backend data mutations alongside user interactions. Matches your database scroll history combined with your core frontend tags.",
    acquiredSkills: [
      "B-Tree database structures",
      "Form Action handlers",
      "Docker Container basics",
    ],
    missingSkills: [
      "Kubernetes Clustering",
      "Redis caching patterns",
      "REST API integration design",
    ],
  },
  {
    id: "role-003",
    title: "DevOps & Deployment Specialist",
    matchPct: 55,
    salaryRange: "$140,000 – $175,000 / yr",
    trend: "High Demand",
    description:
      "Monitor and optimize container deployments. You have scrolled DevOps videos, but lack completed labs in cloud networks.",
    acquiredSkills: ["Docker multi-stage builds"],
    missingSkills: [
      "Terraform IAC scripts",
      "AWS CloudFormation config",
      "Kubernetes ingress rules",
    ],
  },
];
