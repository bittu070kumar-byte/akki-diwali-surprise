const openButton = document.getElementById("openSurprise");
const intro = document.getElementById("intro");
const surprise = document.getElementById("surprise");

const song = document.getElementById("song");
const musicToggle = document.getElementById("musicToggle");
const musicStatus = document.getElementById("musicStatus");

let musicStarted = false;

async function startMusic() {
  try {
    song.volume = 0.65;
    await song.play();

    musicStarted = true;
    musicToggle.textContent = "Pause song ♡";
    musicStatus.textContent = "Now playing: Heather — Conan Gray";
  } catch (error) {
    musicStarted = false;
    musicToggle.textContent = "Play song ♡";
    musicStatus.textContent =
      "Couldn't start the song. Please check that heather.mp3 is uploaded.";
    console.error("Audio playback error:", error);
  }
}

openButton.addEventListener("click", async () => {
  intro.classList.add("hidden");
  surprise.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  // Start the song directly from the user's button click.
  await startMusic();
});

musicToggle.addEventListener("click", async () => {
  if (song.paused) {
    await startMusic();
  } else {
    song.pause();
    musicToggle.textContent = "Continue listening ♡";
    musicStatus.textContent = "Paused. Pick up where you left off.";
  }
});

song.addEventListener("ended", () => {
  musicToggle.textContent = "Listen again ♡";
  musicStatus.textContent = "Finished? You can listen again.";
});

song.addEventListener("error", () => {
  musicStatus.textContent =
    "Audio file not found. Check that heather.mp3 is in the website's root folder.";
  musicToggle.textContent = "Song unavailable";
});

song.addEventListener("play", () => {
  musicStarted = true;
});

song.addEventListener("pause", () => {
  musicStarted = false;
});
