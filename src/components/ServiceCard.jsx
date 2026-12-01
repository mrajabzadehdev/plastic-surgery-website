
import "./ServiceCard.css";

function ServiceCard({ service, language }) {
  const isPersian = language === "fa";

  return (
    <article
      className={`service-card ${
        isPersian ? "service-card--fa" : "service-card--en"
      }`}
      lang={language}
      dir={isPersian ? "rtl" : "ltr"}
    >
      <div className="service-card-image">
        <img
          src={service.image}
          alt=""
          loading="lazy"
          decoding="async"
          style={{
            objectPosition: service.imagePosition || "center",
          }}
        />
      </div>

      <div className="service-card-content">
        <h3 className="service-card-title">
          {isPersian ? service.titleFa : service.titleEn}
        </h3>

        <p className="service-card-description">
          {isPersian
            ? service.descriptionFa
            : service.descriptionEn}
        </p>
      </div>
    </article>
  );
}

export default ServiceCard;
