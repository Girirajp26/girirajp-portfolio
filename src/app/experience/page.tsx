import architecture from "@/assets/images/architecture-illustration.webp";
import PageShell, { NextPages, PageTitle, SectionTitle } from "@/components/PageShell";
import surfaces from "@/components/surfaces.module.css";
import { Tile, TileImage } from "@/components/Tile";
import Timeline from "@/components/Timeline";
import { education, professionalExperience } from "@/content/experience";
import { formatYearMonth } from "@/lib/dates";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/experience",
  "Technical internships and Computer Science education of Giriraj Patel.",
  "Experience & Education",
);

const nextPages = [
  { href: "/about#technical-skills", label: "Technical skills" },
  { href: "/contact", label: "Get in touch" },
];

export default function ExperiencePage() {
  return (
    <PageShell>
      <div className="grid gap-3 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-4">
        <Tile className="group min-h-64 justify-end p-5 md:min-h-80 md:p-7 xl:min-h-[25rem] xl:p-9">
          <TileImage
            src={architecture}
            eager
            sizes="(min-width: 1500px) 950px, (min-width: 768px) 66vw, 100vw"
            className="object-[50%_78%]"
          />
          <span className="absolute inset-0 -z-10 bg-(image:--bg-fade-experience) bg-size-[100%_100%] md:bg-(image:--bg-fade-experience-wide)" />
          <PageTitle>
            Experience <span className="md:block">&amp; Education</span>
          </PageTitle>
        </Tile>

        <section aria-labelledby="education" className="grid gap-3 md:gap-4">
          <h2 id="education" className="sr-only">
            Education
          </h2>
          {education.map((entry) => (
            <Tile
              key={entry.institution}
              className={`${surfaces.card} ${surfaces.lit} justify-end p-5 md:p-7 xl:p-8`}
            >
              <div className="relative">
                <h3 className="wrap-anywhere text-[1.75rem] leading-tight xl:text-[2.25rem]">{entry.institution}</h3>
                <p className="mt-3 text-lg leading-relaxed">
                  {entry.degree}
                  {entry.minor && <span className="block">Minor in {entry.minor}</span>}
                </p>
                <p className="mt-1 text-silver">Expected {formatYearMonth(entry.expectedGraduation)}</p>
              </div>
            </Tile>
          ))}
        </section>
      </div>

      <section aria-labelledby="professional">
        <SectionTitle id="professional">Professional experience</SectionTitle>
        <Timeline roles={professionalExperience} />
      </section>

      <NextPages links={nextPages} />
    </PageShell>
  );
}
