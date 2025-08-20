
document.getElementById("showLetter").addEventListener("click", () => {
  document.getElementById("letter").classList.remove("hidden");
  document.getElementById("bgMusic").play();
});

// Generate flower elements
for (let i = 0; i < 30; i++) {
  let flower = document.createElement("div");
  flower.classList.add("flower");
  flower.style.left = Math.random() * 100 + "vw";
  flower.style.animationDelay = Math.random() * 5 + "s";
  document.querySelector(".flower-container").appendChild(flower);
}
