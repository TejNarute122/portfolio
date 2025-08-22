import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "./certificate.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Certificate = () => {
  const [certificates, setCertificates] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null); // ✅ for modal

  const fetchCertificates = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/certificates");
      const data = await res.json();
      setCertificates(data);
    } catch (err) {
      console.error("Failed to fetch certificates:", err);
    }
  };

  useEffect(() => {
    fetchCertificates();
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 1 }
      }
    ]
  };

  return (
    <div className="certificate-page">
      <h2 className="certificate-title">Certificates</h2>

      {certificates.length === 0 ? (
        <p style={{ textAlign: "center" }}>No certificates found.</p>
      ) : (
        <div className="certificate-slider">
          <Slider {...settings}>
            {certificates.map((cert, index) => (
              <div key={cert.id} className="slide-item">
                <img
                  src={`http://localhost:5000${cert.image_path}`}
                  alt={`Certificate-${index}`}
                  className="cert-img-slide"
                  onClick={() => setSelectedImage(`http://localhost:5000${cert.image_path}`)} // ✅ open modal
                />
              </div>
            ))}
          </Slider>
        </div>
      )}

      {/* ✅ Modal for fullscreen image */}
      {selectedImage && (
        <div className="modal-overlay" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            
            <img src={selectedImage} alt="Full Certificate" className="modal-img" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Certificate;
