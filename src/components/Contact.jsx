import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { contact, social } from "../content_option";
import Section from "./Section";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title={contact.heading} className="section--contact">
      <div className="contact__grid">
        <div className="contact__main" data-reveal>
          <p className="contact__intro">{contact.intro}</p>
          <a className="btn btn--primary btn--lg" href={`mailto:${contact.email}`}>
            <FiMail aria-hidden="true" /> {contact.email}
          </a>
          <ul className="contact__links">
            {social.linkedin && (
              <li>
                <a href={social.linkedin} target="_blank" rel="noreferrer">
                  <FiLinkedin aria-hidden="true" /> LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            )}
            {social.github && (
              <li>
                <a href={social.github} target="_blank" rel="noreferrer">
                  <FiGithub aria-hidden="true" /> GitHub<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            )}
            {contact.showPhone && contact.phone && (
              <li>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                  <FiPhone aria-hidden="true" /> {contact.phone}
                </a>
              </li>
            )}
            <li className="muted">
              <FiMapPin aria-hidden="true" /> {contact.location}
            </li>
          </ul>
        </div>
        <div className="contact__services" data-reveal>
          <h3 className="eyebrow">How I can help</h3>
          <ul>
            {contact.services.map((s) => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <span className="muted">{s.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
