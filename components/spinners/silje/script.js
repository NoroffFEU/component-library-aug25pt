// Morph Button functionality

const container = document.querySelector(".morph-button-container");
const button = container.querySelector(".morph-button");
const label = container.querySelector(".morph-button-label");
const loader = container.querySelector(".morph-loader");
const statusMessage = container.querySelector(".morph-status");
let state = "default";

function setState(newState) {
  state = newState;
  button.setAttribute("aria-disabled", newState !== "default");
  container.dataset.state = newState;
  loader.hidden = newState !== "loading";
  if (newState === "loading") {
    statusMessage.textContent = "Loading...";
  } else if (newState === "success") {
    statusMessage.textContent = "Saved!";
    label.textContent = "✓ Saved!";
  } else if (newState === "default") {
    statusMessage.textContent = "";
    label.textContent = "Save pattern";
  }
}

function handleClick() {
  if (state === "default") {
    setState("loading");

    setTimeout(function () {
      setState("success");

      setTimeout(function () {
        setState("default");
      }, 2000);
    }, 2000);
  }
}

button.addEventListener("click", handleClick);
