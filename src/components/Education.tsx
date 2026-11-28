import {
  Award,
  BookOpen,
  Calendar,
  GraduationCap,
  MapPin,
} from "lucide-react";
import type { EducationProps } from "../data/education";
import {
  certifications,
  type CertificationData,
} from "../data/certifications";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const categoryTone: Record<CertificationData["category"], string> = {
  Engineering:
    "border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-300",
  Data: "border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300",
  Programming: "border-sky-400/20 bg-sky-400/[0.07] text-sky-300",
  Web: "border-violet-400/20 bg-violet-400/[0.07] text-violet-300",
  AI: "border-fuchsia-400/20 bg-fuchsia-400/[0.07] text-fuchsia-300",
  Language: "border-amber-400/20 bg-amber-400/[0.07] text-amber-300",
};

const Education = ({ educations }: EducationProps) => {
  return (
    <section
      id="education"
      className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Education & credentials"
          title="A strong academic foundation."
          description="Formal computer science education, a research-led thesis, and certifications that keep my skills current."
        />

        {educations.map((education) => (
          <div key={education.institution} className="grid gap-5 lg:grid-cols-5">
            <Reveal className="h-full lg:col-span-3">
              <article className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.045] to-white/[0.015] p-6 sm:p-8">
                <div
                  className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-emerald-400/[0.08] blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-zinc-400">
                      <Calendar className="h-3 w-3" />
                      {education.period}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                    {education.degree}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-emerald-300">
                    {education.institution}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-zinc-400">
                    <MapPin className="h-3 w-3" />
                    {education.location}
                  </p>

                  <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-white/[0.07] bg-black/20 p-4 sm:flex-row sm:items-center">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-4xl font-semibold text-white">
                        {education.gpa}
                      </span>
                      <span className="text-xs text-zinc-400">/ 4.00 GPA</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:ml-auto">
                      {education.achievements.map((achievement) => (
                        <span
                          key={achievement}
                          className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-zinc-400"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-6 text-zinc-400">
                    {education.description}
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal className="h-full lg:col-span-2" delay={80}>
              <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#080d0b] p-6 sm:p-8">
                <div className="flex items-center gap-2 text-emerald-300">
                  <BookOpen className="h-4 w-4" />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em]">
                    Final-year thesis
                  </p>
                </div>

                <h3 className="mt-4 font-display text-base font-semibold leading-relaxed text-white sm:text-lg">
                  {education.thesis.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {education.thesis.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                  {education.thesis.keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="rounded-lg border border-emerald-400/15 bg-emerald-400/[0.05] px-2.5 py-1 text-[10px] font-medium text-emerald-300/90"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          </div>
        ))}

        <div id="certifications" className="mt-16 scroll-mt-28">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300/80">
                Certifications
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                Continuous learning, verified.
              </h3>
            </div>
            <span className="text-xs text-zinc-400">
              {certifications.length} credentials
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((certification, index) => (
              <Reveal key={certification.title} className="h-full" delay={(index % 4) * 50}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#080d0b] p-4 transition-colors duration-300 hover:border-white/[0.16]">
                  <div className="flex items-start justify-between gap-2">
                    <div className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.04] text-zinc-400">
                      <Award className="h-4 w-4" />
                    </div>
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${categoryTone[certification.category]}`}
                    >
                      {certification.category}
                    </span>
                  </div>

                  <p className="mt-4 text-[13px] font-semibold leading-5 text-zinc-200">
                    {certification.title}
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-400">
                    {certification.issuer}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
