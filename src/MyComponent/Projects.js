import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Projects.css";
import ProjectModal from "./ProjectModal";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data.slice(0, 16)))
      .catch((err) => console.error("Failed to fetch projects:", err));
  }, []);

  return (
    <section className="simple-projects-section" id="projects">
      <h2>Projects</h2>

      <div className="simple-project-grid">
        {projects.map((project, index) => (
          <div
            key={index}
            className="simple-project-card"
            onClick={() => setSelectedProject(project)}
          >
           {project.images?.map((img, i) => (
          <img
            key={i}
            src={`http://localhost:5000${img}`}
            alt={`project-${i}`}
            className="table-img"
    
  />
))}
            <h3>{project.name || "Untitled Project"}</h3>
          </div>
        ))}
      </div>

      <button className="more-btn" onClick={() => navigate("/all-projects")}>
        More Projects
      </button>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
