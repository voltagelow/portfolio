import { skills } from "../content_option";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Tech stack" intro="Grouped by where I use it day to day.">
      <div className="skills__grid">
        {skills.map((group) => (
          <article key={group.category} className="card skill-group" data-reveal>
            <h3>{group.category}</h3>
            <p className="muted">{group.description}</p>
            <ul className="tags" aria-label={`${group.category} skills`}>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
