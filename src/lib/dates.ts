import type { Period, YearMonth } from "@/content/types";

const formatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatYearMonth(value: YearMonth): string {
  return formatter.format(new Date(`${value}-01T00:00:00Z`));
}

export function formatPeriod(period: Period): string {
  const start = formatYearMonth(period.start);
  if ("end" in period) return `${start} – ${formatYearMonth(period.end)}`;
  // "ended" means the role is over but its end date is not yet confirmed.
  return period.status === "current" ? `${start} – Present` : `Started ${start} (past role)`;
}
