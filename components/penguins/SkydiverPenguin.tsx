import { Body, Face, Feet, P, PenguinSvg, type PenguinProps } from "./parts";

/** Gores of the parachute canopy, alternating colours. */
const gores = [
  { d: "M100 14 Q30 20 16 78 Q37 68 58 78 Q68 32 100 14 Z", fill: P.accent },
  { d: "M100 14 Q68 32 58 78 Q79 68 100 78 Z", fill: P.primary },
  { d: "M100 14 L100 78 Q121 68 142 78 Q132 32 100 14 Z", fill: P.accent },
  { d: "M100 14 Q132 32 142 78 Q163 68 184 78 Q170 20 100 14 Z", fill: P.primary },
];

/** Skydiver penguin hanging from a parachute, with goggles. */
export default function SkydiverPenguin({ title = "Penguin skydiving with a purple parachute", ...props }: PenguinProps) {
  return (
    <PenguinSvg viewBox="0 0 200 290" title={title} {...props}>
      <g className="penguin-chute">
        {/* canopy */}
        {gores.map((g, i) => (
          <path key={i} d={g.d} fill={g.fill} />
        ))}
        <path d="M100 14 Q30 20 16 78" fill="none" stroke={P.accentDeep} strokeWidth="1.5" opacity="0.5" />
        {/* suspension lines */}
        <g stroke={P.accentDeep} strokeWidth="1.3" opacity="0.7">
          <line x1="16" y1="78" x2="52" y2="182" />
          <line x1="58" y1="78" x2="52" y2="182" />
          <line x1="100" y1="78" x2="52" y2="182" />
          <line x1="100" y1="78" x2="148" y2="182" />
          <line x1="142" y1="78" x2="148" y2="182" />
          <line x1="184" y1="78" x2="148" y2="182" />
        </g>

        {/* penguin, scaled down under the canopy */}
        <g transform="translate(32 140) scale(0.68)">
          <Feet />
          <Body />
          <Face blinkDelay="1s" />
          {/* goggles on forehead */}
          <rect x="62" y="56" width="76" height="8" rx="4" fill={P.accentDeep} />
          <circle cx="86" cy="60" r="10" fill={P.primary} stroke={P.accentDeep} strokeWidth="3" />
          <circle cx="114" cy="60" r="10" fill={P.primary} stroke={P.accentDeep} strokeWidth="3" />
          <circle cx="83" cy="57" r="3" fill={P.white} opacity="0.8" />
          <circle cx="111" cy="57" r="3" fill={P.white} opacity="0.8" />
          {/* harness straps */}
          <path d="M60 120 L100 170 L140 120" fill="none" stroke={P.accent} strokeWidth="6" strokeLinecap="round" />
          <circle cx="100" cy="170" r="6" fill={P.accentDeep} />
          {/* raised flippers holding the lines */}
          <path d="M44 120 Q18 90 30 60 Q50 82 58 112 Z" fill={P.body} />
          <path d="M156 120 Q182 90 170 60 Q150 82 142 112 Z" fill={P.body} />
        </g>
      </g>
    </PenguinSvg>
  );
}
