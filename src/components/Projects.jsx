import { FiCloud, FiCpu, FiCreditCard, FiDatabase, FiExternalLink, FiGithub, FiTerminal, FiTrendingUp } from "react-icons/fi";
import { projects } from "../content_option";
import Section from "./Section";
import { TodoText, isTodo } from "./Todo";

const icons = {
  payments: FiCreditCard,
  cloud: FiCloud,
  analytics: FiTrendingUp,
  devops: FiTerminal,
  ai: FiCpu,
  data: FiDatabase,
};
const show = (value) => value && (!isTodo(value) || import.meta.env.DEV);

function Cover({ project }) {
  if (project.image) {
    return (
      <img
        className="project__image"
        src={project.image.src}
        width={project.image.width}
        height={project.image.height}
        alt={project.image.alt}
        loading="lazy"
        decoding="async"
      />
    );
  }
  const Icon = icons[project.icon] || FiTerminal;
  return (
    <div className="project__cover" aria-hidden="true">
      <Icon />
    </div>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      intro="Recent work in banking and payments at ANZ, plus earlier data and machine learning platforms."
    >
      <div className="projects__grid">
        {projects.map((project) => (
          <article key={project.title} className={`card project${project.featured ? " project--featured" : ""}`} data-reveal>
            <Cover project={project} />
            <div className="project__body">
              <p className="project__meta">
                {project.company && <span className="project__company mono">{project.company}</span>}
                {project.status && <span className="badge">{project.status}</span>}
              </p>
              <h3>{project.title}</h3>
              <dl className="project__story">
                {[["Problem", project.problem], ["Solution", project.solution], ["Impact", project.impact]]
                  .filter(([, value]) => show(value))
                  .map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <TodoText as="dd" value={value} />
                    </div>
                  ))}
              </dl>
              <ul className="tags tags--sm" aria-label="Technologies used">
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {project.links?.length > 0 && (
                <p className="project__links">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                      {/github\.com/.test(link.href) ? <FiGithub aria-hidden="true" /> : <FiExternalLink aria-hidden="true" />}
                      {link.label}
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  ))}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
