import React, { useState, useEffect } from "react";
import "./createCertificate.css"; 

const CreateCertificate = () => {
  const [certificates, setCertificates] = useState([]);
  const [file, setFile] = useState(null);
const [modalImage, setModalImage] = useState(null); // Fullscreen image

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const fetchCertificates = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/certificates");
      const data = await res.json();
      setCertificates(data);
    } catch (err) {
      console.error("Error fetching certificates:", err);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a file");

    const formData = new FormData();
    formData.append("certificate", file);

    try {
      const res = await fetch("http://localhost:5000/api/certificates", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        alert("Certificate uploaded!");
        setFile(null);
        fetchCertificates();
        setCurrentPage(1); // Reset to first page
      } else {
        alert(data.error || "Upload failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this certificate?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/certificates/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        alert("Deleted successfully");
        fetchCertificates();
        setCurrentPage(1); // Reset page after deletion
      } else {
        alert(data.error || "Delete failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  useEffect(() => {
    fetchCertificates();
  }, []);

  // Calculate paginated data
  const totalPages = Math.ceil(certificates.length / itemsPerPage);
  const paginatedCertificates = certificates.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="certificate-page">
      {/* Left Side - Upload Form */}
      <div className="certificate-left">
        <h2>Upload Certificate</h2>
        <form onSubmit={handleUpload} className="certificate-form">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
            required
          />
          <button type="submit">Upload Certificate</button>
        </form>
      </div>

      {/* Right Side - Certificate Table */}
      <div className="certificate-right">
        <h2>Certificates List</h2>
        <div className="table-container">
          <table className="certificate-table">
            <thead>
              <tr>
                <th>Sr No</th>
                <th>Certificate</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCertificates.length === 0 ? (
                <tr>
                  <td colSpan="3">No certificates found.</td>
                </tr>
              ) : (
                paginatedCertificates.map((cert, index) => (
                  <tr key={cert.id}>
                    <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                    <td>
                      {cert.image_path ? (
                        <img
  src={`http://localhost:5000${cert.image_path}`}
  alt="certificate"
  className="cert-img"
  onClick={() => setModalImage(`http://localhost:5000${cert.image_path}`)}
/>
                      ) : (
                        "No Image"
                      )}
                    </td>
                    <td>
                      <button onClick={() => handleDelete(cert.id)}>Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
{modalImage && (
  <div className="image-modal" onClick={() => setModalImage(null)}>
    <img src={modalImage} alt="fullscreen" />
  </div>
)}
          {/* Pagination Controls */}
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

export default CreateCertificate;
