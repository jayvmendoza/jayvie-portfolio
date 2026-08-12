"use client";

import { useRouter } from "next/navigation";

export default function BackToSlides({
  activeSlide = "about",
}) {
  const router = useRouter();

  const handleBack = () => {
    router.push(`/?slide=${activeSlide}`);
  };

  return (
    <button
      type="button"
      className="back-to-slides"
      onClick={handleBack}
      aria-label="Go back to slides"
    >
      <span className="mini-carousel-icon">
        <span className="mini-card mini-card-1" />
        <span className="mini-card mini-card-2" />
        <span className="mini-card mini-card-3" />
        <span className="mini-card mini-card-4" />
        <span className="mini-card mini-card-5" />
      </span>

      <span className="back-to-slides-label">
        GO BACK TO SLIDES
      </span>
    </button>
  );
}