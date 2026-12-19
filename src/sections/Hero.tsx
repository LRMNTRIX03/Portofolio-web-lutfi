import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import cvUrl from "../assets/cv/CV_Lutfi_Rizaldi_Mahida.pdf";
import portrait from "../assets/img/pp_keren.jpeg";
import { hero, profile } from "../data/portfolio";

const Hero = () => (
  <section id="top" className="hero" aria-labelledby="hero-title">
    <div className="container">
      <div className="hero__meta">
        <span className="hero__meta-role">
          {profile.role} — {profile.specialization}
        </span>
        <span className="hero__meta-location">{profile.location}</span>
        <span className="hero__meta-note">
          Portfolio · {new Date().getFullYear()}
        </span>
      </div>

      <div className="hero__grid">
        <div className="hero__content">
          <h1 id="hero-title" className="hero__name">
            <span>Lutfi</span>
            <span>Rizaldi</span>
            <span>
              Mahida<span className="hero__name-dot">.</span>
            </span>
          </h1>

          <p className="hero__role">
            <span className="hero__role-primary">{profile.role}</span>
            <span className="hero__role-sep" aria-hidden="true">
              /
            </span>
            <span>{profile.specialization}</span>
          </p>

          <p className="hero__lead">{hero.lead}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              Explore selected work
              <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              View CV
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={cvUrl}
              download={profile.cvFileName}
              className="text-link hero__download"
            >
              Download PDF
              <Download size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="hero__portrait">
          <div className="hero__frame">
            <img
              src={portrait}
              alt="Lutfi Rizaldi Mahida standing outdoors in a white shirt and tie"
              width={960}
              height={1280}
              fetchPriority="high"
              decoding="async"
            />
            <p className="hero__stamp">
              <span className="hero__stamp-label">GPA</span>
              <span className="hero__stamp-value">
                3.96<span>/4.00</span>
              </span>
              <span className="hero__stamp-text">
                Magna Cum Laude · Informatics Engineering
              </span>
            </p>
          </div>
          <figcaption className="hero__caption">
            <span>Fig. 01</span>
            <span>Lutfi Rizaldi Mahida</span>
          </figcaption>
        </figure>
      </div>

      <dl className="hero__figures" aria-label="Selected figures from experience">
        {hero.figures.map((figure) => (
          <div className="hero__figure" key={figure.label}>
            <dt className="hero__figure-label">{figure.label}</dt>
            <dd className="hero__figure-value">{figure.value}</dd>
            <dd className="hero__figure-note">{figure.note}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Hero;
