import { useState } from "react";
import {
  Calendar,
  ChevronDown,
  Download,
  MapPin,
} from "lucide-react";
import type { ExperienceData, ExperienceProps } from "../data/experiences";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import cv from "../assets/cv/CV_Lutfi_Rizaldi_Mahida.pdf";

interface ExperienceItemProps {
  experience: ExperienceData;
  index: number;
}

const ExperienceItem = ({ experience, index }: ExperienceItemProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const visibleResponsibilities = isExpanded
    ? experience.responsibilities
    : experience.responsibilities.slice(0, 3);
  const remainingCount = experience.responsibilities.length - 3;

  return (
    <Reveal delay={index * 60}>
      <article className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#080d0b] p-6 transition-colors duration-300 hover:border-white/[0.16] sm:p-8">
        <span
          className="absolute -left-[46px] top-9 hidden h-3 w-3 rounded-full border-2 border-[#060a09] bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.1)] lg:block"
          aria-hidden="true"
        />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                {experience.type}
              </span>
              {experience.current && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Current
                </span>
              )}
            </div>

            <h3 className="mt-3 font-display text-xl font-semibold text-white sm:text-2xl">
              {experience.position}
            </h3>
            <p className="mt-1 text-sm font-semibold text-emerald-300">
              {experience.company}
            </p>
          </div>

          <div className="shrink-0 text-xs text-zinc-400 sm:text-right">
            <p className="inline-flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5" />
              {experience.period}
            </p>
            <p className="mt-1.5 inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" />
              {experience.location}
            </p>
          </div>
        </div>

        <p className="mt-5 max-w-3xl text-sm leading-6 text-zinc-400">
          {experience.description}
        </p>

        <div className="mt-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
            Selected responsibilities
          </p>
          <ul className="mt-3 space-y-2.5">
            {visibleResponsibilities.map((responsibility) => (
              <li
                key={responsibility.slice(0, 40)}
                className="flex items-start gap-3 text-sm leading-6 text-zinc-400"
              >
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/70" />
                <span>{responsibility}</span>
              </li>
            ))}
          </ul>

          {remainingCount > 0 && (
            <button
              type="button"
              onClick={() => setIsExpanded((expanded) => !expanded)}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 transition-colors hover:text-emerald-200"
              aria-expanded={isExpanded}
            >
              {isExpanded ? "Show less" : `Show ${remainingCount} more`}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  isExpanded ? "rotate-180" : ""
                }`}
              />
            </button>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-5">
          {experience.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-400"
            >
              {technology}
            </span>
          ))}
        </div>
      </article>
    </Reveal>
  );
};

const Experience = ({ experiences }: ExperienceProps) => {
  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.06] bg-white/[0.012] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Where I've made an impact."
          description="Enterprise delivery, hands-on teaching, and project-based development — a track record of shipping systems that people actually use."
        />

        <div className="relative">
          <div
            className="absolute bottom-4 left-0 top-4 hidden w-px bg-gradient-to-b from-emerald-400/50 via-white/10 to-transparent lg:block"
            aria-hidden="true"
          />
          <div className="space-y-5 lg:pl-10">
            {experiences.map((experience, index) => (
              <ExperienceItem
                key={`${experience.company}-${experience.period}`}
                experience={experience}
                index={index}
              />
            ))}
          </div>
        </div>

        <Reveal>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-sm text-zinc-400">
              Want the complete timeline, metrics, and responsibilities?
            </p>
            <a
              href={cv}
              download="CV_Lutfi_Rizaldi_Mahida.pdf"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-emerald-300 transition-colors hover:text-emerald-200"
            >
              <Download className="h-4 w-4" />
              Download full CV
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Experience;
