import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lenis: Lenis | null = null;

/** Smooth scrolling, kept in step with ScrollTrigger. Returns its cleanup. */
export function startSmoothScroll() {
  if (prefersReducedMotion()) return () => {};
  const instance = new Lenis();
  const tick = (time: number) => instance.raf(time * 1000);
  instance.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  lenis = instance;
  return () => {
    gsap.ticker.remove(tick);
    instance.destroy();
    if (lenis === instance) lenis = null;
  };
}

export function scrollToElement(element: HTMLElement) {
  if (lenis) lenis.scrollTo(element);
  else element.scrollIntoView();
}

export { gsap, ScrollTrigger };
