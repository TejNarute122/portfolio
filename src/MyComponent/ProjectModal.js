 
import "./ProjectModal.css"; // optional: styling
import React, { useState } from "react";


const ProjectModal = ({ project, onClose }) => {
  const [fullscreenImage, setFullscreenImage] = useState(null);
  if (!project) return null;


  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>

        <h2>{project.name || "Untitled Project"}</h2>
        <p>{project.description || "No description provided."}</p>

        <div className="modal-images">
         {project.image_paths && project.image_paths.length > 0 ? (
  project.image_paths.map((img, i) => (
    <img
  key={i}
  src={`http://localhost:5000${img}`}
  alt={`Screenshot ${i + 1}`}
  className="modal-image"
  onClick={() => setFullscreenImage(`http://localhost:5000${img}`)}
/>

  ))
) : (
  <p>No screenshots available.</p>
)}
{fullscreenImage && (
  <div className="fullscreen-overlay" onClick={() => setFullscreenImage(null)}>
    <img src={fullscreenImage} alt="Fullscreen" className="fullscreen-img" />
  </div>
)}

        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
