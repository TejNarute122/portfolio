import React from "react";

const Home = ({ displayedText }) => (
  <div>
    <h1 className="text-animate">
      <span className="wave">👋</span>{" "}
      <span className="typing">{displayedText}</span>
      <span className="cursor" />
    </h1>
    <p className="subtitle text-animate" >
      Web Developer & Designer
      <br />
    </p>
    <div className="view-cv text-animate">        
      <a href="/Resume_Tejas_Narute.pdf" target="_blank" rel="noopener noreferrer">
        View CV
      </a>
    </div>
  </div>
);

export default Home;