import { hotSpots, handleItemUseOnHotspot } from './world.js';
import { state } from './state.js';

export function setupInput(canvas) {
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check choice pill clicks (y between 570 and 600)
    if (state.choices && state.choices.length > 0 && !state.gameEnded && y >= 570 && y <= 600) {
      if (x >= 50 && x <= 625) {
        state.dialogue = state.choices[0].response;
        state.choices = null;
      } else if (x >= 645 && x <= 1220) {
        state.dialogue = state.choices[1].response;
        state.choices = null;
      }
      return;
    }

    // Check inventory bar clicks (y between 620 and 700)
    if (y >= 620 && y <= 700) {
      const itemWidth = 80;
      const startX = 400;
      state.inventory.forEach((item, index) => {
        const itemX = startX + index * 100;
        if (x >= itemX && x <= itemX + itemWidth) {
          state.selectedItem = state.selectedItem === item ? null : item;
        }
      });
      return;
    }

    // Check hotspots in current scene
    const currentHotSpots = hotSpots[state.scene] || [];
    for (const spot of currentHotSpots) {
      if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) {
        if (state.selectedItem) {
          handleItemUseOnHotspot(state.selectedItem, spot);
        } else {
          spot.action();
        }
        return;
      }
    }
  });

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    let hovered = false;
    if (state.choices && state.choices.length > 0 && !state.gameEnded && y >= 570 && y <= 600 && ((x >= 50 && x <= 625) || (x >= 645 && x <= 1220))) {
      hovered = true;
    } else if (y >= 620 && y <= 700) {
      hovered = true;
    } else {
      const currentHotSpots = hotSpots[state.scene] || [];
      for (const spot of currentHotSpots) {
        if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) {
          hovered = true;
          break;
        }
      }
    }
    canvas.style.cursor = hovered ? 'pointer' : 'crosshair';
  });
}
