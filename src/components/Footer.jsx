
import "./Footer.css";
import { useLanguage } from "../context/LanguageContext";
import translations from "../translations/translations";

function formatDigits(value, language) {
  return String(value).replace(/[0-9]/g, (digit) =>
    language === "fa" ? "۰۱۲۳۴۵۶۷۸۹"[Number(digit)] : digit
  );
}

function Footer() {
  const { language } = useLanguage();
  const t = translations[language].footer;
  const isPersian = language === "fa";

  const clinics = [
    {
      id: "qazvin",
      phone: "028-33335117",
      phoneLink: "+982833335117",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=36.2782591%2C50.0066897",
    },
    {
      id: "tehran",
      phone: "09196604571",
      phoneLink: "+989196604571",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(
          "اشرفی اصفهانی، خیابان شهید حسن آذری، پلاک ۴۵، تهران"
        ),
    },
  ];

  const currentYear = isPersian
    ? new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
        year: "numeric",
      }).format(new Date())
    : new Intl.DateTimeFormat("en-US", {
        year: "numeric",
      }).format(new Date());

  const handleFooterNavigation = (event) => {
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

    const isDesktop = window.matchMedia(
      "(min-width: 1100px)"
    ).matches;

    let headerHeight = 0;
    let extraOffset = 0;

    if (isDesktop) {
      headerHeight =
        document.querySelector(".site-header")
          ?.getBoundingClientRect().height || 0;

      extraOffset = targetId === "services" ? 40 : 100;
    } else {
      headerHeight =
        document.querySelector(".site-header")?.offsetHeight || 0;

      if (targetId === "about") extraOffset = 35;
      if (targetId === "contact") extraOffset = 60;
      if (targetId === "gallery") extraOffset = 45;
      if (targetId === "services") extraOffset = 23;
    }

    const targetPosition =
      targetElement.getBoundingClientRect().top +
      window.scrollY -
      headerHeight;

    window.scrollTo({
      top: targetPosition + extraOffset,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className="site-footer"
      dir={isPersian ? "rtl" : "ltr"}
      lang={language}
    >
      <div className="site-footer__main">
        <div className="site-footer__container">
          <div className="site-footer__editorial">
            <section className="site-footer__identity">
              <span className="site-footer__identity-label">
                {t.identityLabel}
              </span>

              <h2 className="site-footer__doctor-name">
                {t.doctorName[0]}
                <span>{t.doctorName[1]}</span>
              </h2>

              <p className="site-footer__specialty">
                {t.specialty}
              </p>

              <span
                className="site-footer__identity-divider"
                aria-hidden="true"
              />

              <p className="site-footer__statement">
                {t.statement}
              </p>
            </section>

            <nav
              className="site-footer__navigation"
              aria-label={t.navigationLabel}
            >
              <h3 className="site-footer__section-title">
                {t.quickAccess}
              </h3>

              <ul className="site-footer__links">
                {t.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={handleFooterNavigation}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <section className="site-footer__locations">
              <h3 className="site-footer__section-title">
                {t.locationsTitle}
              </h3>

              <div className="site-footer__clinic-list">
                {clinics.map((clinic) => {
                  const clinicText = t.clinics[clinic.id];

                  return (
                    <article
                      className="site-footer__clinic"
                      key={clinic.id}
                    >
                      <h4 className="site-footer__clinic-city">
                        {clinicText.city}
                      </h4>

                      <p className="site-footer__clinic-address">
                        {clinicText.address}
                      </p>

                      <a
                        className="site-footer__clinic-phone"
                        href={`tel:${clinic.phoneLink}`}
                        dir="ltr"
                      >
                        {formatDigits(clinic.phone, language)}
                      </a>

                      <a
                        className="site-footer__clinic-map"
                        href={clinic.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t.mapLink}
                        <span aria-hidden="true">↗</span>
                      </a>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>

          <div className="site-footer__closing">
            <p>{t.closing}</p>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="site-footer__bottom-container">
          <p className="site-footer__copyright">
            © {formatDigits(currentYear, language)}{" "}
            {t.copyright}
          </p>

          <div
            className="site-footer__studio"
            aria-label="MR Studio"
            dir="ltr"
          >
            <span>{t.designedBy}</span>
            <strong>MR STUDIO</strong>
          </div>

          <p className="site-footer__developer">
            {t.developer}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
