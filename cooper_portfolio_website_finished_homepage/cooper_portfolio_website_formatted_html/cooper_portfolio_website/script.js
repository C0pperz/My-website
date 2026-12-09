const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (toggle && navLinks) {
  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

// The form is intentionally not connected to a service yet.
// Configure a Formspree endpoint in index.html before publishing.
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    if (contactForm.getAttribute("action") === "#") {
      event.preventDefault();
      const note = document.querySelector("#form-note");
      note.textContent = "This form is a design placeholder. Connect a form service before publishing so messages can reach you.";
      note.classList.add("form-warning");
    }
  });
}
