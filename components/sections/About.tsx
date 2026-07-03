"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHead from "../SectionHead";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const STORY =
  "We are two brothers who grew up taking things apart to see how they worked. Now we build the web the same way — obsessively, pixel by pixel, frame by frame. No templates. No shortcuts. Every project is engineered from a blank canvas until it feels inevitable.";

export default function About() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const root = rootRef.current!;
    const ctx = gsap.context(() => {
      // scrub-driven word illumination: words brighten as you scroll through
      const words = root.querySelectorAll<HTMLElement>(".story-word");
      gsap.fromTo(
        words,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: root.querySelector(".story"),
            start: "top 75%",
            end: "bottom 45%",
            scrub: 0.4,
          },
        }
      );

      // proof strip slides in as one line
      gsap.fromTo(
        ".about-proof",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-proof", start: "top 88%" },
        }
      );

      // giant vertical label drifts with scroll
      gsap.to(".about-ghost", {
        yPercent: -25,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="about" className="relative overflow-hidden py-32 md:py-48">
      {/* ghost word */}
      <span
        aria-hidden
        className="about-ghost font-display pointer-events-none absolute -right-8 top-24 select-none text-[22vw] font-bold leading-none text-white/[0.025]"
      >
        DUO
      </span>

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHead title="Two brothers. One obsession." />

        <p className="story font-display mt-16 max-w-4xl text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-[1.4] tracking-tight">
          {STORY.split(" ").map((w, i) => (
            <span key={i} className="story-word inline-block">
              {w}&nbsp;
            </span>
          ))}
        </p>

        {/* proof, written as a sentence — not a stat grid */}
        <div className="about-proof mt-20 border-t border-line pt-8">
          <p className="max-w-3xl text-base leading-relaxed text-fog md:text-lg">
            <span className="font-display font-bold text-white">
              Forty-plus launches
            </span>{" "}
            in five years of building together — every one designed and coded
            in-house by the two of us, and iterated{" "}
            <span className="font-display font-bold text-white">
              until it&apos;s right
            </span>
            , not until it&apos;s due.
          </p>
        </div>
      </div>
    </section>
  );
}
