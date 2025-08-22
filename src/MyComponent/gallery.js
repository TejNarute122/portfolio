import React, { useEffect, useState } from "react";
import "./gallery.css";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [modalImage, setModalImage] = useState(null);

  const fetchImages = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/gallery");
      const data = await res.json();
      setImages(data);
    } catch (err) {
      console.error("Error fetching gallery images:", err);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  return (
    <section className=" " id="gallery"  >
    <div className="public-gallery-page">
      <h1 className="gallery-heading">Our Gallery</h1>
      {images.length === 0 ? (
        <p className="no-images">No images found.</p>
      ) : (
        <div className="masonry-grid">
          {images.map((img) => (
            <div key={img.id} className="masonry-item">
              <img
                src={`http://localhost:5000${img.image_path}`}
                alt="gallery"
                onClick={() => setModalImage(`http://localhost:5000${img.image_path}`)}
              />
              <div className="overlay">Click to View</div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox modal */}
      {modalImage && (
        <div className="gallery-modal" onClick={() => setModalImage(null)}>
          <img src={modalImage} alt="fullscreen" />
        </div>
      )}
    </div>
    </section>
  );
};

export default Gallery;
