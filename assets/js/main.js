/* ============================================================
   Small Business Website Starter
   CUSTOMIZE: set your business name and contact details here.
   The quote form uses these to pre-fill an email (or a WhatsApp
   message, if you add a WhatsApp number).
   ============================================================ */
const BUSINESS = {
  name: "Your Business",
  email: "hello@yourbusiness.example", // <-- your real email
  whatsapp: "", // e.g. "2349012500624" (country code + number, digits only)
};

document.documentElement.classList.add("js");

/* ---------- Mobile navigation ---------- */
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // Close the menu after tapping a link
  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- Reveal sections on scroll ---------- */
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

/* ---------- Current year in the footer ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Quote form ----------
   With no backend, the form opens the visitor's email app (or
   WhatsApp) with the message already written. To receive
   submissions directly in your inbox instead, connect a free
   form service such as Formspree — see the README. */
const form = document.getElementById("quote-form");
const formStatus = document.getElementById("form-status");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const service = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = `Quote request: ${service} — ${name}`;
    const body = [
      `Hi ${BUSINESS.name},`,
      "",
      message,
      "",
      `Name: ${name}`,
      `Reply to: ${contact}`,
      `Service: ${service}`,
    ].join("\n");

    if (BUSINESS.whatsapp) {
      const url = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(body)}`;
      window.open(url, "_blank", "noopener");
      if (formStatus) formStatus.textContent = "Opening WhatsApp with your message ready to send…";
    } else {
      const url = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = url;
      if (formStatus) formStatus.textContent = "Opening your email app with the message ready to send…";
    }
  });
}
