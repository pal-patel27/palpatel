import NowPlaying from "./NowPlaying";

/**
 * The circle on the centre line: "Get to know me" curves along the top,
 * the Now Playing card sits inside. The curved title jumps to the skydive section.
 */
export default function KnowMeCircle() {
  return (
    <div className="relative h-[320px] w-[320px]">
      <svg viewBox="0 0 300 300" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden={false}>
        <circle cx="150" cy="150" r="148" fill="#F5F0FF" stroke="#2A1B4D" strokeWidth="1.5" />
        <path id="know-me-arc" d="M 38 156 A 112 112 0 0 1 262 156" fill="none" />
        <a href="#get-to-know-me" className="group outline-none">
          <text
            className="fill-accent font-display text-[25px] font-bold tracking-[0.06em] transition-colors group-hover:fill-accent-deep group-focus-visible:underline"
          >
            <textPath href="#know-me-arc" startOffset="50%" textAnchor="middle">
              Get to know me ↓
            </textPath>
          </text>
        </a>
      </svg>
      <div className="absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 -rotate-3 transition-transform duration-300 hover:rotate-0">
        <NowPlaying />
      </div>
    </div>
  );
}
