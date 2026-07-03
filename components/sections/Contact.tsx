"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "../Magnetic";
import RevealText from "../RevealText";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "X / Twitter", href: "https://x.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
];

const CHANNELS = [
  {
    label: "Email",
    value: "hello@duostudio.dev",
    href: "mailto:hello@duostudio.dev",
    external: false,
  },
  {
    label: "WhatsApp",
    value: "Chat with us directly",
    href: "https://wa.me/10000000000",
    external: true,
  },
  {
    label: "Book a call",
    value: "30 min discovery — free",
    href: "https://calendly.com",
    external: true,
  },
];

export default function Contact() {
  const rootRef = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const root = rootRef.current!;
    const ctx = gsap.context(() => {
      // final CTA scales in with glow
      gsap.fromTo(
        ".cta-btn",
        { scale: 0.85, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.1,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: ".cta-btn", start: "top 88%" },
        }
      );

      gsap.fromTo(
        ".contact-field",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: ".contact-form", start: "top 82%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section ref={rootRef} id="contact" className="relative overflow-hidden pb-24 pt-32 md:pt-48">
      {/* aurora finale */}
      <div
        className="aurora left-1/2 top-0 h-[60vw] w-[60vw] -translate-x-1/2"
        style={{ background: "radial-gradient(circle, #4d7cff 0%, #8b5cf6 40%, transparent 70%)", opacity: 0.12 }}
      />

      <div className="relative mx-auto max-w-7xl px-6 text-center md:px-12">
        <div className="mx-auto h-px w-16 bg-line" aria-hidden />
        <RevealText
          as="h2"
          className="font-display text-giant mx-auto mt-10 max-w-4xl font-bold"
          stagger={0.06}
        >
          Ready to build something unforgettable?
        </RevealText>

        <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-fog md:text-base">
          Tell us what you&apos;re dreaming about. We reply within 24 hours —
          usually much faster.
        </p>

        <div className="cta-btn mt-14">
          <Magnetic strength={0.35}>
            <a
              href="mailto:hello@duostudio.dev"
              data-cursor
              className="group relative inline-flex items-center gap-4 rounded-full bg-white px-12 py-6 text-lg font-semibold text-black transition-shadow duration-500 hover:shadow-[0_0_80px_rgba(77,124,255,0.45)]"
            >
              <span className="relative z-10 transition-colors duration-400 group-hover:text-white">
                Let&apos;s Build Together
              </span>
              <span className="relative z-10 transition-all duration-400 group-hover:translate-x-1.5 group-hover:text-white">→</span>
              <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-gradient-to-r from-electric to-violet transition-transform duration-500 ease-out group-hover:scale-x-100" />
            </a>
          </Magnetic>
        </div>

        {/* form + channels */}
        <div className="mx-auto mt-28 grid max-w-5xl gap-12 text-left lg:grid-cols-[1.3fr_1fr]">
          <form onSubmit={onSubmit} className="contact-form glass rounded-3xl p-8 md:p-10">
            {sent ? (
              <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-electric/15 text-2xl text-electric">✓</span>
                <p className="font-display mt-6 text-2xl font-bold">Message received.</p>
                <p className="mt-2 text-sm text-fog">We&apos;ll be in your inbox within 24 hours.</p>
              </div>
            ) : (
              <>
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="contact-field block">
                    <span className="text-label">Name</span>
                    <input
                      required
                      name="name"
                      autoComplete="name"
                      className="mt-2 w-full border-b border-white/15 bg-transparent py-3 text-base outline-none transition-colors duration-300 placeholder:text-white/50 focus:border-electric"
                      placeholder="Jane Cooper"
                    />
                  </label>
                  <label className="contact-field block">
                    <span className="text-label">Email</span>
                    <input
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                      className="mt-2 w-full border-b border-white/15 bg-transparent py-3 text-base outline-none transition-colors duration-300 placeholder:text-white/50 focus:border-electric"
                      placeholder="jane@company.com"
                    />
                  </label>
                </div>
                <label className="contact-field mt-6 block">
                  <span className="text-label">Budget</span>
                  <select
                    name="budget"
                    defaultValue=""
                    className="mt-2 w-full appearance-none border-b border-white/15 bg-transparent py-3 text-base text-white outline-none transition-colors duration-300 focus:border-electric [&>option]:bg-panel"
                  >
                    <option value="" disabled>Select a range</option>
                    <option>$5k – $10k</option>
                    <option>$10k – $25k</option>
                    <option>$25k – $50k</option>
                    <option>$50k+</option>
                  </select>
                </label>
                <label className="contact-field mt-6 block">
                  <span className="text-label">Project</span>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    className="mt-2 w-full resize-none border-b border-white/15 bg-transparent py-3 text-base outline-none transition-colors duration-300 placeholder:text-white/50 focus:border-electric"
                    placeholder="Tell us about it — the ambition matters more than the details."
                  />
                </label>
                <button
                  type="submit"
                  data-cursor
                  className="contact-field group mt-10 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition-shadow duration-400 hover:shadow-[0_0_50px_rgba(77,124,255,0.35)]"
                >
                  Send Message
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </button>
              </>
            )}
          </form>

          <div>
            {CHANNELS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                data-cursor
                {...(c.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex items-baseline justify-between gap-6 border-t border-line py-6 transition-colors duration-300 first:border-t-0 first:pt-0"
              >
                <span className="text-label shrink-0 pt-1">{c.label}</span>
                <span className="font-display text-right text-lg font-semibold transition-colors duration-300 group-hover:text-electric">
                  {c.value}
                  <span className="ml-2 inline-block text-sm text-mist transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-electric">
                    ↗
                  </span>
                </span>
              </a>
            ))}

            <div className="border-t border-line py-6">
              <span className="text-label">Socials</span>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 text-sm text-fog transition-colors duration-300 hover:text-white"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
