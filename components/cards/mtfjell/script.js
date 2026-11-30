/*
 * Quick view (Kacper)
 * One shared <dialog> for all cards. A click on "View product" copies the image,
 * category, title, price and description from that card into the dialog and opens it.
 * showModal() already gives us the ::backdrop, Esc to close, focus moved into the
 * dialog and the page behind it made inert. This script adds: filling the content,
 * closing on a backdrop click and moving focus back to the button that opened it.
 */

const quickview = document.querySelector(".quickview");
const quickviewImage = quickview.querySelector(".quickview__image");
const quickviewCategory = quickview.querySelector(".quickview__category");
const quickviewTitle = quickview.querySelector(".quickview__title");
const quickviewPrice = quickview.querySelector(".quickview__price");
const quickviewDescription = quickview.querySelector(".quickview__description");

const quickviewButtons = document.querySelectorAll("[data-quickview]");

let lastButton = null;

quickviewButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // The card that this button belongs to
    const card = button.closest(".card-container");
    const cardImage = card.querySelector(".card-image");

    quickviewImage.src = cardImage.src;
    quickviewImage.alt = cardImage.alt;
    quickviewCategory.textContent = card.querySelector(".card-category").textContent;
    quickviewTitle.textContent = card.querySelector(".card-title").textContent;
    quickviewPrice.textContent = card.querySelector(".card-price").textContent;
    quickviewDescription.textContent = card.querySelector(".card-description").textContent.trim();

    lastButton = button;
    quickview.showModal();
  });
});

// A click on the dialog element itself (not on its content) is a click on the backdrop,
// because .quickview__inner covers the whole dialog.
quickview.addEventListener("click", function (event) {
  if (event.target === quickview) {
    quickview.close();
  }
});

// Runs after every close: the buttons (form method="dialog"), Esc and the backdrop.
quickview.addEventListener("close", function () {
  if (lastButton) {
    lastButton.focus();
  }
});
