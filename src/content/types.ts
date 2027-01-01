/** Calendar month in `YYYY-MM` form. */
export type YearMonth = `${number}-${number}`;

/** Either a confirmed end date, or a confirmed status when there is no end date to show. */
export type Period =
  | { start: YearMonth; end: YearMonth }
  | { start: YearMonth; status: "current" | "ended" };

export interface Role {
  id: string;
  organization: string;
  title: string;
  period: Period;
  highlights: readonly string[];
}

export interface Education {
  institution: string;
  degree: string;
  minor?: string;
  expectedGraduation: YearMonth;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  highlights: readonly string[];
  technologies: readonly string[];
  links?: readonly ContactLink[];
}

export interface SkillGroup {
  id: "coursework" | "projects" | "development" | "ai";
  name: string;
  /** Says how the skills were gained. Do not imply proficiency or certification. */
  context: string;
  skills: readonly string[];
}

export interface ContactLink {
  label: string;
  href: `https://${string}`;
}

export interface Profile {
  name: string;
  firstName: string;
  headline: string;
  summary: string;
  introduction: readonly string[];
  /** Publish only details the owner has approved. Never add a phone number. */
  contact: { email: string; links: readonly ContactLink[] };
}
