
import "./MobileMenu.css";
import { useLanguage } from "../context/LanguageContext";
import translations from "../translations/translations";

function MobileMenu({ isMenuOpen, onClose }) {
  const { language } = useLanguage();
  const t = translations[language].navigation;

  const handleNavigationClick = (event) => {
    event.preventDefault();

    const href = event.currentTarget.getAttribute("href");
    const targetId = href?.replace("#", "");

    if (!targetId) return;

    // ابتدا منوی موبایل بسته می‌شود
    onClose();

    // پس از پایان انیمیشن بسته‌شدن منو، به مقصد می‌رویم
    window.setTimeout(() => {
      if (targetId === "home") {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });

        return;
      }

      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        const headerHeight =
          document.querySelector(".site-header")?.offsetHeight || 0;

        const targetPosition =
          targetElement.getBoundingClientRect().top +
          window.scrollY -
          headerHeight;

        let extraOffset = 0;

        if (targetId === "about") {
          extraOffset = -35;
        }

        if (targetId === "contact") {
          extraOffset = -60;
        }

        if (targetId === "gallery") {
          extraOffset = -45;
        }

        if (targetId === "services") {
          extraOffset = -23;
        }

        window.scrollTo({
          top: targetPosition - extraOffset,
          behavior: "smooth",
        });
      }
    }, 420);
  };

  return (
    <nav
      id="mobile-menu"
      className={`mobile-navigation ${isMenuOpen ? "open" : ""}`}
      aria-label={t.mainMenu}
      aria-hidden={!isMenuOpen}
      inert={!isMenuOpen}
    >
      <ul className="mobile-nav-list">
        <li>
          <a href="#home" onClick={handleNavigationClick}>
            {t.home}
          </a>
        </li>

        <li>
          <a href="#about" onClick={handleNavigationClick}>
            {t.about}
          </a>
        </li>

        <li>
          <a href="#services" onClick={handleNavigationClick}>
            {t.services}
          </a>
        </li>

        <li>
          <a href="#gallery" onClick={handleNavigationClick}>
            {t.gallery}
          </a>
        </li>

        <li>
          <a href="#contact" onClick={handleNavigationClick}>
            {t.contact}
          </a>
        </li>

        <li className="mobile-nav-action">
          <a
            href="#contact"
            className="mobile-consultation-button"
            onClick={handleNavigationClick}
          >
            {t.consultation}

            <span aria-hidden="true">
              {language === "fa" ? "←" : "→"}
            </span>
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default MobileMenu;
