"use client";

import { useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import SectionHead from "../SectionHead";

const FAQS = [
  {
    q: "How much does a project cost?",
    a: "Most engagements land between $10,000 and $50,000 depending on scope — pages, motion complexity, 3D, integrations. We quote fixed prices after a discovery call, so there are never surprises.",
  },
  {
    q: "How long does a build take?",
    a: "A landing page: 3–4 weeks. A full marketing site with custom motion: 6–10 weeks. We'd rather tell you a real date than a flattering one.",
  },
  {
    q: "Do you work with templates?",
    a: "Never. Every layout, animation and component is designed and coded for you from zero. That's the entire point of hiring us.",
  },
  {
    q: "Who will actually work on my project?",
    a: "Us. Two brothers — one design-led, one engineering-led. Nothing is outsourced, nothing is delegated to juniors, because there are none.",
  },
  {
    q: "What happens after launch?",
    a: "Every project includes 30 days of post-launch support. After that, most clients keep us on a monthly retainer for iterations, experiments and new pages.",
  },
  {
    q: "Can you handle SEO and performance?",
    a: "Performance is non-negotiable for us — we budget for 90+ Lighthouse scores and sub-3s loads. Technical SEO, metadata, OG images and structured data ship with every build.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-32 md:py-44">
      <div className="mx-auto max-w-4xl px-6 md:px-12">
        <SectionHead title="Questions, answered honestly." />

        <MotionConfig reducedMotion="user">
        <div className="mt-16">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-t border-line last:border-b">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                >
                  <span
                    className={`font-display text-lg font-semibold transition-colors duration-300 md:text-2xl ${
                      isOpen ? "text-white" : "text-white/60 group-hover:text-white/90"
                    }`}
                  >
                    {f.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border text-lg transition-colors duration-300 ${
                      isOpen ? "border-electric text-electric" : "border-white/20 text-white/60"
                    }`}
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-8 text-sm leading-relaxed text-fog md:text-base">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        </MotionConfig>
      </div>
    </section>
  );
}
