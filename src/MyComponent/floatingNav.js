import React from "react";
import "./floatingNav.css";
import { FaHome, FaUserAlt, FaProjectDiagram, FaEnvelope } from "react-icons/fa";

const FloatingNav = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="floating-nav">
      <div className="nav-icon" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <FaHome />
        <span>Home</span>
      </div>
      <div className="nav-icon" onClick={() => scrollTo("about")}>
        <FaUserAlt />
        <span>About</span>
      </div>
      <div className="nav-icon" onClick={() => scrollTo("projects")}>
        <FaProjectDiagram />
        <span>Projects</span>
      </div>
      <div className="nav-icon" onClick={() => scrollTo("contact")}>
        <FaEnvelope />
        <span>Contact</span>
      </div>
    </div>
  );
};

export default FloatingNav;
