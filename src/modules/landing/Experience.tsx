import { useState } from "react";
import MonoButton from "@/components/MonoButton";

type ExperienceEntry = {
  index: string;
  company: string;
  role: string;
  start: string;
  end: string;
  headlineMetric: string;
  metricCaption: string;
  bullets: string[];
  delta?: { sign: "added" | "removed"; text: string };
};

const experience: ExperienceEntry[] = [
  {
    index: "001",
    company: "Sharperly",
    role: "Frontend Engineer",
    start: "JUN 2024",
    end: "MAY 2026",
    headlineMetric: "$15k+ Vol.",
    metricCaption: "1,000+ active users on financial transaction & admin views",
    bullets: [
      "Owned the customer facing transaction and admin dashboards for a product used by 1,000+ people, processing over $15,000 in transaction volume. Because the numbers on screen are someone's money, I treated edge cases and error states as first class work, not follow up fixes.",
      "Built the component and frontend architecture other engineers built on top of, so new dashboard views could ship faster as the product grew.",
      "Worked directly with backend engineers and designers to ship financial workflows, where a UI bug means an incorrect balance, not just a display issue.",
    ],
  },
  {
    index: "002",
    company: "Hecord",
    role: "Frontend Engineer",
    start: "DEC 2023",
    end: "JUN 2024",
    headlineMetric: "WCAG 2.1 AA",
    metricCaption: "Real-time clinical & pharmacy ERP built for low-bandwidth",
    bullets: [
      "Built a real time ERP style dashboard for clinics and pharmacies — patient records, prescriptions, inventory, and billing all live in the same view, updating as staff worked instead of requiring a page refresh.",
      "Held the interface to WCAG 2.1 AA and optimised it for low bandwidth connections, because the clinics running it weren't on reliable fiber. Without that work, staff would have avoided the tool instead of using it.",
      "Built the inventory and revenue analytics tracking drug sales and operational metrics, giving pharmacy staff visibility they'd previously had to reconstruct by hand.",
    ],
  },
  {
    index: "003",
    company: "AuditBar",
    role: "Frontend Engineer",
    start: "JAN 2023",
    end: "DEC 2023",
    headlineMetric: "3x Inbound",
    metricCaption: "500+ customer mobile-first storefront & automated invoicing",
    bullets: [
      "Built a mobile first storefront that became the primary sales channel for 500+ customers.",
      "Designed and built an automated invoicing system that replaced manual payment follow up, which was part of what drove the increase below.",
      "Translated Figma designs into production interfaces while keeping the design system consistent as the storefront grew.",
    ],
    delta: {
      sign: "added",
      text: "3x increase in client inbound sales opportunities",
    },
  },
];

const Experience = () => {
  const [invertedCards, setInvertedCards] = useState<Record<string, boolean>>(
    {}
  );

  const toggleCardSurface = (company: string) => {
    setInvertedCards((prev) => ({
      ...prev,
      [company]: !prev[company],
    }));
  };

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="experience"
      className="relative z-10 w-full bg-black text-white pt-24 md:pt-[150px] pb-24 md:pb-[150px] px-4 md:px-[30px]"
    >
      <div className="mx-auto max-w-[1400px] flex flex-col gap-20 md:gap-28">
        {/* Mōno™ Centered Dark Stats / Experience Header */}
        <div className="mx-auto max-w-[640px] flex flex-col items-center text-center gap-4">
          <span className="mono-meta text-white/60">(Work Experience)</span>
          <div className="flex items-center justify-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black">
              <span className="h-2 w-2 rounded-full bg-black" />
            </span>
            <h2 className="mono-section-xl text-[36px] sm:text-[48px] md:text-[60px] text-white">
              Proven in production.
            </h2>
          </div>
          <p className="text-[16px] md:text-[18px] font-medium tracking-[-0.4px] leading-[1.45] text-white/65 max-w-[520px]">
            Over three years shipping high-reliability interfaces and workflows
            across fintech, healthcare ERP, and commerce.
          </p>
          <div className="pt-3">
            <MonoButton variant="secondary" onClick={scrollToContact}>
              Let's talk
            </MonoButton>
          </div>
        </div>

        {/* Mōno™ Dark/Light Interactive Experience Cards + 4th Summary Card (2x2 Grid on Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {experience.map((entry, idx) => {
            const isLightSurface = Boolean(invertedCards[entry.company]);
            return (
              <article
                key={entry.company}
                onClick={() => toggleCardSurface(entry.company)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleCardSurface(entry.company);
                  }
                }}
                aria-label={`${entry.company} experience card — click to toggle contrast surface`}
                className={`group relative rounded-[12px] border p-7 sm:p-9 flex flex-col justify-between gap-8 cursor-pointer transition-all duration-500 text-left ${
                  isLightSurface
                    ? "bg-white text-black border-white shadow-[0_20px_60px_rgba(255,255,255,0.12)]"
                    : "bg-[#141414] text-white border-white/10 hover:border-white/25 hover:bg-[#18181b]"
                }`}
              >
                {/* Top Row: (Role) + 4-Dot Progress Indicator */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`mono-meta ${
                        isLightSurface ? "text-black/45" : "text-white/50"
                      }`}
                    >
                      ({entry.index})
                    </span>
                    <span
                      className={`mono-meta ${
                        isLightSurface ? "text-black/80" : "text-white/80"
                      }`}
                    >
                      ({entry.role})
                    </span>
                  </div>

                  {/* 4-Dot Progress Indicator */}
                  <div className="flex items-center gap-1.5">
                    {[0, 1, 2, 3].map((dotIdx) => (
                      <span
                        key={dotIdx}
                        className={`h-2 w-2 rounded-full transition-colors ${
                          dotIdx <= idx
                            ? isLightSurface
                              ? "bg-black"
                              : "bg-white"
                            : isLightSurface
                              ? "bg-black/20"
                              : "bg-white/20"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Middle Row: Company Display Title, Date Pill & Headline Metric */}
                <div
                  className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-6 ${
                    isLightSurface ? "border-black/10" : "border-white/10"
                  }`}
                >
                  <div>
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider mb-3 ${
                        isLightSurface
                          ? "bg-black/10 text-black/80"
                          : "bg-white/10 text-white/80"
                      }`}
                    >
                      ({entry.start} — {entry.end})
                    </span>
                    <h3
                      className={`text-[36px] sm:text-[44px] md:text-[52px] font-semibold tracking-[-1.8px] leading-[1.05] ${
                        isLightSurface ? "text-black" : "text-white"
                      }`}
                    >
                      {entry.company}
                    </h3>
                  </div>

                  <div className="sm:text-right">
                    <p
                      className={`text-[28px] md:text-[34px] font-semibold tracking-[-1px] leading-none ${
                        isLightSurface ? "text-black" : "text-white"
                      }`}
                    >
                      {entry.headlineMetric}
                    </p>
                    <p
                      className={`text-xs mt-1 max-w-[200px] sm:ml-auto ${
                        isLightSurface ? "text-black/55" : "text-white/50"
                      }`}
                    >
                      {entry.metricCaption}
                    </p>
                  </div>
                </div>

                {/* Bottom Row: Detailed Engineering Bullets & Outcome Delta */}
                <div className="space-y-4">
                  <ul
                    className={`space-y-3 text-[14px] md:text-[15px] leading-[1.55] ${
                      isLightSurface ? "text-black/80" : "text-white/75"
                    }`}
                  >
                    {entry.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                            isLightSurface
                              ? "bg-black/45 group-hover:bg-black"
                              : "bg-white/40 group-hover:bg-white"
                          }`}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {entry.delta && (
                    <div className="pt-2">
                      <p
                        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                          isLightSurface
                            ? "bg-emerald-600/15 text-emerald-800 border border-emerald-600/30"
                            : entry.delta.sign === "added"
                              ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                              : "bg-red-500/15 text-red-300 border border-red-500/30"
                        }`}
                      >
                        <span>
                          {entry.delta.sign === "added" ? "+ " : "− "}
                        </span>
                        <span>{entry.delta.text}</span>
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}

          {/* 4th Card: Mōno™ Stats Summary / Engineering Credentials Card */}
          <article className="relative overflow-hidden rounded-[12px] bg-gradient-to-br from-[#1f1f24] via-[#141417] to-[#0c0c0e] border border-white/15 p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div className="mono-noise absolute inset-0 opacity-30 pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="mono-meta text-white/60">
                (004) (Engineering Standard)
              </span>
              <div className="flex items-center gap-1.5">
                {[0, 1, 2, 3].map((dotIdx) => (
                  <span
                    key={dotIdx}
                    className="h-2 w-2 rounded-full bg-white"
                  />
                ))}
              </div>
            </div>

            <div className="relative z-10 my-auto space-y-4">
              <p className="text-[44px] sm:text-[54px] font-semibold tracking-[-2px] leading-[1.05] text-white">
                Full-Stack
              </p>
              <p className="text-[16px] md:text-[18px] font-medium tracking-[-0.3px] leading-[1.45] text-white/80 max-w-[460px]">
                “Whether that's payment flows, compliance tooling, or
                collaborative applications — I focus on the engineering
                decisions that turn complex requirements into software people
                can trust.”
              </p>
            </div>

            <div className="relative z-10 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">
                  Ayomide Asaniyan
                </p>
                <p className="text-xs text-white/50">
                  Software Engineer • Frontend & Backend
                </p>
              </div>

              <MonoButton
                variant="light"
                href="/Asaniyan_Ayomide_Paul_CV.pdf"
                download="Asaniyan_Ayomide_Paul_CV.pdf"
              >
                Download CV
              </MonoButton>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Experience;
