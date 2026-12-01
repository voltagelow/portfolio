import { about } from "../content_option";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title={about.heading}>
      <div className="about__grid">
        <div className="about__text" data-reveal>
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className="about__details card" data-reveal>
          {about.details.map((d) => (
            <div key={d.label}>
              <dt>{d.label}</dt>
              <dd>{d.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
