import React from "react";
import * as Icon from "react-feather";
import { Link } from "react-router-dom";

const projectIcons = {
  payments: Icon.CreditCard,
  data: Icon.Database,
  analytics: Icon.Activity,
  delivery: Icon.Server,
};

function Portfolio(props) {
  const { category, title, subtitle } = props.content;
  const ProjectIcon = projectIcons[category] || Icon.Layers;

  return (
    <article className="mi-portfolio mi-portfolio-visible">
      <div className={`mi-portfolio-visual mi-portfolio-visual-${category}`} aria-hidden="true">
        <ProjectIcon />
      </div>
      <h5>{title}</h5>
      <p>{subtitle}</p>
      <Link to="/contact" className="mi-portfolio-link">Discuss a similar project</Link>
    </article>
  );
}

export default Portfolio;
