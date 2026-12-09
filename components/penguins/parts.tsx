/**
 * Shared building blocks for the penguin mascots.
 * All penguins are drawn in a 200 × 240 coordinate space, centred on x = 100.
 * Colours are tinted to the site palette; tweak them here.
 */
import type { ReactNode, SVGProps } from "react";

export const P = {
  body: "#3B2A6E", // deep purple "black"
  bodyShade: "#2E2058",
  belly: "#FBF8FF",
  bellyShade: "#E9E0FF",
  eye: "#1E1238",
  beak: "#FFB27A", // small warm accent so the face reads; swap for "#B79CFF" for all-purple
  cheek: "#B79CFF",
  primary: "#B79CFF",
  accent: "#6B4EE6",
  accentDeep: "#4F35C2",
  lilac: "#E9E0FF",
  white: "#FFFFFF",
};

export type PenguinProps = {
  className?: string;
  /** Accessible label. Pass "" to mark the penguin as decorative. */
  title?: string;
  /** Turn idle animation on/off (still respects prefers-reduced-motion). */
  animated?: boolean;
} & Omit<SVGProps<SVGSVGElement>, "children">;

export function PenguinSvg({
  title,
  viewBox,
  className,
  animated = true,
  children,
  ...rest
}: PenguinProps & { viewBox: string; children: ReactNode }) {
  const decorative = title === "";
  return (
    <svg
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      className={`${animated ? "penguin-animated" : ""} overflow-visible ${className ?? ""}`}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title}
      {...rest}
    >
      {children}
    </svg>
  );
}

/** Feet sit under everything else. */
export function Feet() {
  return (
    <g fill={P.beak}>
      <ellipse cx="80" cy="211" rx="15" ry="6" />
      <ellipse cx="120" cy="211" rx="15" ry="6" />
    </g>
  );
}

/** Egg-shaped body + belly + heart-shaped face mask. */
export function Body() {
  return (
    <g>
      <path
        d="M100 38 C146 38 166 86 166 136 C166 186 140 212 100 212 C60 212 34 186 34 136 C34 86 54 38 100 38 Z"
        fill={P.body}
      />
      {/* belly */}
      <path
        d="M100 80 C130 80 146 112 146 146 C146 182 126 204 100 204 C74 204 54 182 54 146 C54 112 70 80 100 80 Z"
        fill={P.belly}
      />
      {/* face mask (two overlapping circles = soft heart) */}
      <circle cx="82" cy="92" r="22" fill={P.belly} />
      <circle cx="118" cy="92" r="22" fill={P.belly} />
      {/* subtle belly shading */}
      <path d="M62 170 C70 194 86 204 100 204 C84 196 70 186 62 170 Z" fill={P.bellyShade} />
    </g>
  );
}

/** Eyes with highlight. `blink` wraps them in the blink animation group. */
export function Eyes({ delay = "0s" }: { delay?: string }) {
  return (
    <g className="penguin-blink" style={{ animationDelay: delay }}>
      <circle cx="85" cy="92" r="6" fill={P.eye} />
      <circle cx="115" cy="92" r="6" fill={P.eye} />
      <circle cx="87" cy="90" r="2" fill={P.white} />
      <circle cx="117" cy="90" r="2" fill={P.white} />
    </g>
  );
}

export function Beak() {
  return <path d="M91 104 Q100 97 109 104 Q100 117 91 104 Z" fill={P.beak} />;
}

export function Cheeks() {
  return (
    <g fill={P.cheek} opacity="0.55">
      <ellipse cx="70" cy="106" rx="7" ry="4" />
      <ellipse cx="130" cy="106" rx="7" ry="4" />
    </g>
  );
}

/** Default resting flippers. */
export function Flippers() {
  return (
    <g fill={P.body}>
      <path d="M40 116 Q14 148 26 182 Q42 162 50 138 Z" />
      <path d="M160 116 Q186 148 174 182 Q158 162 150 138 Z" />
    </g>
  );
}

/** Face = eyes + beak + cheeks. */
export function Face({ blinkDelay }: { blinkDelay?: string }) {
  return (
    <>
      <Cheeks />
      <Eyes delay={blinkDelay} />
      <Beak />
    </>
  );
}
