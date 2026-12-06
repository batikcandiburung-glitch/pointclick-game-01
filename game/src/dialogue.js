import { CONFIG } from './config.js';
import { state } from './state.js';

export function getDialogueForAction(scene) {
  if (scene === CONFIG.SCENES.GATE) {
    return "Gerbang Pasar Malam tertutup. Lentera menyala: " + state.litLanterns + "/3.";
  } else if (scene === CONFIG.SCENES.WARUNG) {
    return "Bu Melati tersenyum hangat di balik meja warung tehnya.";
  } else if (scene === CONFIG.SCENES.PONDOK) {
    return "Pondok Tukang Kunci dipenuhi perkakas berkilau.";
  } else if (scene === CONFIG.SCENES.TOWER) {
    return "Menara tertinggi pasar malam, tempat lentera terakhir berada.";
  }
  return "Senja di Pasar Malam.";
}
