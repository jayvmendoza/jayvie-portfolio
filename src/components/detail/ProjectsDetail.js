import { projectSections } from "@/data/projects";

import StorySection from "./StorySection";
import BackToSlides from "./BackToSlides";

export default function ProjectsDetail() {
  return (
    <main className="projects-detail">
      <div className="projects-story">
        {projectSections.map((section) => (
          <StorySection
            key={section.id}
            section={section}
          />
        ))}
      </div>

      <BackToSlides activeSlide="projects" />
    </main>
  );
}