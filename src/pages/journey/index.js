import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { meta, dataportfolio, worktimeline } from "../../content_option";

const journeyStats = [
  { label: "2016 — Present", value: "Engineering experience" },
  { label: "Full stack", value: "Applications and APIs" },
  { label: "Data", value: "Pipelines and analytics" },
  { label: "Cloud", value: "Platforms and delivery" },
];

const journeyTools = [
  "React",
  "Java",
  "Python",
  "AWS",
  "PySpark",
  "Kubernetes",
  "Airflow",
  "Docker",
];

export const Journey = () => {
  return (
    <HelmetProvider>
      <Container className="About-header journey-page">
        <Helmet>
          <meta charSet="utf-8" />
          <title>Journey | {meta.title}</title>
          <meta name="description" content="A modern career journey page highlighting skills, experience, and key milestones." />
        </Helmet>

        <section className="journey-hero mb-5">
          <div className="hero-copy">
            <span className="eyebrow">Career journey</span>
            <h1>Software engineer building modern products and data platforms.</h1>
            <p>
              I combine full stack, data engineering, and cloud-native practices to build reliable, scalable platforms for product teams.
            </p>
          </div>
          <div className="hero-badges">
            {journeyStats.map((stat, index) => (
              <div key={index} className="hero-badge">
                <strong>{stat.label}</strong>
                <span>{stat.value}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="journey-section journey-cards mb-5">
          <div className="section-header">
            <h2>Recent projects</h2>
            <p>Recent work across payments, analytics, cloud migrations, and automation.</p>
          </div>
          <Row className="project-grid">
            {dataportfolio.slice(0, 3).map((project, index) => (
              <Col key={index} md="4" className="mb-4">
                <article className="project-card">
                  <img src={project.img} alt="" loading="lazy" decoding="async" />
                  <div className="project-card-body">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                </article>
              </Col>
            ))}
          </Row>
        </section>

        <section className="journey-section mb-5">
          <div className="section-header">
            <h2>Experience</h2>
            <p>Key roles and projects across application, data, and cloud engineering.</p>
          </div>
          <div className="timeline-cards">
            {worktimeline.map((item, index) => (
              <div key={index} className="timeline-card">
                <span>{item.date}</span>
                <h4>{item.jobtitle}</h4>
                <p>{item.where}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="journey-section mb-5 journey-tools-section">
          <div className="section-header">
            <h2>Tools I use</h2>
            <p>Technologies and platforms I use to build modern digital products.</p>
          </div>
          <div className="tool-grid">
            {journeyTools.map((tool, index) => (
              <div key={index} className="tool-pill">{tool}</div>
            ))}
          </div>
        </section>

        <section className="journey-section journey-cta-section">
          <div className="cta-card">
            <h2>Let’s work together</h2>
            <p>Ready to build something great? I’m available for data platform work and product-focused technical delivery.</p>
            <Link to="/contact" className="cta-button">Get in touch</Link>
          </div>
        </section>
      </Container>
    </HelmetProvider>
  );
};
