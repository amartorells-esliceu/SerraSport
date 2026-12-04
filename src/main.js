import "./style.css";

const botoMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector(".main-nav");

if (botoMenu && menu) {
  botoMenu.addEventListener("click", () => {
    const estaObert = menu.classList.toggle("is-open");
    botoMenu.setAttribute("aria-expanded", estaObert);
  });

  const enllacos = menu.querySelectorAll("a");
  for (const enllac of enllacos) {
    enllac.addEventListener("click", () => {
      menu.classList.remove("is-open");
      botoMenu.setAttribute("aria-expanded", "false");
    });
  }
}

function mostrarAjudaSiNoSobra(caixaAjuda) {
  if (!caixaAjuda) return;

  caixaAjuda.hidden = true;

  setTimeout(() => {
    if (document.hasFocus()) {
      caixaAjuda.hidden = false;
    }
  }, 1000);
}

const formulari = document.querySelector(".contact-form");
const ajudaFormulari = document.querySelector(".contact-form-fallback");
const botoGmail = document.querySelector(".gmail-draft-action");

if (formulari) {
  formulari.addEventListener("submit", (event) => {
    event.preventDefault();

    const nom = formulari.elements.name.value;
    const correu = formulari.elements.email.value;
    const missatge = formulari.elements.message.value;

    const assumpte = "Consulta des del web de Serra Sport";
    const textCorreu = `Nom: ${nom}\nCorreu: ${correu}\n\n${missatge}`;

    if (botoGmail) {
      const assumpteNet = encodeURIComponent(assumpte);
      const textNet = encodeURIComponent(textCorreu);
      botoGmail.href = `https://mail.google.com/mail/?view=cm&fs=1&to=serrasport@gmail.com&su=${assumpteNet}&body=${textNet}`;
    }
    if (ajudaFormulari) {
      ajudaFormulari.hidden = false;
    }
    window.location.href = `mailto:serrasport@gmail.com?subject=${encodeURIComponent(assumpte)}&body=${encodeURIComponent(textCorreu)}`;
  });
}

const enllacCorreu = document.querySelector(".contact-email-address");
const ajudaCorreu = document.querySelector(".contact-email-fallback");

if (enllacCorreu) {
  enllacCorreu.addEventListener("click", () => {
    mostrarAjudaSiNoSobra(ajudaCorreu);
  });
}


const botonsCopiar = document.querySelectorAll(".copy-contact-button");

for (const boto of botonsCopiar) {
  boto.addEventListener("click", async () => {
    const textACopiar = boto.dataset.copy;
    const missatgeEstat = boto.nextElementSibling;

    try {
      await navigator.clipboard.writeText(textACopiar);
      missatgeEstat.textContent = "Copiat al porta-retalls.";
    } catch {
      missatgeEstat.textContent = `Copia manualment: ${textACopiar}`;
    }

    setTimeout(() => {
      missatgeEstat.textContent = "";
    }, 3000);
  });
}