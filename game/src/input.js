import { hotSpots, handleItemUseOnHotspot } from './world.js';
import { state } from './state.js';

export function setupInput(canvas) {
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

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
    if (y >= 620 && y <= 700) {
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
