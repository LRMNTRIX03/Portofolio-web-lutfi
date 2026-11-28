import { Github, Linkedin, Mail } from "lucide-react";
import { footerData } from "../data/footer";
import { hero } from "../data/hero";

const socialIcon: Record<string, typeof Github> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Email: Mail,
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    if (!href.startsWith("#")) return;

    const element = document.getElementById(href.substring(1));
    if (!element) return;

    const top = element.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#050807]">
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[700px] -translate-x-1/2 rounded-full bg-emerald-500/[0.05] blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 font-display text-sm font-bold text-emerald-300">
                LR
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  {hero.name}
                </p>
                <p className="text-[11px] text-zinc-400">Backend & Full-Stack Engineer</p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-6 text-zinc-400">
              {footerData.description}
            </p>

            <div className="mt-5 flex gap-2">
              {hero.socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-400 transition-colors hover:border-emerald-400/25 hover:text-emerald-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {footerData.sections.map((section) => (
            <div key={section.title} className="md:col-span-3">
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {section.links.map((link) => {
                  const Icon = socialIcon[link.label];

                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.href.startsWith("#") ? undefined : "_blank"}
                        rel={link.href.startsWith("#") ? undefined : "noopener noreferrer"}
                        onClick={(event) => {
                          if (link.href.startsWith("#")) {
                            event.preventDefault();
                            scrollToSection(link.href);
                          }
                        }}
                        className="group inline-flex items-center gap-2 text-[13px] text-zinc-400 transition-colors hover:text-emerald-300"
                      >
                        {Icon && <Icon className="h-3.5 w-3.5" />}
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center">
          <p className="text-[11px] text-zinc-400">
            © {currentYear} Lutfi Rizaldi Mahida. All rights reserved.
          </p>
          <p className="text-[11px] text-zinc-400">
            Designed & built with React, TypeScript, and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
