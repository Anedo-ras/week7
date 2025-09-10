/* === Part 3: Combining CSS & JS === */

document.getElementById("animateBtn").addEventListener("click", function() {
  const box = document.getElementById("animatedBox");
  box.classList.toggle("move");
});

// Extra animation triggered by JS
document.getElementById("popupBtn").addEventListener("click", function() {
  const popup = document.getElementById("popup");
  popup.classList.toggle("show");
  popup.classList.toggle("hidden");
});
