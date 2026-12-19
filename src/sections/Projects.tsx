import { ArrowUpRight, Github } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import TagList from "../components/TagList";
import { profile, projects, type Project } from "../data/portfolio";

const ProjectBar = ({ project }: { project: Project }) => (
  <header className="project__bar">
    <div className="project__bar-main">
      <span className="project__index" aria-hidden="true">
        {project.index}
      </span>
      <span className="project__type">{project.type}</span>
    </div>
    <div className="project__bar-meta">
      <span>{project.organization}</span>
      <span aria-hidden="true">/</span>
      <span>{project.period}</span>
    </div>
  </header>
);

const ProjectPoints = ({ points }: { points?: string[] }) => {
  if (!points || points.length === 0) return null;

  return (
    <ul className="project__points">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );
};

const InternalNote = () => (
  <p className="project__access">Internal system · source code is not public</p>
);

const FeatureProject = ({ project }: { project: Project }) => {
  const titleId = `project-${project.id}`;
  const modules = project.modules ?? [];

  return (
    <article
      className="project project--feature"
      aria-labelledby={titleId}
    >
      <ProjectBar project={project} />

      <div className="project__grid">
        <div className="project__main">
          <h3 id={titleId} className="project__title">
            {project.title}
          </h3>
          <p className="project__fullname">{project.fullName}</p>
          <p className="project__summary">{project.summary}</p>

          <ProjectPoints points={project.points} />
          <TagList
            items={project.technologies}
            label={`Technologies used in ${project.title}`}
          />
          {project.internal && <InternalNote />}
        </div>

        <aside className="project__aside">
          <div className="module-panel">
            <div className="module-panel__head">
              <span className="eyebrow">Modules enhanced</span>
              <span className="module-panel__count">
                {String(modules.length).padStart(2, "0")}
              </span>
            </div>

            <ol className="module-panel__list">
              {modules.map((module, index) => (
                <li key={module}>
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {module}
                </li>
              ))}
            </ol>

            {project.highlights && (
              <dl className="module-panel__foot">
                {project.highlights.map((highlight) => (
                  <div key={highlight.label}>
                    <dt>{highlight.label}</dt>
                    <dd>{highlight.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </aside>
      </div>
    </article>
  );
};

const LayersProject = ({ project }: { project: Project }) => {
  const titleId = `project-${project.id}`;
  const layers = project.layers ?? [];

  return (
    <article className="project project--layers" aria-labelledby={titleId}>
      <ProjectBar project={project} />

      <div className="project__grid">
        <div className="project__main">
          <h3 id={titleId} className="project__title">
            {project.title}
          </h3>
          <p className="project__fullname">{project.fullName}</p>
          <p className="project__summary">{project.summary}</p>

          <TagList
            items={project.technologies}
            label={`Technologies used in ${project.title}`}
          />
          {project.internal && <InternalNote />}
        </div>

        <div
          className="project__layers"
          role="group"
          aria-label={`${project.title} system layers and contributions`}
        >
          <dl className="layer-list">
            {layers.map((layer) => (
              <div className="layer" key={layer.label}>
                <dt>{layer.label}</dt>
                <dd>{layer.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
};

const MetricsProject = ({ project }: { project: Project }) => {
  const titleId = `project-${project.id}`;

  return (
    <article className="project project--metrics" aria-labelledby={titleId}>
      <ProjectBar project={project} />

      <div className="metrics-panel">
        {project.leadFigure && (
          <div className="metrics-panel__lead">
            <p className="eyebrow">Employees reached</p>
            <p className="metrics-panel__big">{project.leadFigure.value}</p>
            <p className="metrics-panel__caption">
              {project.leadFigure.label}
            </p>

            {project.notes && (
              <dl className="metrics-panel__notes">
                {project.notes.map((note) => (
                  <div key={note.label}>
                    <dt>{note.label}</dt>
                    <dd>{note.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )}

        <div className="metrics-panel__body">
          <h3 id={titleId} className="project__title project__title--md">
            {project.title}
          </h3>
          <p className="project__fullname">{project.fullName}</p>
          <p className="project__summary">{project.summary}</p>

          <ProjectPoints points={project.points} />

          {project.highlights && (
            <dl className="metrics-highlights">
              {project.highlights.map((highlight) => (
                <div key={highlight.label}>
                  <dt>{highlight.label}</dt>
                  <dd>{highlight.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <TagList
            items={project.technologies}
            label={`Technologies used in ${project.title}`}
          />
          {project.internal && <InternalNote />}
        </div>
      </div>
    </article>
  );
};

const ShowcaseProject = ({ project }: { project: Project }) => {
  const titleId = `project-${project.id}`;

  return (
    <article className="project project--showcase" aria-labelledby={titleId}>
      <ProjectBar project={project} />

      <div className="showcase">
        {project.image && (
          <figure className="showcase__figure">
            <div className="showcase__frame">
              <img
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="showcase__caption">
              {project.image.caption}
            </figcaption>
          </figure>
        )}

        <div className="showcase__body">
          <h3 id={titleId} className="project__title project__title--md">
            {project.title}
          </h3>
          <p className="project__fullname">{project.fullName}</p>
          <p className="project__summary">{project.summary}</p>

          {project.pipeline && (
            <div className="pipeline" role="group" aria-label="NLP pipeline">
              <p className="eyebrow">Processing pipeline</p>
              <ol className="pipeline__list">
                {project.pipeline.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          )}

          <ProjectPoints points={project.points} />

          <TagList
            items={project.technologies}
            label={`Technologies used in ${project.title}`}
          />

          {project.repo && (
            <a
              href={project.repo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link project__repo"
            >
              {project.repo.label}
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const ProjectEntry = ({ project }: { project: Project }) => {
  switch (project.kind) {
    case "feature":
      return <FeatureProject project={project} />;
    case "layers":
      return <LayersProject project={project} />;
    case "metrics":
      return <MetricsProject project={project} />;
    case "showcase":
      return <ShowcaseProject project={project} />;
  }
};

const Projects = () => (
  <section
    id="projects"
    className="section projects"
    aria-labelledby="projects-title"
  >
    <div className="container">
      <SectionHeading
        id="projects-title"
        index="03"
        label="Selected projects"
        title={
          <>
            Systems for HR operations, data, and <em>campus services.</em>
          </>
        }
        intro="Four projects from my CV: three internal Bank Syariah Indonesia systems and an NLP chatbot developed for my undergraduate thesis. Internal systems are described here; their source code is not public."
      />

      <div className="projects__list">
        {projects.map((project) => (
          <ProjectEntry key={project.id} project={project} />
        ))}
      </div>

      <div className="projects__outro">
        <p>More repositories are available on my GitHub profile.</p>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--outline"
        >
          <Github size={16} strokeWidth={1.75} aria-hidden="true" />
          {profile.githubDisplay}
          <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);

export default Projects;
