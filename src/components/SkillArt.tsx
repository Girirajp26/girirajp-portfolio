import type { SkillGroup } from "@/content/types";

/** Line drawings for the skills grid. Decorative only. */
const frame = {
  "aria-hidden": true,
  viewBox: "0 0 400 220",
  preserveAspectRatio: "xMidYMid slice",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "h-44 w-full text-silver xl:h-52",
} as const;

/** Nested braces around indented lines of code. */
function Braces() {
  return (
    <svg {...frame}>
      <defs>
        <radialGradient id="braces-glow">
          <stop stopColor="#55565a" stopOpacity="0.6" />
          <stop offset="1" stopColor="#55565a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="110" rx="190" ry="110" fill="url(#braces-glow)" stroke="none" />
      <path strokeWidth="2" d="M134 40c-22 0-22 10-22 28s0 34-20 42c20 8 20 24 20 42s0 28 22 28M266 40c22 0 22 10 22 28s0 34 20 42c-20 8-20 24-20 42s0 28-22 28" />
      <path strokeWidth="5" strokeOpacity="0.55" d="M152 74h52M168 98h74M168 122h46M152 146h30" />
      <path strokeWidth="5" d="M216 74h22M226 122h18" />
    </svg>
  );
}

/** A page layout taking shape in a browser window. */
function Layout() {
  return (
    <svg {...frame}>
      <rect x="96" y="34" width="208" height="152" rx="10" strokeWidth="2" />
      <path strokeOpacity="0.55" d="M96 62h208M158 62v124" />
      <g fill="currentColor" stroke="none">
        <circle cx="112" cy="48" r="3.5" />
        <circle cx="125" cy="48" r="3.5" fillOpacity="0.5" />
        <circle cx="138" cy="48" r="3.5" fillOpacity="0.5" />
      </g>
      <path strokeWidth="5" strokeOpacity="0.55" d="M112 84h28M112 104h20M112 124h28" />
      <path strokeWidth="2" d="M176 158v-26M200 158v-44M224 158v-34M248 158v-58M272 158v-72" />
      <path strokeOpacity="0.35" d="M168 168h120" />
    </svg>
  );
}

/** Branches that split and merge. */
function Branches() {
  return (
    <svg {...frame}>
      <path strokeOpacity="0.55" d="M-10 130h420M70 130c36 0 28-62 64-62h112c36 0 28 62 64 62M150 130c30 0 26 46 56 46h204" />
      {[
        [70, 130],
        [150, 130],
        [168, 68],
        [232, 68],
        [262, 176],
        [230, 130],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill="#1a1a1c" />
      ))}
      <circle cx="310" cy="130" r="18" stroke="none" fill="currentColor" fillOpacity="0.18" />
      <circle cx="310" cy="130" r="9" fill="currentColor" />
    </svg>
  );
}

/** A prompt line feeding a small network. */
function Prompt() {
  const middle = [50, 90, 130, 170];
  const output = [80, 140];
  return (
    <svg {...frame}>
      <g transform="translate(32 13) scale(0.88)">
        <path strokeWidth="2.5" d="m62 96 16 14-16 14M92 126h26" />
        <g strokeOpacity="0.35">
          {middle.map((y) => (
            <path key={y} d={`M144 110 226 ${y}M226 ${y} 316 ${output[0]}M226 ${y} 316 ${output[1]}`} />
          ))}
        </g>
        {middle.map((y) => (
          <circle key={y} cx="226" cy={y} r="9" fill="#1a1a1c" />
        ))}
        <circle cx="144" cy="110" r="5" fill="currentColor" />
        <circle cx="316" cy={output[0]} r="18" stroke="none" fill="currentColor" fillOpacity="0.18" />
        <circle cx="316" cy={output[0]} r="9" fill="currentColor" />
        <circle cx="316" cy={output[1]} r="9" fill="#1a1a1c" />
      </g>
    </svg>
  );
}

const art = { coursework: Braces, projects: Layout, development: Branches, ai: Prompt };

export default function SkillArt({ group }: { group: SkillGroup["id"] }) {
  const Art = art[group];
  return <Art />;
}
