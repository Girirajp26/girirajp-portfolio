/** Decorative icons: always pair them with visible text. */
const line = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

interface IconProps {
  className?: string;
}

export function ArrowRight({ className = "size-6" }: IconProps) {
  return (
    <svg {...line} className={className}>
      <path d="M3 12h18m-6.5-6.5L21 12l-6.5 6.5" />
    </svg>
  );
}

export function ArrowUpRight({ className = "size-5" }: IconProps) {
  return (
    <svg {...line} className={className}>
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  );
}

export function MailIcon({ className = "size-7" }: IconProps) {
  return (
    <svg {...line} className={className}>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="m3 6.5 9 6.5 9-6.5" />
    </svg>
  );
}

export function LinkedInIcon({ className = "size-7" }: IconProps) {
  return (
    <svg {...line} className={className}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" />
      <path strokeWidth="2" d="M7.5 10.5v6M7.5 7.5v.01M11.5 16.5v-6m0 3c0-4 5-4 5 0v3" />
    </svg>
  );
}

export function GitHubIcon({ className = "size-7" }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}
