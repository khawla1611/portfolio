// Navigation mobile
const navToggle = document.getElementById("nav-toggle");
const nav = document.getElementById("nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    navToggle.classList.toggle("open");
  });

  // Fermer le menu après clic sur un lien
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.classList.remove("open");
    });
  });
}

// Année dynamique dans le footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Formulaire de contact (simulation côté client)
const contactForm = document.getElementById("contact-form");
const feedbackEl = document.getElementById("form-feedback");

if (contactForm && feedbackEl) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      feedbackEl.textContent = "Veuillez remplir tous les champs.";
      feedbackEl.classList.remove("success");
      feedbackEl.classList.add("error");
      return;
    }

    // Ici tu peux plus tard intégrer un back-end ou un service (Formspree, etc.)
    feedbackEl.textContent = "Merci pour votre message ! Je reviendrai vers vous rapidement.";
    feedbackEl.classList.remove("error");
    feedbackEl.classList.add("success");

    contactForm.reset();
  });
}


