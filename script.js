// Gradient text animatsiyasi
const gradientText = document.querySelector(".gradient-text");
let colors = [
  "linear-gradient(90deg, #ff0057, #ff7b00, #ffee00, #00ff88, #00cfff, #a200ff)",
  "linear-gradient(90deg, #00f260, #0575e6)",
  "linear-gradient(90deg, #ff9966, #ff5e62)",
  "linear-gradient(90deg, #f7971e, #ffd200)"
];
let index = 0;

setInterval(() => {
  gradientText.style.background = colors[index];
  gradientText.style.webkitBackgroundClip = "text";
  gradientText.style.webkitTextFillColor = "transparent";
  index = (index + 1) % colors.length;
}, 3000); // har 3 sekundda rang o‘zgaradi

// Card ustiga bosilganda animatsiya
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("active");
  });
});
