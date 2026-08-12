import { aboutSections } from "@/data/about";

import StorySection from "./StorySection";
import BackToSlides from "./BackToSlides";

export default function AboutDetail() {
  return (
    <main className="about-detail">
      <div className="about-story">
        {aboutSections.map((section) => (
          <StorySection
            key={section.id}
            section={section}
          />
        ))}
      </div>

      <BackToSlides activeSlide="about" />
    </main>
  );
}