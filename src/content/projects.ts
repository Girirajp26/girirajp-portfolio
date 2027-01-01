import type { Project } from "./types";

// Add completed projects only, once the owner has confirmed the description. Say so if AI helped.
// Pictures go in project-images.ts. If this list is empty, /projects returns 404 and nothing links to it.
export const projects: readonly Project[] = [
  {
    slug: "portfolio",
    name: "Portfolio Website",
    tagline: "This site: a responsive, accessible portfolio.",
    highlights: [
      "Statically generated pages, all fed by typed content files",
      "Keyboard navigation, reduced-motion support and automated WCAG 2.2 AA checks",
      "Layouts tested from 320 to 1920 pixels wide, in Chromium, Firefox and WebKit",
      "Built with AI assistance: I set the direction and approved the work, Claude Code implemented it, and ChatGPT supported design and review. The illustrations are AI-generated.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Playwright", "Vercel"],
    links: [{ label: "Source code", href: "https://github.com/Girirajp26/girirajp-portfolio" }],
  },
  {
    slug: "eventpulse",
    name: "EventPulse",
    tagline: "An event analytics dashboard with AI-written summaries.",
    highlights: [
      "Python scripts read event workbooks and calculate attendance and engagement figures",
      "The OpenAI API turns those figures into a written summary",
      "The web dashboard has charts, a searchable event table, and JSON and CSV export",
      "The picture shows fictional data. Attendance estimates are past averages, not machine learning",
      "Built with AI assistance",
    ],
    technologies: ["Python", "pandas", "OpenAI API", "JavaScript", "Chart.js"],
    // No links until the cleaned version is published. See docs/content-status.md.
  },
  {
    slug: "llm-code-patches",
    name: "LLM Code Patch Analysis",
    tagline: "Scripts that turn open-source pull requests into before-and-after code examples.",
    highlights: [
      "Takes repository names from a sample of the StarCoder training data, then finds likely bug and security fixes by keyword through the GitHub API",
      "Parses code changes into 120 before-and-after examples from three open-source repositories",
      "Covers data collection only. No model has been trained or evaluated, and the planned comparison with StarCoder2 is unfinished",
      "Written with AI assistance",
    ],
    technologies: ["Python", "GitHub API", "Hugging Face Datasets"],
    links: [{ label: "Source code", href: "https://github.com/Girirajp26/llm-security-diff-dataset" }],
  },
  {
    slug: "splice-catalog",
    name: "SPLICE Catalog",
    tagline: "Contributions to a team’s open-source catalog of computing exercises.",
    highlights: [
      "Added filters to the catalog and search pages, and adjusted their layout for small screens",
      "Three pull requests merged by the project team in July 2025",
      "My part was the page templates and styles. Other contributors built the catalog, database and classification",
      "I used AI assistance for my part",
    ],
    technologies: ["EJS", "HTML", "CSS"],
    links: [
      {
        label: "My merged pull requests",
        href: "https://github.com/CSSPLICE/splice-catalog/pulls?q=is%3Apr+is%3Amerged+author%3AGirirajp26",
      },
    ],
  },
  {
    slug: "cyberbullying-detector",
    name: "Cyberbullying Detector",
    tagline: "A hackathon team’s prototype browser extension, March 2025.",
    highlights: [
      "I built early versions of the React sign-up, log-in, parent dashboard and password reset screens",
      "Teammates built the browser extension, message analysis and server",
      "A prototype only: the analysis ran on sample messages, not real accounts",
      "I used AI assistance for my part",
    ],
    technologies: ["React", "React Router", "Tailwind CSS"],
    // No link: the repository belongs to a teammate. See docs/content-status.md.
  },
];
