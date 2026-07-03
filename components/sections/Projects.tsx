"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHead from "../SectionHead";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Pinned horizontal showcase. Section pins while cards travel sideways;
 * each card's inner visual counter-parallaxes for depth.
 * Visuals are generative CSS/SVG — no stock imagery.
 */

const PROJECTS = [
  {
    title: "Nocturne",
    cat: "E-commerce · 3D",
    year: "2025",
    result: "+212% conversions",
    hue: "#4d7cff",
    pattern: "orbits",
  },
  {
    title: "Halcyon Labs",
    cat: "SaaS · Brand + Web",
    year: "2025",
    result: "Seed → Series A site",
    hue: "#8b5cf6",
    pattern: "grid",
  },
  {
    title: "Mirage Hotels",
    cat: "Hospitality · Cinematic",
    year: "2024",
    result: "3× direct bookings",
    hue: "#3ec6b8",
    pattern: "waves",
  },
  {
    title: "Forge & Oak",
    cat: "Portfolio · Editorial",
    year: "2024",
    result: "Awwwards Honorable",
    hue: "#e0b45c",
    pattern: "rays",
  },
];

function Visual({ hue, pattern }: { hue: string; pattern: string }) {
  return (
    <svg
      viewBox="0 0 600 700"
      className="proj-visual absolute inset-0 h-full w-full will-change-transform"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <radialGradient id={`g-${pattern}`} cx="35%" cy="30%" r="90%">
          <stop offset="0%" stopColor={hue} stopOpacity="0.55" />
          <stop offset="55%" stopColor={hue} stopOpacity="0.12" />
          <stop offset="100%" stopColor="#090909" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="700" fill="#0d0d0f" />
      <rect width="600" height="700" fill={`url(#g-${pattern})`} />
      {pattern === "orbits" &&
        [90, 160, 240, 330].map((r) => (
          <circle key={r} cx="300" cy="350" r={r} fill="none" stroke={hue} strokeOpacity="0.25" strokeWidth="1" />
        ))}
      {pattern === "grid" &&
        Array.from({ length: 10 }).map((_, i) => (
          <g key={i} stroke={hue} strokeOpacity="0.18" strokeWidth="1">
            <line x1={i * 66} y1="0" x2={i * 66} y2="700" />
            <line x1="0" y1={i * 78} x2="600" y2={i * 78} />
          </g>
        ))}
      {pattern === "waves" &&
        Array.from({ length: 7 }).map((_, i) => (
          <path
            key={i}
            d={`M -50 ${180 + i * 60} Q 150 ${120 + i * 60} 300 ${180 + i * 60} T 650 ${180 + i * 60}`}
            fill="none"
            stroke={hue}
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
        ))}
      {pattern === "rays" &&
        Array.from({ length: 14 }).map((_, i) => (
          <line
            key={i}
            x1="300"
            y1="350"
            x2={300 + Math.cos((i / 14) * Math.PI * 2) * 420}
            y2={350 + Math.sin((i / 14) * Math.PI * 2) * 420}
            stroke={hue}
            strokeOpacity="0.2"
            strokeWidth="1"
          />
        ))}
    </svg>
  );
}

export default function Projects() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // reduced-motion users get the vertical stack at every viewport —
  // a pinned sideways scene is both a vestibular trigger and a content trap
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(prefersReducedMotion());
  }, []);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const root = rootRef.current!;
    const track = trackRef.current!;

    const mm = gsap.matchMedia();

    // desktop: pinned horizontal scroll
    mm.add("(min-width: 768px)", () => {
      const getDistance = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      // depth: visuals counter-drift inside their masks
      gsap.utils.toArray<HTMLElement>(".proj-card").forEach((card) => {
        const visual = card.querySelector(".proj-visual");
        if (!visual) return;
        gsap.fromTo(
          visual,
          { xPercent: -8, scale: 1.15 },
          {
            xPercent: 8,
            scale: 1.15,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });
    });

    // mobile: simple stacked reveals
    mm.add("(max-width: 767px)", () => {
      gsap.utils.toArray<HTMLElement>(".proj-card").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 85%" },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="work"
      className={`relative overflow-hidden ${reduced ? "py-24" : "py-24 md:py-0"}`}
    >
      <div className={reduced ? "" : "md:flex md:h-svh md:items-center"}>
        <div
          ref={trackRef}
          className={
            reduced
              ? "mx-auto flex max-w-7xl flex-col gap-10 px-6 md:px-12"
              : "flex flex-col gap-10 px-6 md:flex-row md:items-center md:gap-16 md:px-[8vw] md:will-change-transform"
          }
        >
          {/* intro panel */}
          <div className={`shrink-0 ${reduced ? "" : "md:w-[34vw]"}`}>
            <SectionHead
              title="Projects that moved numbers."
              intro="A few of the launches we're allowed to talk about — the gallery travels with your scroll."
            />
          </div>

          {PROJECTS.map((p) => (
            <article
              key={p.title}
              data-cursor="View Case"
              className={`proj-card group relative shrink-0 overflow-hidden rounded-3xl hairline ${
                reduced ? "" : "md:h-[72vh] md:w-[44vw]"
              }`}
            >
              <div
                className={`relative aspect-[6/7] overflow-hidden ${
                  reduced ? "md:aspect-[16/9]" : "md:h-full md:w-full"
                }`}
              >
                <Visual hue={p.hue} pattern={p.pattern} />

                {/* hover lift */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <span className="text-label">{p.cat}</span>
                      <h3 className="font-display mt-2 text-3xl font-bold tracking-tight transition-transform duration-500 ease-out group-hover:-translate-y-1 md:text-5xl">
                        {p.title}
                      </h3>
                    </div>
                    <span className="font-display text-sm text-mist">{p.year}</span>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="text-sm text-white/70">{p.result}</span>
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-electric group-hover:bg-electric/10">
                      ↗
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* outro panel */}
          <div className={`shrink-0 ${reduced ? "" : "md:w-[26vw]"}`}>
            <p className="font-display text-2xl font-semibold leading-snug md:text-3xl">
              Yours could be next.
            </p>
            <a
              href="#contact"
              data-cursor
              className="group mt-6 inline-flex items-center gap-3 text-sm font-medium text-electric"
            >
              Start a project
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
