import React, { useEffect, useRef } from "react";

const About = () => {
  const sectionRef = useRef(null);
// Example: Add this logic in your useEffect in About.js
useEffect(() => {
  const section = sectionRef.current;
  const cards = section.querySelectorAll('.about-card');
  const floatClasses = [
    "float-top-left",
    "float-top-right",
    "float-bottom-left",
    "float-bottom-right"
  ];

  const observer = new window.IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          cards.forEach((card, idx) => card.classList.add(floatClasses[idx]));
        } else {
          cards.forEach((card, idx) => card.classList.remove(floatClasses[idx]));
        }
      });
    },
    { threshold: 0.3 }
  );
  if (section) observer.observe(section);
  return () => observer.disconnect();
}, []);

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      <h2 className="abtext-animate">About Me</h2>
      <div className="about-grid">
        <div className="about-card" data-float="top-left">Passionate Developer</div>
        <div className="about-card" data-float="top-right">Creative Designer</div>
        <div className="about-card" data-float="bottom-left">Problem Solver</div>
        <div className="about-card" data-float="bottom-right">Team Player</div>
      
      </div>
       
    </section>
  );
};

export default About;