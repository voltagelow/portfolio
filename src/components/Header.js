import axios from "axios";
import React, { useEffect, useState } from "react";
import LineIcon from "react-lineicons";
import { Link, NavLink } from "react-router-dom";
import { Image } from "./common/Image";

function Header() {
  const [information, setInformation] = useState("");
  const [navigationToggler, setNavigationToggler] = useState(false);

  const handleNavigationToggler = () => setNavigationToggler((current) => !current);
  const closeNavigation = () => setNavigationToggler(false);

  useEffect(() => {
    axios.get("/api/information").then((response) => {
      setInformation(response.data);
    });
  }, []);

  return (
    <nav className={navigationToggler ? "mi-header is-visible" : "mi-header"} aria-label="Main navigation">
      <button
        onClick={handleNavigationToggler}
        className="mi-header-toggler"
        type="button"
        aria-label={navigationToggler ? "Close navigation" : "Open navigation"}
        aria-expanded={navigationToggler}
        aria-controls="primary-navigation"
      >
        {!navigationToggler ? (
          <LineIcon name="menu" />
        ) : (
          <LineIcon name="close" />
        )}
      </button>
      <div className="mi-header-inner">
        <div className="mi-header-image">
          <Link className="mi-header-brand" to="/" onClick={closeNavigation}>
            <Image
              src={information.brandImage}
              placeholder="/images/about-image-placeholder.png"
              alt=""
            />
            <span>Shubham Joshi<small>Full Stack Engineer</small></span>
          </Link>
        </div>

        <ul id="primary-navigation" className="mi-header-menu">
          <li>
            <NavLink to="/" end onClick={closeNavigation}>
              <span>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" onClick={closeNavigation}>
              <span>About</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/resume" onClick={closeNavigation}>
              <span>Resume</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/portfolios" onClick={closeNavigation}>
              <span>Portfolios</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/blogs" onClick={closeNavigation}>
              <span>Blogs</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" onClick={closeNavigation}>
              <span>Contact</span>
            </NavLink>
          </li>
        </ul>
        <p className="mi-header-copyright">
          &copy; {new Date().getFullYear()}{" "}
          <b>Shubham Joshi</b>
        </p>
      </div>
    </nav>
  );
}

export default Header;
