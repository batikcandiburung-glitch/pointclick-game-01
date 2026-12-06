import { CONFIG } from './config.js';
import { hotSpots } from './world.js';
import { state } from './state.js';

export function render(ctx) {
  ctx.clearRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

  // 1. Background gradient (Dusk sky)
  const grad = ctx.createLinearGradient(0, 0, 0, CONFIG.HEIGHT);
  grad.addColorStop(0, CONFIG.COLORS.skyTop);
  grad.addColorStop(0.6, CONFIG.COLORS.skyBottom);
  grad.addColorStop(1, CONFIG.COLORS.ground);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

  // Draw scene specific graphics
  drawSceneContent(ctx);

  // Draw Hotspots (debug / interactive outlines)
  drawHotspots(ctx);

  // Draw Protagonist (Rani silhouette)
  drawRani(ctx);

  // Draw UI & Inventory Strip & Dialogue Box
  drawUI(ctx);
}

function drawSceneContent(ctx) {
  if (state.scene === CONFIG.SCENES.GATE) {
    // Ground
    ctx.fillStyle = '#0a0814';
    ctx.fillRect(0, 500, CONFIG.WIDTH, 220);

    // Gate structure
    ctx.fillStyle = CONFIG.COLORS.wood;
    ctx.fillRect(400, 150, 480, 350);
    ctx.fillStyle = CONFIG.COLORS.woodLight;
    ctx.fillRect(430, 180, 190, 290);
    ctx.fillRect(660, 180, 190, 290);

    // Gate banner: "PASAR MALAM"
    ctx.fillStyle = CONFIG.COLORS.gold;
    ctx.font = 'bold 28px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('PASAR MALAM', CONFIG.WIDTH / 2, 120);

    // Lanterns indicator on gate
    ctx.fillStyle = state.litLanterns >= 1 ? CONFIG.COLORS.gold : '#555';
    ctx.beginPath();
    ctx.arc(640, 400, 25, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Side doors/paths
    ctx.fillStyle = '#2d1b4e';
    ctx.fillRect(80, 300, 160, 260);
    ctx.fillStyle = CONFIG.COLORS.teal;
    ctx.font = '16px system-ui';
    ctx.fillText('Warung Teh', 160, 430);

    ctx.fillStyle = '#2d1b4e';
    ctx.fillRect(1040, 300, 160, 260);
    ctx.fillStyle = CONFIG.COLORS.teal;
    ctx.fillText('Pondok Kunci', 1120, 430);

    // Tower link
    ctx.fillStyle = CONFIG.COLORS.teal;
    ctx.fillText('↑ Menara Lentera', CONFIG.WIDTH / 2, 200);

  } else if (state.scene === CONFIG.SCENES.WARUNG) {
    ctx.fillStyle = '#17122b';
    ctx.fillRect(0, 450, CONFIG.WIDTH, 270);

    // Tea stall counter
    ctx.fillStyle = CONFIG.COLORS.wood;
    ctx.fillRect(400, 400, 480, 150);
    ctx.fillStyle = CONFIG.COLORS.gold;
    ctx.font = 'bold 24px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Warung Teh Bu Melati', CONFIG.WIDTH / 2, 360);

    // Bu Melati (NPC silhouette/shape)
    ctx.fillStyle = '#c084fc';
    ctx.beginPath();
    ctx.arc(640, 280, 45, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7e22ce';
    ctx.fillRect(590, 325, 100, 100);

  } else if (state.scene === CONFIG.SCENES.PONDOK) {
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 450, CONFIG.WIDTH, 270);

    ctx.fillStyle = CONFIG.COLORS.wood;
    ctx.fillRect(400, 350, 480, 200);
    ctx.fillStyle = CONFIG.COLORS.gold;
    ctx.font = 'bold 24px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Pondok Tukang Kunci', CONFIG.WIDTH / 2, 310);

    // Locksmith NPC
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(640, 280, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0369a1';
    ctx.fillRect(600, 320, 80, 100);

  } else if (state.scene === CONFIG.SCENES.TOWER) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 450, CONFIG.WIDTH, 270);

    // Tower peak
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.moveTo(540, 450);
    ctx.lineTo(640, 180);
    ctx.lineTo(740, 450);
    ctx.fill();

    // Tower Lantern
    ctx.fillStyle = state.litLanterns === 3 ? CONFIG.COLORS.gold : '#475569';
    ctx.beginPath();
    ctx.arc(640, 260, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = CONFIG.COLORS.gold;
    ctx.font = 'bold 24px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Menara Lentera Tertinggi', CONFIG.WIDTH / 2, 130);
  }

  // Win screen overlay if game ended
  if (state.gameEnded) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
    ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);
    ctx.fillStyle = CONFIG.COLORS.gold;
    ctx.font = 'bold 48px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('PASAR MALAM BERJAYA!', CONFIG.WIDTH / 2, 300);
    ctx.fillStyle = CONFIG.COLORS.text;
    ctx.font = '24px system-ui';
    ctx.fillText('Semua lentera menyala. Gerbang terbuka untuk semua warga.', CONFIG.WIDTH / 2, 370);
  }
}

function drawHotspots(ctx) {
  const current = hotSpots[state.scene] || [];
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
  ctx.lineWidth = 2;
  current.forEach(spot => {
    ctx.strokeRect(spot.x, spot.y, spot.w, spot.h);
  });
}

function drawRani(ctx) {
  if (state.gameEnded) return;
  // Rani (protagonist silhouette with glowing lantern)
  const rx = 320;
  const ry = 480;

  // Body
  ctx.fillStyle = '#ec4899';
  ctx.beginPath();
  ctx.arc(rx, ry - 40, 25, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#be185d';
  ctx.fillRect(rx - 20, ry - 15, 40, 90);

  // Lantern in hand
  ctx.fillStyle = CONFIG.COLORS.gold;
  ctx.beginPath();
  ctx.arc(rx + 35, ry + 20, 12, 0, Math.PI * 2);
  ctx.fill();
}

function drawUI(ctx) {
  // Dialogue Box
  ctx.fillStyle = CONFIG.COLORS.uiBg;
  ctx.strokeStyle = CONFIG.COLORS.uiBorder;
  ctx.lineWidth = 3;
  ctx.fillRect(50, 20, CONFIG.WIDTH - 100, 70);
  ctx.strokeRect(50, 20, CONFIG.WIDTH - 100, 70);

  ctx.fillStyle = CONFIG.COLORS.text;
  ctx.font = '18px system-ui';
  ctx.textAlign = 'left';
  ctx.fillText(state.dialogue, 75, 50);
  ctx.fillStyle = CONFIG.COLORS.gold;
  ctx.font = '14px system-ui';
  ctx.fillText(state.objective, 75, 75);

  // Inventory Strip
  ctx.fillStyle = CONFIG.COLORS.uiBg;
  ctx.fillRect(350, 610, 580, 80);
  ctx.strokeRect(350, 610, 580, 80);

  ctx.fillStyle = CONFIG.COLORS.text;
  ctx.font = '14px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('INVENTARIS', 640, 630);

  const startX = 400;
  state.inventory.forEach((item, index) => {
    const ix = startX + index * 100;
    const iy = 640;
    const isSelected = state.selectedItem === item;

    ctx.fillStyle = isSelected ? '#0369a1' : '#334155';
    ctx.fillRect(ix, iy, 80, 45);
    ctx.strokeStyle = isSelected ? CONFIG.COLORS.gold : '#64748b';
    ctx.strokeRect(ix, iy, 80, 45);

    ctx.fillStyle = CONFIG.COLORS.text;
    ctx.font = '12px system-ui';
    ctx.fillText(item.toUpperCase(), ix + 40, iy + 26);
  });
}
