import "./style.css";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const contactForm = document.querySelector(".contact-form");
const contactEmailAction = document.querySelector(".contact-email-action");
const contactFormFallback = document.querySelector(".contact-form-fallback");
const gmailDraftAction = document.querySelector(".gmail-draft-action");
const contactEmailAddress = document.querySelector(".contact-email-address");
const contactEmailFallback = document.querySelector(".contact-email-fallback");
let contactFallbackTimeout;
let contactEmailFallbackTimeout;

const getContactDraft = () => {
  const formData = new FormData(contactForm);
  return {
    subject: "Consulta des del web de Serra Sport",
    body: `Nom: ${formData.get("name")}\nCorreu: ${formData.get("email")}\n\n${formData.get("message")}`,
  };
};

contactEmailAction?.addEventListener("click", (event) => {
  if (!contactForm?.reportValidity()) {
    event.preventDefault();
    return;
  }
  const { subject, body } = getContactDraft();
  contactEmailAction.href = `mailto:serrasport@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: "serrasport@gmail.com",
    su: subject,
    body,
  });
  gmailDraftAction.href = `https://mail.google.com/mail/?${params}`;
  contactFormFallback.hidden = true;
  window.clearTimeout(contactFallbackTimeout);
  contactFallbackTimeout = window.setTimeout(() => {
    if (document.visibilityState === "visible" && document.hasFocus()) {
      contactFormFallback.hidden = false;
    }
  }, 1000);
});

contactEmailAddress?.addEventListener("click", () => {
  contactEmailFallback.hidden = true;
  window.clearTimeout(contactEmailFallbackTimeout);
  contactEmailFallbackTimeout = window.setTimeout(() => {
    if (document.visibilityState === "visible" && document.hasFocus()) {
      contactEmailFallback.hidden = false;
    }
  }, 1000);
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  contactEmailAction?.click();
});

contactForm?.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target instanceof HTMLInputElement) {
    event.preventDefault();
    contactEmailAction?.click();
  }
});

document.querySelectorAll(".copy-contact-button").forEach((button) => {
  const status = button.nextElementSibling;
  const value = button.dataset.copy;
  let statusTimeout;

  button.addEventListener("click", async () => {
    let message;

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }

      await navigator.clipboard.writeText(value);
      message = "Copiat al porta-retalls.";
    } catch {
      message = `No s'ha pogut copiar. Copia manualment: ${value}`;
    }

    status.textContent = message;
    window.clearTimeout(statusTimeout);
    statusTimeout = window.setTimeout(() => {
      status.textContent = "";
    }, 3000);
  });
});
