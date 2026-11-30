import { useState, useEffect } from "react";
import "../styles/ImageGalleryModal.css";

function ImageGalleryModal({ images, initialIndex, storyTitle, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex || 0);

  useEffect(() => {
    setCurrentIndex(initialIndex || 0);
  }, [initialIndex]);

  const handleKeyDown = (e) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowLeft") previousImage();
    if (e.key === "ArrowRight") nextImage();
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, onClose]);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const previousImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  if (!images || images.length === 0) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close gallery">
          ✕
        </button>

        <div className="modal-header">
          <h2>{storyTitle}</h2>
          <span className="modal-counter">
            {currentIndex + 1} / {images.length}
          </span>
        </div>

        <div className="modal-body">
          <button
            className="modal-nav modal-nav--prev"
            onClick={previousImage}
            aria-label="Previous image"
          >
            ‹
          </button>

          <div className="modal-image-container">
            <img
              src={images[currentIndex]}
              alt={`${storyTitle} - Image ${currentIndex + 1}`}
              loading="lazy"
            />
          </div>

          <button
            className="modal-nav modal-nav--next"
            onClick={nextImage}
            aria-label="Next image"
          >
            ›
          </button>
        </div>

        <div className="modal-thumbnails">
          {images.map((img, idx) => (
            <button
              key={idx}
              className={`thumbnail ${idx === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to image ${idx + 1}`}
            >
              <img src={img} alt={`Thumbnail ${idx + 1}`} />
            </button>
          ))}
        </div>

        <div className="modal-footer">
          <p>Use arrow keys to navigate • Press Esc to close</p>
        </div>
      </div>
    </div>
  );
}

export default ImageGalleryModal;
