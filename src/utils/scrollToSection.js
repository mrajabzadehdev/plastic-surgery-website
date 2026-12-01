
function scrollToSection(targetId) {
  // بازگشت به ابتدای صفحه
  if (targetId === "home") {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });

    return;
  }

  const targetElement = document.getElementById(targetId);

  if (!targetElement) return;

  // دریافت ارتفاع واقعی قسمت ثابت هدر
  const headerHeight =
    document
      .querySelector(".header-container")
      ?.getBoundingClientRect().height || 0;

  // محاسبه موقعیت مقصد نسبت به ابتدای صفحه
  const targetPosition =
    targetElement.getBoundingClientRect().top + window.scrollY;

  // فاصله ۱۶ پیکسلی برای تنفس بصری
  const finalPosition = targetPosition - headerHeight - 16;

  window.scrollTo({
    top: Math.max(0, finalPosition),
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}

export default scrollToSection;
