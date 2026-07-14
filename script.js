// ===== Константы интеграций (заменить при подключении) =====
const TG_BOT_URL = "https://t.me/PLACEHOLDER_BOT?start=landing";
const WEB3FORMS_KEY = "299a7e12-33a8-4ba7-b0a3-4bb6064f3798";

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

// ===== Форма обратного звонка =====
const form = document.getElementById("callback-form");
const phoneInput = document.getElementById("cb-phone");
const nameInput = document.getElementById("cb-name");
const errorEl = document.getElementById("form-error");
const successEl = document.getElementById("form-success");

function isValidPhone(value) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 12;
}

function showError(message, field) {
  errorEl.textContent = message;
  errorEl.hidden = false;
  if (field) {
    field.classList.add("invalid");
    field.focus();
  }
}

function clearError() {
  errorEl.hidden = true;
  nameInput.classList.remove("invalid");
  phoneInput.classList.remove("invalid");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearError();

  if (!nameInput.value.trim()) {
    showError("Введите имя.", nameInput);
    return;
  }
  if (!isValidPhone(phoneInput.value)) {
    showError("Введите корректный телефон, например +7 (900) 000-00-00.", phoneInput);
    return;
  }

  const submitBtn = form.querySelector("button[type=submit]");
  submitBtn.disabled = true;

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: "CUTBASE: заявка на обратный звонок",
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        botcheck: form.elements.botcheck.checked,
      }),
    });
    if (!response.ok) throw new Error("web3forms error");
    form.reset();
    successEl.hidden = false;
    submitBtn.hidden = true;
  } catch {
    // Сервис недоступен — подтверждаем по ТЗ упрощённо
    alert("Спасибо, перезвоним!");
    form.reset();
  } finally {
    submitBtn.disabled = false;
  }
});
