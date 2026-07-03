"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Splits text into words, each masked in its own overflow-hidden span,
 * revealed with a stagger when scrolled into view.
 */
export default function RevealText({
  children,
  as = "p",
  className = "",
  delay = 0,
  stagger = 0.035,
  once = true,
}: {
  children: string;
  as?: "p" | "h1" | "h2" | "h3" | "h4" | "span" | "div";
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const words = el.querySelectorAll<HTMLElement>(".rv-word");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { yPercent: 115, rotate: 3 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.9,
          delay,
          stagger,
          ease: "power4.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: once ? "play none none none" : "play none none reverse",
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, stagger, once]);

  return React.createElement(
    as,
    { ref, className, "aria-label": children },
    children.split(" ").map((word, i) => (
      <React.Fragment key={i}>
        <span
          aria-hidden
          className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-top"
        >
          <span className="rv-word inline-block will-change-transform">
            {word}
          </span>
        </span>{" "}
      </React.Fragment>
    ))
  );
}
