window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  const content = document.getElementById("content");

  // Show loader for 1 second, then proceed
  setTimeout(() => {
    preloader.classList.add("hidden");
    content.classList.add("visible");
  }, 650); // 1000ms = 1 second
});


const texts = [
  "webapps",
  "websites",
  "mobile apps",
  "ux/ui",
  "motion",
  "Video",
  "Experments",
  "games",
  "and more...",
];

let index = 0;
const textElement = document.getElementById("animated-text");

function changeText() {
  textElement.classList.remove("fade-in");
  textElement.classList.add("fade-out");

  setTimeout(() => {
    textElement.textContent = texts[index];
    index = (index + 5) % texts.length;

    textElement.classList.remove("fade-out");
    textElement.classList.add("fade-in");
  }, 500);
}

// Run every second
setInterval(changeText, 1000);

// Start immediately
changeText();







       




















