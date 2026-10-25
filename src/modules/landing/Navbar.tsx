import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const navItems = [
  { label: "Home", id: "hero", type: "scroll" as const },
  { label: "Work (6)", id: "works", type: "scroll" as const },
  { label: "Experience", id: "experience", type: "scroll" as const },
  { label: "Craft", id: "services", type: "scroll" as const },
  { label: "Musings", id: "/blog", type: "route" as const },
  { label: "Contact", id: "contact", type: "scroll" as const },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showFloatingNav, setShowFloatingNav] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingNav(window.scrollY > 420);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  function handleNav(item: (typeof navItems)[number]) {
    setSidebarOpen(false);
    if (item.type === "route") {
      navigate(item.id);
      return;
    }

    if (location.pathname !== "/") {
      navigate(`/#${item.id}`);
      return;
    }

    if (item.id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const el = document.getElementById(item.id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <>
      {/* Top Navbar (Mōno™ 4-Column Editorial Bar) */}
      <header className="relative z-30 w-full px-4 md:px-[30px] py-5">
        <div className="mx-auto max-w-[1400px] grid grid-cols-2 lg:grid-cols-4 items-center gap-4">
          {/* Column 1: Animated Brand Mark */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => handleNav(navItems[0])}
              className="group flex items-center gap-2.5 text-left cursor-pointer"
            >
              <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:scale-105">
                <span className="h-2 w-2 rounded-full bg-white" />
              </span>
              <span className="relative h-[22px] overflow-hidden text-[18px] font-semibold tracking-[-0.7px] leading-[22px] text-black">
                <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                  Asaniyan™
                </span>
                <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                  Ayomide
                </span>
              </span>
            </button>
          </div>

          {/* Columns 2 & 3: Inline Navigation with Sliding Dot Indicator */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:col-span-2 lg:flex items-center justify-between px-4"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item)}
                className="group relative overflow-hidden py-1 text-[15px] font-semibold tracking-[-0.5px] text-black cursor-pointer"
              >
                <span className="flex items-center gap-1.5 -translate-x-[16px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0">
                  <span className="h-[9px] w-[9px] shrink-0 rounded-full bg-black scale-0 transition-transform duration-300 group-hover:scale-100" />
                  <span>{item.label}</span>
                </span>
              </button>
            ))}
          </nav>

          {/* Column 4: 2-Line Menu Drawer Trigger */}
          <div className="flex items-center justify-end gap-4">
            <a
              href="/Asaniyan_Ayomide_Paul_CV.pdf"
              download="Asaniyan_Ayomide_Paul_CV.pdf"
              className="hidden sm:inline-flex items-center gap-1 mono-meta text-black/60 hover:text-black transition-colors"
            >
              (Resume)
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              aria-label={sidebarOpen ? "Close menu" : "Open menu"}
              onClick={() => setSidebarOpen((prev) => !prev)}
              className="relative flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-full hover:bg-black/5 transition-colors cursor-pointer"
            >
              <span
                className={`h-[2px] w-5 bg-black transition-transform duration-300 ${
                  sidebarOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[2px] w-5 bg-black transition-transform duration-300 ${
                  sidebarOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mōno™ Slide-Out Black Drawer & Blur Backdrop */}
      <div
        className={`fixed inset-0 z-50 overflow-hidden transition-opacity duration-500 ${
          sidebarOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setSidebarOpen(false)}
          className="absolute inset-0 bg-black/20 backdrop-blur-[20px]"
        />

        {/* Drawer Panel */}
        <aside
          className={`absolute top-0 right-0 h-full w-full max-w-[580px] bg-black text-white p-8 md:p-14 flex flex-col justify-between transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            sidebarOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer Top */}
          <div className="flex items-center justify-between">
            <span className="mono-meta text-white/50">(Navigation)</span>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#222222] text-white hover:bg-[#333333] transition-colors cursor-pointer"
              aria-label="Close navigation drawer"
            >
              ✕
            </button>
          </div>

          {/* Drawer Large Rolling Links */}
          <div className="my-auto flex flex-col gap-5 py-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item)}
                className="group relative w-full text-left cursor-pointer pb-3"
              >
                <div className="relative h-[44px] md:h-[52px] overflow-hidden text-[36px] md:text-[48px] font-medium tracking-[-2px] leading-[1.1] text-white">
                  <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                    {item.label}
                  </span>
                  <span className="block text-[#f5f5f5] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                    {item.label}
                  </span>
                </div>
                <div className="mt-2 h-[1px] w-full bg-white/25 relative overflow-hidden">
                  <div className="absolute inset-y-0 left-0 w-0 bg-[#f5f5f5] transition-all duration-300 group-hover:w-full" />
                </div>
              </button>
            ))}
          </div>

          {/* Drawer Bottom Contact & Socials */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-white/15">
            <button
              type="button"
              onClick={() =>
                handleNav({ label: "Contact", id: "contact", type: "scroll" })
              }
              className="group flex items-center gap-3.5 text-left cursor-pointer"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#222222] text-white font-semibold text-sm">
                AA
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Talk to Ayomide
                </p>
                <div className="flex items-center gap-1.5 text-xs text-white/60">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Available for engineering roles & projects</span>
                </div>
              </div>
            </button>

            <div className="flex items-center gap-2">
              <a
                href="https://github.com/ASANIYAN"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#222222] hover:bg-[#333333] px-3.5 py-2 text-xs font-semibold text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/ayomide-asaniyan/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#222222] hover:bg-[#333333] px-3.5 py-2 text-xs font-semibold text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="/Asaniyan_Ayomide_Paul_CV.pdf"
                download="Asaniyan_Ayomide_Paul_CV.pdf"
                className="rounded-full bg-[#222222] hover:bg-[#333333] px-3.5 py-2 text-xs font-semibold text-white transition-colors"
              >
                CV
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* Mōno™ Floating Bottom Pill Navbar (Appears on Scroll) */}
      <div
        className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          showFloatingNav
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-[120px] pointer-events-none"
        }`}
      >
        <div className="flex h-[56px] items-center gap-5 sm:gap-7 rounded-full border border-black/10 bg-white/85 px-5 sm:px-7 shadow-[0_12px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl">
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => handleNav(navItems[1])}
              className="group relative overflow-hidden text-[14px] font-semibold tracking-[-0.5px] text-black cursor-pointer"
            >
              <span className="flex items-center gap-1.5 sm:-translate-x-[13px] transition-transform duration-300 group-hover:translate-x-0">
                <span className="hidden sm:inline-block h-2 w-2 rounded-full bg-black scale-0 transition-transform duration-300 group-hover:scale-100" />
                <span>Work</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleNav(navItems[2])}
              className="group relative overflow-hidden text-[14px] font-semibold tracking-[-0.5px] text-black cursor-pointer"
            >
              <span className="flex items-center gap-1.5 sm:-translate-x-[13px] transition-transform duration-300 group-hover:translate-x-0">
                <span className="hidden sm:inline-block h-2 w-2 rounded-full bg-black scale-0 transition-transform duration-300 group-hover:scale-100" />
                <span>Exp.</span>
              </span>
            </button>
          </div>

          {/* Center Brand */}
          <button
            type="button"
            onClick={() => handleNav(navItems[0])}
            className="group flex items-center gap-2 cursor-pointer px-1"
          >
            <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-black text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </span>
            <span className="hidden sm:inline-block text-[15px] font-semibold tracking-[-0.6px] text-black">
              Asaniyan™
            </span>
          </button>

          <div className="flex items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => handleNav(navItems[4])}
              className="group relative overflow-hidden text-[14px] font-semibold tracking-[-0.5px] text-black cursor-pointer"
            >
              <span className="flex items-center gap-1.5 sm:-translate-x-[13px] transition-transform duration-300 group-hover:translate-x-0">
                <span className="hidden sm:inline-block h-2 w-2 rounded-full bg-black scale-0 transition-transform duration-300 group-hover:scale-100" />
                <span>Blog</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleNav(navItems[5])}
              className="group relative overflow-hidden text-[14px] font-semibold tracking-[-0.5px] text-black cursor-pointer"
            >
              <span className="flex items-center gap-1.5 sm:-translate-x-[13px] transition-transform duration-300 group-hover:translate-x-0">
                <span className="hidden sm:inline-block h-2 w-2 rounded-full bg-black scale-0 transition-transform duration-300 group-hover:scale-100" />
                <span>Contact</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
