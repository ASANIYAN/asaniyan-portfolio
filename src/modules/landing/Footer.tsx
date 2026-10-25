import { useLocation, useNavigate } from "react-router-dom";
import MonoButton from "@/components/MonoButton";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  function scrollToSection(id: string) {
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <footer className="relative z-10 w-full bg-black text-white pt-16 pb-28 md:pb-24 px-4 md:px-[30px] border-t border-white/15">
      <div className="mx-auto max-w-[1400px] flex flex-col gap-16 md:gap-20">
        {/* Top CTA Banner (Mōno™ Footer CTA) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-14 border-b border-white/15">
          <div className="space-y-3 max-w-[680px]">
            <span className="mono-meta text-white/50">(Available for work)</span>
            <h3 className="mono-editorial-h2 text-[32px] sm:text-[42px] md:text-[52px] text-white">
              Reliable systems. Thoughtful interfaces. Let’s build software
              people can trust.
            </h3>
          </div>

          <MonoButton
            variant="secondary"
            onClick={() => scrollToSection("contact")}
          >
            Let's Collaborate
          </MonoButton>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Left Column: Brand Mark & Copyright */}
          <div className="md:col-span-5 flex flex-col justify-between gap-8">
            <button
              type="button"
              onClick={() => {
                if (location.pathname !== "/") {
                  navigate("/");
                } else {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="group flex items-center gap-3 w-fit cursor-pointer"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black">
                <span className="h-2 w-2 rounded-full bg-black" />
              </span>
              <span className="text-[22px] font-semibold tracking-[-0.8px] text-white">
                Asaniyan™
              </span>
            </button>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-white/60">
                <span className="h-2 w-2 rounded-full bg-white" />
                <span>Full-Stack Software Engineer — Frontend & Backend</span>
              </div>
              <p className="text-xs text-white/40">
                © {new Date().getFullYear()} Ayomide Asaniyan. All rights
                reserved.
              </p>
            </div>
          </div>

          {/* Right Columns: Navigation, Contact & Socials with Sliding Dot Hover */}
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-10">
            {/* Pages */}
            <div className="space-y-4">
              <p className="mono-meta text-white/45">(Pages)</p>
              <ul className="space-y-2.5">
                {[
                  { label: "Home", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
                  { label: "Work (6)", action: () => scrollToSection("works") },
                  { label: "Experience", action: () => scrollToSection("experience") },
                  { label: "Capabilities", action: () => scrollToSection("services") },
                  { label: "Musings / Blog", action: () => navigate("/blog") },
                  { label: "Contact", action: () => scrollToSection("contact") },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={link.action}
                      className="group relative overflow-hidden text-[15px] font-semibold tracking-[-0.4px] text-white/80 hover:text-white cursor-pointer"
                    >
                      <span className="flex items-center gap-2 -translate-x-[15px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0">
                        <span className="h-2 w-2 rounded-full bg-white scale-0 transition-transform duration-300 group-hover:scale-100" />
                        <span>{link.label}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Inquiries */}
            <div className="space-y-4">
              <p className="mono-meta text-white/45">(Inquiries)</p>
              <div className="space-y-2.5">
                <a
                  href="mailto:ayomidepaulasaniyan@gmail.com"
                  className="group block overflow-hidden text-[14px] font-semibold tracking-[-0.3px] text-white/80 hover:text-white break-all"
                >
                  ayomidepaulasaniyan@gmail.com
                </a>
                <a
                  href="/Asaniyan_Ayomide_Paul_CV.pdf"
                  download="Asaniyan_Ayomide_Paul_CV.pdf"
                  className="inline-block text-[14px] font-semibold tracking-[-0.3px] text-white/60 hover:text-white transition-colors"
                >
                  (Download Resume PDF)
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <p className="mono-meta text-white/45">(Social)</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://github.com/ASANIYAN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#222222] hover:bg-[#333333] px-4 py-2 text-xs font-semibold text-white transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/ayomide-asaniyan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#222222] hover:bg-[#333333] px-4 py-2 text-xs font-semibold text-white transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
