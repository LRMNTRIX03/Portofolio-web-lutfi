import { ArrowRight, Download, GraduationCap, Users } from "lucide-react";
import type { HeroData } from "../data/hero";
import pp_keren from "../assets/img/pp_keren.jpeg";
import cv from "../assets/cv/CV_Lutfi_Rizaldi_Mahida.pdf";

interface HeroProps {
  hero: HeroData;
}

const Hero = ({ hero }: HeroProps) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    const top = element.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-20 lg:pt-40">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-70" />
        <div className="absolute -top-48 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/[0.09] blur-[130px]" />
        <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-cyan-500/[0.07] blur-[100px]" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-teal-500/[0.05] blur-[100px]" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {hero.availability}
            </span>

            <h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-emerald-200 via-white to-teal-200 bg-clip-text text-transparent">
                {hero.name}
              </span>
              .
            </h1>

            <p className="mt-4 font-display text-lg font-medium text-zinc-300 sm:text-xl">
              {hero.role}
            </p>

            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-zinc-400 sm:text-base">
              {hero.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="group inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3.5 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-400/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-300 hover:shadow-emerald-400/20"
              >
                View selected work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href={cv}
                download="CV_Lutfi_Rizaldi_Mahida.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-zinc-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06]"
              >
                Download CV
                <Download className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Find me
              </span>
              <span className="h-px w-6 bg-white/10" />
              <div className="flex items-center gap-2">
                {hero.socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/40 hover:text-emerald-300"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[350px]">
              <div
                className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-emerald-400/15 via-transparent to-cyan-400/10 blur-2xl"
                aria-hidden="true"
              />
              <div
                className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-dots opacity-25"
                aria-hidden="true"
              />

              <div className="relative rounded-[2rem] bg-gradient-to-br from-white/20 via-white/5 to-emerald-400/30 p-px shadow-2xl shadow-black/50">
                <div className="overflow-hidden rounded-[calc(2rem-1px)] bg-zinc-900">
                  <img
                    src={pp_keren}
                    alt="Lutfi Rizaldi Mahida"
                    className="aspect-[4/5] w-full object-cover object-[center_18%]"
                    loading="eager"
                  />
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-[2rem] bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 pt-16">
                  <div className="glass flex items-center justify-between rounded-2xl px-4 py-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                        Based in
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-white">
                        {hero.location}
                      </p>
                    </div>
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.14)]" />
                  </div>
                </div>
              </div>

              <div className="absolute -left-6 top-14 hidden animate-float-slow rounded-2xl border border-white/10 bg-[#0a100e]/90 p-3.5 shadow-xl shadow-black/40 backdrop-blur-md sm:block">
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300">
                    <GraduationCap className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-white">3.96 GPA</p>
                    <p className="text-[11px] text-zinc-400">Informatics Engineering</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 bottom-28 hidden animate-float-slower rounded-2xl border border-white/10 bg-[#0a100e]/90 p-3.5 shadow-xl shadow-black/40 backdrop-blur-md sm:block">
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <Users className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-white">20K+ users</p>
                    <p className="text-[11px] text-zinc-400">Enterprise systems served</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/20 sm:mt-20">
          <div className="grid grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="bg-[#080d0b] px-5 py-6 sm:px-7">
                <p className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs leading-5 text-zinc-400 sm:text-[13px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
