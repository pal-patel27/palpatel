import { Body, Face, Feet, P, PenguinSvg, type PenguinProps } from "./parts";

/** CS Penguin: round glasses, typing on a laptop. */
export default function LaptopPenguin({ title = "CS penguin typing on a laptop", ...props }: PenguinProps) {
  return (
    <PenguinSvg viewBox="0 0 200 240" title={title} {...props}>
      <g className="penguin-bob">
        <Feet />
        <Body />
        <Face blinkDelay="0.4s" />
        {/* glasses */}
        <g fill="none" stroke={P.eye} strokeWidth="2.5">
          <circle cx="85" cy="92" r="11" />
          <circle cx="115" cy="92" r="11" />
          <path d="M96 91 Q100 88 104 91" />
          <path d="M74 90 L62 86" />
          <path d="M126 90 L138 86" />
        </g>
        {/* screen glow on belly */}
        <ellipse cx="100" cy="150" rx="40" ry="14" fill={P.primary} opacity="0.25" className="penguin-glow" />

        {/* laptop: lid (back of screen faces viewer) */}
        <rect x="58" y="138" width="84" height="56" rx="7" fill={P.primary} />
        <rect x="58" y="138" width="84" height="56" rx="7" fill="none" stroke={P.accent} strokeWidth="2" />
        <text
          x="100"
          y="172"
          textAnchor="middle"
          fontFamily="ui-monospace, monospace"
          fontSize="16"
          fontWeight="700"
          fill={P.white}
        >
          {"</>"}
        </text>
        {/* laptop base */}
        <path d="M48 194 H152 L146 202 H54 Z" fill={P.accent} />

        {/* typing flippers reaching over the lid edges */}
        <path className="penguin-type-l" d="M44 118 Q30 150 54 186 Q66 176 62 150 Z" fill={P.body} />
        <path className="penguin-type-r" d="M156 118 Q170 150 146 186 Q134 176 138 150 Z" fill={P.body} />
      </g>
    </PenguinSvg>
  );
}
