
import "./Hero.css";

import { useLanguage } from "../context/LanguageContext";
import translations from "../translations/translations";

function Hero() {
  const { language } = useLanguage();
  const t = translations[language].hero;

  // مدیریت اسکرول دقیق دکمه‌های Hero
  const handleHeroNavigation = (event) => {
    event.preventDefault();

    const href = event.currentTarget.getAttribute("href");
    const targetId = href?.replace("#", "");

    if (!targetId) return;

    const targetElement = document.getElementById(targetId);

    if (!targetElement) return;

    // دریافت ارتفاع واقعی هدر
    const headerHeight =
      document
        .querySelector(".site-header")
        ?.getBoundingClientRect().height || 0;

    // محاسبه موقعیت مقصد
    const targetPosition =
      targetElement.getBoundingClientRect().top +
      window.scrollY -
      headerHeight;

    // تنظیم فاصله متناسب با اندازه صفحه
    const isDesktop = window.innerWidth >= 1100;

    let extraOffset = 0;

    if (targetId === "services") {
      extraOffset = isDesktop ? 40 : 23;
    }

    if (targetId === "contact") {
      extraOffset = isDesktop ? 100 : 60;
    }

    window.scrollTo({
      top: targetPosition + extraOffset,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="home"
      className="hero"
      aria-labelledby="hero-title"
    >
      {/* DOCTOR IMAGE */}

      <div className="hero-image">
        <img
          src="/images/services/final/Dr.jpg"
          alt={t.imageAlt}
        />
      </div>

      {/* DOCTOR INTRODUCTION */}

      <div className="hero-info">
        <div className="hero-content">
          <span className="hero-eyebrow">
            {t.eyebrow}
          </span>

          <h1 id="hero-title">
            {t.name}
          </h1>

          <p className="hero-specialty">
            {t.specialty}
          </p>

          <p className="hero-description">
            {t.description}
          </p>
        </div>

        {/* CALL TO ACTION BUTTONS */}

        <div className="hero-actions">
          <a
            href="#services"
            className="hero-button hero-button-primary"
            onClick={handleHeroNavigation}
          >
            {t.servicesButton}
          </a>

          <a
            href="#contact"
            className="hero-button hero-button-secondary"
            onClick={handleHeroNavigation}
          >
            {t.contactButton}
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
