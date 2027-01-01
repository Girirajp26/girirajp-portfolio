import type { StaticImageData } from "next/image";
import eventpulse from "@/assets/images/project-eventpulse.webp";
import portfolio from "@/assets/images/project-portfolio.webp";

// Approved project pictures, keyed by project slug. `alt` describes the picture.
// Kept apart from projects.ts so the browser tests can read that file without loading images.
export const projectImages: Readonly<Partial<Record<string, { src: StaticImageData; alt: string }>>> = {
  portfolio: {
    src: portfolio,
    alt: "The homepage of this site on a desktop screen and on a phone, in black, grey and silver.",
  },
  eventpulse: {
    src: eventpulse,
    alt: "EventPulse charts of fictional events: events by category, attendance over time, expected against actual attendance, and attendance rate by event.",
  },
};
