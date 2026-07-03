/**
 * Single source of truth for the reduced-motion gate.
 * Components skip GSAP choreography entirely when this returns true;
 * markup never pre-hides content, so skipping equals fully visible.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
