import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "../styles/lightbox.css";

const images = [
  {
    id: 1,
    src: "https://images.pexels.com/photos/248797/pexels-photo-248797.jpeg?auto=compress&w=800",
    alt: "Mountain landscape",
  },
  {
    id: 2,
    src: "https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg",
    alt: "Beach at sunset",
  },
  {
    id: 3,
    src: "https://images.pexels.com/photos/210186/pexels-photo-210186.jpeg?auto=compress&w=800",
    alt: "City skyline",
  },
];

const Lightbox = ({ image, onClose }) => {
  const lightboxRoot = document.getElementById("lightbox-root");
  const boxRef = useRef(null);

  useEffect(() => {
    const handleOutside = (event) => {
      if (boxRef.current && !boxRef.current.contains(event.target)) {
        onClose();
      }
    };
    const handleKey = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  if (!lightboxRoot) return null;

  const node = (
    <div className="mp4-backdrop">
      <div ref={boxRef} className="mp4-wrapper">
        <img src={image.src} alt={image.alt} className="mp4-image" />
        <p className="mp4-caption">{image.alt}</p>
        <button
          type="button"
          className="mp4-close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
      </div>
    </div>
  );

  return createPortal(node, lightboxRoot);
};

const ImageLightbox = () => {
  const [activeImage, setActiveImage] = useState(null);

  const handleThumbClick = (img) => {
    setActiveImage(img);
  };

  const handleClose = () => setActiveImage(null);

  return (
    <div className="mp4">
      <div className="mp4-grid">
        {images.map((img) => (
          <button
            key={img.id}
            type="button"
            className="mp4-thumb-btn"
            onClick={() => handleThumbClick(img)}
          >
            <img src={img.src} alt={img.alt} className="mp4-thumb" />
          </button>
        ))}
      </div>

      {activeImage && <Lightbox image={activeImage} onClose={handleClose} />}
    </div>
  );
};

export default ImageLightbox;
