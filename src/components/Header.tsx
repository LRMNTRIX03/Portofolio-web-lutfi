import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import cvUrl from "../assets/cv/CV_Lutfi_Rizaldi_Mahida.pdf";
import { navItems, profile } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";
import { useScrollProgress } from "../hooks/useScrollProgress";

const sectionIds = navItems.map((item) => item.id);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const activeSection = useActiveSection(sectionIds);
  const { isScrolled, progress } = useScrollProgress();

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const menu = document.getElementById("mobile-menu");
      const toggle = menuButtonRef.current;
      if (!menu || !toggle) return;

      const focusables: HTMLElement[] = [
        toggle,
        ...Array.from(
          menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
        ),
      ];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;
      const activeIndex = active ? focusables.indexOf(active) : -1;

      if (event.shiftKey) {
        if (activeIndex <= 0) {
          event.preventDefault();
          last.focus();
        }
      } else if (activeIndex === -1 || activeIndex === focusables.length - 1) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktopQuery = window.matchMedia("(min-width: 960px)");
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`site-header${isScrolled || isMenuOpen ? " is-scrolled" : ""}`}
    >
      <div className="container site-header__inner">
        <a
          href="#top"
          className="wordmark"
          aria-label="Lutfi Rizaldi Mahida — back to top"
          onClick={closeMenu}
        >
          <span className="wordmark__name">Lutfi Rizaldi Mahida</span>
          <span className="wordmark__mark" aria-hidden="true" />
        </a>

        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__list">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="site-nav__link"
                  aria-current={
                    activeSection === item.id ? "location" : undefined
                  }
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <a
            href={cvUrl}
            download={profile.cvFileName}
            className="btn btn--ink btn--compact header-cv"
          >
            <span>Download CV</span>
            <Download size={14} strokeWidth={1.75} aria-hidden="true" />
          </a>

          <a
            href={cvUrl}
            download={profile.cvFileName}
            className="icon-button header-cv-icon"
            aria-label="Download CV (PDF)"
          >
            <Download size={18} strokeWidth={1.75} aria-hidden="true" />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <X size={20} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <span
        className="site-header__progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      {isMenuOpen && (
        <div id="mobile-menu" className="mobile-menu">
          <nav className="container mobile-menu__inner" aria-label="Mobile">
            <p className="eyebrow">Menu</p>
            <ul className="mobile-menu__list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="mobile-menu__link"
                    aria-current={
                      activeSection === item.id ? "location" : undefined
                    }
                    onClick={closeMenu}
                  >
                    <span className="mobile-menu__index">{item.index}</span>
                    <span className="mobile-menu__label">{item.label}</span>
                    <ArrowUpRight
                      className="mobile-menu__arrow"
                      size={20}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mobile-menu__actions">
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
                onClick={closeMenu}
              >
                View CV
                <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href={cvUrl}
                download={profile.cvFileName}
                className="btn btn--outline"
                onClick={closeMenu}
              >
                Download CV
                <Download size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>

            <p className="mobile-menu__meta">{profile.email}</p>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
