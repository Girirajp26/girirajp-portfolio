import surfaces from "@/components/surfaces.module.css";
import { Tile, TileHeading } from "@/components/Tile";

/** Page width and margins, aligned with the header. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[1500px] px-4 pt-4 md:px-6 md:pt-6 xl:px-8 xl:pt-8">
      {children}
    </div>
  );
}

export function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="wrap-anywhere text-[clamp(2.75rem,6vw,4.75rem)] leading-[1.04] tracking-tight">
      {children}
    </h1>
  );
}

export function SectionTitle({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mt-14 mb-6 px-1 text-3xl md:mt-20 md:mb-8 md:px-2 xl:text-[2.25rem]">
      {children}
    </h2>
  );
}

/** Large links to other pages, for the end of a page. */
export function NextPages({ links }: { links: readonly { href: string; label: string }[] }) {
  return (
    <nav aria-label="Continue" className="mt-3 grid gap-3 md:mt-4 md:grid-cols-2 md:gap-4">
      {links.map(({ href, label }) => (
        <Tile key={href} href={href} className={`${surfaces.card} p-5 md:p-7 xl:p-8`}>
          <TileHeading arrow>{label}</TileHeading>
        </Tile>
      ))}
    </nav>
  );
}
