// Codex extracted the existing teleconverter function for the lens page and rounded the displayed focal length.
const zoomButtons = document.querySelectorAll("[data-zoom]");
const moonPhoto = document.querySelector("#moon-photo");
const zoomReadout = document.querySelector("#zoom-readout");

function previewTeleconverter(event) {
  const button = event.currentTarget;
  const zoom = Number(button.dataset.zoom);

  // Change a CSS property: enlarge the photo inside its frame.
  moonPhoto.style.transform = "scale(" + zoom + ")";

  // Update page content: describe the lens combination.
  const focalLength = Math.round(400 * zoom);
  const fNumber = zoom === 1.4 ? "4" : (2.8 * zoom).toFixed(1);
  const stopsLost = Math.round(Math.log2(zoom * zoom));
  let message = "Canon RF400mm alone: 400mm at f/2.8.";
  if (zoom > 1) {
    message = "With a " + zoom + "× extender: " + focalLength + "mm at about f/" +
      fNumber + ", losing " + stopsLost + (stopsLost === 1 ? " stop" : " stops") + " of light.";
  }
  zoomReadout.textContent = message;

  zoomButtons.forEach(function (b) {
    b.setAttribute("aria-pressed", b === button ? "true" : "false");
  });
}

if (moonPhoto && zoomReadout) {
  zoomButtons.forEach(function (button) {
    button.addEventListener("click", previewTeleconverter);
  });
}

