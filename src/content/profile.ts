import type { Profile } from "./types";

export const profile: Profile = {
  name: "Giriraj Patel",
  firstName: "Giriraj",
  headline: "Computer Science at Virginia Tech.",
  summary:
    "Computer Science student at Virginia Tech with a minor in Economics and internship experience in software engineering and AI strategy.",
  // The first paragraph is shown large.
  introduction: [
    "I’m a Computer Science student at Virginia Tech with interests in software development, artificial intelligence and emerging technologies.",
    "I enjoy exploring how technology can solve real-world problems and building practical applications while expanding my technical knowledge.",
    "My experience includes internships at Legal Chain, in software engineering, and UrbanCore, in AI strategy and operations.",
  ],
  contact: {
    email: "girirajpatel261@gmail.com",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/giriraj-patel-554a40302/" },
      { label: "GitHub", href: "https://github.com/Girirajp26" },
    ],
  },
};
