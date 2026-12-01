import axios from "axios";
import React, { Suspense, useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import Particle from "../components/Particle";
import Socialicons from "../components/Socialicons";
import Spinner from "../components/Spinner";
import ThemeContext from "../components/ThemeContext";

function Home() {
  const lightMode = useContext(ThemeContext);
  const [information, setInformation] = useState("");

  useEffect(() => {
    axios.get("/api/information").then((response) => {
      setInformation(response.data);
    });
  }, []);

  return (
    <Layout>
      <Helmet>
          <title>Shubham Joshi | Full Stack Engineer</title>
        <meta
          name="description"
            content="Shubham Joshi is a full stack engineer building scalable applications and data platforms for financial services."
        />
      </Helmet>
      <Suspense fallback={<Spinner />}>
        <div className="mi-home-area mi-padding-section mi-home-modern">
          <Particle lightMode={lightMode} />
          <div className="container">
            <div className="mi-home-hero">
              <div className="mi-home-content">
                <p className="mi-home-eyebrow"><span /> Full Stack Engineer <i>·</i> Bengaluru, India</p>
                <h1>I turn complex problems into <span className="color-theme">useful software.</span></h1>
                <p className="mi-home-lead">{information.aboutContent}</p>
                <div className="mi-home-actions">
                  <Link className="mi-home-button mi-home-button-primary" to="/portfolios">Explore my work <span aria-hidden="true">↗</span></Link>
                  <Link className="mi-home-button mi-home-button-quiet" to="/resume">View my experience <span aria-hidden="true">→</span></Link>
                </div>
                <div className="mi-home-social"><span>Find me on</span><Socialicons bordered /></div>
              </div>
              <div className="mi-home-visual" aria-label="Portrait of Shubham Joshi">
                <div className="mi-home-photo-frame">
                  <img src={information.brandImage || "/images/brand-image.jpg"} alt="Shubham Joshi" />
                  <div className="mi-home-photo-caption"><span>Currently building</span><strong>Secure digital products @ ANZ</strong></div>
                </div>
                <div className="mi-home-stat"><strong>10<span>+</span></strong><span>years across<br />engineering & data</span></div>
                <div className="mi-home-orbit" aria-hidden="true">SJ</div>
              </div>
            </div>
          </div>
        </div>
      </Suspense>
    </Layout>
  );
}

export default Home;
