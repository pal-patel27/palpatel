import { skydiving } from "@/data/content";
import { orFallback } from "@/lib/todo";

/** Boarding-pass style jump log sitting on the centre line. */
export default function JumpLog() {
  const jumps = orFallback(skydiving.jumps, "");
  const first = orFallback(skydiving.firstJump, "");
  return (
    <div className="relative z-10 mx-auto w-full max-w-2xl overflow-hidden rounded-lg border-[1.5px] border-plum bg-card">
      <div className="flex items-center justify-between border-b-[1.5px] border-dashed border-plum px-5 py-3">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Jump log 🪂</p>
        {jumps && (
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-plum">
            Jumps: <span className="text-accent">{jumps}</span>
          </p>
        )}
      </div>
      <dl className="grid grid-cols-2 sm:grid-cols-4">
        {skydiving.log.map((l, i) => (
          <div
            key={l.label}
            className={`px-5 py-4 ${i % 2 === 1 ? "border-l-[1.5px] border-plum" : ""} ${i > 1 ? "border-t-[1.5px] border-plum sm:border-t-0" : ""} ${
              i === 2 ? "sm:border-l-[1.5px]" : ""
            }`}
          >
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-plum-soft">{l.label}</dt>
            <dd className="mt-1 font-display text-xl font-bold text-plum">{l.value}</dd>
          </div>
        ))}
      </dl>
      {first && <p className="border-t-[1.5px] border-plum px-5 py-3 text-sm text-plum-soft">First jump: {first}</p>}
    </div>
  );
}
