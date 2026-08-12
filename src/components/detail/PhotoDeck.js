"use client";

import { useState } from "react";
import Image from "next/image";

export default function PhotoDeck({
  images,
  alt,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);

  const nextPhoto = () => {
    if (isShuffling) return;

    setIsShuffling(true);

    setTimeout(() => {
      setActiveIndex((current) =>
        current === images.length - 1
          ? 0
          : current + 1
      );

      setIsShuffling(false);
    }, 420);
  };

  const getImageIndex = (offset) => {
    return (
      activeIndex +
      offset +
      images.length
    ) % images.length;
  };

  return (
    <button
      type="button"
      className="photo-deck"
      onClick={nextPhoto}
      aria-label="View next photo"
    >
      {/* BACK PHOTO */}

      {images.length > 2 && (
        <div className="photo-deck-card photo-deck-back-2">
          <Image
            src={images[getImageIndex(2)]}
            alt=""
            fill
            sizes="50vw"
          />
        </div>
      )}

      {/* MIDDLE PHOTO */}

      {images.length > 1 && (
        <div className="photo-deck-card photo-deck-back-1">
          <Image
            src={images[getImageIndex(1)]}
            alt=""
            fill
            sizes="50vw"
          />
        </div>
      )}

      {/* ACTIVE PHOTO */}

      <div
        className={`
          photo-deck-card
          photo-deck-active
          ${isShuffling ? "is-shuffling" : ""}
        `}
      >
        <Image
          src={images[activeIndex]}
          alt={alt}
          fill
          priority={activeIndex === 0}
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        <div className="photo-deck-halftone" />

        <div className="photo-deck-fade" />
      </div>

    <div className="photo-deck-hint">
  <span>CLICK PIC TO SLIDE</span>
  <span className="photo-deck-hint-arrow">→</span>
</div>
      <div className="photo-deck-counter">
        {String(activeIndex + 1).padStart(2, "0")}
        <span>/</span>
        {String(images.length).padStart(2, "0")}
      </div>
    </button>
  );
}