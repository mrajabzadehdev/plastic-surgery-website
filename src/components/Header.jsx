
import { useEffect, useRef, useState } from "react";
import "./Header.css";
import MobileMenu from "./MobileMenu";
import { useLanguage } from "../context/LanguageContext";
import translations from "../translations/translations";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuButtonRef = useRef(null);

  const { language, toggleLanguage } = useLanguage();
  const t = translations[language].navigation;

  const isPersian = language === "fa";

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  };

  const handleToggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  // مدیریت اسکرول دقیق منوی دسکتاپ
  const handleDesktopNavigation = (event) => {
    event.preventDefault();

    const href = event.currentTarget.getAttribute("href");
    const targetId = href?.replace("#", "");

    if (!targetId) return;

    if (targetId === "home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    const targetElement = document.getElementById(targetId);

    if (!targetElement) return;

    const headerHeight =
      document
        .querySelector(".site-header")
        ?.getBoundingClientRect().height || 0;

    const targetPosition =
      targetElement.getBoundingClientRect().top +
      window.scrollY -
      headerHeight;

    let extraOffset = 100;

    if (targetId === "services" || targetId === "gallery") {
      extraOffset = 40;
    }

    window.scrollTo({
      top: targetPosition + extraOffset,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isMenuOpen) {
        handleCloseMenu();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      className="site-header"
      lang={language}
      dir={isPersian ? "rtl" : "ltr"}
    >
      <div className="header-container">

        {/* BRAND */}
        <a
          href="#home"
          className="brand"
          aria-label={t.homePage}
          onClick={handleDesktopNavigation}
        >
          <span className="brand-name">
            {t.brandName}
          </span>

          <span className="brand-description">
            {t.brandDescription}
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav
          className="main-navigation"
          aria-label={t.mainMenu}
        >
          <ul className="nav-list">
            <li>
              <a href="#home" onClick={handleDesktopNavigation}>
                {t.home}
              </a>
            </li>

            <li>
              <a href="#about" onClick={handleDesktopNavigation}>
                {t.about}
              </a>
            </li>

            <li>
              <a href="#services" onClick={handleDesktopNavigation}>
                {t.services}
              </a>
            </li>

            <li>
              <a href="#gallery" onClick={handleDesktopNavigation}>
                {t.gallery}
              </a>
            </li>

            <li>
              <a href="#contact" onClick={handleDesktopNavigation}>
                {t.contact}
              </a>
            </li>
          </ul>
        </nav>

        {/* HEADER ACTIONS */}
        <div className="header-actions">

          <button
            type="button"
            className="language-switch"
            onClick={toggleLanguage}
            aria-label={
              isPersian
                ? "Switch language to English"
                : "تغییر زبان به فارسی"
            }
          >
            {isPersian ? "EN" : "FA"}
          </button>

          <a
            href="#contact"
            className="consultation-button"
            onClick={handleDesktopNavigation}
          >
            {t.consultation}

            <span
              className="consultation-arrow"
              aria-hidden="true"
            >
              {isPersian ? "←" : "→"}
            </span>
          </a>
        </div>

        {/* MOBILE ACTIONS */}
        <div className="mobile-header-actions">

          <button
            type="button"
            className="language-switch"
            onClick={toggleLanguage}
            aria-label={
              isPersian
                ? "Switch language to English"
                : "تغییر زبان به فارسی"
            }
          >
            {isPersian ? "EN" : "FA"}
          </button>

          <button
            ref={menuButtonRef}
            className="mobile-menu-button"
            type="button"
            onClick={handleToggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={
              isMenuOpen ? t.closeMenu : t.openMenu
            }
          >
            <span
              className={`menu-icon ${isMenuOpen ? "open" : ""}`}
            >
              <span></span>
              <span></span>
              <span></span>
            </span>

            <span className="mobile-menu-label">
              {t.menu}
            </span>
          </button>

        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <MobileMenu
        isMenuOpen={isMenuOpen}
        onClose={handleCloseMenu}
      />
    </header>
  );
}

export default Header;
