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

quickview.addEventListener("click", function (event) {
  if (event.target === quickview) {
    quickview.close();
  }
});

quickview.addEventListener("close", function () {
  if (lastButton) {
    lastButton.focus();
  }
});
