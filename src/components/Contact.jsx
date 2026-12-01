
import "./Contact.css";
import ClinicCard from "./ClinicCard";
import { useLanguage } from "../context/LanguageContext";
import translations from "../translations/translations";

function Contact() {
  const { language } = useLanguage();
  const t = translations[language].contact;

  const isPersian = language === "fa";

  const clinics = [
    {
      id: "qazvin",
      phone: "028-33335117",
      phoneLink: "+982833335117",
      postalCode: "3413885989",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=36.2782591%2C50.0066897",
      mapEmbed:
        "https://www.google.com/maps?q=36.2782591,50.0066897&output=embed",
    },
    {
      id: "tehran",
      phone: "09196604571",
      phoneLink: "+989196604571",
      postalCode: "",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=پلاک+45+خیابان+شهید+حسن+آذری+تهران",
      mapEmbed:
        "https://maps.google.com/maps?q=خیابان+شهید+حسن+آذری،+پلاک+۴۵،+اشرفی+اصفهانی،+تهران&output=embed",
    },
  ];

  return (
    <section
      className="contact"
      id="contact"
      aria-labelledby="contact-title"
      lang={language}
      dir={isPersian ? "rtl" : "ltr"}
    >
      <div className="contact__container">

        {/* CONTACT INTRODUCTION */}
        <header className="contact__intro">
          <span className="contact__eyebrow">
            {t.eyebrow}
          </span>

          <h2
            className="contact__title"
            id="contact-title"
          >
            {t.title}
          </h2>

          <span
            className="contact__divider"
            aria-hidden="true"
          >
            <span />
          </span>

          <p className="contact__description">
            {t.description}
          </p>
        </header>

        {/* CLINIC CARDS */}
        <div className="contact__clinics">
          {clinics.map((clinic) => (
            <ClinicCard
              key={clinic.id}
              clinic={{
                ...clinic,
                ...t.clinics[clinic.id],
              }}
              language={language}
              labels={t}
            />
          ))}
        </div>

        {/* CLOSING NOTE */}
        <div className="contact__note">
          <span
            className="contact__note-line"
            aria-hidden="true"
          />

          <p>{t.note}</p>

          <span
            className="contact__note-line"
            aria-hidden="true"
          />
        </div>

      </div>
    </section>
  );
}

export default Contact;
