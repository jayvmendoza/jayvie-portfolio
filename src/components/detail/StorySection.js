import HalftoneImage from "./HalftoneImage";
import PhotoDeck from "./PhotoDeck";

export default function StorySection({ section }) {
  const isImageRight = section.imagePosition === "right";

  return (
    <section
      className={`story-section ${
        isImageRight ? "story-image-right" : "story-image-left"
      }`}
    >
      <div className="story-visual">
        {section.images?.length > 0 ? (
          <PhotoDeck
            images={section.images}
            alt={section.title}
          />
        ) : (
          <HalftoneImage
            src={section.image}
            alt={section.title}
            position={section.imagePositionValue || "center center"}
          />
        )}
      </div>

      <div className="story-content">
        <span className="story-number">
          {section.number}
        </span>

        <h2 className="story-title">
          {section.title}
        </h2>

        <span className="story-divider" />

        <div className="story-paragraphs">
          {section.paragraphs.map((paragraph, index) => (
            <p key={index}>
              {paragraph}
            </p>
          ))}
        </div>

        {section.link && (
          <a
            href={section.link}
            target="_blank"
            rel="noopener noreferrer"
            className="story-project-link"
          >
            <span>
              {section.linkLabel || "VIEW PROJECT"}
            </span>

            <span className="story-project-link-arrow">
              ↗
            </span>
          </a>
        )}
      </div>
    </section>
  );
}