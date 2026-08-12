export default function SlideCard({
  slide,
  position,
  active,
  isEntering,
  entranceOrder,
  onClick,
}) {
  const positionClasses = {
    "-2": "slide-position-minus-2",
    "-1": "slide-position-minus-1",
    0: "slide-position-0",
    1: "slide-position-1",
    2: "slide-position-2",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        portfolio-slide
        ${positionClasses[position] || ""}
        ${active ? "is-active" : ""}
        ${isEntering ? "is-entering" : ""}
      `}
      style={{
        "--entrance-delay": `${entranceOrder * 130}ms`,
        "--pulse-delay": `${entranceOrder * 180}ms`,
      }}
      aria-label={slide.title}
    >
      <div className="slide-content">
        <div className="slide-copy">
          <h2>{slide.title}</h2>

          <p>{slide.subtitle}</p>
        </div>

        <div className="slide-visual">
          {slide.image ? (
            <img src={slide.image} alt="" />
          ) : (
            <div className="image-placeholder">
              <span>{slide.title}</span>
            </div>
          )}
        </div>
      </div>

      <div className="slide-bottom-fade" />

      <div className="slide-click-hint">
        <span>Click me</span>
        <span className="click-arrow">↗</span>
      </div>
    </button>
  );
}