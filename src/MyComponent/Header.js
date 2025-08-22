import React, { useState, useEffect } from "react";
import "./Header.css";
import Home from "./Home";
import { Link } from "react-router-dom";


const fullText = "Hi, I'm Tejas";

const AnimatedHeader = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
useEffect(() => {
  // Typing effect for header
  let current = 0;
  const interval = setInterval(() => {
    setDisplayedText(fullText.slice(0, current + 1));
    current++;
    if (current === fullText.length) clearInterval(interval);
  }, 120);

  // Smooth scroll and animate section on navbar click
  const handleNavClick = (e) => {
  const link = e.target.closest(".navbar-links a");
  if (!link) return;

  const href = link.getAttribute("href");

  // ✅ Ignore external links like /certificates
  if (!href || !href.startsWith("#")) return;

  e.preventDefault();

  const section = document.querySelector(href);
  if (section) {
    section.classList.remove("section-animate");
    void section.offsetWidth;
    section.classList.add("section-animate");

    const texts = section.querySelectorAll(".text-animate");
    texts.forEach((el, idx) => {
      el.classList.remove("text-pop");
      void el.offsetWidth;
      el.style.animationDelay = `${0.15 * idx}s`;
      el.classList.add("text-pop");
    });

    section.scrollIntoView({ behavior: "smooth" });
  }
};

  document.addEventListener('click', handleNavClick);

  // Cleanup both effects
  return () => {
    clearInterval(interval);
    document.removeEventListener('click', handleNavClick);
  };
}, []);
  return (
    <header className="animated-header">
      <nav className="navbar">
        <div className="navbar-logo">Tejas</div>
        <div
          className={`navbar-toggle${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </div>
    <ul className="navbar-links">
  <li><a href="#about">About</a></li>
  <li><a href="#projects">Projects</a></li>
  <li><Link to="/certificates">Certificates</Link></li>
  <li><a href="#gallery">Gallery</a></li>
  <li><a href="#contact">Contact</a></li>
  
</ul>

      </nav>
      <Home displayedText={displayedText} />
      
    </header>

    
  );
};

export default AnimatedHeader;