import type { TechProps } from "../data/Tech";
import { additionalSkills } from "../data/Tech";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const TechStack = ({ tech }: TechProps) => {
  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.06] bg-white/[0.012] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Technical skills"
          title="A practical, production-ready toolkit."
          description="The technologies I reach for most often — chosen for reliability, maintainability, and fit with the problem at hand."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tech.map((category, index) => (
            <Reveal key={category.category} className="h-full" delay={(index % 3) * 70}>
              <div className="h-full rounded-3xl border border-white/10 bg-[#080d0b] p-5 transition-colors duration-300 hover:border-white/[0.16] sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                      Stack {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                      {category.category}
                    </h3>
                  </div>
                  <span className="font-display text-xs font-medium text-zinc-400" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-5 text-zinc-400">
                  {category.description}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-2">
                  {category.technologies.map(({ name, icon: Icon }) => (
                    <div
                      key={name}
                      className="group flex flex-col items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-3 transition-colors duration-300 hover:border-emerald-400/20 hover:bg-white/[0.04]"
                    >
                      <Icon
                        className="h-5 w-5 text-zinc-400 transition-colors duration-300 group-hover:text-emerald-300"
                        aria-hidden="true"
                        focusable="false"
                      />
                      <span className="text-center text-[10px] leading-3 text-zinc-400 transition-colors duration-300 group-hover:text-zinc-300">
                        {name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="marquee-paused mask-fade-x relative mt-12 overflow-hidden border-y border-white/[0.06] py-4">
          <div className="flex w-max animate-marquee gap-2" aria-hidden="true">
            {[...additionalSkills, ...additionalSkills].map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                className="whitespace-nowrap rounded-full border border-white/[0.07] bg-white/[0.025] px-4 py-1.5 text-[11px] font-medium text-zinc-400"
              >
                {skill}
              </span>
            ))}
          </div>
          <ul className="sr-only">
            {additionalSkills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
