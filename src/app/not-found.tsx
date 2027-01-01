import Link from "next/link";
import PageShell, { PageTitle } from "@/components/PageShell";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <PageShell>
      <div className="px-1 py-16 md:px-2 md:py-28">
        <PageTitle>Page not found</PageTitle>
        <Link
          href="/"
          className="group mt-8 inline-flex min-h-11 items-center gap-4 border-b border-white text-lg transition-colors duration-200 hover:border-silver hover:text-silver"
        >
          Return home
          <ArrowRight className="size-6 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </PageShell>
  );
}
