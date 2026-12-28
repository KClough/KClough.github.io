// "Show depth" flips a stereo figure between its left and right eye, which gives a sense of depth without 3D glasses.
for (const figure of document.querySelectorAll(".stereo")) {
  const button = figure.querySelector("button");
  button.hidden = false;
  button.addEventListener("click", () => {
    const on = figure.classList.toggle("flipping");
    button.textContent = on ? "Stop" : "Show depth";
  });
}
