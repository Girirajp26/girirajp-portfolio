import type { Education, Role } from "./types";

// Facts here must be confirmed by the site owner. See docs/content-status.md.

export const education: readonly Education[] = [
  {
    institution: "Virginia Tech",
    degree: "B.S. in Computer Science",
    minor: "Economics",
    expectedGraduation: "2027-05",
  },
];

export const professionalExperience: readonly Role[] = [
  {
    id: "urbancore",
    organization: "UrbanCore",
    title: "AI Strategy and Operations Intern",
    period: { start: "2026-06", status: "ended" },
    highlights: [],
  },
  {
    id: "legal-chain",
    organization: "Legal Chain",
    title: "Software Engineer Intern",
    period: { start: "2025-06", end: "2026-01" },
    highlights: [],
  },
];
