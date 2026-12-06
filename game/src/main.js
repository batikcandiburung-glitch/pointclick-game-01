import { render } from './render.js';
import { setupInput } from './input.js';
import { checkStagingParams } from './shots.js';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  checkStagingParams();
  setupInput(canvas);

  function gameLoop() {
    render(ctx);
    requestAnimationFrame(gameLoop);
  }

  requestAnimationFrame(gameLoop);
});
