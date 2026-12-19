import SectionHeading from "../components/SectionHeading";
import { about } from "../data/portfolio";

const About = () => (
  <section id="about" className="section about" aria-labelledby="about-title">
    <div className="container">
      <SectionHeading
        id="about-title"
        index="01"
        label="About"
        title={
          <>
            The work behind the bank’s <em>HR systems.</em>
          </>
        }
        intro={about.intro}
      />

      <div className="about__grid">
        <div className="about__body">
          {about.paragraphs.map((paragraph, index) => (
            <p
              key={paragraph.slice(0, 32)}
              className={index === 0 ? "about__lead" : "about__text"}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <aside className="about__facts" aria-label="Profile at a glance">
          <p className="eyebrow">At a glance</p>
          <dl className="fact-list">
            {about.facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <ul className="about__focus" aria-label="Areas of focus">
        {about.focus.map((area) => (
          <li className="focus" key={area.index}>
            <span className="focus__index" aria-hidden="true">
              {area.index}
            </span>
            <h3 className="focus__title">{area.title}</h3>
            <p className="focus__text">{area.text}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default About;
