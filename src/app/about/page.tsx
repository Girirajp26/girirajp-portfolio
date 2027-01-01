import architecture from "@/assets/images/architecture-illustration.webp";
import LeafShadow from "@/components/LeafShadow";
import PageShell, { NextPages, PageTitle, SectionTitle } from "@/components/PageShell";
import SkillArt from "@/components/SkillArt";
import surfaces from "@/components/surfaces.module.css";
import { Tile, TileImage } from "@/components/Tile";
import { profile } from "@/content/profile";
import { skillGroups } from "@/content/skills";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/about",
  "Technical background, interests and skills of Giriraj Patel, a Computer Science student at Virginia Tech.",
  "About Me",
);

const [opening, ...story] = profile.introduction;
const nextPages = [
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Get in touch" },
];

export default function AboutPage() {
  return (
    <PageShell>
      <div className="grid gap-3 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-4">
        <Tile className="group min-h-[max(20rem,80vw)] justify-end p-5 md:min-h-[34rem] md:p-7 xl:min-h-[40rem] xl:p-9">
          <TileImage
            src={architecture}
            eager
            sizes="(min-width: 1500px) 640px, (min-width: 1280px) 45vw, (min-width: 768px) 73vh, 100vw"
            className="object-[42%_50%]"
          />
          <span className="absolute inset-0 -z-10 bg-(image:--bg-fade-about) bg-size-[100%_100%]" />
          <PageTitle>About Me</PageTitle>
        </Tile>

        <Tile className={`${surfaces.card} ${surfaces.lit} justify-end p-5 pt-28 md:p-8 md:pt-28 xl:p-12`}>
          <LeafShadow />
          <div className="relative">
            <h2 className="text-3xl xl:text-[2.25rem]">Hello, I’m {profile.firstName}</h2>
            <p className="mt-5 font-serif text-[1.375rem] leading-snug md:text-2xl md:leading-snug xl:mt-7 xl:text-[2rem] xl:leading-[1.3]">
              {opening}
            </p>
            <div className="mt-7 grid gap-5 border-t border-edge pt-6 xl:mt-10 xl:grid-cols-2 xl:gap-10 xl:pt-8">
              {story.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed text-silver xl:text-lg xl:leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Tile>
      </div>

      <section id="technical-skills" aria-labelledby="technical-skills-title" className="scroll-mt-4">
        <SectionTitle id="technical-skills-title">Technical skills</SectionTitle>
        <div className="grid gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-4">
          {skillGroups.map((group) => (
            <Tile key={group.id} className={surfaces.card}>
              <SkillArt group={group.id} />
              <div className="border-t border-edge p-5 md:p-6">
                <h3 className="wrap-anywhere text-2xl xl:text-[1.75rem]">{group.name}</h3>
                <p className="mt-2 text-silver">{group.context}</p>
                <ul className="mt-5 divide-y divide-edge border-t border-edge text-lg">
                  {group.skills.map((skill) => (
                    <li key={skill} className="wrap-anywhere py-3 last:pb-0">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Tile>
          ))}
        </div>
      </section>

      <NextPages links={nextPages} />
    </PageShell>
  );
}
