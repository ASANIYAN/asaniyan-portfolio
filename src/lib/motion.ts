import Lenis from "lenis";
import "lenis/dist/lenis.css";

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lenis: Lenis | null = null;

/** Smooth scrolling for the homepage. Returns its cleanup. */
export function startSmoothScroll() {
  if (prefersReducedMotion()) return () => {};
  const instance = new Lenis({ autoRaf: true });
  lenis = instance;
  return () => {
    instance.destroy();
    if (lenis === instance) lenis = null;
  };
}

export function scrollToElement(element: HTMLElement) {
  if (lenis) lenis.scrollTo(element);
  else element.scrollIntoView();
}
