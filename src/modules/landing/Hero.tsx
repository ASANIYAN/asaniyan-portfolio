import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import MonoButton from "@/components/MonoButton";

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  "Full-Stack Engineering",
  "Fintech & Payment Systems",
  "Real-Time Collaboration",
  "Frontend Architecture",
  "Distributed Backend APIs",
];

const tickerProjectsRowOne = [
  {
    name: "Ligature",
    meta: "Multiplayer Engine (©26)",
    image: "/images/projects/ligature.jpg",
  },
  {
    name: "Unred",
    meta: "Editorial CMS (©25)",
    image: "/images/projects/unred.jpg",
  },
  {
    name: "Meridian",
    meta: "CRDT Collaboration (©25)",
    image: "/images/projects/meridian.jpg",
  },
  {
    name: "Recall",
    meta: "Local-First PWA (©26)",
    image: "/images/projects/recall.jpg",
  },
  {
    name: "Lyncs",
    meta: "Redis Streams Analytics (©25)",
    image: "/images/projects/lyncs.jpg",
  },
  {
    name: "Payment Gateway",
    meta: "Idempotent Ledger (©24)",
    image: "/images/projects/payment-gateway.svg",
  },
  {
    name: "MagikInterior",
    meta: "AI Room Pipeline (©24)",
    image: "/images/projects/magikinterior.jpg",
  },
];

const tickerProjectsRowTwo = [
  {
    name: "Meridian",
    meta: "Yjs + Redis Pub/Sub",
    image: "/images/projects/meridian.jpg",
  },
  {
    name: "Payment Gateway",
    meta: "State Machine & Webhooks",
    image: "/images/projects/payment-gateway.svg",
  },
  {
    name: "MagikInterior",
    meta: "Async Replicate Queue",
    image: "/images/projects/magikinterior.jpg",
  },
  {
    name: "Ligature",
    meta: "Shared Rules Engine",
    image: "/images/projects/ligature.jpg",
  },
  {
    name: "Lyncs",
    meta: "Fastify + NestJS Worker",
    image: "/images/projects/lyncs.jpg",
  },
  {
    name: "Unred",
    meta: "Next.js + Sanity Studio",
    image: "/images/projects/unred.jpg",
  },
];

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Subtle vertical entrance without hiding initial LCP text
      gsap.fromTo(
        ".hero-reveal",
        { y: 12 },
        {
          y: 0,
          duration: 0.5,
          stagger: 0.025,
          ease: "power3.out",
        }
      );

      // Mōno™ Hero sticky scale-down on scroll to reveal obsidian underlay & visual image tickers
      if (sectionRef.current && cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          {
            scale: 1,
            borderRadius: "0px",
          },
          {
            scale: 0.88,
            borderRadius: "24px",
            y: -32,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full max-w-full overflow-x-clip md:h-[1120px] bg-[#141414]"
    >
      <div className="md:sticky md:top-0 w-full max-w-full md:h-[820px] overflow-hidden flex flex-col justify-start">
        {/* Dark Underlay with Dual Visual Image Tickers & Scroll Badge (Mōno™ Hero Wrapper) */}
        <div className="hidden md:flex absolute inset-0 z-0 flex-col justify-between py-8 pointer-events-none select-none overflow-hidden">
          {/* Top Underlay Meta Bar */}
          <div className="mx-auto w-full max-w-[1400px] px-6 flex items-center justify-between text-white/40 text-xs font-semibold tracking-[-0.3px]">
            <span>(Selected Engineering Archive)</span>
            <span>2023—2026©</span>
          </div>

          {/* Dual Counter-Scrolling Visual Image Tickers (Mōno™ Image Ticker 1 & 2) */}
          <div className="my-auto w-full overflow-hidden flex flex-col gap-5 opacity-45">
            {/* Row 1: Leftward Image Ticker */}
            <div className="flex w-max animate-[marquee-left_38s_linear_infinite] gap-5">
              {[...tickerProjectsRowOne, ...tickerProjectsRowOne].map(
                (item, idx) => (
                  <div
                    key={`row1-${item.name}-${idx}`}
                    className="flex items-center gap-3.5 rounded-[10px] border border-white/10 bg-[#1c1c1c] p-2.5 pr-5 shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      width={240}
                      height={150}
                      loading="lazy"
                      className="h-[72px] w-[114px] rounded-[6px] object-cover object-top"
                    />
                    <div>
                      <p className="text-[14px] font-semibold tracking-[-0.4px] text-white">
                        {item.name}
                      </p>
                      <p className="text-[12px] font-medium text-white/50">
                        {item.meta}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>

            {/* Row 2: Rightward Image Ticker */}
            <div className="flex w-max animate-[marquee-right_42s_linear_infinite] gap-5">
              {[...tickerProjectsRowTwo, ...tickerProjectsRowTwo].map(
                (item, idx) => (
                  <div
                    key={`row2-${item.name}-${idx}`}
                    className="flex items-center gap-3.5 rounded-[10px] border border-white/10 bg-[#1c1c1c] p-2.5 pr-5 shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      width={240}
                      height={150}
                      loading="lazy"
                      className="h-[72px] w-[114px] rounded-[6px] object-cover object-top"
                    />
                    <div>
                      <p className="text-[14px] font-semibold tracking-[-0.4px] text-white">
                        {item.name}
                      </p>
                      <p className="text-[12px] font-medium text-white/50">
                        {item.meta}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Scroll Down Progress Pill */}
          <div className="mx-auto flex items-center gap-3 rounded-full border border-white/15 bg-black/75 px-5 py-2.5 backdrop-blur-md">
            <span className="text-[12px] font-semibold tracking-[-0.5px] text-white">
              Scroll Down
            </span>
            <div className="h-[2px] w-14 overflow-hidden rounded-full bg-white/20">
              <div className="h-full w-1/2 bg-white animate-pulse" />
            </div>
          </div>
        </div>

        {/* Foreground White Card (Mōno™ Hero Main) */}
        <div
          ref={cardRef}
          className="relative z-10 w-full md:h-full bg-white px-4 md:px-[30px] pt-4 md:pt-6 pb-8 md:pb-12 flex flex-col justify-between shadow-[0_30px_100px_rgba(0,0,0,0.45)] origin-center will-change-transform"
        >
          <div className="mx-auto w-full max-w-[1400px] flex-1 flex flex-col justify-between gap-10 md:gap-6">
            {/* Top 4-Column Content Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-2 md:pt-4">
              {/* Column 1: Capabilities List */}
              <div className="space-y-1.5">
                <p className="hero-reveal mono-meta text-black/45 mb-2">
                  (Capabilities)
                </p>
                {capabilities.map((item) => (
                  <p
                    key={item}
                    className="hero-reveal text-[15px] md:text-[16px] font-semibold tracking-[-0.5px] leading-[1.35] text-black"
                  >
                    {item}
                  </p>
                ))}
              </div>

              {/* Column 2: Social & Resume Quick Links */}
              <div className="flex flex-col gap-1.5">
                <p className="hero-reveal mono-meta text-black/45 mb-2">
                  (Links)
                </p>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://www.linkedin.com/in/ayomide-asaniyan/"
                  className="hero-reveal group w-fit flex items-center gap-1.5 text-[15px] font-semibold tracking-[-0.5px] text-black/75 hover:text-black transition-colors"
                >
                  <span>(LinkedIn)</span>
                </a>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://github.com/ASANIYAN"
                  className="hero-reveal group w-fit flex items-center gap-1.5 text-[15px] font-semibold tracking-[-0.5px] text-black/75 hover:text-black transition-colors"
                >
                  <span>(GitHub)</span>
                </a>
                <a
                  href="/Asaniyan_Ayomide_Paul_CV.pdf"
                  download="Asaniyan_Ayomide_Paul_CV.pdf"
                  className="hero-reveal group w-fit flex items-center gap-1.5 text-[15px] font-semibold tracking-[-0.5px] text-black/75 hover:text-black transition-colors"
                >
                  <span>(Resume PDF)</span>
                </a>
              </div>

              {/* Columns 3 & 4: Bio Copy + Primary CTA */}
              <div className="sm:col-span-2 flex flex-col items-start gap-6">
                <p className="hero-reveal text-[15px] sm:text-[16px] md:text-[18px] font-medium tracking-[-0.5px] leading-[1.45] text-black/85 max-w-[600px]">
                  I'm Ayomide Asaniyan, a software engineer with over three
                  years of experience building web applications, mostly in
                  fintech and startup environments. I enjoy working on products
                  where reliability matters. Whether that's payment flows,
                  compliance tooling, or collaborative applications. My work
                  spans the frontend and backend, and I'm most interested in the
                  engineering decisions that turn complex requirements into
                  software people can trust.
                </p>

                <div className="hero-reveal flex flex-wrap items-center gap-3">
                  <MonoButton
                    variant="primary"
                    onClick={() => scrollToSection("contact")}
                  >
                    Let’s talk
                  </MonoButton>
                  <MonoButton
                    variant="light"
                    onClick={() => scrollToSection("works")}
                  >
                    View work (7)
                  </MonoButton>
                </div>
              </div>
            </div>

            {/* Middle 4-Dot Divider Row & Copyright Tag */}
            <div className="my-auto py-4">
              <div className="grid grid-cols-4 items-center border-t border-black/10 pt-4">
                <span className="h-2 w-2 rounded-full bg-black" />
                <span className="h-2 w-2 rounded-full bg-black" />
                <span className="hidden sm:inline-block h-2 w-2 rounded-full bg-black" />
                <div className="col-span-2 sm:col-span-1 flex items-center justify-between gap-2">
                  <span className="h-2 w-2 rounded-full bg-black shrink-0" />
                  <span className="hero-reveal mono-meta text-black whitespace-nowrap">
                    © {new Date().getFullYear()} Asaniyan
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Massive Display Title (Mōno™ 176px Neo-Grotesque Header) */}
            <div className="pt-1">
              <h1 className="hero-reveal mono-hero-title text-[52px] min-[400px]:text-[64px] sm:text-[96px] md:text-[132px] lg:text-[168px] xl:text-[184px] text-black select-none">
                Asaniyan
              </h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
