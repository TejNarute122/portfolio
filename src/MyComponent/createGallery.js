import React, { useState, useEffect } from "react";
import "./createGallery.css"; 

const CreateGallary = () => {
  const [images, setImages] = useState([]);
  const [file, setFile] = useState(null);
  const [modalImage, setModalImage] = useState(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const fetchImages = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/gallery");
      const data = await res.json();
      setImages(data);
    } catch (err) {
      console.error("Error fetching gallery images:", err);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select an image");

    const formData = new FormData();
    formData.append("galleryImage", file);

    try {
      const res = await fetch("http://localhost:5000/api/gallery", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        alert("Image uploaded!");
        setFile(null);
        fetchImages();
        setCurrentPage(1);
      } else {
        alert(data.error || "Upload failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this image?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/gallery/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        alert("Deleted successfully");
        fetchImages();
        setCurrentPage(1);
      } else {
        alert(data.error || "Delete failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  // Pagination
  const totalPages = Math.ceil(images.length / itemsPerPage);
  const paginatedImages = images.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="gallery-page">
      {/* Left Side - Upload Form */}
      <div className="gallery-left">
        <h2>Upload Gallery Image</h2>
        <form onSubmit={handleUpload} className="gallery-form">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
            required
          />
          <button type="submit">Upload Image</button>
        </form>
      </div>

      {/* Right Side - Gallery Table */}
      <div className="gallery-right">
        <h2>Gallery Images</h2>
        <div className="table-container">
          <table className="gallery-table">
            <thead>
              <tr>
                <th>Sr No</th>
                <th>Image</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedImages.length === 0 ? (
                <tr>
                  <td colSpan="3">No images found.</td>
                </tr>
              ) : (
                paginatedImages.map((img, index) => (
                  <tr key={img.id}>
                    <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                    <td>
                      {img.image_path ? (
                        <img
                          src={`http://localhost:5000${img.image_path}`}
                          alt="gallery"
                          className="gallery-img"
                          onClick={() =>
                            setModalImage(`http://localhost:5000${img.image_path}`)
                          }
                        />
                      ) : (
                        "No Image"
                      )}
                    </td>
                    <td>
                      <button onClick={() => handleDelete(img.id)}>Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* Fullscreen Modal */}
          {modalImage && (
            <div className="image-modal" onClick={() => setModalImage(null)}>
              <img src={modalImage} alt="fullscreen" />
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination-controls">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                ⬅️ Previous
              </button>
              <span>
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
              >
                Next ➡️
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateGallary;
