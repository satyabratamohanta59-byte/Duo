"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Custom cursor: small dot + trailing ring.
 * Ring scales up over interactive elements ([data-cursor], a, button).
 * Optional label via data-cursor="View" etc.
 * Hidden entirely on touch devices via CSS media query.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    let visible = false;

    const onMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(
        "a, button, [data-cursor]"
      ) as HTMLElement | null;
      if (target) {
        const text = target.getAttribute("data-cursor");
        if (text && text !== "true") {
          label.textContent = text;
          gsap.to(ring, {
            scale: 3.2,
            backgroundColor: "rgba(255,255,255,0.95)",
            duration: 0.35,
            ease: "power3.out",
          });
          gsap.to(label, { opacity: 1, duration: 0.25 });
          gsap.to(dot, { opacity: 0, duration: 0.2 });
        } else {
          gsap.to(ring, {
            scale: 1.8,
            backgroundColor: "rgba(255,255,255,0.06)",
            duration: 0.35,
            ease: "power3.out",
          });
        }
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(
        "a, button, [data-cursor]"
      );
      if (target) {
        gsap.to(ring, {
          scale: 1,
          backgroundColor: "rgba(255,255,255,0)",
          duration: 0.35,
          ease: "power3.out",
        });
        gsap.to(label, { opacity: 0, duration: 0.2 });
        gsap.to(dot, { opacity: 1, duration: 0.2 });
      }
    };

    const onDown = () => gsap.to(ring, { scale: 0.85, duration: 0.15 });
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.3, ease: "back.out(3)" });

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mouseout", onOut, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[9999] hidden [@media(hover:hover)]:block"
    >
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-[6px] w-[6px] rounded-full bg-white mix-blend-difference"
      />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 mix-blend-difference"
      >
        <span
          ref={labelRef}
          className="text-[8px] font-semibold uppercase tracking-widest text-black opacity-0"
        >
          View
        </span>
      </div>
    </div>
  );
}
