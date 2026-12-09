import { Body, Face, Feet, P, PenguinSvg, type PenguinProps } from "./parts";

/** Business Penguin: purple suit, tie, briefcase. */
export default function SuitPenguin({ title = "Business penguin in a suit holding a briefcase", ...props }: PenguinProps) {
  return (
    <PenguinSvg viewBox="0 0 200 240" title={title} {...props}>
      <g className="penguin-bob" style={{ animationDelay: "-1.2s" }}>
        <Feet />
        <Body />
        <Face blinkDelay="2.1s" />

        {/* jacket */}
        <path
          d="M56 122 Q70 114 84 118 L100 168 L100 206 Q72 206 56 192 Q46 160 56 122 Z"
          fill={P.accent}
        />
        <path
          d="M144 122 Q130 114 116 118 L100 168 L100 206 Q128 206 144 192 Q154 160 144 122 Z"
          fill={P.accent}
        />
        {/* lapels */}
        <path d="M84 118 L80 134 L90 138 L100 168 Z" fill={P.accentDeep} />
        <path d="M116 118 L120 134 L110 138 L100 168 Z" fill={P.accentDeep} />
        {/* pocket square */}
        <path d="M122 150 L132 148 L130 156 Z" fill={P.lilac} />
        {/* tie */}
        <path d="M95 117 H105 L103 125 H97 Z" fill={P.accentDeep} />
        <path d="M97 125 H103 L107 150 L100 160 L93 150 Z" fill={P.accentDeep} />
        {/* buttons */}
        <circle cx="100" cy="180" r="2.6" fill={P.lilac} />
        <circle cx="100" cy="193" r="2.6" fill={P.lilac} />

        {/* left flipper (relaxed) */}
        <path d="M40 120 Q16 150 28 182 Q44 164 52 140 Z" fill={P.accent} />

        {/* briefcase + right flipper holding it */}
        <g className="penguin-sway">
          <path d="M158 168 Q158 158 168 158 Q178 158 178 168" fill="none" stroke={P.accentDeep} strokeWidth="4" />
          <rect x="146" y="166" width="44" height="32" rx="5" fill={P.accentDeep} />
          <rect x="146" y="178" width="44" height="3" fill={P.accent} />
          <rect x="164" y="176" width="8" height="7" rx="1.5" fill={P.primary} />
        </g>
        <path d="M156 118 Q178 140 170 164 Q156 152 148 138 Z" fill={P.accent} />
      </g>
    </PenguinSvg>
  );
}
