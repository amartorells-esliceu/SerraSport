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

const getContactDraft = () => {
  const formData = new FormData(contactForm);
  return {
    subject: "Consulta des del web de Serra Sport",
    body: `Nom: ${formData.get("name")}\nCorreu: ${formData.get("email")}\n\n${formData.get("message")}`,
  };
};

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const { subject, body } = getContactDraft();
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: "serrasport@gmail.com",
    su: subject,
    body,
  });

  window.location.href = `https://mail.google.com/mail/?${params}`;
});

const copyPhoneButton = document.querySelector(".copy-phone-button");
const copyPhoneStatus = document.querySelector(".copy-phone-status");

copyPhoneButton?.addEventListener("click", async () => {
  const phoneNumber = "+34971620810";

  if (!navigator.clipboard?.writeText) {
    copyPhoneStatus.textContent = `No s'ha pogut copiar. Número: ${phoneNumber}`;
    return;
  }

  try {
    await navigator.clipboard.writeText(phoneNumber);
    copyPhoneStatus.textContent = "Número copiat";
  } catch {
    copyPhoneStatus.textContent = `No s'ha pogut copiar. Número: ${phoneNumber}`;
  }
});
