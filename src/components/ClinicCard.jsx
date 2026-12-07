
import "./ClinicCard.css";

function formatDigits(value = "", language = "fa") {
  return String(value).replace(/[0-9]/g, (digit) =>
    language === "fa"
      ? "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]
      : digit
  );
}

function ClinicCard({ clinic, language, labels }) {
  const isPersian = language === "fa";

  return (
    <article
      className="clinic-card"
      dir={isPersian ? "rtl" : "ltr"}
      lang={language}
    >
      <header className="clinic-card__header">
        <span
          className="clinic-card__number"
          aria-hidden="true"
        >
          {formatDigits(clinic.number, language)}
        </span>

        <div className="clinic-card__heading">
          <span className="clinic-card__eyebrow">
            {labels.clinicLocation}
          </span>

          <h3 className="clinic-card__title">
            {clinic.name}
          </h3>

          <span className="clinic-card__city">
            {clinic.city}
          </span>
        </div>

        <span
          className="clinic-card__ornament"
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </span>
      </header>

      <div className="clinic-card__body">

        {/* ADDRESS */}
        <section className="clinic-card__info">
          <div className="clinic-card__label">
            <span
              className="clinic-card__label-line"
              aria-hidden="true"
            />

            <h4>{labels.address}</h4>
          </div>

          <address className="clinic-card__address">
            {clinic.address}
          </address>

          {clinic.postalCode && (
            <div className="clinic-card__postal">
              <span className="clinic-card__detail-label">
                {labels.postalCode}
              </span>

              <b dir="ltr">
                {formatDigits(clinic.postalCode, language)}
              </b>
            </div>
          )}
        </section>

        {/* PHONE */}
        {clinic.phone && (
          <section className="clinic-card__contact">
            <div className="clinic-card__label">
              <span
                className="clinic-card__label-line"
                aria-hidden="true"
              />

              <h4>{labels.phone}</h4>
            </div>

            <a
              className="clinic-card__phone"
              href={`tel:${clinic.phoneLink}`}
              dir="ltr"
              aria-label={`${labels.phone}: ${clinic.name}, ${clinic.city}`}
            >
              {formatDigits(clinic.phone, language)}

              <span
                className="clinic-card__phone-arrow"
                aria-hidden="true"
              >
                ↗
              </span>
            </a>
          </section>
        )}

      </div>

      {/* EXTERNAL MAP LINK */}
      {clinic.mapLink && (
        <div className="clinic-card__actions">
          <a
            className="clinic-card__map-link"
            href={clinic.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${labels.mapAria} ${clinic.name}, ${clinic.city}`}
          >
            <svg
              className="clinic-card__map-icon"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <circle
                cx="12"
                cy="10"
                r="2.5"
                stroke="currentColor"
                strokeWidth="1.7"
              />
            </svg>

            <span>{labels.mapLink}</span>

            <span
              className="clinic-card__map-arrow"
              aria-hidden="true"
            >
              ↗
            </span>
          </a>
        </div>
      )}

      {/* EMBEDDED MAP */}
      {clinic.mapEmbed && (
        <details className="clinic-card__map">
          <summary className="clinic-card__map-toggle">
            <span>{labels.mapEmbed}</span>

            <span
              className="clinic-card__map-toggle-icon"
              aria-hidden="true"
            >
              +
            </span>
          </summary>

          <div className="clinic-card__map-frame">
            <iframe
              src={clinic.mapEmbed}
              title={`${labels.mapEmbedTitle} ${clinic.city}`}
              width="100%"
              height="300"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </details>
      )}

      <div
        className="clinic-card__footer"
        aria-hidden="true"
      >
        <span />
      </div>
    </article>
  );
}

export default ClinicCard;
