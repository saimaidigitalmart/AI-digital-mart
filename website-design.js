
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "923238921676";

  function whatsappLink(message) {
    return (
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message)
    );
  }

  // Connect all package Order Now buttons
  document.querySelectorAll(".order-button").forEach((button) => {
    const packageName = button.dataset.package || "Website Design";
    const price = button.dataset.price || "Custom Quote";

    button.href = whatsappLink(
      "Hello AI Digital Mart!\n\n" +
      "I want to order the following website package:\n" +
      "Package: " + packageName + "\n" +
      "Price: " + price + "\n\n" +
      "Please share the next steps and delivery details."
    );

    button.target = "_blank";
    button.rel = "noopener noreferrer";
  });

  // Floating WhatsApp button
  const whatsappFloat = document.getElementById("whatsappFloat");

  if (whatsappFloat) {
    whatsappFloat.href = whatsappLink(
      "Hello AI Digital Mart! I would like to discuss a website project."
    );

    whatsappFloat.target = "_blank";
    whatsappFloat.rel = "noopener noreferrer";
  }

  // Custom quote button
  const customQuote = document.getElementById("customQuote");

  if (customQuote) {
    customQuote.href = whatsappLink(
      "Hello AI Digital Mart! I would like a custom quote for a website project."
    );

    customQuote.target = "_blank";
    customQuote.rel = "noopener noreferrer";
  }
});
