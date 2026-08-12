import { contactDetails } from "@/data/contact";
import BackToSlides from "./BackToSlides";

export default function ContactDetail() {
  return (
    <main className="contact-detail">
      <section className="contact-section">
        <div className="contact-content">
          <span className="contact-eyebrow">
            {contactDetails.eyebrow}
          </span>

          <h1 className="contact-title">
            {contactDetails.title}
          </h1>

          <p className="contact-description">
            {contactDetails.description}
          </p>

          <a
            href={`mailto:${contactDetails.email}`}
            className="contact-email"
          >
            {contactDetails.email}
            <span>↗</span>
          </a>

          <div className="contact-links">
            {contactDetails.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <span>{link.label}</span>
                <span>↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <BackToSlides activeSlide="contact" />
    </main>
  );
}