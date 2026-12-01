
import "./About.css";

import { useLanguage } from "../context/LanguageContext";
import translations from "../translations/translations";

function About() {
  const { language } = useLanguage();
  const t = translations[language].about;

  const isPersian = language === "fa";

  const details = [
    {
      number: t.detailNumber1,
      title: t.detailTitle1,
      description: t.detailDescription1,
    },
    {
      number: t.detailNumber2,
      title: t.detailTitle2,
      description: t.detailDescription2,
    },
    {
      number: t.detailNumber3,
      title: t.detailTitle3,
      description: t.detailDescription3,
    },
  ];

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

          <span className="about-divider"></span>

          <h3>
            {t.name}
          </h3>

          <p className="about-description">
            {t.specialty}
          </p>

          <p className="about-text">
            {t.description}
          </p>

          {/* Professional Information */}

          <div className="about-details">

            {details.map((detail) => (
              <div className="about-detail" key={detail.number}>

                <span className="about-detail-number">
                  {detail.number}
                </span>

                <div>
                  <h4>{detail.title}</h4>
                  <p>{detail.description}</p>
                </div>

              </div>
            ))}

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
              src="/images/services/final/Dr2.jpg"
              alt={t.imageAlt}
              loading="lazy"
            />
          </div>

          <div className="about-image-caption">
            <span>{t.imageCaption}</span>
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
