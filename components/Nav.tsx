"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Magnetic from "./Magnetic";
import { prefersReducedMotion } from "@/lib/motion";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Nav({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const items = ref.current!.querySelectorAll(".nav-item");
    gsap.fromTo(
      items,
      { y: -24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power3.out", delay: 0.4 }
    );
  }, [ready]);

  // hide on scroll down, show on scroll up
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const el = ref.current;
      if (!el) return;
      if (y > 120 && y > last) {
        gsap.to(el, { yPercent: -110, duration: 0.5, ease: "power3.out" });
      } else {
        gsap.to(el, { yPercent: 0, duration: 0.5, ease: "power3.out" });
      }
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={ref}
      className="fixed inset-x-0 top-0 z-[9000] flex items-center justify-between px-6 py-5 md:px-12"
    >
      <a
        href="#top"
        className="nav-item font-display text-lg font-bold tracking-tight"
      >
        DUO<span className="text-electric">®</span>
      </a>

      <nav className="hidden items-center gap-1 md:flex">
        {LINKS.map((l) => (
          <div key={l.href} className="nav-item">
            <Magnetic strength={0.25}>
              <a
                href={l.href}
                className="group relative rounded-full px-4 py-2.5 text-sm text-white/75 transition-colors duration-300 hover:text-white"
              >
                {l.label}
                <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-white transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </a>
            </Magnetic>
          </div>
        ))}
      </nav>

      <div className="nav-item">
        <Magnetic strength={0.3}>
          <a
            href="#contact"
            className="group relative overflow-hidden rounded-full border border-white/20 bg-void/60 px-5 py-2.5 text-sm font-medium backdrop-blur-sm transition-colors duration-300 hover:border-white/40"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
              Let&apos;s Talk
            </span>
            <span className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-white transition-transform duration-400 ease-out group-hover:scale-y-100" />
          </a>
        </Magnetic>
      </div>
    </header>
  );
}
