"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHead from "../SectionHead";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const STACK = [
  { name: "React", note: "UI runtime" },
  { name: "Next.js", note: "Framework" },
  { name: "TypeScript", note: "Type safety" },
  { name: "Tailwind", note: "Styling" },
  { name: "GSAP", note: "Motion" },
  { name: "Framer Motion", note: "Micro-interactions" },
  { name: "Three.js", note: "3D / WebGL" },
  { name: "Lenis", note: "Smooth scroll" },
  { name: "GLSL", note: "Shaders" },
  { name: "Vercel", note: "Edge deploys" },
];

export default function Stack() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const root = rootRef.current!;
    const ctx = gsap.context(() => {
      const chips = gsap.utils.toArray<HTMLElement>(".stack-chip");

      // staggered entrance
      gsap.fromTo(
        chips,
        { y: 50, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: { each: 0.06, from: "random" },
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: ".stack-cloud", start: "top 80%" },
        }
      );

      // perpetual gentle float, randomized per chip
      chips.forEach((chip, i) => {
        gsap.to(chip, {
          y: () => gsap.utils.random(-10, 10),
          duration: () => gsap.utils.random(2.4, 4),
          delay: i * 0.13,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // tilt toward cursor
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    gsap.to(el, {
      rotateX: rx,
      rotateY: ry,
      scale: 1.06,
      duration: 0.4,
      ease: "power2.out",
      transformPerspective: 500,
    });
  };
  const onLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.6, ease: "power3.out" });
  };

  return (
    <section ref={rootRef} className="relative py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHead title="Tools chosen for speed and feel." />

        <div className="stack-cloud mt-20 flex flex-wrap justify-center gap-4 md:gap-6">
          {STACK.map((t) => (
            <div
              key={t.name}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
              data-cursor
              className="stack-chip group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-panel px-6 py-4 will-change-transform transition-colors duration-300 hover:border-white/20 md:px-8 md:py-5"
            >
              <span className="h-2 w-2 rounded-full bg-electric opacity-60 transition-opacity duration-300 group-hover:opacity-100" style={{ boxShadow: "0 0 12px rgba(77,124,255,0.8)" }} />
              <span>
                <span className="font-display block text-lg font-semibold md:text-xl">
                  {t.name}
                </span>
                <span className="block text-xs text-fog">{t.note}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
