import workspace from "@/assets/images/workspace-illustration.webp";
import CopyButton from "@/components/CopyButton";
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import PageShell, { PageTitle } from "@/components/PageShell";
import surfaces from "@/components/surfaces.module.css";
import { Tile, TileImage } from "@/components/Tile";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/contact",
  "Contact Giriraj Patel by email, LinkedIn or GitHub.",
  "Contact",
);

const { email, links } = profile.contact;
const icons: Record<string, typeof MailIcon> = { LinkedIn: LinkedInIcon, GitHub: GitHubIcon };

export default function ContactPage() {
  return (
    <PageShell>
      <div className="grid gap-3 md:gap-4 xl:min-h-[clamp(36rem,100svh-11rem,50rem)] xl:grid-cols-2">
        <Tile className="group min-h-[max(16rem,60vw)] p-5 md:min-h-96 md:p-7 xl:p-10">
          <TileImage
            src={workspace}
            eager
            sizes="(min-width: 1500px) 1000px, (min-width: 1280px) 70vw, 100vw"
            className="object-[45%_70%]"
          />
          <span className="absolute inset-0 -z-10 bg-(image:--bg-fade-contact) bg-size-[100%_100%]" />
          <PageTitle>Get in touch</PageTitle>
        </Tile>

        <div className="grid gap-3 md:grid-cols-2 md:gap-4 xl:grid-rows-[1fr_auto]">
          <Tile className={`${surfaces.card} ${surfaces.lit} justify-end p-5 pt-16 md:col-span-2 md:p-8 md:pt-24 xl:p-10`}>
            <div className="@container relative">
              <MailIcon className="size-9 text-silver" />
              <h2 className="mt-5 text-xl text-silver">Email</h2>
              <a
                href={`mailto:${email}`}
                className="mt-1 mb-7 inline-block wrap-anywhere py-1 font-serif text-[clamp(1.25rem,7.4cqw,3rem)] leading-tight underline decoration-edge decoration-1 underline-offset-8 transition-colors duration-200 hover:decoration-white"
              >
                {email}
              </a>
              <CopyButton text={email} label="Copy email address" />
            </div>
          </Tile>

          {links.map(({ label, href }) => {
            const Icon = icons[label] ?? ArrowUpRight;
            return (
              <a
                key={href}
                href={href}
                className={`${surfaces.card} group flex min-w-0 items-center gap-4 rounded-[18px] border border-edge p-5 transition-colors duration-200 hover:border-silver md:p-7 xl:min-h-40 xl:p-8`}
              >
                <Icon className="size-8 shrink-0" />
                <span className="min-w-0 wrap-anywhere font-serif text-2xl xl:text-3xl">{label}</span>
                <ArrowUpRight className="ml-auto size-6 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
