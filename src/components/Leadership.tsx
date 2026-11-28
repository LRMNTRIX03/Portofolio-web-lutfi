import { Compass, Users } from "lucide-react";
import { leadership } from "../data/leadership";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const icons = [Users, Compass];

const Leadership = () => {
  return (
    <section
      id="leadership"
      className="relative border-t border-white/[0.06] bg-white/[0.012] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Leadership"
          title="Leadership beyond the code."
          description="Experience leading people, coordinating operations, and communicating clearly — skills that carry directly into engineering teams."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {leadership.map((item, index) => {
            const Icon = icons[index % icons.length];

            return (
              <Reveal key={item.organization} className="h-full" delay={index * 80}>
                <article className="group flex h-full flex-col rounded-3xl border border-white/10 bg-[#080d0b] p-6 transition-colors duration-300 hover:border-emerald-400/20 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid h-11 w-11 place-items-center rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.07] text-emerald-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold text-zinc-400">
                      {item.highlight}
                    </span>
                  </div>

                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300/80">
                    {item.role}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                    {item.organization}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">{item.period}</p>
                  <p className="mt-4 text-sm leading-6 text-zinc-400">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
