import { useState } from "react";
import MonoButton from "@/components/MonoButton";

const helpOptions = [
  {
    index: "001",
    title: "Frontend",
    problem:
      "Interfaces that stay usable when the data underneath them keeps changing.",
    options: [
      "REACT",
      "NEXT.JS",
      "TYPESCRIPT",
      "TAILWIND CSS",
      "ACCESSIBILITY (WCAG)",
    ],
    previewImage: "/images/editorial/capability-frontend.jpg",
    previewAlt:
      "Dark-mode interactive application interface with real-time data visualizations and tactile controls",
    previewCaption: "Deterministic UI state, optimistic updates & WCAG 2.1 AA.",
  },
  {
    index: "002",
    title: "Backend",
    problem:
      "APIs and services that hold their state correctly, especially when something fails.",
    options: ["NODE.JS", "NEST.JS", "FASTIFY", "POSTGRESQL", "REDIS"],
    previewImage: "/images/editorial/capability-backend.jpg",
    previewAlt:
      "High-contrast server rack infrastructure with structured network cabling and status indicators",
    previewCaption:
      "Idempotent workflows, ACID transactions & Redis event queues.",
  },
  {
    index: "003",
    title: "Craft",
    problem:
      "The parts that don't show up in a stack list: real time sync, test coverage, motion that doesn't get in the way.",
    options: ["REAL TIME SYSTEMS", "TESTING (JEST/VITEST)", "GSAP"],
    previewImage: "/images/editorial/capability-craft.jpg",
    previewAlt:
      "Clean syntax-highlighted code editor and integrated terminal in a minimal dark-mode engineering setup",
    previewCaption:
      "CRDT multiplayer sync, automated test suites & 60fps choreography.",
  },
];

const Help = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeOption = helpOptions[activeIndex];

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="relative z-10 w-full bg-white pt-24 md:pt-[160px] pb-24 md:pb-[150px] px-4 md:px-[30px]"
    >
      <div className="mx-auto max-w-[1400px] flex flex-col gap-28 md:gap-[160px]">
        {/* Part 1: Mōno™ "Who we are" Editorial Statement & Bento Grid */}
        <div className="flex flex-col gap-14">
          {/* Header Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
            <span className="mono-meta text-black/60">
              (Engineering Philosophy)
            </span>
            <div className="md:col-span-3 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-black" />
                <span className="text-[18px] font-semibold tracking-[-0.7px] text-black">
                  Asaniyan™
                </span>
              </div>
              <h2 className="mono-editorial-h2 text-[28px] sm:text-[36px] md:text-[48px] text-black max-w-[820px]">
                Here is how I can help — turning complex product requirements
                into reliable, high-trust software across the stack.
              </h2>
            </div>
          </div>

          {/* 4-Dot Grid Divider */}
          <div className="grid grid-cols-4 items-center border-t border-black/10 pt-5">
            <span />
            <span className="h-2 w-2 rounded-full bg-black" />
            <span className="h-2 w-2 rounded-full bg-black" />
            <span className="h-2 w-2 rounded-full bg-black justify-self-end" />
          </div>

          {/* Mōno™ 2-Column Bento Grid (.framer-1o5f8a2) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Left Column: Stacked Dark & Light Metric Cards */}
            <div className="flex flex-col gap-5">
              {/* Card 1: Dark Obsidian Bento Card */}
              <div className="relative overflow-hidden rounded-[10px] bg-gradient-to-b from-[#1c1c1f] to-[#0f0f12] p-7 md:p-9 text-white min-h-[260px] flex flex-col justify-between">
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <span className="mono-meta text-white/60">
                    (Production Track Record)
                  </span>
                  <div className="flex -space-x-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#141414] bg-white text-[11px] font-bold text-black">
                      FE
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#141414] bg-[#333333] text-[11px] font-bold text-white">
                      BE
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#141414] bg-emerald-500 text-[11px] font-bold text-black">
                      DB
                    </span>
                  </div>
                </div>

                <div className="relative z-10 mt-10">
                  <p className="text-[44px] md:text-[56px] font-semibold tracking-[-2px] leading-none text-white">
                    3+ Years
                  </p>
                  <p className="mt-2 text-[15px] text-white/70 font-medium tracking-[-0.3px]">
                    Shipping fintech dashboards, real-time collaborative tools,
                    and resilient backend APIs.
                  </p>
                </div>
              </div>

              {/* Card 2: Light Gradient Bento Card */}
              <div className="relative overflow-hidden rounded-[10px] bg-gradient-to-b from-[#f5f5f5] via-[#f5f6f8] to-[#dee0e4] p-7 md:p-9 text-black min-h-[260px] flex flex-col justify-between">
                <div>
                  <span className="mono-meta text-black/55">
                    (Measurable Impact)
                  </span>
                  <p className="mt-3 text-[24px] md:text-[28px] font-semibold tracking-[-1px] leading-[1.2] text-black">
                    WCAG 2.1 AA Accessibility,{" "}
                    <span className="text-emerald-700">3x Inbound Sales</span>,
                    & Zero-Trust Sync.
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </span>
                    <span className="text-sm font-semibold tracking-[-0.4px]">
                      End-to-end ownership
                    </span>
                  </div>

                  <MonoButton variant="primary" onClick={scrollToContact}>
                    Start a conversation
                  </MonoButton>
                </div>
              </div>
            </div>

            {/* Right Column: Mōno™ Interactive Live Collaboration / System Sync Card with Atmospheric Image Backdrop */}
            <div className="relative overflow-hidden rounded-[10px] bg-[#141414] p-7 md:p-9 text-white flex flex-col justify-between min-h-[540px]">
              {/* Atmospheric Architectural Backdrop Image */}
              <img
                src="/images/editorial/architecture-facade.jpg"
                alt=""
                aria-hidden="true"
                width={1200}
                height={800}
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#141414]/85 via-[#141414]/60 to-[#141414]/95" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="mono-meta text-white/60">
                  (Live System Architecture)
                </span>
                <span className="rounded-full bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1 text-xs font-medium text-white/85">
                  Real-Time State Log
                </span>
              </div>

              {/* Simulated Chat / Event Stream (Exact Mōno™ Goal Card aesthetic) */}
              <div className="relative z-10 my-auto py-8 flex flex-col gap-3.5 max-w-[460px] mx-auto w-full">
                <div className="text-center text-[11px] font-semibold uppercase tracking-wider text-white/45 mb-1">
                  Production Telemetry
                </div>

                <div className="self-start rounded-2xl rounded-tl-sm border border-white/15 bg-white text-black px-4 py-3 text-sm font-medium shadow-md max-w-[85%]">
                  Can the interface stay fast when network conditions drop or a
                  payment retries?
                </div>

                <div className="self-end rounded-2xl rounded-tr-sm border border-white/15 bg-white/10 backdrop-blur-md text-white px-4 py-3 text-sm font-medium max-w-[85%]">
                  Idempotency keys + state machine lock the transaction
                  lifecycle. Zero double-charges.
                </div>

                <div className="self-end rounded-2xl rounded-tr-sm border border-white/15 bg-white/10 backdrop-blur-md text-white px-4 py-3 text-sm font-medium max-w-[85%]">
                  Local CRDT / rules engine applies optimistic updates in &lt;16ms
                  while WebSockets reconcile state.
                </div>

                <div className="self-start rounded-2xl rounded-tl-sm border border-emerald-400/30 bg-emerald-500/20 backdrop-blur-md text-emerald-200 px-4 py-2.5 text-xs font-semibold flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>State verified • 1,000+ active users</span>
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between text-xs text-white/55 border-t border-white/10 pt-4">
                <span>Frontend • Backend • Craft</span>
                <span>(100% Type-Safe)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Mōno™ 4-Column Interactive Services Section (.framer-1n5io54) */}
        <div className="flex flex-col gap-12">
          {/* Header */}
          <div className="grid grid-cols-2 md:grid-cols-4 items-center border-b border-black/10 pb-6">
            <span className="mono-meta text-black/60">(Capabilities)</span>
            <span className="hidden md:inline-block h-2 w-2 rounded-full bg-black" />
            <span className="hidden md:inline-block h-2 w-2 rounded-full bg-black" />
            <div className="flex justify-end">
              <MonoButton variant="primary" onClick={scrollToContact}>
                Get in touch
              </MonoButton>
            </div>
          </div>

          {/* Mōno™ 4-Column Services Layout: 3/4 Interactive Rows + 1/4 Sticky Preview Card */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8 items-start">
            {/* Columns 1–3: Interactive 96px Service Rows */}
            <div className="lg:col-span-3 flex flex-col divide-y divide-black/10">
              {helpOptions.map((item, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <div
                    key={item.title}
                    role="button"
                    tabIndex={0}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }}
                    className="group py-8 md:py-10 cursor-pointer transition-all duration-300 text-left"
                  >
                    <div className="flex flex-col xl:flex-row xl:items-baseline justify-between gap-5">
                      <div
                        className={`flex items-baseline gap-4 md:gap-7 transition-opacity duration-300 ${
                          isActive
                            ? "opacity-100"
                            : "opacity-15 group-hover:opacity-60"
                        }`}
                      >
                        <span className="mono-meta text-black">
                          ({item.index})
                        </span>
                        <h3 className="mono-service-title text-[44px] sm:text-[64px] md:text-[80px] xl:text-[92px] text-black transition-transform duration-300 group-hover:translate-x-2">
                          {item.title}
                        </h3>
                      </div>

                      {/* Problem Description & Stack Pills */}
                      <div
                        className={`xl:max-w-[400px] flex flex-col gap-3.5 transition-all duration-300 ${
                          isActive
                            ? "opacity-100 translate-y-0"
                            : "opacity-35 xl:opacity-20 group-hover:opacity-75"
                        }`}
                      >
                        <p className="text-[15px] md:text-[17px] font-medium tracking-[-0.4px] leading-[1.45] text-black/85">
                          {item.problem}
                        </p>
                        <ul className="flex flex-wrap gap-1.5">
                          {item.options.map((option) => (
                            <li
                              key={option}
                              className="rounded-full bg-[#f5f5f5] border border-black/10 px-3 py-1 text-[11px] font-semibold tracking-[-0.2px] text-black"
                            >
                              ({option})
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Column 4: Mōno™ Sticky Right Visual Preview Card (.framer-1T7Ef) */}
            <aside className="lg:col-span-1 lg:sticky lg:top-24 rounded-[12px] bg-[#f5f5f5] border border-black/[0.06] p-4 flex flex-col gap-4">
              <div className="flex items-center justify-between text-xs font-semibold text-black/60">
                <span>({activeOption.index})</span>
                <span>{activeOption.title} Focus</span>
              </div>

              <div className="relative overflow-hidden rounded-[8px] aspect-[1.43] bg-black/5">
                <img
                  key={activeOption.previewImage}
                  src={activeOption.previewImage}
                  alt={activeOption.previewAlt}
                  width={600}
                  height={420}
                  loading="lazy"
                  className="h-full w-full object-cover transition-all duration-500"
                />
              </div>

              <p className="text-[13px] font-medium leading-[1.45] tracking-[-0.2px] text-black/75">
                {activeOption.previewCaption}
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Help;
