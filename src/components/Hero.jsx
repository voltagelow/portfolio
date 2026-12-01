import { FiArrowRight, FiDownload } from "react-icons/fi";
import { hero, resume } from "../content_option";
import Picture from "./Picture";

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero__name">{hero.name}</h1>
          <p className="hero__tagline">{hero.tagline}</p>
          <p className="hero__summary">{hero.summary}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">View projects</a>
            <a className="btn btn--outline" href={resume.url} download={resume.fileName}>
              <FiDownload aria-hidden="true" /> Download resume
            </a>
            <a className="btn btn--ghost" href="#contact">
              Contact <FiArrowRight aria-hidden="true" />
            </a>
          </div>
          <dl className="hero__facts">
            {hero.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="hero__media">
          <div className="portrait">
            <Picture {...hero.photo} sizes="(min-width: 960px) 420px, 80vw" eager />
          </div>
        </div>
      </div>
    </section>
  );
}
