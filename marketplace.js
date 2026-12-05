
/* =========================================
   AI DIGITAL MART — MARKETPLACE JAVASCRIPT
   WhatsApp Orders • Mobile Menu • Smooth Scroll
   ========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // BUSINESS WHATSAPP NUMBER
  // Pakistan country code included; digits only.
  const WHATSAPP_NUMBER = "923238921676";

  // Update footer year automatically
  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const menuButton = document.querySelector(".mobile-menu-button");
  const mobileNavigation = document.getElementById("mobile-navigation");

  if (menuButton && mobileNavigation) {
    menuButton.addEventListener("click", () => {
      const isExpanded =
        menuButton.getAttribute("aria-expanded") === "true";

      menuButton.setAttribute("aria-expanded", String(!isExpanded));
      mobileNavigation.hidden = isExpanded;
      menuButton.textContent = isExpanded ? "☰" : "✕";

      menuButton.setAttribute(
        "aria-label",
        isExpanded ? "Open navigation" : "Close navigation"
      );
    });

    // Close mobile menu after selecting a link
    mobileNavigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNavigation.hidden = true;
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-label", "Open navigation");
      });
    });

    // Close menu with Escape
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileNavigation.hidden) {
        mobileNavigation.hidden = true;
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-label", "Open navigation");
      }
    });
  }

  // Smooth scrolling for links pointing to sections on this page
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches ? "auto" : "smooth",
          block: "start"
        });
      }
    });
  });

  // Validate WhatsApp number before setting up orders
  const validWhatsAppNumber = /^\d{8,15}$/.test(WHATSAPP_NUMBER);

  // Create WhatsApp order message
  function openWhatsApp(service, selectedPackage) {
    if (!validWhatsAppNumber) {
      alert("Please check the business WhatsApp number in marketplace.js.");
      return;
    }

    const message = [
      "Hello AI Digital Mart!",
      "",
      "I would like to discuss your services.",
      "Service: " + service,
      "Request: " + selectedPackage,
      "",
      "Please share the available packages, USD pricing,",
      "estimated delivery time, and payment terms."
    ].join("\n");

    const whatsappURL =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  }

  // Set up all Marketplace service buttons
  document.querySelectorAll(".service-order-button").forEach((button) => {
    button.addEventListener("click", () => {
      const service = button.dataset.service || "Digital service";
      const selectedPackage =
        button.dataset.package || "Package consultation";

      openWhatsApp(service, selectedPackage);
    });
  });

  // Website Design page link:
  // This link opens website-design.html directly.
  // No WhatsApp setup is needed for this navigation link.
  document.querySelectorAll('a[href="website-design.html"]').forEach((link) => {
    link.setAttribute("aria-label", "Open Website Design services and packages");
  });
});
