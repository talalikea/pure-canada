import { useState } from "react";
import Reveal from "./Reveal";
import ImageGalleryModal from "./ImageGalleryModal";
import { useLanguage } from "../context/LanguageContext";

function ImpactStories() {
  const { t } = useLanguage();
  const [selectedStory, setSelectedStory] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const handleImageClick = (story, index) => {
    setSelectedStory(story);
    setSelectedImageIndex(index);
  };

  const handleCloseModal = () => {
    setSelectedStory(null);
    setSelectedImageIndex(0);
  };

  return (
    <section id="impact-stories" className="impact-stories">
      <div className="container">
        <Reveal as="p" className="eyebrow eyebrow--center">
          {t.impactStories?.title || "Our Impact Stories"}
        </Reveal>
        <Reveal as="h2" className="section-title--center" delay={60}>
          {t.impactStories?.lede || "Real change happening on the ground"}
        </Reveal>

        <div className="stories-grid">
          {(t.impactStories?.stories || []).map((story, i) => (
            <Reveal key={story.id} className="story-card" delay={i * 90}>
              <div
                className="story-image"
                onClick={() => handleImageClick(story, 0)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleImageClick(story, 0);
                  }
                }}
              >
                <img src={story.image} alt={story.title} loading="lazy" />
                {story.badge && <span className="story-badge">{story.badge}</span>}
                {story.images && story.images.length > 1 && (
                  <div className="story-image-count">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                    </svg>
                    {story.images.length} photos
                  </div>
                )}
              </div>
              <div className="story-content">
                <h3>{story.title}</h3>
                <p className="story-location">📍 {story.location}</p>
                <p className="story-description">{story.description}</p>
                <ul className="story-highlights">
                  {story.highlights?.map((highlight, idx) => (
                    <li key={idx}>✓ {highlight}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {selectedStory && selectedStory.images && (
        <ImageGalleryModal
          images={selectedStory.images}
          initialIndex={selectedImageIndex}
          storyTitle={selectedStory.title}
          onClose={handleCloseModal}
        />
      )}
    </section>
  );
}

export default ImpactStories;
