
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./BeforeAfterSlider.css";

function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt = "تصویر قبل از جراحی",
  afterAlt = "تصویر پس از جراحی",
  initialPosition = 50,
}) {
  const [position, setPosition] = useState(
    Math.min(100, Math.max(0, initialPosition))
  );

  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const expandButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const lightboxContentRef = useRef(null);

  // مدیریت پنجره بزرگ‌نمایی، Escape، فوکوس و اسکرول
  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsLightboxOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements =
        lightboxContentRef.current?.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), a[href], select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

      if (!focusableElements?.length) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement =
        focusableElements[focusableElements.length - 1];

      if (event.shiftKey) {
        if (
          document.activeElement === firstElement ||
          !lightboxContentRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          lastElement.focus();
        }
      } else {
        if (
          document.activeElement === lastElement ||
          !lightboxContentRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);

      expandButtonRef.current?.focus();
    };
  }, [isLightboxOpen]);

  // تغییر موقعیت خط مقایسه
  const handlePositionChange = (event) => {
    setPosition(Number(event.target.value));
  };

  // محتوای مشترک اسلایدر
  const sliderContent = (
    <>
      <img
        className="comparison-image after-image"
        src={afterImage}
        alt={afterAlt}
        draggable="false"
        loading="lazy"
      />

      <img
        className="comparison-image before-image"
        src={beforeImage}
        alt={beforeAlt}
        draggable="false"
        loading="lazy"
      />

      <span className="comparison-label before-label">
        قبل از جراحی
      </span>

      <span className="comparison-label after-label">
        پس از جراحی
      </span>

      <div className="comparison-divider" aria-hidden="true">
        <span className="comparison-handle">
          <span>‹</span>
          <span>›</span>
        </span>
      </div>

      <input
        className="comparison-range"
        type="range"
        min="0"
        max="100"
        step="1"
        value={position}
        onChange={handlePositionChange}
        aria-label="مقایسه تصویر قبل و بعد از جراحی"
        aria-valuetext={`${position} درصد تصویر قبل از جراحی`}
      />
    </>
  );

  return (
    <>
      {/* MAIN SLIDER */}
      <div
        className="before-after-slider"
        style={{ "--position": `${position}%` }}
      >
        <button
          ref={expandButtonRef}
          type="button"
          className="slider-expand-button"
          onClick={() => setIsLightboxOpen(true)}
          aria-label="بزرگ‌نمایی تصاویر"
          title="مشاهده تصاویر در اندازه بزرگ"
          aria-haspopup="dialog"
        >
          ⛶
        </button>

        {sliderContent}
      </div>

      {/* LIGHTBOX */}
      {isLightboxOpen &&
        createPortal(
          <div
            className="lightbox-overlay"
            onClick={() => setIsLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="نمایش بزرگ تصاویر قبل و بعد از جراحی"
          >
            <div
              ref={lightboxContentRef}
              className="lightbox-content"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                ref={closeButtonRef}
                type="button"
                className="lightbox-close-button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="بستن پنجره"
                title="بستن"
              >
                ×
              </button>

              <div
                className="before-after-slider lightbox-slider"
                style={{ "--position": `${position}%` }}
              >
                {sliderContent}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

export default BeforeAfterSlider;
