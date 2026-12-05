
document.addEventListener("DOMContentLoaded", () => {
  // Automatically update the copyright year.
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Keep the visual attractive if the external image fails to load.
  const artworkImage = document.querySelector(".artwork-card img");

  if (artworkImage) {
    artworkImage.addEventListener("error", () => {
      artworkImage.style.display = "none";
      artworkImage.parentElement.style.background =
        "linear-gradient(135deg, #ffc9e7, #c9b8ff, #b4f0f5)";
    });
  }

  // Smoothly navigate to homepage sections.
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start"
      });
    });
  });
});
