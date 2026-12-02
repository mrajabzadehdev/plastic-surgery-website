
import { useState } from "react";
import ServiceCard from "./ServiceCard";
import { useLanguage } from "../context/LanguageContext";
import translations from "../translations/translations";
import "./Services.css";

function Services() {
  const { language } = useLanguage();
  const t = translations[language].services;

  const isPersian = language === "fa";

  // مسیر پایه تصاویر متناسب با محیط اجرا
  const baseUrl = import.meta.env.BASE_URL;

  const services = [
    {
      id: 1,
      titleFa: "رینوپلاستی",
      titleEn: "Rhinoplasty",
      featured: true,
      descriptionFa:
        "اصلاح ساختار و ظاهر بینی با توجه به تناسب اجزای صورت و ویژگی‌های آناتومیک هر فرد",
      descriptionEn:
        "Refinement of the nose's structure and appearance, taking into account facial harmony and each individual's anatomical features.",
      image: `${baseUrl}images/services/temporary/rino.jfif`,
      imagePosition: "top",
    },

    {
      id: 2,
      titleFa: "جراحی ناهنجاری‌های فک‌ها و چانه",
      titleEn: "Orthognathic Surgery and Genioplasty",
      featured: true,
      descriptionFa:
        "اصلاح ناهنجاری‌های استخوانی فک بالا و پایین و چانه با هدف بهبود تناسب صورت و عملکرد فک",
      descriptionEn:
        "Correction of skeletal abnormalities of the upper and lower jaws and chin to improve facial harmony and jaw function.",
      image: `${baseUrl}images/services/temporary/fak.jfif`,
      imagePosition: "top",
    },

    {
      id: 3,
      titleFa: "جراحی زیبایی پلک",
      titleEn: "Blepharoplasty",
      featured: true,
      descriptionFa:
        "جراحی اصلاح پلک‌ها با هدف بهبود ظاهر پلک و رفع تغییرات ناشی از افزایش سن یا ویژگی‌های فردی",
      descriptionEn:
        "Surgical correction of the eyelids to improve their appearance and address changes associated with aging or individual anatomical features.",
      image: `${baseUrl}images/services/temporary/3.jfif`,
      imagePosition: "top",
    },

    {
      id: 4,
      titleFa: "بازسازی/درمان شکستگی استخوان‌های صورت",
      titleEn: "Management of Facial Bone Fractures",
      featured: false,
      descriptionFa:
        "تشخیص و درمان شکستگی‌های استخوانی صورت و بازسازی ساختار آسیب‌دیده با توجه به نوع و شدت آسیب",
      descriptionEn:
        "Diagnosis and treatment of facial bone fractures, with reconstruction of affected structures based on the nature and severity of the injury.",
      image: `${baseUrl}images/services/temporary/s.jfif`,
      imagePosition: "top",
    },

    {
      id: 5,
      titleFa: "جراحی ایمپلنت و درمان‌های تکمیلی",
      titleEn: "Dental Implant Surgery & Related Procedures",
      featured: false,
      descriptionFa:
        "جراحی کاشت ایمپلنت و اقدامات تکمیلی مانند پیوند استخوان، بازسازی استخوان با غشا و پودر استخوان و سینوس لیفت",
      descriptionEn:
        "Dental implant placement and related procedures, including bone grafting, guided bone regeneration (GBR) using bone graft materials and membranes, and sinus floor elevation.",
      image: `${baseUrl}images/services/temporary/5.jfif`,
      imagePosition: "top",
    },

    {
      id: 6,
      titleFa: "جراحی دندان‌های نهفته",
      titleEn: "Impacted Teeth Surgery",
      featured: false,
      descriptionFa:
        "بررسی و جراحی دندان‌هایی که به دلایل مختلف در موقعیت طبیعی خود رویش پیدا نکرده‌اند",
      descriptionEn:
        "Evaluation and surgical treatment of teeth that have failed to erupt into their normal position for various reasons.",
      image: `${baseUrl}images/services/temporary/4.jfif`,
      imagePosition: "top",
    },

    {
      id: 7,
      titleFa: "جراحی ضایعات پاتولوژیک دهان",
      titleEn: "Surgical Management of Oral Pathological Lesions",
      featured: false,
      descriptionFa:
        "بررسی و درمان جراحی ضایعات پاتولوژیک دهان و فک، بر اساس تشخیص و ماهیت ضایعه",
      descriptionEn:
        "Evaluation and surgical management of pathological lesions of the oral cavity and jaws, based on the diagnosis and nature of each lesion.",
      image: `${baseUrl}images/services/temporary/6.jfif`,
      imagePosition: "top",
    },
  ];

  const [showFeatured, setShowFeatured] = useState(false);

  const handleToggleShowFeatured = () => {
    setShowFeatured((prev) => !prev);
  };

  return (
    <section
      id="services"
      className={`services-section ${
        isPersian ? "services-section--fa" : "services-section--en"
      }`}
      aria-labelledby="services-heading"
      lang={language}
      dir={isPersian ? "rtl" : "ltr"}
    >
      <div className="services-header">
        <h2
          id="services-heading"
          className="services-title"
        >
          {t.heading}
        </h2>

        <p className="services-description">
          {t.description}
        </p>
      </div>

      <button
        className="showFeatured"
        aria-pressed={showFeatured}
        aria-controls="services-list"
        type="button"
        onClick={handleToggleShowFeatured}
      >
        <span>
          {showFeatured ? t.showAll : t.showFeatured}
        </span>
      </button>

      <div className="services-grid" id="services-list">
        {services
          .filter((service) => {
            return !showFeatured || service.featured;
          })
          .map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              language={language}
            />
          ))}
      </div>
    </section>
  );
}

export default Services;
