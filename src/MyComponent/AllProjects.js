import React, { useEffect, useState } from "react";
import "./Projects.css";
import ProjectModal from "./ProjectModal";

const AllProjects = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [flipTrigger, setFlipTrigger] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error("Failed to fetch all projects:", err));

    // Trigger flip animation once on mount
    setFlipTrigger(true);

    // Remove flip class after animation
    const timeout = setTimeout(() => setFlipTrigger(false), 1000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="grid-projects-section">
      <h2>Projects</h2>

      <div className="simple-project-grid">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`simple-project-card ${flipTrigger ? "flip-once" : ""}`}
            onClick={() => setSelectedProject(project)}
          >
             
              
                <h3>{project.name || "Untitled Project"}</h3>
             
               
             
          </div>
        ))}
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};

export default AllProjects;
