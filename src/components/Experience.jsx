import { experience } from "../content_option";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I’ve worked">
      <ol className="timeline">
        {experience.map((job) => (
          <li key={`${job.company}-${job.start}`} className="timeline__item" data-reveal>
            <p className="timeline__dates mono">
              <time>{job.start}</time> – <time>{job.end}</time>
            </p>
            <div className="timeline__body">
              <h3>{job.role}</h3>
              <p className="timeline__company">
                {job.company} <span aria-hidden="true">·</span> <span className="muted">{job.location}</span>
              </p>
              <ul className="timeline__highlights">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
