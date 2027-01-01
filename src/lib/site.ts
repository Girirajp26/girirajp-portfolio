import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export const siteUrl = "https://girirajpatel.dev";

const allRoutes = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

export type RoutePath = (typeof allRoutes)[number]["href"];

/** Published routes. /projects returns 404 until a project is approved. */
export const routes = allRoutes.filter(({ href }) => href !== "/projects" || projects.length > 0);

/** Header links. The GP mark links home. */
export const navRoutes = routes.filter(({ href }) => href !== "/");

/** Builds consistent title, description, canonical and social metadata for a page. */
export function pageMetadata(path: RoutePath, description: string, title?: string): Metadata {
  const fullTitle = title ? `${title} | ${profile.name}` : `${profile.name} | Portfolio`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: profile.name, title: fullTitle, description, url: path },
  };
}
