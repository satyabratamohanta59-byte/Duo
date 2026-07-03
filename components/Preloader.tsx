"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

const SESSION_KEY = "duo-preloaded";

/**
 * Loading screen: counter climbs 0→100 with eased increments,
 * logo letters reveal, then the whole screen splits open like curtains.
 * Plays once per session; skipped entirely for reduced-motion users.
 * Fires `onDone` when the exit animation completes so the hero can enter.
 */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  // null = undecided (SSR-safe), false = skip, true = play
  const [shouldPlay, setShouldPlay] = useState<boolean | null>(null);

  useEffect(() => {
    const skip =
      prefersReducedMotion() || sessionStorage.getItem(SESSION_KEY) === "1";
    if (skip) {
      setShouldPlay(false);
      onDone();
    } else {
      setShouldPlay(true);
    }
  }, [onDone]);

  useEffect(() => {
    if (shouldPlay !== true) return;
    const root = rootRef.current!;
    const counter = counterRef.current!;
    const letters = root.querySelectorAll<HTMLElement>(".pl-letter");
    const panels = root.querySelectorAll<HTMLElement>(".pl-panel");
    const progress = { value: 0 };

    document.documentElement.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.style.overflow = "";
        sessionStorage.setItem(SESSION_KEY, "1");
        setShouldPlay(false);
        onDone();
      },
    });

    tl.fromTo(
      letters,
      { yPercent: 120 },
      { yPercent: 0, duration: 0.9, stagger: 0.07, ease: "power4.out" }
    )
      .to(
        progress,
        {
          value: 100,
          duration: 2.1,
          ease: "power2.inOut",
          onUpdate: () => {
            counter.textContent = String(Math.round(progress.value)).padStart(3, "0");
          },
        },
        "<0.2"
      )
      .to(counter, { opacity: 0, y: -20, duration: 0.4, ease: "power2.in" })
      .to(
        letters,
        { yPercent: -120, duration: 0.7, stagger: 0.05, ease: "power3.in" },
        "<"
      )
      .to(panels, {
        yPercent: (i) => (i === 0 ? -100 : 100),
        duration: 1.0,
        ease: "power4.inOut",
      });

    return () => {
      tl.kill();
      document.documentElement.style.overflow = "";
    };
  }, [shouldPlay, onDone]);

  // Render the cover during SSR and while undecided so the first paint
  // never flashes the page before the curtain; unmount once done/skipped.
  if (shouldPlay === false) return null;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[9995]" aria-hidden>
      {/* split panels */}
      <div className="pl-panel absolute inset-x-0 top-0 h-1/2 bg-void">
        <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />
      </div>
      <div className="pl-panel absolute inset-x-0 bottom-0 h-1/2 bg-void" />

      {/* logo */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="overflow-hidden">
          <div className="font-display flex text-[clamp(3rem,8vw,6rem)] font-bold tracking-tight">
            {"DUO®".split("").map((c, i) => (
              <span key={i} className="pl-letter inline-block will-change-transform">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* counter */}
      <span
        ref={counterRef}
        className="font-display absolute bottom-8 right-8 text-sm tabular-nums tracking-[0.3em] text-mist"
      >
        000
      </span>

      <span className="text-label absolute bottom-8 left-8">
        Crafting the experience
      </span>
    </div>
  );
}
