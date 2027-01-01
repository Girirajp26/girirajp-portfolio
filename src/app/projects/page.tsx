import { notFound } from "next/navigation";
import PageShell, { NextPages, PageTitle } from "@/components/PageShell";
import ProjectGallery from "@/components/ProjectGallery";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/projects", "Projects by Giriraj Patel.", "Projects");

const nextPages = [
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Get in touch" },
];

export default function ProjectsPage() {
  // Unpublished until the owner approves a project.
  if (projects.length === 0) notFound();

  return (
    <PageShell>
      <div className="px-1 pt-8 pb-8 md:px-2 md:pt-14 md:pb-12">
        <PageTitle>Projects</PageTitle>
      </div>
      <ProjectGallery projects={projects} />
      <NextPages links={nextPages} />
    </PageShell>
  );
}
