import "./style.css";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", nav.classList.toggle("is-open"));
});

nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }),
);

const contactForm = document.querySelector(".contact-form");
const contactFormFallback = document.querySelector(".contact-form-fallback");
const gmailDraftAction = document.querySelector(".gmail-draft-action");
const contactEmailAddress = document.querySelector(".contact-email-address");
const contactEmailFallback = document.querySelector(".contact-email-fallback");
const fallbackTimers = new WeakMap();

const showFallback = (fallback) => {
  fallback.hidden = true;
  window.clearTimeout(fallbackTimers.get(fallback));
  fallbackTimers.set(
    fallback,
    window.setTimeout(() => {
      if (document.visibilityState === "visible" && document.hasFocus()) {
        fallback.hidden = false;
      }
    }, 1000),
  );
};

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const subject = "Consulta des del web de Serra Sport";
  const body = `Nom: ${data.get("name")}\nCorreu: ${data.get("email")}\n\n${data.get("message")}`;
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: "serrasport@gmail.com",
    su: subject,
    body,
  });
  gmailDraftAction.href = `https://mail.google.com/mail/?${params}`;
  window.location.href = `mailto:serrasport@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  showFallback(contactFormFallback);
});

contactEmailAddress.addEventListener("click", () =>
  showFallback(contactEmailFallback),
);

document.querySelectorAll(".copy-contact-button").forEach((button) => {
  const status = button.nextElementSibling;
  const value = button.dataset.copy;
  let statusTimeout;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = "Copiat al porta-retalls.";
    } catch {
      status.textContent = `No s'ha pogut copiar. Copia manualment: ${value}`;
    }

    window.clearTimeout(statusTimeout);
    statusTimeout = window.setTimeout(() => {
      status.textContent = "";
    }, 3000);
  });
});
