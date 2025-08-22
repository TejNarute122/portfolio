// ✅ UPDATED createProject.js with Image Upload in Edit Modal

import React, { useState, useEffect } from "react";
import "./createProject.css";

const CreateProject = () => {
  const [projects, setProjects] = useState([]);
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [githubLink, setGithubLink] = useState("");
  const [images, setImages] = useState([]);
  const [editImages, setEditImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [editingProject, setEditingProject] = useState(null);
  const [modalImage, setModalImage] = useState(null); // Fullscreen image

  const fetchProjects = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/projects");
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error("Error fetching projects:", err);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!projectName || !description || images.length === 0) {
      return alert("Please fill all fields and select images");
    }

    const formData = new FormData();
    formData.append("project_name", projectName);
    formData.append("description", description);
    formData.append("github_link", githubLink);
    for (let i = 0; i < images.length; i++) {
      formData.append("images", images[i]);
    }

    try {
      const res = await fetch("http://localhost:5000/api/projects", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        alert("Project uploaded!");
        setProjectName("");
        setDescription("");
        setGithubLink("");
        setImages([]);
        fetchProjects();
      } else {
        alert(data.error || "Upload failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/projects/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        alert("Deleted successfully");
        fetchProjects();
      } else {
        alert(data.error || "Delete failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  const handleEditClick = (project) => {
    setEditingProject(project);
    setProjectName(project.project_name);
    setDescription(project.description);
    setGithubLink(project.github_link || "");
    setEditImages([]);
  };

  const handleUpdate = async () => {
    if (!editingProject) return;

    const formData = new FormData();
    formData.append("project_name", projectName);
    formData.append("description", description);
    formData.append("github_link", githubLink);
    for (let i = 0; i < editImages.length; i++) {
      formData.append("images", editImages[i]);
    }

    try {
      const res = await fetch(`http://localhost:5000/api/projects/${editingProject.id}`, {
        method: "PUT",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        alert("Project updated!");
        setEditingProject(null);
        setProjectName("");
        setDescription("");
        setGithubLink("");
        fetchProjects();
      } else {
        alert(data.error || "Update failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleNext = () => {
    if (currentIndex < projects.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="certificate-page">
      <div className="certificate-left">
        <h2>Upload Project</h2>
        <form onSubmit={handleUpload} className="certificate-form">
          <input    
            type="text"
            placeholder="Project Name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            required
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
          <input
            type="url"
            placeholder="GitHub Link (optional)"
            value={githubLink}
            onChange={(e) => setGithubLink(e.target.value)}
          />
        <input
  type="file"
  multiple
  accept="image/*"
  onChange={(e) => setImages(e.target.files)}
  required
/>

          <button type="submit">Upload Project</button>
        </form>
      </div>

      <div className="certificate-right">
        <h2>Projects List</h2>
        <div className="table-container">
          <table className="certificate-table">
            <thead>
              <tr>
                <th>SR NO</th>
                <th>PROJECT NAME</th>
                <th>DESCRIPTION</th>
                <th>IMAGES</th>
                <th>GITHUB</th>
                <th>UPLOADED AT</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {projects.length === 0 ? (
                <tr>
                  <td colSpan="7">No projects found.</td>
                </tr>
              ) : (
                (() => {
                  const project = projects[currentIndex];
                  return (
                    <tr key={project.id}>
                      <td>{currentIndex + 1}</td>
                      <td>{project.name}</td>
                      <td>{project.description}</td>
                      <td>
  <div className="image-container">
    {project.image_paths.map((path, idx) => (
      <img
        key={idx}
        src={`http://localhost:5000${path}`}
        alt={`project-${project.id}`}
        className="cert-img"
        onClick={() => setModalImage(`http://localhost:5000${path}`)}
      />
    ))}
  </div>
</td>

                      <td>
                        {project.github_link ? (
                          <a href={project.github_link} target="_blank" rel="noopener noreferrer">
                            View Repo
                          </a>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td>{new Date(project.uploaded_at).toLocaleString()}</td>
                      <td>
                        <button onClick={() => handleDelete(project.id)}>Delete</button>
                        <button onClick={() => handleEditClick(project)}>Edit</button>
                      </td>
                    </tr>
                  );
                })()
              )}
            </tbody>
          </table>
{modalImage && (
  <div className="image-modal" onClick={() => setModalImage(null)}>
    <img src={modalImage} alt="fullscreen" />
  </div>
)}
          <div className="pagination-controls">
            <button onClick={handlePrev} disabled={currentIndex === 0}>
              ⬅️ Previous
            </button>
            <span>
              {currentIndex + 1} of {projects.length}
            </span>
            <button onClick={handleNext} disabled={currentIndex >= projects.length - 1}>
              Next ➡️
            </button>
          </div>
        </div>
{editingProject && (
  <div className="popup-overlay">
    <div className="popup-modal">
      <h3>Edit Project</h3>
      <input
        type="text"
        value={projectName}
        onChange={(e) => setProjectName(e.target.value)}
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      ></textarea>
      <input
        type="url"
        value={githubLink}
        onChange={(e) => setGithubLink(e.target.value)}
      />
      <input
        type="file"
        multiple
        accept="image/*"
        onChange={(e) => setEditImages(e.target.files)}
      />

      <div className="modal-buttons">
        <button onClick={handleUpdate}>Update</button>
        <button onClick={() => {
          setEditingProject(null);
          setEditImages([]);
        }}>Cancel</button>
      </div>
    </div>
  </div>
  
)}

      </div>
    </div>
  );
};

export default CreateProject;