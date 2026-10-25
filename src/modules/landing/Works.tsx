import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { ArrowUpRight, Github } from "lucide-react";
import MonoButton from "@/components/MonoButton";

gsap.registerPlugin(ScrollTrigger);

type Project = {
  index: string;
  year: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  image: string;
  imageAlt: string;
  live?: string;
  repo?: string;
  status?: string;
};

const projects: Project[] = [
  {
    index: "01",
    year: "©26",
    name: "Ligature",
    tagline: "Deterministic Client-Predicted Multiplayer Engine",
    description:
      "Share one link and play a full game of Scrabble with a friend, no signup, no lobby, real board rules and dictionary validation enforced as you move. I built it to answer a specific question: can a browser game feel instant without trusting the client. The rules engine is framework free and shared between a NestJS + WebSocket server, which stays the single source of truth on game state, and the React client, which runs the same engine locally so your own move lands immediately instead of waiting on a round trip.",
    stack: [
      "React",
      "NestJS",
      "WebSockets",
      "Drizzle ORM",
      "PostgreSQL",
      "TypeScript",
    ],
    image: "/images/projects/ligature.jpg",
    imageAlt:
      "Ligature real-time two-player Scrabble board interface and landing page",
    live: "https://ligature-server.onrender.com/",
    repo: "https://github.com/ASANIYAN/Ligature",
  },
  {
    index: "02",
    year: "©25",
    name: "Unred",
    tagline: "Editorial Publishing Platform & CMS Workflow",
    description:
      "An online editorial magazine platform built for a corporate manager in the entertainment industry, with a structured content submission and publishing workflow so a non-technical editorial team could take a piece from draft to published without touching code. Built on Next.js with a Sanity backed CMS, the brief came with real deadlines and a real editorial team, so the CMS structure mattered as much as the front end.",
    stack: ["Next.js", "TypeScript", "GSAP", "Sanity"],
    image: "/images/projects/unred.jpg",
    imageAlt: "Unred online editorial magazine platform homepage",
    live: "https://unred.co",
    status: "Contracted client work",
  },
  {
    index: "03",
    year: "©25",
    name: "Meridian",
    tagline: "CRDT Real-Time Collaborative Editor + AI Sync",
    description:
      "Edit the same document as someone else and watch their changes land in real time, Google Docs style, plus an AI assistant that edits the document directly through the same sync layer instead of just replying in a side panel. Yjs resolves conflicting edits locally, and Redis pub/sub keeps every server instance in sync, so it holds up across more than one server instead of only working in a single-process demo.",
    stack: [
      "React",
      "NestJS",
      "Yjs / CRDT",
      "Redis",
      "PostgreSQL",
      "WebSockets",
    ],
    image: "/images/projects/meridian.jpg",
    imageAlt:
      "Meridian real-time collaborative prose editor with multiplayer presence",
    live: "https://meri-dian.vercel.app",
    repo: "https://github.com/ASANIYAN/Meridian",
  },
  {
    index: "04",
    year: "©26",
    name: "Recall",
    tagline: "Local-First Technical Flashcard Engine & Offline PWA",
    description:
      "A local-first flashcard app built for learning programming languages and technical material without accounts, servers, or gamified streaks. Everything runs in the browser on top of IndexedDB and works fully offline as an installable PWA. Instead of daily activity points, each card moves through four mastery states (New, Shaky, Solid, and Mastered) computed directly from your review history, with keyboard-first grading, fenced code block support, JSON portability, and per-deck mastery trend charts.",
    stack: [
      "React 19",
      "TypeScript",
      "IndexedDB",
      "PWA",
      "Recharts",
      "Vitest",
    ],
    image: "/images/projects/recall.jpg",
    imageAlt:
      "Recall local-first flashcard application landing page and interactive keyboard-graded demo card",
    live: "https://recall-pi-six.vercel.app",
    repo: "https://github.com/ASANIYAN/recall",
  },
  {
    index: "05",
    year: "©25",
    name: "Lyncs",
    tagline: "High-Throughput URL Shortener & Redis Streams Worker",
    description:
      "A URL shortener that tracks every click without slowing down the redirect. Redis Streams queues clicks to a dedicated worker so the redirect itself stays fast regardless of how much analytics processing is happening behind it, while a modular NestJS monolith on Fastify serves the dashboard. JWT + OTP authentication with refresh tokens keeps accounts secure.",
    stack: ["React", "NestJS", "Fastify", "Redis", "PostgreSQL"],
    image: "/images/projects/lyncs.jpg",
    imageAlt: "Lyncs URL shortener and analytics authentication interface",
    live: "https://lyncss.vercel.app/",
    repo: "https://github.com/ASANIYAN/lyncs-frontend",
  },
  {
    index: "06",
    year: "©24",
    name: "Payment Gateway",
    tagline: "Fault-Tolerant Financial State Machine & Circuit Breaker",
    description:
      "A payment processing API with a state machine for the payment lifecycle, idempotency keys so a retried request can't double charge, a circuit breaker around external bank calls, and background jobs that recover payments stuck mid-flow. No production traffic behind this one — it's a systems design exercise I built to work through the failure modes that don't show up until real money is involved.",
    stack: ["Express", "TypeScript", "PostgreSQL"],
    image: "/images/projects/payment-gateway.svg",
    imageAlt:
      "Architectural diagram showing Payment Gateway deterministic transaction state machine and HMAC-SHA256 webhook verification",
    repo: "https://github.com/ASANIYAN/payment-gateway",
  },
  {
    index: "07",
    year: "©24",
    name: "MagikInterior",
    tagline: "Asynchronous AI Room Redesign Pipeline",
    description:
      "An AI interior design tool: upload a photo of a room, choose a style, get a generated redesign back through the Replicate API. The generation calls are slow and occasionally fail, so most of the work went into handling that without freezing the interface, and giving users a clear sense of what's happening while they wait.",
    stack: [
      "React",
      "TanStack Query",
      "Express",
      "PostgreSQL",
      "Replicate API",
    ],
    image: "/images/projects/magikinterior.jpg",
    imageAlt: "MagikInterior AI room redesign workflow and comparison showcase",
    live: "https://magikinterior.com/",
  },
];

const techPartners = [
  { front: "TypeScript", back: "Strict Type Safety" },
  { front: "React / Next.js", back: "Frontend Systems" },
  { front: "NestJS / Node", back: "Modular Monoliths" },
  { front: "PostgreSQL", back: "ACID Persistence" },
  { front: "Redis Streams", back: "Pub/Sub & Queues" },
  { front: "WebSockets", back: "Real-Time Sync" },
  { front: "Yjs / CRDT", back: "Conflict-Free State" },
  { front: "GSAP / Motion", back: "60fps Interactions" },
];

const Works = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".mono-work-card");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 24 },
          {
            y: 0,
            duration: 0.55,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="works"
      ref={sectionRef}
      className="relative z-10 w-full bg-[#f5f5f5] pt-24 md:pt-[150px] pb-24 md:pb-[150px] px-4 md:px-[30px]"
    >
      <div className="mx-auto max-w-[1400px] flex flex-col gap-24 md:gap-[150px]">
        {/* Mōno™ Partners / Core Stack 8-Tile Flip Grid */}
        <div className="flex flex-col gap-10">
          <div className="grid grid-cols-2 md:grid-cols-4 items-center border-b border-black/10 pb-5">
            <span className="mono-meta text-black/60">(Core Stack)</span>
            <span className="hidden md:inline-block h-2 w-2 rounded-full bg-black" />
            <span className="mono-meta text-black">2023—26©</span>
            <div className="hidden md:flex justify-end">
              <span className="h-2 w-2 rounded-full bg-black" />
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-[6px]">
            {techPartners.map((item) => (
              <div
                key={item.front}
                className="group relative h-[116px] md:h-[136px] rounded-[10px] bg-white p-6 flex items-center justify-center overflow-hidden border border-black/[0.04] transition-all duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
              >
                <span className="text-[17px] md:text-[19px] font-semibold tracking-[-0.7px] text-black transition-all duration-300 group-hover:-translate-y-8 group-hover:opacity-0">
                  {item.front}
                </span>
                <span className="absolute inset-0 flex items-center justify-center text-[14px] font-semibold tracking-[-0.4px] text-black/60 translate-y-8 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  ({item.back})
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Mōno™ 3-Column Asymmetric Work Layout (.framer-1dd01ff) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-[30px] items-start">
          {/* Column 1: Sticky Left Header (.framer-wl6g94) */}
          <div className="lg:col-span-1 lg:sticky lg:top-20 flex flex-col justify-between lg:min-h-[480px] border-b lg:border-b-0 border-black/10 pb-8 lg:pb-0">
            <div>
              <p className="mono-meta text-black/60 mb-3">(Portfolio 26©)</p>
              <div className="flex items-start gap-2">
                <h2 className="mono-hero-title text-[56px] sm:text-[84px] lg:text-[96px] xl:text-[116px] text-black">
                  Work
                </h2>
                <span className="mono-section-xl text-[24px] md:text-[32px] text-black/35 mt-1">
                  ({projects.length})
                </span>
              </div>
            </div>

            <div className="my-8 lg:my-auto space-y-5 max-w-[340px]">
              <span className="inline-block h-2 w-2 rounded-full bg-black" />
              <p className="text-[15px] font-medium leading-[1.5] tracking-[-0.3px] text-black/65">
                Selected full-stack and backend systems built around
                deterministic state, real-time synchronization, and resilient
                API boundaries.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <MonoButton
                variant="primary"
                href="https://github.com/ASANIYAN"
                target="_blank"
                rel="noopener noreferrer"
              >
                View GitHub
              </MonoButton>
            </div>
          </div>

          {/* Columns 2 & 3: Vertical Showcase Card Stack (.framer-1d0w7as) */}
          <div className="lg:col-span-2 flex flex-col gap-8 md:gap-[32px]">
            {projects.map((project) => (
              <article
                key={project.name}
                className="mono-work-card group flex flex-col rounded-[14px] bg-white p-4 sm:p-6 md:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] border border-black/[0.05] transition-all duration-500 hover:shadow-[0_24px_60px_rgba(0,0,0,0.08)]"
              >
                {/* Mōno™ Showcase Image Container with Bottom-Right Floating White Badge */}
                <div className="relative w-full overflow-hidden rounded-[10px] bg-[#0e0f12] aspect-[16/10] border border-black/[0.06]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={1440}
                    height={900}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Subtle Dark Top Vignette for Index & Status Badge Readability */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent" />

                  {/* Top Overlay Row: Index + Client/Live Quick Action */}
                  <div className="absolute inset-x-4 top-4 sm:inset-x-5 sm:top-5 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 text-[12px] font-semibold tracking-[-0.3px] text-white">
                      ({project.index})
                    </span>

                    {project.status && (
                      <span className="rounded-full bg-black/65 backdrop-blur-md border border-white/20 px-3.5 py-1 text-[11px] font-semibold tracking-[-0.2px] text-white">
                        {project.status}
                      </span>
                    )}
                  </div>

                  {/* Mōno™ Signature Floating Bottom-Right White Pill Badge (.framer-x9c3ef) */}
                  <div className="absolute bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 rounded-[6px] bg-white px-3.5 py-1.5 sm:px-4 sm:py-2 shadow-[0_8px_28px_rgba(0,0,0,0.22)] flex items-baseline gap-1.5">
                    <span className="text-[16px] sm:text-[18px] font-semibold tracking-[-0.7px] text-black">
                      {project.name}
                    </span>
                    <span className="text-[15px] sm:text-[17px] font-semibold tracking-[-0.6px] text-black/40">
                      ({project.year})
                    </span>
                  </div>
                </div>

                {/* Engineering Breakdown Panel */}
                <div className="mt-6 flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/10 pb-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-black/45 mb-1">
                        System Focus
                      </p>
                      <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.7px] leading-[1.25] text-black">
                        {project.tagline}
                      </h3>
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.name} live site`}
                          className="inline-flex h-9 px-4 items-center gap-1.5 rounded-full bg-black text-xs font-semibold text-white hover:bg-black/80 transition-colors"
                        >
                          <span>Live Site</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.name} source code`}
                          className="inline-flex h-9 px-4 items-center gap-1.5 rounded-full bg-[#f5f5f5] border border-black/10 text-xs font-semibold text-black hover:bg-black hover:text-white transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>View Repo</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Narrative Description */}
                  <p className="text-[15px] md:text-[16px] font-normal leading-[1.6] tracking-[-0.2px] text-black/75">
                    {project.description}
                  </p>

                  {/* Contextual Stack Pills */}
                  <ul className="pt-1 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full bg-[#f5f5f5] border border-black/[0.06] px-3 py-1 text-[12px] font-semibold tracking-[-0.3px] text-black/75"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Works;
