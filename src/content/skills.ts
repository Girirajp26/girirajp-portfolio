import type { SkillGroup } from "./types";

/** One-line summary for the homepage. */
export const skillSummary = "Languages, web and AI tools";

// Supplied by the site owner, except "projects", which comes from the owner's commits. Keep coursework, familiarity and AI-assisted work separate.
export const skillGroups: readonly SkillGroup[] = [
  {
    id: "coursework",
    name: "Programming coursework",
    context: "Languages from my Computer Science coursework.",
    skills: ["Java", "Python", "C", "SQL"],
  },
  {
    id: "projects",
    name: "Project experience",
    context: "Used in my personal and team projects.",
    skills: ["Python and pandas", "JavaScript", "React", "HTML and CSS", "GitHub and OpenAI APIs"],
  },
  {
    id: "development",
    name: "Development familiarity",
    context: "Web development tools I am familiar with.",
    skills: ["Next.js", "TypeScript", "Git", "Vercel", "GitHub Actions"],
  },
  {
    id: "ai",
    name: "AI-assisted development",
    context: "Tools and practices I use to build with AI.",
    skills: ["Claude Code", "GitHub Copilot", "Prompt design", "AI tool evaluation"],
  },
];
