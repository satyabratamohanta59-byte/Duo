"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const root = rootRef.current!;
    const ctx = gsap.context(() => {
      // giant wordmark rises from below the fold
      gsap.fromTo(
        ".footer-mark",
        { yPercent: 40, opacity: 0.2 },
        {
          yPercent: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 90%",
            end: "bottom bottom",
            scrub: 0.5,
          },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={rootRef} className="relative overflow-hidden border-t border-line">
      <div className="mx-auto max-w-7xl px-6 pt-16 md:px-12">
        <div className="flex flex-col justify-between gap-8 pb-16 md:flex-row md:items-end">
          <div>
            <p className="font-display text-xl font-bold">DUO<span className="text-electric">®</span></p>
            <p className="mt-2 max-w-xs text-sm text-fog">
              Two brothers building digital experiences that feel alive.
            </p>
          </div>
          <div className="flex gap-10 text-sm">
            <div className="space-y-2">
              <p className="text-label">Site</p>
              {["Work", "Services", "Process", "Contact"].map((l) => (
                <a
                  key={l}
                  href={`#${l.toLowerCase()}`}
                  className="block py-0.5 text-fog transition-colors duration-300 hover:text-white"
                >
                  {l}
                </a>
              ))}
            </div>
            <div className="space-y-2">
              <p className="text-label">Legal</p>
              <p className="text-mist">© {new Date().getFullYear()} DUO Studio</p>
              <p className="text-mist">All rights reserved</p>
            </div>
          </div>
        </div>

        {/* giant clipped wordmark */}
        <div className="overflow-hidden leading-none" aria-hidden>
          <div className="footer-mark font-display select-none text-center text-[26vw] font-bold leading-[0.78] tracking-tight text-white/[0.06] will-change-transform">
            DUO®
          </div>
        </div>
      </div>
    </footer>
  );
}
