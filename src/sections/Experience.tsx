import SectionHeading from "../components/SectionHeading";
import TagList from "../components/TagList";
import { experiences } from "../data/portfolio";

const Experience = () => (
  <section
    id="experience"
    className="section experience"
    aria-labelledby="experience-title"
  >
    <div className="container">
      <SectionHeading
        id="experience-title"
        index="02"
        label="Experience"
        title={
          <>
            From enterprise HR systems to the <em>classroom.</em>
          </>
        }
        intro="Three professional roles, newest first. Organizational leadership is listed separately under education."
      />

      <ol className="xp-list">
        {experiences.map((item) => (
          <li className="xp" key={`${item.company}-${item.period}`}>
            <div className="xp__meta">
              <span className="xp__index" aria-hidden="true">
                {item.index}
              </span>
              <span className="xp__period">{item.period}</span>
              <span className="xp__program">{item.program}</span>
            </div>

            <div className="xp__body">
              <h3 className="xp__role">{item.position}</h3>
              <p className="xp__company">{item.company}</p>

              <ul className="xp__points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <TagList
                items={item.technologies}
                label={`Technologies used at ${item.company}`}
              />
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
