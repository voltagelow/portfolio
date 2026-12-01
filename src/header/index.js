import React, { useEffect, useState } from "react";
import "./style.css";
import { VscGrabber, VscClose } from "react-icons/vsc";
import { Link } from "react-router-dom";
import { logotext ,socialprofils } from "../content_option";
import Themetoggle from "../components/themetoggle";

const Headermain = () => {
  const [isActive, setActive] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("ovhidden", isActive);
    if (!isActive) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setActive(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("ovhidden");
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isActive]);

  const handleToggle = () => setActive((current) => !current);

  return (
    <>
      <header className="fixed-top site__header">
        <div className="d-flex align-items-center justify-content-between">
          <Link  className="navbar-brand nav_ac" to="/">
            {logotext}
          </Link>
          <div className="d-flex align-items-center">
          <Themetoggle />
          <button className="menu__button nav_ac" onClick={handleToggle} aria-label={isActive ? "Close navigation" : "Open navigation"} aria-expanded={isActive} aria-controls="site-navigation">
            {isActive ? <VscClose /> : <VscGrabber />}
          </button>
          
          </div>
        </div>

        <div id="site-navigation" className={`site__navigation ${isActive ? "menu__opend" : ""}`}>
          <div className="bg__menu h-100">
            <div className="menu__wrapper">
              <div className="menu__container p-3">
                <ul className="the_menu">
                  <li className="menu_item ">
                  <Link  onClick={handleToggle} to="/" className="my-3">Home</Link>
                  </li>
                  <li className="menu_item">
                    <Link  onClick={handleToggle} to="/portfolio" className="my-3"> Portfolio</Link>
                  </li>
                  <li className="menu_item">
                    <Link  onClick={handleToggle} to="/journey" className="my-3"> Journey</Link>
                  </li>
                  <li className="menu_item">
                  <Link onClick={handleToggle} to="/about" className="my-3">About</Link>
                  </li>
                  <li className="menu_item">
                  <Link onClick={handleToggle} to="/contact" className="my-3"> Contact</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="menu_footer d-flex flex-column flex-md-row justify-content-between align-items-md-center position-absolute w-100 p-3">
            <div className="d-flex">
            {socialprofils.github && <a href={socialprofils.github} target="_blank" rel="noreferrer">GitHub</a>}
            {socialprofils.linkedin && <a href={socialprofils.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            </div>
            <p className="copyright m-0">© {new Date().getFullYear()} {logotext}</p>
          </div>
        </div>
      </header>
      <div className="br-top"></div>
      <div className="br-bottom"></div>
      <div className="br-left"></div>
      <div className="br-right"></div>
      
    </>
  );
};

export default Headermain;
