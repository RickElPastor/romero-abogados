/**
 * Romeros Abogados - Main Controller
 * JavaScript Vanilla - Arquitectura sin dependencias
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavbarScroll();
  initMobileMenu();
  initFormValidation();
});

/**
 * 1. Control del Efecto del Navbar en el Scroll
 */
function initNavbarScroll() {
  const navbar = document.getElementById("main-navbar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("bg-[#0b0b0b]", "shadow-2xl", "py-1");
      navbar.classList.remove("bg-[#0b0b0b]/90", "py-0");
    } else {
      navbar.classList.add("bg-[#0b0b0b]/90");
      navbar.classList.remove("bg-[#0b0b0b]", "shadow-2xl");
    }
  });
}

/**
 * 2. Menu Responsivo Móvil
 */
function initMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIcon = document.getElementById("menu-icon");
  const links = mobileMenu.querySelectorAll("a");

  menuToggle.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.contains("hidden");

    if (isHidden) {
      mobileMenu.classList.remove("hidden");
      // Cambiar a icono de cerrar (X)
      menuIcon.setAttribute("d", "M6 18L18 6M6 6l12 12");
    } else {
      mobileMenu.classList.add("hidden");
      // Revertir a icono de hamburguesa
      menuIcon.setAttribute("d", "M4 6h16M4 12h16M4 18h16");
    }
  });

  // Cerrar menú al dar click en cualquier enlace de navegación interna
  links.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      menuIcon.setAttribute("d", "M4 6h16M4 12h16M4 18h16");
    });
  });
}

/**
 * 3. Validación Profesional del Formulario de Contacto
 */
function initFormValidation() {
  const form = document.getElementById("legal-contact-form");
  const successFeedback = document.getElementById("form-feedback-success");
  const errorFeedback = document.getElementById("form-feedback-error");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Limpiar estados de alertas previos
    successFeedback.classList.add("hidden");
    errorFeedback.classList.add("hidden");

    // Valores de los Inputs
    const name = document.getElementById("client-name").value.trim();
    const phone = document.getElementById("client-phone").value.trim();
    const email = document.getElementById("client-email").value.trim();
    const subject = document.getElementById("case-subject").value;
    const message = document.getElementById("client-message").value.trim();

    // Validaciones rigurosas preliminares
    if (!name || !phone || !email || !subject || !message) {
      errorFeedback.classList.remove("hidden");
      return;
    }

    if (!validateEmailStyle(email)) {
      errorFeedback.innerText =
        "La estructura del correo electrónico no es válida.";
      errorFeedback.classList.remove("hidden");
      return;
    }

    // Simulación de respuesta exitosa de API / Backend futuro
    // Aquí puedes enlazar: emailjs.sendForm(...) o fetch('/api/contacto', {...})
    successFeedback.classList.remove("hidden");
    form.reset();
  });
}

/**
 * Validador Auxiliar de Expresión Regular para Email
 */
function validateEmailStyle(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
