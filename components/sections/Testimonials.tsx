"use client";

import SectionHead from "../SectionHead";

const QUOTES = [
  {
    quote: "The site paid for itself in six weeks. People kept asking who built it — that alone was worth the invoice.",
    name: "Lena Marek",
    role: "Founder, Nocturne",
  },
  {
    quote: "Investors mentioned our website in the first meeting. Twice. That never happens.",
    name: "David Okafor",
    role: "CEO, Halcyon Labs",
  },
  {
    quote: "They obsess over details our own team wouldn't notice. Then customers noticed.",
    name: "Sofia Reyes",
    role: "CMO, Mirage Hotels",
  },
  {
    quote: "Fastest, smoothest site in our industry. Our competitors' agencies started copying it.",
    name: "Jonas Weiss",
    role: "Director, Forge & Oak",
  },
  {
    quote: "We briefed them for a website. They delivered a brand experience. Different league entirely.",
    name: "Amara Sethi",
    role: "Founder, Kinfolk Studio",
  },
  {
    quote: "Two brothers outperformed the 40-person agency we used before. It isn't close.",
    name: "Marcus Lund",
    role: "VP Marketing, Vantage",
  },
];

function Card({ q }: { q: (typeof QUOTES)[number] }) {
  return (
    <figure className="mx-3 w-[320px] shrink-0 rounded-2xl border border-white/[0.08] bg-panel p-7 transition-colors duration-300 hover:border-white/20 md:w-[400px] md:p-8">
      <div className="text-electric" aria-hidden>★★★★★</div>
      <blockquote className="mt-4 text-[15px] leading-relaxed text-white/85">
        &ldquo;{q.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span
          className="font-display grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-white/90"
          style={{ background: "linear-gradient(135deg, rgba(77,124,255,0.35), rgba(139,92,246,0.35))" }}
          aria-hidden
        >
          {q.name.split(" ").map((n) => n[0]).join("")}
        </span>
        <span>
          <span className="block text-sm font-semibold">{q.name}</span>
          <span className="block text-xs text-fog">{q.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const rowA = QUOTES.slice(0, 3);
  const rowB = QUOTES.slice(3);

  return (
    <section className="relative overflow-hidden py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionHead title="Clients say it better than we can." />
      </div>

      {/* edge fades */}
      <div className="relative mt-20">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-void to-transparent md:w-48" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-void to-transparent md:w-48" />

        <div className="flex overflow-hidden" style={{ "--marquee-speed": "46s" } as React.CSSProperties}>
          <div className="marquee-track flex shrink-0">
            {[...rowA, ...rowA].map((q, i) => (
              <Card key={i} q={q} />
            ))}
          </div>
        </div>

        <div
          className="mt-6 flex overflow-hidden"
          style={{ "--marquee-speed": "52s" } as React.CSSProperties}
        >
          <div className="marquee-track-reverse flex shrink-0">
            {[...rowB, ...rowB].map((q, i) => (
              <Card key={i} q={q} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
