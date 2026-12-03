
const revealButton = document.getElementById("revealButton");
const intro = document.getElementById("intro");
const surprise = document.getElementById("surprise");
const listenButton = document.getElementById("listenButton");
const spotifyPlayer = document.getElementById("spotifyPlayer");

// Reveal the gift
revealButton.addEventListener("click", () => {
  intro.classList.add("hidden");
  surprise.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Show Spotify only after the user taps to listen
listenButton.addEventListener("click", () => {
  spotifyPlayer.classList.remove("hidden");
  listenButton.textContent = "Enjoy the song ♡";
  listenButton.disabled = true;
  listenButton.style.opacity = "0.7";
});

// Gentle falling snow
const snowContainer = document.querySelector(".snow");
const snowSymbols = ["✦", "❄", "·", "✧"];

for (let i = 0; i < 32; i++) {
  const flake = document.createElement("span");

  flake.className = "snowflake";
  flake.textContent = snowSymbols[
    Math.floor(Math.random() * snowSymbols.length)
  ];

  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${8 + Math.random() * 12}px`;
  flake.style.opacity = `${0.25 + Math.random() * 0.55}`;
  flake.style.animationDuration = `${9 + Math.random() * 14}s`;
  flake.style.animationDelay = `${Math.random() * -20}s`;

  snowContainer.appendChild(flake);
}
