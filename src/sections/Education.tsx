import SectionHeading from "../components/SectionHeading";
import TagList from "../components/TagList";
import {
  certifications,
  education,
  leadership,
} from "../data/portfolio";

const Education = () => (
  <section
    id="education"
    className="section education"
    aria-labelledby="education-title"
  >
    <div className="container">
      <SectionHeading
        id="education-title"
        index="05"
        label="Education & credentials"
        title={
          <>
            Academic foundation, thesis, and <em>credentials.</em>
          </>
        }
        intro="Formal education in Informatics Engineering, a thesis on NLP intent classification, eight certifications, and student-organizational leadership."
      />

      <div className="edu__top">
        <div className="edu__main">
          <p className="eyebrow">{education.period}</p>
          <h3 className="edu__school">{education.institution}</h3>
          <p className="edu__degree">
            {education.degree} <span>({education.degreeLocal})</span>
          </p>

          <dl className="edu__honors">
            <div>
              <dt>GPA</dt>
              <dd>{education.gpa}</dd>
            </div>
            <div>
              <dt>Distinction</dt>
              <dd>{education.distinction}</dd>
            </div>
          </dl>
        </div>

        <aside className="thesis" aria-label="Undergraduate thesis">
          <p className="eyebrow">Thesis</p>
          <p className="thesis__title">“{education.thesisTitle}”</p>
          <p className="thesis__note">{education.thesisNote}</p>
          <TagList items={education.thesisKeywords} label="Thesis keywords" />
        </aside>
      </div>

      <div className="edu__details">
        <div className="certs">
          <div className="edu__subhead">
            <h3 className="edu__subtitle">Certifications</h3>
            <span className="edu__count">
              {String(certifications.length).padStart(2, "0")} credentials
            </span>
          </div>

          <ul className="cert-list">
            {certifications.map((certification, index) => (
              <li className="cert" key={certification.title}>
                <span className="cert__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="cert__title">{certification.title}</span>
                <span className="cert__issuer">{certification.issuer}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="leadership">
          <div className="edu__subhead">
            <h3 className="edu__subtitle">
              Leadership &amp; organizational experience
            </h3>
            <span className="edu__count">Student organizations</span>
          </div>

          <ol className="leadership__list">
            {leadership.map((item) => (
              <li className="leadership__item" key={item.organization}>
                <p className="leadership__period">{item.period}</p>
                <h4 className="leadership__role">
                  {item.role} — {item.organization}
                </h4>
                <p className="leadership__inst">{item.institution}</p>
                <ul className="leadership__points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  </section>
);

export default Education;
