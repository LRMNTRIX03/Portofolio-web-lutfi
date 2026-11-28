import { Building2 } from "lucide-react";
import type { AboutData } from "../data/about";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

interface AboutProps {
  about: AboutData;
}

const About = ({ about }: AboutProps) => {
  return (
    <section id="about" className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading index="01" eyebrow={about.badge} title={about.title} />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="space-y-5 text-[15px] leading-7 text-zinc-400">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <div className="mt-10 grid auto-rows-fr gap-4 sm:grid-cols-2">
              {about.highlights.map(({ icon: Icon, title, description }, index) => (
                <Reveal key={title} delay={index * 70}>
                  <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-emerald-400/25 hover:bg-white/[0.035]">
                    <div className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.07] text-emerald-300 transition-colors group-hover:bg-emerald-400/[0.12]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-[15px] font-semibold text-white">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <aside className="sticky top-28 rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.045] to-white/[0.015] p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                    At a glance
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Available
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  {about.facts.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3.5">
                      <div
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/[0.04] text-zinc-400"
                        aria-hidden="true"
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </div>
                      <dl>
                        <dt className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                          {label}
                        </dt>
                        <dd className="mt-0.5 text-sm leading-6 text-zinc-200">{value}</dd>
                      </dl>
                    </div>
                  ))}
                </div>

                <div className="mt-7 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.05] p-4">
                  <div className="flex items-center gap-2 text-emerald-300">
                    <Building2 className="h-4 w-4" />
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em]">
                      Currently
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-zinc-300">
                    Building enterprise HR systems at{" "}
                    <span className="font-medium text-white">Bank Syariah Indonesia</span>.
                  </p>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
