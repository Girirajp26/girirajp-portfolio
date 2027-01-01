import BulletList from "@/components/BulletList";
import surfaces from "@/components/surfaces.module.css";
import type { Role } from "@/content/types";
import { formatPeriod } from "@/lib/dates";

/**
 * Roles, newest first. The line runs across the top when the cards fit at the
 * current text size, and down the side otherwise.
 */
export default function Timeline({ roles }: { roles: readonly Role[] }) {
  return (
    <div className="@container">
      <ol
        className={`grid gap-3 @min-[42rem]:gap-4 ${roles.length === 2 ? "@min-[42rem]:grid-cols-2" : "@min-[42rem]:grid-cols-3"}`}
      >
        {roles.map((role) => {
          const current = "status" in role.period && role.period.status === "current";
          return (
            <li
              key={role.id}
              className="group/role relative flex flex-col pl-8 @min-[42rem]:pt-9 @min-[42rem]:pl-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 -bottom-3 left-[6px] w-px bg-edge group-last/role:bottom-0 @min-[42rem]:top-[6px] @min-[42rem]:-right-4 @min-[42rem]:bottom-auto @min-[42rem]:left-0 @min-[42rem]:h-px @min-[42rem]:w-auto @min-[42rem]:group-last/role:right-0 @min-[42rem]:group-last/role:bottom-auto"
              />
              <span
                aria-hidden="true"
                className={`absolute top-8 left-0 size-[13px] rounded-full border border-silver transition-colors duration-200 group-hover/role:bg-silver @min-[42rem]:top-0 @min-[42rem]:left-6 @min-[70rem]:left-8 ${current ? "bg-white ring-4 ring-white/20" : "bg-carbon"}`}
              />
              <article
                className={`${surfaces.card} flex flex-1 flex-col rounded-[18px] border border-edge p-5 transition-colors duration-200 group-hover/role:border-silver @min-[42rem]:min-h-60 @min-[42rem]:p-6 @min-[70rem]:min-h-72 @min-[70rem]:p-8`}
              >
                <p className="text-silver">{formatPeriod(role.period)}</p>
                <div className="mt-6 @min-[42rem]:mt-auto @min-[42rem]:pt-10">
                  <h3 className="wrap-anywhere text-balance text-[1.75rem] leading-tight xl:text-[2.25rem]">
                    {role.organization}
                  </h3>
                  <p className="mt-2 text-lg text-silver">{role.title}</p>
                </div>
                {role.highlights.length > 0 && (
                  <div className="mt-5">
                    <BulletList items={role.highlights} />
                  </div>
                )}
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
