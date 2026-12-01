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

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: "serrasport@gmail.com",
    su: "Consulta des del web de Serra Sport",
    body: `Nom: ${formData.get("name")}\nCorreu: ${formData.get("email")}\n\n${formData.get("message")}`,
  });

  window.location.href = `https://mail.google.com/mail/?${params}`;
});
