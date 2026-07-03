"use client";

import RevealText from "./RevealText";

/**
 * Section opener: hairline rule + balanced heading, optional intro line.
 * Deliberately no eyebrow label and no index number — headings carry context.
 */
export default function SectionHead({
  title,
  intro,
  align = "left",
  className = "",
}: {
  title: string;
  intro?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "text-center" : ""} ${className}`}>
      <div
        className={`h-px bg-line ${align === "center" ? "mx-auto w-16" : "w-full"}`}
        aria-hidden
      />
      <RevealText
        as="h2"
        className={`font-display text-section mt-8 font-bold ${
          align === "center" ? "mx-auto max-w-4xl" : "max-w-3xl"
        }`}
      >
        {title}
      </RevealText>
      {intro && (
        <p
          className={`mt-6 max-w-xl text-sm leading-relaxed text-fog md:text-base ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
