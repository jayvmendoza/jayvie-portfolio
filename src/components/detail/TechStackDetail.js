import { techStackGroups } from "@/data/techStack";
import BackToSlides from "./BackToSlides";

export default function TechStackDetail() {
  return (
    <main className="tech-stack-detail">
      <section className="tech-stack-section">
        <div className="tech-stack-header">
          <span className="tech-stack-eyebrow">
            TECH STACK
          </span>

          <h1 className="tech-stack-heading">
            Tools I build with.
          </h1>

          <p className="tech-stack-intro">
            A mix of technologies I use across web, backend,
            databases, mobile, and interactive experiences.
          </p>
        </div>

        <div className="tech-stack-grid">
          {techStackGroups.map((group) => (
            <article
              key={group.id}
              className="tech-stack-group"
            >
              <div className="tech-stack-group-header">
                <span className="tech-stack-number">
                  {group.number}
                </span>

                <h2 className="tech-stack-group-title">
                  {group.title}
                </h2>
              </div>

              <div className="tech-stack-items">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="tech-stack-item"
                  >
                    <h3 className="tech-stack-name">
                      {item.name}
                    </h3>

                    <p className="tech-stack-description">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <BackToSlides activeSlide="tech-stack" />
    </main>
  );
}