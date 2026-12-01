import { about } from "../content_option";
import Picture from "./Picture";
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
        <aside className="about__side" data-reveal>
          {about.photo && (
            <Picture
              {...about.photo}
              className="about__photo"
              sizes="(min-width: 900px) 360px, (min-width: 480px) 320px, 80vw"
            />
          )}
          <dl className="about__details card">
            {about.details.map((d) => (
              <div key={d.label}>
                <dt>{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </Section>
  );
}
