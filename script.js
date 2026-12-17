 document.getElementById("year").textContent = new Date().getFullYear();

// Show or hide the extra introduction when the button is clicked.
const moreButton = document.getElementById("more-button");
const extraInfo = document.getElementById("extra-info");

moreButton.addEventListener("click", function () {
  const isVisible = extraInfo.classList.toggle("visible");
  moreButton.textContent = isVisible ? "Hide fun fact" : "Show a fun fact";
  moreButton.setAttribute("aria-expanded", isVisible);
});
