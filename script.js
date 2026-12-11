// =========================================================
// POL CASIÑOL — PORTFOLIO
// Menú móvil, scroll-reveal, barras de skills y timeline táctil
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

  // ---------- Año automático en el footer ----------
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Selector de idioma del CV ----------
  const cvDialog = document.getElementById("cvLanguageDialog");

  if (cvDialog instanceof HTMLDialogElement) {
    document.querySelectorAll(".js-open-cv-picker").forEach(button => {
      button.addEventListener("click", () => cvDialog.showModal());
    });

    cvDialog.querySelectorAll("[data-close-cv-picker]").forEach(button => {
      button.addEventListener("click", () => cvDialog.close());
    });

    cvDialog.querySelectorAll(".cv-dialog__option").forEach(link => {
      link.addEventListener("click", () => cvDialog.close());
    });

    cvDialog.addEventListener("click", event => {
      if (event.target === cvDialog) cvDialog.close();
    });
  }

  // ---------- Menú móvil (hamburguesa) ----------
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");

  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      burger.classList.toggle("is-open", isOpen);
      burger.setAttribute("aria-expanded", String(isOpen));
    });

    // Cierra el menú al pulsar un enlace
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        burger.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- Marca las secciones para el reveal en scroll ----------
  const revealTargets = document.querySelectorAll(
    ".section__head, .t-row, .exp-card, .fortaleza-card, .proyecto-card, " +
    ".idiomas, .aficiones, .skills__learning, .debil, .sobre-mi__text"
  );
  revealTargets.forEach(el => el.classList.add("reveal"));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });

  revealTargets.forEach(el => revealObserver.observe(el));

  // ---------- Resalta el enlace de navegación activo según el scroll ----------
  const sections = document.querySelectorAll("main > section[id]");
  const navAnchors = document.querySelectorAll(".nav__links a");

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute("href") === `#${id}` ? "var(--text)" : "";
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(section => navObserver.observe(section));

});