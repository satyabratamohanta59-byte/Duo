"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHead from "../SectionHead";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  { title: "Premium Website Design", tag: "Design", desc: "Interfaces that look expensive because they are considered — every pixel earns its place." },
  { title: "UI / UX", tag: "Design", desc: "Flows users glide through. Friction removed before it's felt." },
  { title: "Brand Identity", tag: "Brand", desc: "Logos, systems and voices that survive beyond the trend cycle." },
  { title: "Frontend Development", tag: "Engineering", desc: "Type-safe, GPU-smooth, obsessively optimized React & Next.js." },
  { title: "3D Experiences", tag: "Motion", desc: "WebGL scenes and shaders that make browsers feel like engines." },
  { title: "Animations", tag: "Motion", desc: "Choreographed motion with intent — nothing linear, nothing cheap." },
  { title: "Landing Pages", tag: "Growth", desc: "Single pages engineered to convert, built to be remembered." },
  { title: "Business Websites", tag: "Growth", desc: "Corporate without the corporate feel. Credibility, crafted." },
  { title: "Portfolio Websites", tag: "Growth", desc: "Work presented the way it deserves — cinematically." },
  { title: "Web Apps", tag: "Engineering", desc: "Products with real interfaces, real state, real performance budgets." },
];

export default function Services() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const root = rootRef.current!;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".svc-row",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: ".svc-list", start: "top 80%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="services" className="relative py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHead title="Everything a premium web presence needs." />

        <div className="svc-list mt-20">
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              data-cursor
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className="svc-row group relative border-t border-line py-7 transition-colors duration-500 last:border-b md:py-9"
            >
              <div className="flex items-baseline justify-between gap-6 px-1 md:px-4">
                <div className="flex items-baseline gap-5 md:gap-10">
                  <span className="font-display text-xs tabular-nums text-mist">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className={`font-display text-2xl font-semibold tracking-tight transition-all duration-500 md:text-4xl ${
                      active === i ? "translate-x-3 text-white" : "text-white/60"
                    }`}
                  >
                    {s.title}
                  </h3>
                </div>
                <span className="hidden shrink-0 rounded-full border border-white/12 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-mist md:block">
                  {s.tag}
                </span>
              </div>

              {/* expanding description */}
              <div
                className="grid transition-[grid-template-rows] duration-500 ease-out"
                style={{ gridTemplateRows: active === i ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <p className="max-w-xl px-1 pt-4 text-sm leading-relaxed text-fog md:px-4 md:pl-[4.5rem] md:text-base">
                    {s.desc}
                  </p>
                </div>
              </div>

              {/* hover fill line */}
              <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-electric transition-transform duration-700 ease-out group-hover:scale-x-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
