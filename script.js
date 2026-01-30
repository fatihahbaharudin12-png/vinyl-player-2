const audio = document.getElementById("audio");
const vinyl = document.getElementById("vinyl");
const needle = document.getElementById("needle");

function togglePlay() {
  if (audio.paused) {
    audio.play();
    vinyl.style.animationPlayState = "running";
    needle.style.transform = "rotate(-5deg)";
  } else {
    audio.pause();
    vinyl.style.animationPlayState = "paused";
    needle.style.transform = "rotate(-30deg)";
  }
}