import { state } from './state.js';

export function checkStagingParams() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (shot) {
    state.applyShot(shot);
  }
}
