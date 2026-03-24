import { initUI } from './ui.js';
import { initAudio } from './audio.js';
import { initGame } from './game.js';
import { DIFFICULTIES, BASE_WIDTH, BASE_HEIGHT } from './config.js';

async function main() {
  const ui = initUI();
  const audio = initAudio();
  const game = initGame();

  // Initialize game
  game.start();

  // Attach UI event listeners
  ui.sizeNormalBtn.addEventListener("click", () => {
    // set mode to normal
  });
  ui.sizeResponsiveBtn.addEventListener("click", () => {
    // set mode to responsive
  });
  // other UI event bindings...

  // Resize canvas
  window.addEventListener("resize", () => {
    // resize logic
  });
}

main();