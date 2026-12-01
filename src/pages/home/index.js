import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";
import { introdata, meta, dataportfolio, worktimeline } from "../../content_option";

const homeTools = [
  "React",
  "Java",
  "Python",
  "AWS",
  "PySpark",
  "Kubernetes",
  "Airflow",
  "Docker",
];

export const Home = () => {
  return (
    <HelmetProvider>
      <section id="home" className="home">
        <Helmet>
          <meta charSet="utf-8" />
          <title>{meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <div className="home-hero section" id="hero">
          <Container>
            <div className="home-hero-inner">
              <div className="home-hero-copy">
                <span className="hero-eyebrow">Software Engineer</span>
                <h1>{introdata.title}</h1>
                <p>{introdata.description}</p>
                <div className="hero-actions">
                  <Link to="/portfolio" className="ac_btn btn">
                    My Portfolio
                  </Link>
                  <Link to="/contact" className="ac_btn btn">
                    Contact Me
                  </Link>
                </div>
              </div>
              <div
                className="home-hero-image"
                role="img"
                aria-label="Portrait of Shubham Joshi"
                style={{ backgroundImage: `url(${introdata.your_img_url})` }}
              />
            </div>
          </Container>
        </div>

        <div className="section home-nav-links">
          <Container>
            <div className="link-chip-row">
              <a href="#projects" className="link-chip">Recent projects</a>
              <a href="#experience" className="link-chip">Experience</a>
              <a href="#tools" className="link-chip">Premium tools</a>
            </div>
          </Container>
        </div>

        <div className="section section-light" id="projects">
          <Container>
            <div className="section-header">
              <h2>Recent Projects</h2>
              <p>Work across payments, analytics, cloud migrations, and automation.</p>
            </div>
            <div className="project-grid">
              {dataportfolio.slice(0, 3).map((project, index) => (
                <article key={index} className="project-card">
                  <img src={project.img} alt="" loading="lazy" decoding="async" />
                  <div className="project-card-body">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </div>

        <div className="section" id="experience">
          <Container>
            <div className="section-header">
              <h2>Professional experience</h2>
              <p>Roles and projects across application engineering, data platforms, cloud, and DevOps.</p>
            </div>
            <div className="timeline-cards">
              {worktimeline.map((item, index) => (
                <article key={index} className="timeline-card">
                  <span>{item.date}</span>
                  <h3>{item.jobtitle}</h3>
                  <p>{item.where}</p>
                </article>
              ))}
            </div>
          </Container>
        </div>

        <div className="section section-light" id="tools">
          <Container>
            <div className="section-header">
              <h2>Tools I use</h2>
              <p>Technologies and platforms I use to build modern digital products.</p>
            </div>
            <div className="tool-grid">
              {homeTools.map((tool, index) => (
                <span key={index} className="tool-pill">{tool}</span>
              ))}
            </div>
          </Container>
        </div>

        <div className="section section-cta" id="contact">
          <Container>
            <div className="cta-card">
              <h2>Let’s work together</h2>
              <p>Ready to build something great? I’m available for product delivery and data platform work.</p>
              <Link to="/contact" className="cta-button">Get in touch</Link>
            </div>
          </Container>
        </div>
      </section>
    </HelmetProvider>
  );
};
