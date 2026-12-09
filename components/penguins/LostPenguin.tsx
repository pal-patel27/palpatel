import { Beak, Body, Cheeks, Feet, P, PenguinSvg, type PenguinProps } from "./parts";

const spiral = (cx: number, cy: number) =>
  `M${cx} ${cy} m-1 0 a1 1 0 1 1 2 0 a2.5 2.5 0 1 1 -5 0 a4 4 0 1 1 8 0 a5.5 5.5 0 1 1 -11 0`;

/** 404 penguin: dizzy and tangled in its own parachute. */
export default function LostPenguin({ title = "A dizzy penguin tangled in its parachute", ...props }: PenguinProps) {
  return (
    <PenguinSvg viewBox="0 0 220 250" title={title} {...props}>
      {/* floating question marks */}
      <g fontFamily="var(--font-space-grotesk), sans-serif" fontWeight="700" fill={P.accent}>
        <text x="182" y="46" fontSize="30" className="penguin-float">?</text>
        <text x="16" y="70" fontSize="20" className="penguin-float" style={{ animationDelay: "-1.5s" }} opacity="0.7">
          ?
        </text>
      </g>

      <g transform="translate(10 8) rotate(-7 100 140)">
        <g className="penguin-bob">
          <Feet />
          <Body />
          <Cheeks />
          {/* dizzy eyes */}
          <g fill="none" stroke={P.eye} strokeWidth="2" strokeLinecap="round">
            <path className="penguin-dizzy" d={spiral(85, 94)} />
            <path className="penguin-dizzy" d={spiral(115, 94)} />
          </g>
          <Beak />
          {/* flailing flippers */}
          <path d="M42 118 Q10 104 6 78 Q30 92 52 108 Z" fill={P.body} />
          <path d="M158 122 Q192 140 194 168 Q170 150 150 138 Z" fill={P.body} />

          {/* canopy draped over the head */}
          <path
            d="M36 78 Q56 18 120 24 Q172 30 174 80 Q163 70 152 82 Q141 72 130 84 Q119 74 108 85 Q97 75 86 85 Q74 73 62 83 Q50 70 36 78 Z"
            fill={P.primary}
          />
          <path d="M120 24 Q104 50 108 85" fill="none" stroke={P.accent} strokeWidth="10" opacity="0.8" />
          <path d="M70 34 Q66 60 62 83" fill="none" stroke={P.accent} strokeWidth="10" opacity="0.8" />
          <path d="M160 46 Q150 66 152 82" fill="none" stroke={P.accent} strokeWidth="9" opacity="0.8" />

          {/* tangled suspension lines */}
          <g fill="none" stroke={P.accentDeep} strokeWidth="1.6" opacity="0.75" strokeLinecap="round">
            <path d="M40 82 C60 150 150 112 166 160 C176 190 110 176 70 196" />
            <path d="M174 84 C150 140 60 128 48 168 C40 196 120 200 150 186" />
            <path d="M100 86 C120 120 60 140 90 170 C110 190 140 170 130 150" />
          </g>
        </g>
      </g>
    </PenguinSvg>
  );
}
