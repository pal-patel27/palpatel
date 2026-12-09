import { SkydiverPenguin } from "../penguins";
import { links } from "@/data/content";

/**
 * Bottom of the centre line: a skydiving penguin drifting down, trailing a
 * "let's chat" sign. Clicking it opens an email to Pal.
 */
export default function SkydiveChat() {
  return (
    <a
      href={`mailto:${links.email}`}
      aria-label={`Let's chat: email ${links.email}`}
      className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1"
    >
      <SkydiverPenguin title="" className="h-[132px] w-auto transition duration-500 group-hover:scale-105" />
      {/* tow lines to the sign */}
      <svg viewBox="0 0 120 22" className="-mt-1 h-[22px] w-[120px]" aria-hidden>
        <path d="M52 0 L14 21 M68 0 L106 21" stroke="#2A1B4D" strokeWidth="1.3" fill="none" />
      </svg>
      <span className="penguin-sign -mt-px rounded-lg border-[1.5px] border-plum bg-card px-5 py-2 font-display text-lg font-bold text-plum shadow-soft transition-colors group-hover:bg-accent group-hover:text-white">
        let&apos;s chat ✉
      </span>
    </a>
  );
}
