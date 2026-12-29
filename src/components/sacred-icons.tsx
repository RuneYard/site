import type { SVGProps } from "react";

export type ZodiacId =
  | "aries"
  | "taurus"
  | "gemini"
  | "cancer"
  | "leo"
  | "virgo"
  | "libra"
  | "scorpio"
  | "sagittarius"
  | "capricorn"
  | "aquarius"
  | "pisces";

export const ZODIAC_ORDER: readonly ZodiacId[] = [
  "aries",
  "taurus",
  "gemini",
  "cancer",
  "leo",
  "virgo",
  "libra",
  "scorpio",
  "sagittarius",
  "capricorn",
  "aquarius",
  "pisces",
] as const;

export const ZODIAC_SVG_PATHS: Record<ZodiacId, string> = {
  aries: "M12 21V9M12 10C12 6.5 9.5 4 7 4C4.8 4 3.5 5.4 3.5 7M12 10C12 6.5 14.5 4 17 4C19.2 4 20.5 5.4 20.5 7",
  taurus: "M12 20a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM5 4c0 3 2.5 5 7 5s7-2 7-5",
  gemini: "M5 4c3 1.5 11 1.5 14 0M5 20c3-1.5 11-1.5 14 0M9 5.5v13M15 5.5v13",
  cancer:
    "M6.5 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM17.5 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM6.5 5c5 0 9.5 1.8 13 5.5M17.5 19c-5 0-9.5-1.8-13-5.5",
  leo: "M7.5 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM10 12.2C10.5 7.5 12.5 4.5 15.5 4.5c2.5 0 3.8 2 3.3 4.8-.6 3.5-2.6 7-1.6 9.2.5 1.1 1.6 1.5 2.6.8",
  virgo:
    "M4 6v10M4 9c0-2 1.5-3 3-3s2.5 1 2.5 3v7M9.5 9c0-2 1.5-3 3-3s2.5 1 2.5 3v8c0 2 1 3 3 3M15 10.5c2-1.8 4.5-1.2 4.5 1.5 0 3.2-3 5.8-6.5 8",
  libra: "M4 18h16M4 14h4.5a3.5 3.5 0 1 1 7 0H20",
  scorpio:
    "M4 6v10M4 9c0-2 1.5-3 3-3s2.5 1 2.5 3v7M9.5 9c0-2 1.5-3 3-3s2.5 1 2.5 3v7.5c0 2 1.2 3 3 3l2.2-2.2M20.2 19.3l-2.6-.3m2.6.3-.3-2.6",
  sagittarius: "M5 19 19 5M12 5h7v7M7 10l7 7",
  capricorn:
    "M4 7c1.5-2 3.5-2 4.5 0v8.5c0 1.8 1.2 2.8 2.8 2.8 2.2 0 3.7-2 3.7-4.5s1.4-4 3.2-4 3 1.4 3 3.2c0 2.5-2.2 4.2-4.6 4.2-1.8 0-3-.8-3.4-2.2",
  aquarius: "M3 9l3-3 3 3 3-3 3 3 3-3 3 3M3 16l3-3 3 3 3-3 3 3 3-3 3 3",
  pisces: "M6.5 4c2.5 4 2.5 12 0 16M17.5 4c-2.5 4-2.5 12 0 16M4 12h16",
};

export type PlanetIconKind =
  | "sun"
  | "moon"
  | "mercury"
  | "venus"
  | "mars"
  | "jupiter"
  | "saturn"
  | "full-moon"
  | "new-moon"
  | "urn";

const PLANET_SVG_PATHS: Record<PlanetIconKind, { d?: string; circles?: Array<{ cx: number; cy: number; r: number; fill?: boolean }> }> = {
  sun: {
    circles: [
      { cx: 12, cy: 12, r: 7 },
      { cx: 12, cy: 12, r: 1.5, fill: true },
    ],
  },
  moon: {
    d: "M15.5 4.5a7.5 7.5 0 1 0 0 15 6 6 0 1 1 0-15Z",
  },
  mercury: {
    circles: [{ cx: 12, cy: 11, r: 4 }],
    d: "M8 4.2a4.5 4.5 0 0 0 8 0M12 15v6M9 18h6",
  },
  venus: {
    circles: [{ cx: 12, cy: 9, r: 5 }],
    d: "M12 14v7M9 18h6",
  },
  mars: {
    circles: [{ cx: 10, cy: 14, r: 5 }],
    d: "M13.6 10.4 19 5M14.5 5H19v4.5",
  },
  jupiter: {
    d: "M6 8.5c0-2.5 1.8-4 4-4s3.5 1.6 3.5 4c0 3.2-2.6 5.5-7.5 6.5h13M15.5 4v16",
  },
  saturn: {
    d: "M7 6h6M9.5 3.5v13c0 2.5 2 4 4.5 3.5M9.5 12c2-2 5.5-2 6.5 1 .8 2.4-.5 5.2-2 7",
  },
  "full-moon": {
    circles: [{ cx: 12, cy: 12, r: 7.5, fill: true }],
  },
  "new-moon": {
    circles: [{ cx: 12, cy: 12, r: 7.5 }],
  },
  urn: {
    d: "M9 4h6M10 4v2.5c0 1-1.5 1.8-2.5 2.8A6 6 0 0 0 6 13.5c0 3.6 2.7 6.5 6 6.5s6-2.9 6-6.5a6 6 0 0 0-1.5-4.2C15.5 8.3 14 7.5 14 6.5V4M7.5 11.5h9",
  },
};

export function ZodiacIcon({
  sign,
  className = "h-4 w-4 shrink-0",
  ...props
}: { sign: ZodiacId } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d={ZODIAC_SVG_PATHS[sign]} />
    </svg>
  );
}

export function PlanetIcon({
  kind,
  className = "h-4 w-4 shrink-0",
  ...props
}: { kind: PlanetIconKind } & SVGProps<SVGSVGElement>) {
  const def = PLANET_SVG_PATHS[kind];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {def.circles?.map((c, i) => (
        <circle
          key={i}
          cx={c.cx}
          cy={c.cy}
          r={c.r}
          fill={c.fill ? "currentColor" : "none"}
          fillOpacity={c.fill ? (kind === "full-moon" ? 0.85 : 1) : undefined}
        />
      ))}
      {def.d ? <path d={def.d} /> : null}
    </svg>
  );
}
