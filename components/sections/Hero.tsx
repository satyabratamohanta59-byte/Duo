"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "../Magnetic";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const ParticleField = dynamic(() => import("../three/ParticleField"), {
  ssr: false,
});

const LINE_1 = "We Build Digital";
const LINE_2 = "Experiences That";
const LINE_3 = "Feel Alive";

function HeroLine({ text, accent = false }: { text: string; accent?: boolean }) {
  return (
    <span className="clip-line">
      <span className="hero-line inline-block will-change-transform">
        {text}
        {accent && (
          <span
            className="text-electric"
            style={{ textShadow: "0 0 32px rgba(77,124,255,0.55)" }}
          >
            .
          </span>
        )}
      </span>
    </span>
  );
}

export default function Hero({ ready }: { ready: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const [showParticles, setShowParticles] = useState(false);

  // WebGL is a progressive enhancement; skip for reduced-motion users
  useEffect(() => {
    if (!prefersReducedMotion()) setShowParticles(true);
  }, []);

  // entrance choreography — waits for preloader
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const root = rootRef.current!;
    const ctx = gsap.context(() => {
      gsap.set(root.querySelectorAll(".hero-line"), { yPercent: 110, rotate: 2 });
      gsap.set(".hero-sub", { y: 30, opacity: 0 });
      gsap.set(".hero-cta", { y: 24, opacity: 0 });
      gsap.set(".hero-meta", { opacity: 0 });

      const tl = gsap.timeline({ delay: 0.1 });
      tl.to(".hero-line", {
        yPercent: 0,
        rotate: 0,
        duration: 1.3,
        stagger: 0.12,
        ease: "power4.out",
      })
        .to(".hero-sub", { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, "-=0.7")
        .to(
          ".hero-cta",
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: "power3.out" },
          "-=0.7"
        )
        .to(".hero-meta", { opacity: 1, duration: 1.2, ease: "power2.out" }, "-=0.5");
    }, root);
    return () => ctx.revert();
  }, [ready]);

  // scroll exit: headline scales down, blurs, fades — cinematic handoff
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = rootRef.current!;
    const ctx = gsap.context(() => {
      gsap.to(".hero-inner", {
        scale: 0.92,
        opacity: 0,
        filter: "blur(8px)",
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom 40%",
          scrub: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // spotlight follows cursor
  useEffect(() => {
    const spot = spotRef.current;
    if (
      !spot ||
      prefersReducedMotion() ||
      window.matchMedia("(hover: none)").matches
    )
      return;
    const x = gsap.quickTo(spot, "x", { duration: 0.8, ease: "power3" });
    const y = gsap.quickTo(spot, "y", { duration: 0.8, ease: "power3" });
    const onMove = (e: MouseEvent) => {
      x(e.clientX - 300);
      y(e.clientY - 300);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      ref={rootRef}
      id="top"
      className="relative flex min-h-svh items-center justify-center overflow-hidden"
    >
      {/* aurora blobs */}
      <div
        className="aurora left-[-10%] top-[-15%] h-[55vw] w-[55vw]"
        style={{ background: "radial-gradient(circle, #4d7cff 0%, transparent 65%)" }}
      />
      <div
        className="aurora bottom-[-20%] right-[-10%] h-[50vw] w-[50vw]"
        style={{
          background: "radial-gradient(circle, #8b5cf6 0%, transparent 65%)",
          animationDelay: "-9s",
        }}
      />

      {/* mouse spotlight */}
      <div
        ref={spotRef}
        className="pointer-events-none absolute left-0 top-0 z-[1] h-[600px] w-[600px] rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(77,124,255,0.10) 0%, transparent 60%)",
        }}
      />

      {/* particles */}
      {showParticles && (
        <div className="absolute inset-0 z-[2]">
          <ParticleField />
        </div>
      )}

      {/* content */}
      <div className="hero-inner relative z-[3] mx-auto max-w-7xl px-6 text-center will-change-transform">
        <h1 className="font-display text-hero font-bold">
          <HeroLine text={LINE_1} />
          <HeroLine text={LINE_2} />
          <HeroLine text={LINE_3} accent />
        </h1>

        <p className="hero-sub mx-auto mt-8 max-w-xl text-base leading-relaxed text-fog md:text-lg">
          Premium websites engineered with world-class design, cinematic
          animations and exceptional performance.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
          <div className="hero-cta">
            <Magnetic strength={0.4}>
              <a
                href="#contact"
                data-cursor
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-8 py-4 text-sm font-semibold text-black"
              >
                <span className="relative z-10 transition-colors duration-400 group-hover:text-white">
                  Start a Project
                </span>
                <span className="relative z-10 transition-all duration-400 group-hover:translate-x-1 group-hover:text-white">
                  →
                </span>
                <span className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-electric to-violet transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </a>
            </Magnetic>
          </div>
          <div className="hero-cta">
            <Magnetic strength={0.4}>
              <a
                href="#work"
                data-cursor
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white/85 transition-colors duration-300 hover:border-white/45 hover:text-white"
              >
                View Our Work
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* bottom meta row */}
      <div className="hero-meta absolute inset-x-0 bottom-0 z-[3] flex items-center justify-between px-6 pb-7 md:px-12">
        <span className="text-label hidden sm:block">Two brothers · One studio</span>
        <div className="flex items-center gap-3 text-mist">
          <span className="text-[11px] uppercase tracking-[0.25em]">Scroll</span>
          <span className="relative h-10 w-px overflow-hidden bg-white/15">
            <span
              className="absolute inset-x-0 top-0 h-1/2 bg-white/70"
              style={{ animation: "scroll-hint 1.8s ease-in-out infinite" }}
            />
          </span>
        </div>
        <span className="text-label hidden sm:block">Est. 2021</span>
      </div>

      <style jsx>{`
        @keyframes scroll-hint {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(220%); }
        }
        @media (prefers-reduced-motion: reduce) {
          span[style] {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
