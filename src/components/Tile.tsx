import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";

const frame =
  "relative isolate flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-edge";

interface TileProps {
  /** Named grid area, for layouts that use them. */
  area?: string;
  /** Makes the whole tile one link. The tile must not contain other links. */
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export function Tile({ area, href, className = "", children }: TileProps) {
  const style = area ? { gridArea: area } : undefined;
  if (!href) {
    return (
      <section style={style} className={`${frame} ${className}`}>
        {children}
      </section>
    );
  }
  return (
    <Link
      href={href}
      style={style}
      className={`${frame} group transition-colors duration-200 hover:border-silver ${className}`}
    >
      {children}
    </Link>
  );
}

export function TileHeading({ children, arrow }: { children: React.ReactNode; arrow?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="min-w-0 wrap-anywhere text-[1.75rem] leading-tight md:text-3xl xl:text-[2.25rem]">{children}</h2>
      {arrow && (
        <ArrowRight className="size-7 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </div>
  );
}

interface TileImageProps {
  src: StaticImageData;
  sizes: string;
  eager?: boolean;
  className?: string;
}

/** Decorative artwork behind a tile's text. */
export function TileImage({ src, sizes, eager, className = "" }: TileImageProps) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className={`-z-10 object-cover transition-transform duration-200 group-hover:scale-[1.02] ${className}`}
    />
  );
}
