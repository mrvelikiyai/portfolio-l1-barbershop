const TG_BOT_URL = "https://t.me/cutebasw_bot?start=landing";

// Все кнопки «Записаться» ведут в Telegram-бот
document.querySelectorAll("[data-cta]").forEach((link) => {
  link.href = TG_BOT_URL;
  link.target = "_blank";
  link.rel = "noopener";
});

// ===== Появление секций при скролле =====
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = document.querySelectorAll(".reveal");

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
}
