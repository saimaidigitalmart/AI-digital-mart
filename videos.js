
/* =====================================================
   AI DIGITAL MART — VIDEOS PAGE
   WhatsApp Orders • Video Details • Animations
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // Tumhara WhatsApp number — international format
  const WHATSAPP_NUMBER = "923238921676";

  // WhatsApp order message
  function sendVideoOrder(form) {
    if (!form.reportValidity()) return;

    const customerName =
      form.querySelector('[name="customerName"]').value.trim();

    const videoCategory =
      form.querySelector('[name="videoCategory"]').value;

    const videoDuration =
      form.querySelector('[name="videoDuration"]').value;

    const videoIdea =
      form.querySelector('[name="videoIdea"]').value.trim();

    const message = [
      "Assalam-o-Alaikum AI Digital Mart!",
      "",
      "I want to place a video order.",
      "",
      "Customer Name: " + customerName,
      "Video Category: " + videoCategory,
      "Video Package: " + videoDuration,
      "Project Idea: " + (videoIdea || "Not provided"),
      "",
      "Please confirm availability, final price and delivery time."
    ].join("\n");

    const whatsappURL =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);

    // Open WhatsApp with the order details
    window.open(whatsappURL, "_blank");

    const formMessage = document.getElementById("formMessage");

    if (formMessage) {
      formMessage.textContent =
        "Your order message is ready in WhatsApp. Press Send there to submit your request.";
      formMessage.setAttribute("role", "status");
    }
  }

  // Order form
  const orderForm = document.getElementById("videoOrderForm");

  if (orderForm) {
    orderForm.addEventListener("submit", (event) => {
      event.preventDefault();
      sendVideoOrder(orderForm);
    });
  }

  // Pricing buttons select the relevant video duration
  document.querySelectorAll(".price-button").forEach((button) => {
    button.addEventListener("click", () => {
      const label = button.textContent;
      const durationField = document.getElementById("videoDuration");

      if (durationField) {
        if (label.includes("8 Seconds")) {
          durationField.value = "8 seconds - $2";
        } else if (label.includes("16 Seconds")) {
          durationField.value = "16 seconds - $4";
        } else if (label.includes("40 Seconds")) {
          durationField.value = "40 seconds - $6";
        } else if (label.includes("60 Seconds")) {
          durationField.value = "60 seconds - $10";
        }
      }
    });
  });

  // Optional quick-order buttons
  document.querySelectorAll("[data-video-order]").forEach((button) => {
    button.addEventListener("click", () => {
      const categoryField = document.getElementById("videoCategory");
      const orderSection = document.getElementById("order");

      if (categoryField) {
        const requestedCategory = button.dataset.videoOrder;

        const matchingOption = Array.from(categoryField.options).find(
          (option) =>
            option.value === requestedCategory ||
            option.textContent.trim() === requestedCategory
        );

        if (matchingOption) {
          categoryField.value = matchingOption.value;
        }
      }

      if (orderSection) {
        orderSection.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Scroll reveal animations
  const revealItems = document.querySelectorAll(
    ".category-card, .showcase-card, .price-card"
  );

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((item) => {
      item.classList.add("reveal-ready");
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach((item) => {
      item.classList.add("revealed");
    });
  }

  // Footer year, if the element exists
  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  console.log("AI Digital Mart Videos page is ready.");
});
