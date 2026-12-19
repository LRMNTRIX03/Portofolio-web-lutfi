import SectionHeading from "../components/SectionHeading";
import { skillGroups } from "../data/portfolio";

const Skills = () => (
  <section id="skills" className="section skills-section" aria-labelledby="skills-title">
    <div className="container">
      <SectionHeading
        id="skills-title"
        index="04"
        label="Technical skills"
        title={
          <>
            A working stack, grouped by <em>use.</em>
          </>
        }
        intro="Technologies listed in my CV, grouped by where they sit in the stack."
      />

      <div className="skills">
        {skillGroups.map((group) => (
          <div className="skill-row" key={group.category}>
            <span className="skill-row__index" aria-hidden="true">
              {group.index}
            </span>
            <h3 className="skill-row__name">{group.category}</h3>
            <ul
              className="skill-row__items"
              aria-label={`${group.category} technologies`}
            >
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
