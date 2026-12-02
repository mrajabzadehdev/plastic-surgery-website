
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import translations from "../translations/translations";
import "./Gallery.css";
import BeforeAfterSlider from "./BeforeAfterSlider.jsx";

function formatNumber(number, language) {
  return String(number)
    .padStart(2, "0")
    .replace(/\d/g, (digit) =>
      language === "fa" ? "۰۱۲۳۴۵۶۷۸۹"[digit] : digit
    );
}

function Gallery() {
  const { language } = useLanguage();
  const t = translations[language].gallery;

  const isPersian = language === "fa";

  // مسیر پایه تصاویر متناسب با محیط اجرا
  const baseUrl = import.meta.env.BASE_URL;

  const surgicalCases = [
    {
      id: 1,
      thumbnail: `${baseUrl}images/gallery/rhinoplasty-thumb.jpg`,
      beforeImage: `${baseUrl}images/gallery/rhinoplasty-before.jpg`,
      afterImage: `${baseUrl}images/gallery/rhinoplasty-after.jpg`,
    },
    {
      id: 2,
      thumbnail: `${baseUrl}images/gallery/jaw-thumb.jpg`,
      beforeImage: `${baseUrl}images/gallery/jaw-before.jpg`,
      afterImage: `${baseUrl}images/gallery/jaw-after.jpg`,
    },
    {
      id: 3,
      thumbnail: `${baseUrl}images/gallery/eyelid-thumb.jpg`,
      beforeImage: `${baseUrl}images/gallery/eyelid-before.jpg`,
      afterImage: `${baseUrl}images/gallery/eyelid-after.jpg`,
    },
  ];

  const [selectedCaseId, setSelectedCaseId] = useState(1);

  const selectedCase = surgicalCases.find(
    (surgicalCase) => surgicalCase.id === selectedCaseId
  );

  const selectedCaseTranslation = t.cases[selectedCase.id - 1];

  return (
    <section
      className="gallery-section"
      id="gallery"
      aria-labelledby="gallery-title"
      lang={language}
      dir={isPersian ? "rtl" : "ltr"}
    >
      <div className="gallery-container">

        {/* Gallery Heading */}
        <div className="gallery-heading">
          <span className="gallery-eyebrow">
            {t.eyebrow}
          </span>

          <h2 id="gallery-title">
            {t.heading}
            <span>{t.headingHighlight}</span>
          </h2>

          <p>
            {t.description}
          </p>
        </div>

        {/* Surgical Case Selector */}
        <div className="gallery-cases">
          {surgicalCases.map((surgicalCase) => {
            const caseTranslation = t.cases[surgicalCase.id - 1];

            return (
              <button
                type="button"
                key={surgicalCase.id}
                className={`gallery-case-button ${
                  selectedCaseId === surgicalCase.id ? "active" : ""
                }`}
                onClick={() => setSelectedCaseId(surgicalCase.id)}
                aria-pressed={selectedCaseId === surgicalCase.id}
              >
                <img
                  src={surgicalCase.thumbnail}
                  alt=""
                  className="gallery-case-thumbnail"
                />

                {selectedCaseId === surgicalCase.id && (
                  <span
                    className="gallery-selected-badge"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                )}

                <span className="gallery-case-title">
                  {caseTranslation.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Surgical Case */}
        <div className="gallery-featured">
          <div className="gallery-featured-heading">
            <span>
              {formatNumber(selectedCase.id, language)}
            </span>

            <h3>
              {selectedCaseTranslation.title}
            </h3>
          </div>

          {/* Before / After Slider */}
          <div
            className="gallery-slider-wrapper"
            key={selectedCase.id}
          >
            <BeforeAfterSlider
              beforeImage={selectedCase.beforeImage}
              afterImage={selectedCase.afterImage}
              beforeAlt={selectedCaseTranslation.beforeAlt}
              afterAlt={selectedCaseTranslation.afterAlt}
              initialPosition={50}
            />
          </div>

          {/* Gallery Disclaimer */}
          <p className="gallery-disclaimer">
            {t.disclaimer}
          </p>
        </div>

      </div>
    </section>
  );
}

export default Gallery;
