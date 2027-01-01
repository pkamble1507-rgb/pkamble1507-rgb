"use strict";

const sections = ["home", "about", "certificates", "projects", "contact"];
const statusMessage = document.querySelector("#section-status");

async function loadSections() {
  try {
    const loadedSections = await Promise.all(
      sections.map(async (sectionName) => {
        const response = await fetch(`sections/${sectionName}/index.html`);
        if (!response.ok) {
          throw new Error(`Could not load the ${sectionName} section (${response.status}).`);
        }
        return [sectionName, await response.text()];
      })
    );

    for (const [sectionName, markup] of loadedSections) {
      const mount = document.querySelector(`[data-section="${sectionName}"]`);
      if (!mount) {
        throw new Error(`The ${sectionName} section has no matching mount point.`);
      }
      mount.innerHTML = markup;
    }

    statusMessage.hidden = true;
    initializeNavigation();
    initializeRevealAnimations();
    initializeContactForm();
  } catch (error) {
    statusMessage.textContent = "Some portfolio sections could not be loaded. Run this site with a local web server and refresh the page.";
    statusMessage.classList.add("section-status-error");
    console.error("Portfolio section loading failed:", error);
  }
}

function initializeNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector("#nav-links");

  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("is-open");
  }

  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isExpanded));
    toggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("is-open", !isExpanded);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

function initializeRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          activeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((element) => observer.observe(element));
}

function initializeContactForm() {
  const form = document.querySelector("#contact-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const subject = `Portfolio message from ${formData.get("name")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      "",
      formData.get("message")
    ].join("\n");

    window.location.href = `mailto:pkamble1507@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

loadSections();
