"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Purple custom cursor with a soft trailing glow.
 *
 * - Only activates on devices with a fine pointer that can hover (no touch).
 * - With prefers-reduced-motion, the trail is dropped and only the dot shows.
 * - Over links/buttons the ring grows for a subtle hover cue.
 * - Uses direct DOM writes inside requestAnimationFrame (no React re-renders).
 */
const TRAIL_LENGTH = 8;
const INTERACTIVE = "a, button, [role='button'], input, textarea, select, label, summary, [data-cursor='hover']";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [reduced, setReduced] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Decide whether to enable at all.
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setEnabled(fine.matches);
      setReduced(motion.matches);
    };
    update();
    fine.addEventListener("change", update);
    motion.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const mouse = { x: -100, y: -100 };
    const ring = { x: -100, y: -100, scale: 1, targetScale: 1 };
    const trail = Array.from({ length: TRAIL_LENGTH }, () => ({ x: -100, y: -100 }));
    let visible = false;
    let pressed = false;
    let raf = 0;

    const setOpacity = (o: number) => {
      if (dotRef.current) dotRef.current.style.opacity = String(o);
      if (ringRef.current) ringRef.current.style.opacity = String(o);
      trailRefs.current.forEach((el) => el && (el.style.opacity = String(o)));
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!visible) {
        visible = true;
        // Snap everything to the pointer on first appearance (no fly-in from the corner).
        ring.x = mouse.x;
        ring.y = mouse.y;
        trail.forEach((p) => ((p.x = mouse.x), (p.y = mouse.y)));
        setOpacity(1);
      }
      const target = e.target as Element | null;
      ring.targetScale = target?.closest?.(INTERACTIVE) ? 1.8 : 1;
    };
    const onLeave = () => {
      visible = false;
      setOpacity(0);
    };
    const onDown = () => (pressed = true);
    const onUp = () => (pressed = false);

    const tick = () => {
      // Dot: exact position.
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%) scale(${pressed ? 0.7 : 1})`;
      }

      // Ring: eased follow.
      const ease = reduced ? 1 : 0.2;
      ring.x += (mouse.x - ring.x) * ease;
      ring.y += (mouse.y - ring.y) * ease;
      ring.scale += (ring.targetScale * (pressed ? 0.85 : 1) - ring.scale) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${ring.scale})`;
      }

      // Trail: each point chases the one before it.
      if (!reduced) {
        let lead = { x: mouse.x, y: mouse.y };
        trail.forEach((p, i) => {
          p.x += (lead.x - p.x) * 0.35;
          p.y += (lead.y - p.y) * 0.35;
          const el = trailRefs.current[i];
          if (el) {
            const s = 1 - i / TRAIL_LENGTH;
            el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) scale(${s})`;
          }
          lead = p;
        });
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled, reduced]);

  if (!enabled) return null;

  const base = "pointer-events-none fixed left-0 top-0 z-[9999] rounded-full opacity-0 transition-opacity duration-200 will-change-transform";

  return (
    <div aria-hidden="true">
      {!reduced &&
        Array.from({ length: TRAIL_LENGTH }, (_, i) => (
          <div
            key={i}
            ref={(el) => {
              trailRefs.current[i] = el;
            }}
            className={`${base} h-3 w-3`}
            style={{ filter: `blur(${1 + i * 0.4}px)`, background: `rgb(183 156 255 / ${0.55 - i * 0.06})` }}
          />
        ))}
      <div
        ref={ringRef}
        className={`${base} h-9 w-9 border border-accent/50 bg-primary/10 shadow-[0_0_24px_rgb(183_156_255/0.55)]`}
      />
      <div ref={dotRef} className={`${base} h-2.5 w-2.5 bg-accent`} />
    </div>
  );
}
