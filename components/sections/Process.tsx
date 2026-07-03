"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHead from "../SectionHead";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { n: "01", title: "Discover", desc: "We interrogate the brief. Goals, audience, competitors, constraints — before a single pixel exists." },
  { n: "02", title: "Design", desc: "Art direction, typography systems, motion language. Presented as a living prototype, not a static PDF." },
  { n: "03", title: "Prototype", desc: "Interactions tested in the browser. If it doesn't feel right at 60fps, it doesn't ship." },
  { n: "04", title: "Develop", desc: "Production-grade Next.js. Type-safe, accessible, obsessively performance-budgeted." },
  { n: "05", title: "Launch", desc: "Zero-drama deploys, analytics wired, SEO and OG polish. The unveiling matters." },
  { n: "06", title: "Support", desc: "We stay after launch. Iterations, experiments, growth — long-term partners, not vendors." },
];

export default function Process() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const root = rootRef.current!;
    const ctx = gsap.context(() => {
      // progress spine fills as you scroll
      gsap.fromTo(
        ".spine-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".steps",
            start: "top 65%",
            end: "bottom 60%",
            scrub: 0.5,
          },
        }
      );

      // each step lights up
      gsap.utils.toArray<HTMLElement>(".step").forEach((step) => {
        gsap.fromTo(
          step,
          { opacity: 0.25, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: step, start: "top 70%" },
          }
        );
        const dot = step.querySelector(".step-dot");
        if (dot) {
          gsap.fromTo(
            dot,
            { scale: 0, backgroundColor: "#222" },
            {
              scale: 1,
              backgroundColor: "#4d7cff",
              duration: 0.5,
              ease: "back.out(2.5)",
              scrollTrigger: { trigger: step, start: "top 70%" },
            }
          );
        }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="process" className="relative py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHead
          title="A method sharpened over dozens of launches."
          intro="Six stages, in the order they actually happen. The numbers are the point — nothing ships out of sequence."
        />

        <div className="steps relative mt-24 pl-8 md:pl-16">
          {/* spine */}
          <div className="absolute bottom-4 left-[5px] top-4 w-px bg-white/10 md:left-[13px]">
            <div
              className="spine-fill absolute inset-0 origin-top bg-gradient-to-b from-electric to-violet"
              style={{ boxShadow: "0 0 18px rgba(77,124,255,0.5)" }}
            />
          </div>

          <div className="space-y-20 md:space-y-28">
            {STEPS.map((s) => (
              <div key={s.n} className="step relative">
                <span className="step-dot absolute -left-[34px] top-2.5 h-[11px] w-[11px] rounded-full md:-left-[69px]" />
                <div className="flex flex-col gap-4 md:flex-row md:items-baseline md:gap-16">
                  <span className="font-display text-sm tabular-nums text-electric">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
                      {s.title}
                    </h3>
                    <p className="mt-4 max-w-lg text-sm leading-relaxed text-fog md:text-base">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
