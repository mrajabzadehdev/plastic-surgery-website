
import "./About.css";

import { useLanguage } from "../context/LanguageContext";
import translations from "../translations/translations";

function About() {
  const { language } = useLanguage();
  const t = translations[language].about;

  const isPersian = language === "fa";

  return (
    <section
      className="about-section"
      id="about"
      lang={language}
      dir={isPersian ? "rtl" : "ltr"}
      aria-labelledby="about-title"
    >
      <div className="about-container">
        {/* Doctor Introduction */}

        <div className="about-content">
          <div className="about-heading">
            <span className="about-eyebrow">
              {t.eyebrow}
            </span>

            <span className="about-index" aria-hidden="true">
              {t.index}
            </span>
          </div>

          <h2 id="about-title">
            {t.heading}
            <span>{t.headingHighlight}</span>
          </h2>

          <span className="about-divider" />

          <h3>{t.name}</h3>

          <p className="about-description">
            {t.specialty}
          </p>

          <p className="about-text">
            {t.description}
          </p>

          {/* Academic & Professional Timeline */}

          <div className="about-timeline">
            <div className="about-timeline-heading">
              <span>{t.timelineHeading}</span>
            </div>

            <div className="about-timeline-list">
              {t.timeline.map((item, index) => (
                <article
                  className="about-timeline-item"
                  key={item.number ?? index}
                >
                  <div className="about-timeline-marker">
                    <span>{item.number}</span>
                  </div>

                  <div className="about-timeline-content">
                    <span className="about-timeline-period">
                      {item.period}
                    </span>

                    <h4>{item.title}</h4>

                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Professional Experience Highlight */}

          <div className="about-experience">
            <div className="about-experience-number">
              {t.experienceNumber}
            </div>

            <div className="about-experience-content">
              <strong>{t.experienceTitle}</strong>
              <p>{t.experienceDescription}</p>
            </div>
          </div>

          <a href="#services" className="about-button">
            {t.button}
            <span aria-hidden="true">
              {isPersian ? "←" : "→"}
            </span>
          </a>
        </div>

        {/* Doctor Portrait */}

        <div className="about-visual">
          <div className="about-image-frame">
            <img
              src={`${import.meta.env.BASE_URL}images/services/final/Dr2.jpg`}
              alt={t.imageAlt}
              loading="lazy"
            />
          </div>

          <div className="about-image-caption">
            <span>
              {isPersian
                ? "جراحی دهان، فک و صورت"
                : "ORAL & MAXILLOFACIAL SURGERY"}
            </span>
          </div>

          <span
            className="about-image-decoration"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}

export default About;
