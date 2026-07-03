"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHead from "../SectionHead";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const METRICS = [
  { value: 98, suffix: "", label: "Avg. Lighthouse performance" },
  { value: 60, suffix: "fps", label: "Animation budget, enforced" },
  { value: 2.4, suffix: "s", label: "Median full load, worldwide", decimals: 1 },
  { value: 0, suffix: "", label: "Templates ever used" },
];

const COMPARISON: [string, string][] = [
  ["Generic template, seen everywhere", "Designed from zero, unmistakably yours"],
  ["Janky scroll, dead interactions", "Cinematic 60fps choreography"],
  ["Slow loads bleeding conversions", "Performance-budgeted every release"],
  ["Handed off and forgotten", "Long-term partners after launch"],
];

export default function WhyUs() {
  const rootRef = useRef<HTMLElement>(null);
  const [slider, setSlider] = useState(50);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const root = rootRef.current!;
    const ctx = gsap.context(() => {
      // counters — markup holds the final value; animation counts up to it
      gsap.utils.toArray<HTMLElement>(".metric-num").forEach((el) => {
        const target = parseFloat(el.dataset.value || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const obj = { v: 0 };
        el.textContent = (0).toFixed(decimals);
        gsap.to(obj, {
          v: target,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => {
            el.textContent = obj.v.toFixed(decimals);
          },
        });
      });

      gsap.fromTo(
        ".why-row",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".why-rows", start: "top 80%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHead title="The difference is measurable." />

        {/* metrics */}
        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/[0.06] lg:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label} className="bg-void p-8 md:p-10">
              <div className="font-display flex items-baseline text-5xl font-bold md:text-6xl">
                <span
                  className="metric-num tabular-nums"
                  data-value={m.value}
                  data-decimals={m.decimals ?? 0}
                >
                  {m.value}
                </span>
                <span className="text-electric">{m.suffix}</span>
              </div>
              <p className="mt-3 text-sm text-mist">{m.label}</p>
            </div>
          ))}
        </div>

        {/* before / after slider */}
        <div className="mt-24 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Before vs. after us.
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-fog">
              Drag the handle. Most agencies deliver the left column and call
              it done. We consider the left column a bug report.
            </p>

            <div className="why-rows mt-10 space-y-4">
              {COMPARISON.map(([before, after], i) => (
                <div key={i} className="why-row grid grid-cols-2 gap-4 text-sm">
                  <div className="rounded-xl border border-white/[0.06] bg-panel p-4 text-white/55 line-through decoration-white/25">
                    {before}
                  </div>
                  <div className="rounded-xl border border-white/12 bg-panel-2 p-4 text-white/90">
                    {after}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* interactive compare panel */}
          <div
            className="relative aspect-[4/3] select-none overflow-hidden rounded-3xl hairline"
            data-cursor="Drag"
          >
            {/* after side */}
            <div className="absolute inset-0 bg-panel">
              <div className="absolute inset-0" style={{ background: "radial-gradient(80% 80% at 30% 20%, rgba(77,124,255,0.18), transparent 60%)" }} />
              <div className="absolute inset-0 flex flex-col items-start justify-end p-10">
                <span className="text-label mb-3 text-electric">After</span>
                <div className="font-display text-4xl font-bold leading-tight md:text-5xl">
                  Alive.<br />Fast.<br />Unforgettable.
                </div>
              </div>
            </div>

            {/* before side, clipped */}
            <div
              className="absolute inset-0 bg-[#1a1a1a]"
              style={{ clipPath: `inset(0 ${100 - slider}% 0 0)` }}
            >
              <div className="absolute inset-0 flex flex-col items-start justify-end p-10">
                <span className="text-label mb-3">Before</span>
                <div className="font-display text-4xl font-bold leading-tight text-white/25 md:text-5xl">
                  Static.<br />Slow.<br />Forgettable.
                </div>
              </div>
            </div>

            {/* handle */}
            <div
              className="absolute bottom-0 top-0 z-10 w-px bg-white/60"
              style={{ left: `${slider}%` }}
            >
              <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-xs font-bold text-black shadow-[0_0_30px_rgba(255,255,255,0.35)]">
                ⇄
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              value={slider}
              onChange={(e) => setSlider(Number(e.target.value))}
              aria-label="Compare before and after"
              className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
