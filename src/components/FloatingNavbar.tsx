import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { useScrollPosition } from "../hooks/useScrollPosition";
import cv from "../assets/cv/CV_Lutfi_Rizaldi_Mahida.pdf";

const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const FloatingNavbar = () => {
  const { isScrolled, progress } = useScrollPosition();
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ["home", ...navItems.map((item) => item.id)];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    sectionIds.forEach((section) => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    const offset = 88;
    const top = element.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top, behavior: "smooth" });
    setActiveSection(id);
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? "border-b border-white/10 bg-[#060a09]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <button
          type="button"
          onClick={() => scrollToSection("home")}
          className="group flex items-center gap-3 text-left"
          aria-label="LR — Lutfi Rizaldi Mahida, Backend & Full-Stack Engineer. Back to home"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 font-display text-sm font-bold text-emerald-300 transition-colors group-hover:bg-emerald-400/15">
            LR
          </span>
          <span className="hidden sm:block">
            <span className="block font-display text-sm font-semibold text-white">
              Lutfi Rizaldi Mahida
            </span>
            <span className="block text-[11px] font-medium text-zinc-400">
              Backend & Full-Stack Engineer
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                activeSection === item.id
                  ? "bg-white/[0.07] text-white"
                  : "text-zinc-400 hover:text-zinc-100"
              }`}
              aria-current={activeSection === item.id ? "page" : undefined}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={cv}
            download="CV_Lutfi_Rizaldi_Mahida.pdf"
            className="hidden items-center gap-2 rounded-full bg-emerald-400 px-4 py-2.5 text-[13px] font-semibold text-emerald-950 transition-colors hover:bg-emerald-300 sm:inline-flex"
          >
            <Download className="h-4 w-4" />
            Download CV
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-200 md:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <span
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-emerald-400 to-cyan-300 transition-[width] duration-150"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      {isMenuOpen && (
        <div className="border-t border-white/10 bg-[#060a09]/95 px-5 pb-6 pt-3 md:hidden">
          <nav className="mx-auto flex w-full max-w-6xl flex-col" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? "bg-emerald-400/10 text-emerald-300"
                    : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {item.label}
                <span className="text-[10px] text-zinc-400">0{navItems.indexOf(item) + 1}</span>
              </button>
            ))}
            <a
              href={cv}
              download="CV_Lutfi_Rizaldi_Mahida.pdf"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-emerald-950"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default FloatingNavbar;
