import Link from "next/link";
import architecture from "@/assets/images/architecture-illustration.webp";
import workspace from "@/assets/images/workspace-illustration.webp";
import { ArrowRight, ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import LeafShadow from "@/components/LeafShadow";
import PageShell from "@/components/PageShell";
import surfaces from "@/components/surfaces.module.css";
import { Tile, TileHeading, TileImage } from "@/components/Tile";
import { education, professionalExperience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skillSummary } from "@/content/skills";
import { formatYearMonth } from "@/lib/dates";
import { pageMetadata } from "@/lib/site";
import styles from "./home.module.css";

export const metadata = pageMetadata("/", profile.summary);

const hasProjects = projects.length > 0;
const icons: Record<string, typeof MailIcon> = { LinkedIn: LinkedInIcon, GitHub: GitHubIcon };
const socialLinks = [
  { label: "Email", href: `mailto:${profile.contact.email}`, Icon: MailIcon },
  ...profile.contact.links.map((link) => ({ ...link, Icon: icons[link.label] ?? ArrowUpRight })),
];
const padding = "p-5 md:p-7 xl:px-8";

export default function HomePage() {
  const [school] = education;

  return (
    <PageShell>
      <div className={styles.grid}>
        <Tile
          area="intro"
          className={`${surfaces.card} ${surfaces.lit} min-h-72 justify-end md:min-h-[27rem] xl:pb-12 ${padding}`}
        >
          <LeafShadow />
          <div className="relative">
            <h1 className="text-[clamp(2.75rem,12vw,3.5rem)] leading-[1.08] tracking-tight xl:text-[clamp(3.5rem,4.3vw,4.125rem)]">
              Hi, I’m {profile.firstName}.
            </h1>
            <p className="mt-4 text-lg leading-snug text-silver md:text-xl xl:mt-5 xl:text-2xl xl:leading-snug">
              {profile.headline}
            </p>
            <Link
              href={hasProjects ? "/projects" : "/experience"}
              className="group mt-6 inline-flex min-h-11 flex-wrap items-center gap-x-4 border-b border-white text-lg transition-colors duration-200 hover:border-silver hover:text-silver xl:mt-9"
            >
              Explore my work
              <ArrowRight className="size-6 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </Tile>

        <Tile area="about" href="/about" className={`min-h-[50vw] justify-end md:min-h-0 ${padding}`}>
          <TileImage
            src={architecture}
            eager
            sizes="(min-width: 1500px) 616px, (min-width: 1280px) 42vw, (min-width: 768px) 53vw, 100vw"
            className="object-[50%_62%] md:object-center"
          />
          <span className="absolute inset-0 -z-10 bg-(image:--bg-fade-home-about) bg-size-[100%_100%] md:bg-(image:--bg-fade-home-about-wide)" />
          <TileHeading arrow>About me</TileHeading>
        </Tile>

        <Tile area="experience" href="/experience" className={`${surfaces.card} justify-center ${padding}`}>
          <TileHeading arrow>Experience</TileHeading>
          {/* Names share a row only when the tile is wide enough for the text size. */}
          <div className="@container mt-4 border-t border-edge pt-4 md:mt-5 md:pt-5">
            <ul className="grid text-base @min-[19rem]:auto-cols-fr @min-[19rem]:grid-flow-col md:text-xl">
              {professionalExperience.map((role) => (
                <li
                  key={role.id}
                  className="py-1 @min-[19rem]:border-l @min-[19rem]:border-edge @min-[19rem]:pl-[clamp(0.75rem,2vw,2.5rem)] @min-[19rem]:first:border-0 @min-[19rem]:first:pl-0"
                >
                  {role.organization}
                </li>
              ))}
            </ul>
          </div>
        </Tile>

        {/* Shows Projects once at least one is approved; until then it leads to Contact. */}
        <Tile
          area="work"
          href={hasProjects ? "/projects" : "/contact"}
          className={`min-h-[50vw] md:min-h-80 xl:min-h-0 ${padding}`}
        >
          <TileImage
            src={workspace}
            sizes="(min-width: 1500px) 473px, (min-width: 1280px) 33vw, (min-width: 768px) 45vw, 100vw"
            className="object-[50%_70%]"
          />
          <span className="absolute inset-0 -z-10 bg-(image:--bg-fade-home-projects) bg-size-[100%_100%]" />
          <TileHeading arrow>{hasProjects ? "Projects" : "Get in touch"}</TileHeading>
        </Tile>

        <Tile area="education" className={`${surfaces.card} justify-center ${padding}`}>
          <TileHeading>{school.institution}</TileHeading>
          <p className="mt-3 text-lg leading-relaxed md:text-xl md:leading-relaxed">
            {school.degree}
            {school.minor && <span className="block">{school.minor} minor</span>}
          </p>
          <p className="mt-1 text-lg text-silver md:text-xl">
            Expected {formatYearMonth(school.expectedGraduation)}
          </p>
        </Tile>

        <Tile
          area="skills"
          href="/about#technical-skills"
          className={`${surfaces.card} ${surfaces.drape} justify-center ${padding}`}
        >
          <div className="relative">
            <TileHeading arrow>Technical skills</TileHeading>
            <p className="mt-2 text-lg md:text-xl">{skillSummary}</p>
          </div>
        </Tile>

        <Tile area="social" className={`${surfaces.card} justify-center px-5 py-2 md:px-7 xl:px-9`}>
          <h2 className="sr-only">Find me online</h2>
          <ul className="divide-y divide-edge md:grid md:grid-cols-3 md:gap-8 md:divide-y-0 xl:block xl:divide-y">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  className="group/link flex min-h-15 items-center gap-6 text-lg transition-colors duration-200 hover:text-silver xl:min-h-[4.25rem] xl:text-xl"
                >
                  <Icon />
                  {label}
                  <ArrowUpRight className="ml-auto size-5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </Tile>
      </div>
    </PageShell>
  );
}
