
/* =====================================================
   AI DIGITAL MART — LIVE WHATSAPP ORDERING
   Apps • Games • Subscriptions
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const WHATSAPP_NUMBER = "923238921676";

  // Create a WhatsApp link with a pre-filled message
  function makeWhatsAppLink(message) {
    return (
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message)
    );
  }

  // Read the displayed price from a product card
  function getPrice(card) {
    const appPrice = card.querySelector(".sale-row strong");

    if (appPrice) {
      return appPrice.textContent.trim();
    }

    const subscriptionPrice = card.querySelector(".price-pair strong");

    if (subscriptionPrice) {
      return subscriptionPrice.textContent
        .replace(/\s+/g, "")
        .trim();
    }

    return "";
  }

  // AI app ordering buttons
  document.querySelectorAll(".product-card").forEach(function (card) {
    const button = card.querySelector(".product-button");
    const title = card.querySelector("h3");

    if (!button || !title) return;

    const name = title.textContent.trim();
    const price = getPrice(card);

    const message = [
      "Assalam-o-Alaikum! I am interested in ordering an AI app from AI Digital Mart.",
      "",
      "Product: " + name,
      "Displayed price: " + (price ? price + " USD" : "Please confirm"),
      "",
      "Please share the features, delivery details, and any extra API or hosting costs before I confirm my order."
    ].join("\n");

    button.href = makeWhatsAppLink(message);
    button.target = "_blank";
    button.rel = "noopener noreferrer";
  });

  // Game enquiry buttons
  document.querySelectorAll(".game-card").forEach(function (card) {
    const button = card.querySelector(".game-button");
    const title = card.querySelector("h3");

    if (!button || !title) return;

    const name = title.textContent.trim();

    const message = [
      "Assalam-o-Alaikum! I am interested in a game project from AI Digital Mart.",
      "",
      "Game project: " + name,
      "Price: Please share a quotation.",
      "",
      "Please confirm the features, platform, delivery time, and total cost."
    ].join("\n");

    button.href = makeWhatsAppLink(message);
    button.target = "_blank";
    button.rel = "noopener noreferrer";
  });

  // Subscription enquiry buttons
  document.querySelectorAll(".subscription-card").forEach(function (card) {
    const button = card.querySelector(".subscription-button");
    const title = card.querySelector("h3");

    if (!button || !title) return;

    const name = title.textContent.trim();
    const price = getPrice(card);

    const message = [
      "Assalam-o-Alaikum! I would like to enquire about an AI subscription listed on AI Digital Mart.",
      "",
      "Plan: " + name,
      "Displayed monthly price: " + (price || "Please confirm"),
      "",
      "Please confirm availability, the exact plan, billing terms, and the authorized delivery method before I make any payment."
    ].join("\n");

    button.href = makeWhatsAppLink(message);
    button.target = "_blank";
    button.rel = "noopener noreferrer";
  });

  // Update the old placeholder text in the order section
  const orderNote = document.querySelector(".order-note");

  if (orderNote) {
    orderNote.textContent =
      "For orders and enquiries, use any app, game, or subscription button above to contact us on WhatsApp. Final price, features, extra costs, and delivery terms will be confirmed before payment.";
  }

  // Add a direct WhatsApp contact button to the order section
  const orderSection = document.querySelector("#order");

  if (orderSection && !orderSection.querySelector(".whatsapp-contact-button")) {
    const contactButton = document.createElement("a");

    contactButton.className =
      "primary-button whatsapp-contact-button";

    contactButton.textContent = "Chat on WhatsApp ↗";

    contactButton.href = makeWhatsAppLink(
      "Assalam-o-Alaikum! I would like to enquire about AI apps and games from AI Digital Mart. Please share the available options and details."
    );

    contactButton.target = "_blank";
    contactButton.rel = "noopener noreferrer";
    contactButton.style.display = "inline-flex";
    contactButton.style.alignItems = "center";
    contactButton.style.justifyContent = "center";
    contactButton.style.margin = "12px 8px 0";

    orderSection.appendChild(contactButton);
  }

  // Footer year
  const footerYear = document.querySelector("#year");

  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  console.log("AI Digital Mart WhatsApp ordering is ready.");
});
