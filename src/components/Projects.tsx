import { useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Lock,
} from "lucide-react";
import type { ProjectData, ProjectsProps } from "../data/project";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const filterOptions = ["All", "Company", "Full Stack", "Backend", "AI / ML", "Frontend"];

interface ProjectCardProps {
  project: ProjectData;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const Icon = project.icon;

  return (
    <Reveal className="h-full" delay={(index % 3) * 70}>
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#080d0b] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/25 hover:shadow-2xl hover:shadow-black/30">
        <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              loading="lazy"
            />
          ) : (
            <>
              <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
              <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-black/25 text-white/85 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
                  <Icon className="h-7 w-7" />
                </div>
              </div>
            </>
          )}

          <div
            className="absolute inset-0 bg-gradient-to-t from-[#080d0b] via-transparent to-transparent opacity-90"
            aria-hidden="true"
          />

          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/85 backdrop-blur-md">
            {project.category}
          </span>

          {project.internal && (
            <span className="absolute right-4 top-4 rounded-full border border-emerald-400/25 bg-emerald-950/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-md">
              Enterprise
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          {project.subtitle && (
            <p className="text-xs font-medium leading-5 text-emerald-300/90">
              {project.subtitle}
            </p>
          )}

          <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white transition-colors group-hover:text-emerald-200">
            {project.title}
          </h3>

          {project.period && (
            <p className="mt-1 text-[11px] text-zinc-400">{project.period}</p>
          )}

          <p className="mt-3 text-[13px] leading-6 text-zinc-400">
            {project.description}
          </p>

          {project.metrics && project.metrics.length > 0 && (
            <div className="mt-4 flex gap-2">
              {project.metrics.map((metric) => (
                <div
                  key={`${metric.value}-${metric.label}`}
                  className="flex-1 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2"
                >
                  <p className="font-display text-sm font-semibold text-white">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-4 text-zinc-400">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-[10px] font-medium text-zinc-400"
              >
                {technology}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-[10px] font-medium text-zinc-400">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] font-semibold text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                Source code
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3 py-2 text-[11px] font-semibold text-emerald-950 transition-colors hover:bg-emerald-300"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live demo
              </a>
            )}

            {project.internal && (
              <span className="inline-flex items-center gap-1.5 text-[10px] text-zinc-400">
                <Lock className="h-3 w-3" />
                Internal project — code not public
              </span>
            )}

            {!project.internal && !project.github && !project.demo && (
              <span className="text-[10px] text-zinc-400">
                Project details available on request
              </span>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
};

const Projects = ({ projects }: ProjectsProps) => {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(filter));

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/[0.035] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Selected work"
          title="Projects with measurable outcomes."
          description="Enterprise systems, AI experiments, and backend tools — each built to solve a real operational problem."
        />

        <Reveal>
          <div className="mb-8 flex flex-wrap gap-2">
            {filterOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                  filter === option
                    ? "border-emerald-400/30 bg-emerald-400 text-emerald-950"
                    : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-zinc-100"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={`${project.title}-${filter}`}
              project={project}
              index={index}
            />
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-white">
                More experiments and repositories on GitHub
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Including REST APIs, AI integrations, and decision-support systems.
              </p>
            </div>
            <a
              href="https://github.com/LRMNTRIX03"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-emerald-400/30 hover:text-emerald-300"
            >
              <Github className="h-4 w-4" />
              Browse repositories
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
