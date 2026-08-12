import Image from "next/image";
import { nowSections } from "@/data/now";
import BackToSlides from "./BackToSlides";

export default function NowDetail() {
  return (
    <main className="now-detail">
      {nowSections.map((section) => (
        <section
          key={section.id}
          className="now-section"
        >
          <div className="now-image-wrap">
            <Image
              src={section.image}
              alt={section.title}
              fill
              priority
              sizes="(max-width: 768px) 88vw, 680px"
              className="now-image"
            />
          </div>

          <div className="now-content">
            <span className="now-number">
              {section.number}
            </span>

            <h1 className="now-title">
              {section.title}
            </h1>

            <p className="now-description">
              {section.description}
            </p>
          </div>
        </section>
      ))}

      <BackToSlides activeSlide="now" />
    </main>
  );
}