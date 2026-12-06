import { CONFIG } from './config.js';
import { hotSpots } from './world.js';
import { state } from './state.js';

export function render(ctx) {
  ctx.clearRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

  if (state.gameEnded) {
    drawWinScreen(ctx);
    drawUI(ctx);
    return;
  }

  // 1. Background & Environment
  drawBackground(ctx);

  // 2. Scene specific graphics
  if (state.scene === CONFIG.SCENES.GATE) {
    drawGateScene(ctx);
  } else if (state.scene === CONFIG.SCENES.WARUNG) {
    drawWarungScene(ctx);
  } else if (state.scene === CONFIG.SCENES.PONDOK) {
    drawPondokScene(ctx);
  } else if (state.scene === CONFIG.SCENES.TOWER) {
    drawTowerScene(ctx);
  }

  // 3. Protagonist (Rani)
  drawRani(ctx);

  // 4. UI & Inventory Strip & Dialogue Box
  drawUI(ctx);
}

function drawBackground(ctx) {
  const grad = ctx.createLinearGradient(0, 0, 0, CONFIG.HEIGHT);
  grad.addColorStop(0, '#120826');
  grad.addColorStop(0.4, '#4c1d95');
  grad.addColorStop(0.75, '#ea580c');
  grad.addColorStop(1, '#1e1b4b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

  // Stars
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  const stars = [
    [150, 80], [320, 50], [500, 90], [750, 60], [920, 100], [1100, 70],
    [220, 140], [640, 110], [1020, 130], [80, 180], [1200, 160]
  ];
  stars.forEach(([x, y]) => {
    ctx.fillRect(x, y, 2, 2);
  });

  // String lights
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 40);
  ctx.quadraticCurveTo(320, 80, 640, 40);
  ctx.quadraticCurveTo(960, 80, 1280, 40);
  ctx.stroke();

  const bulbColors = ['#f59e0b', '#ec4899', '#38bdf8', '#10b981', '#f59e0b', '#ec4899', '#38bdf8'];
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const x = t * CONFIG.WIDTH;
    const y = 40 + Math.sin(t * Math.PI * 2) * 20 + 10;
    ctx.fillStyle = bulbColors[i % bulbColors.length];
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(245, 158, 11, 0.3)';
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Textured Ground
  ctx.fillStyle = '#0f0c1b';
  ctx.fillRect(0, 520, CONFIG.WIDTH, 200);

  ctx.fillStyle = '#1e1b4b';
  ctx.beginPath();
  ctx.ellipse(CONFIG.WIDTH / 2, 530, 500, 40, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#312e81';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(200, 550);
  ctx.lineTo(1080, 550);
  ctx.stroke();
}

function drawGateScene(ctx) {
  ctx.fillStyle = '#2e1065';
  ctx.beginPath();
  ctx.moveTo(350, 520);
  ctx.lineTo(400, 380);
  ctx.lineTo(450, 520);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(830, 520);
  ctx.lineTo(880, 360);
  ctx.lineTo(930, 520);
  ctx.fill();

  ctx.fillStyle = '#3b2219';
  ctx.fillRect(380, 180, 520, 340);

  ctx.fillStyle = '#090514';
  ctx.beginPath();
  ctx.moveTo(430, 520);
  ctx.lineTo(430, 260);
  ctx.arc(640, 260, 210, Math.PI, 0, false);
  ctx.lineTo(850, 520);
  ctx.fill();

  ctx.strokeStyle = '#5c3a21';
  ctx.lineWidth = 14;
  ctx.stroke();

  ctx.fillStyle = '#4c1d95';
  ctx.fillRect(480, 130, 320, 60);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 3;
  ctx.strokeRect(480, 130, 320, 60);

  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 26px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('✨ PASAR MALAM ✨', 640, 168);

  const lanternLit = state.litLanterns >= 1;
  if (lanternLit) {
    const glow = ctx.createRadialGradient(640, 340, 10, 640, 340, 90);
    glow.addColorStop(0, 'rgba(245, 158, 11, 0.6)');
    glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(640, 340, 90, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = lanternLit ? '#f59e0b' : '#334155';
  ctx.beginPath();
  ctx.arc(640, 340, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fef3c7';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Warung sign
  ctx.fillStyle = '#27272a';
  ctx.fillRect(80, 320, 180, 200);
  ctx.strokeStyle = '#0d9488';
  ctx.lineWidth = 2;
  ctx.strokeRect(80, 320, 180, 200);
  ctx.fillStyle = '#0d9488';
  ctx.font = 'bold 16px system-ui';
  ctx.fillText('☕ Warung Teh', 170, 410);
  ctx.font = '13px system-ui';
  ctx.fillStyle = '#a1a1aa';
  ctx.fillText('Bu Melati', 170, 435);

  // Pondok sign
  ctx.fillStyle = '#27272a';
  ctx.fillRect(1020, 320, 180, 200);
  ctx.strokeStyle = state.pondokUnlocked ? '#38bdf8' : '#71717a';
  ctx.lineWidth = 2;
  ctx.strokeRect(1020, 320, 180, 200);
  ctx.fillStyle = state.pondokUnlocked ? '#38bdf8' : '#a1a1aa';
  ctx.font = 'bold 16px system-ui';
  ctx.fillText('🔑 Pondok Kunci', 1110, 410);
  ctx.font = '13px system-ui';
  ctx.fillText(state.pondokUnlocked ? 'Terbuka' : 'Terkunci 🔒', 1110, 435);

  // Tower link sign
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(560, 105, 160, 35);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(560, 105, 160, 35);
  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 14px system-ui';
  ctx.fillText('🗼 Menara Lentera', 640, 128);
}

function drawWarungScene(ctx) {
  ctx.fillStyle = '#1e1b4b';
  ctx.fillRect(0, 150, CONFIG.WIDTH, 370);

  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#991b1b' : '#fef3c7';
    ctx.fillRect(100 + i * 68, 150, 68, 40);
  }

  ctx.fillStyle = '#451a03';
  ctx.fillRect(250, 420, 780, 100);
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 4;
  ctx.strokeRect(250, 420, 780, 100);

  ctx.fillStyle = '#d97706';
  ctx.fillRect(350, 370, 50, 50);
  ctx.beginPath();
  ctx.arc(375, 360, 15, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 26px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('☕ Warung Teh Bu Melati', CONFIG.WIDTH / 2, 130);

  ctx.fillStyle = '#7c2d12';
  ctx.fillRect(660, 280, 120, 150);
  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(720, 240, 35, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b45309';
  ctx.beginPath();
  ctx.arc(720, 230, 38, Math.PI, 0, false);
  ctx.fill();

  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.fillRect(630, 190, 180, 35);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(630, 190, 180, 35);
  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 15px system-ui';
  ctx.fillText('Bu Melati (Pemilik)', 720, 213);

  ctx.fillStyle = '#27272a';
  ctx.fillRect(60, 540, 180, 50);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.strokeRect(60, 540, 180, 50);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 15px system-ui';
  ctx.fillText('← Kembali ke Gerbang', 150, 572);
}

function drawPondokScene(ctx) {
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 150, CONFIG.WIDTH, 370);

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(250, 200, 780, 200);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  ctx.strokeRect(250, 200, 780, 200);

  ctx.fillStyle = '#f59e0b';
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(320 + i * 140, 250, 20, 35);
    ctx.beginPath();
    ctx.arc(330 + i * 140, 245, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#332211';
  ctx.fillRect(250, 400, 780, 120);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 26px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('🔑 Pondok Tukang Kunci', CONFIG.WIDTH / 2, 130);

  ctx.fillStyle = '#0369a1';
  ctx.fillRect(660, 270, 120, 140);
  ctx.fillStyle = '#bae6fd';
  ctx.beginPath();
  ctx.arc(720, 230, 35, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(690, 200, 60, 15);

  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.fillRect(620, 175, 200, 35);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(620, 175, 200, 35);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 15px system-ui';
  ctx.fillText('Tukang Kunci Ahli', 720, 198);

  ctx.fillStyle = '#27272a';
  ctx.fillRect(60, 540, 180, 50);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.strokeRect(60, 540, 180, 50);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 15px system-ui';
  ctx.fillText('← Kembali ke Gerbang', 150, 572);
}

function drawTowerScene(ctx) {
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 150, CONFIG.WIDTH, 370);

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.moveTo(480, 520);
  ctx.lineTo(640, 160);
  ctx.lineTo(800, 520);
  ctx.fill();
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 4;
  ctx.stroke();

  const towerLit = state.litLanterns === 3;
  if (towerLit || state.gameEnded) {
    const glow = ctx.createRadialGradient(640, 240, 15, 640, 240, 140);
    glow.addColorStop(0, 'rgba(245, 158, 11, 0.8)');
    glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(640, 240, 140, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = towerLit ? '#f59e0b' : '#475569';
  ctx.beginPath();
  ctx.arc(640, 240, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 26px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('🗼 Menara Lentera Tertinggi', CONFIG.WIDTH / 2, 130);

  ctx.fillStyle = '#27272a';
  ctx.fillRect(60, 540, 180, 50);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.strokeRect(60, 540, 180, 50);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 15px system-ui';
  ctx.fillText('← Kembali ke Gerbang', 150, 572);
}

function drawRani(ctx) {
  if (state.gameEnded) return;
  const rx = 280;
  const ry = 520;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
  ctx.beginPath();
  ctx.ellipse(rx, ry, 45, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#db2777';
  ctx.beginPath();
  ctx.moveTo(rx - 30, ry - 140);
  ctx.lineTo(rx + 30, ry - 140);
  ctx.lineTo(rx + 50, ry);
  ctx.lineTo(rx - 50, ry);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(rx - 28, ry - 80, 56, 12);

  ctx.fillStyle = '#be185d';
  ctx.fillRect(rx - 25, ry - 140, 50, 65);

  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(rx, ry - 170, 26, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#831843';
  ctx.beginPath();
  ctx.arc(rx, ry - 178, 28, Math.PI, 0, false);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(rx + 12, ry - 192, 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#be185d';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(rx + 20, ry - 120);
  ctx.lineTo(rx + 60, ry - 100);
  ctx.stroke();

  const lanternX = rx + 65;
  const lanternY = ry - 95;

  const glow = ctx.createRadialGradient(lanternX, lanternY, 5, lanternX, lanternY, 70);
  glow.addColorStop(0, 'rgba(250, 204, 21, 0.7)');
  glow.addColorStop(1, 'rgba(250, 204, 21, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(lanternX, lanternY, 70, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(lanternX, lanternY, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawWinScreen(ctx) {
  const grad = ctx.createRadialGradient(CONFIG.WIDTH / 2, CONFIG.HEIGHT / 2, 50, CONFIG.WIDTH / 2, CONFIG.HEIGHT / 2, 700);
  grad.addColorStop(0, 'rgba(245, 158, 11, 0.45)');
  grad.addColorStop(0.5, 'rgba(124, 58, 237, 0.6)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0.95)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

  ctx.fillStyle = '#3b2219';
  ctx.fillRect(340, 120, 600, 440);

  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(200, 140, 140, 400);
  ctx.fillRect(940, 140, 140, 400);

  const innerGlow = ctx.createRadialGradient(640, 340, 20, 640, 340, 250);
  innerGlow.addColorStop(0, 'rgba(254, 243, 199, 0.9)');
  innerGlow.addColorStop(0.6, 'rgba(245, 158, 11, 0.7)');
  innerGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = innerGlow;
  ctx.beginPath();
  ctx.arc(640, 340, 250, 0, Math.PI * 2);
  ctx.fill();

  const lanternPositions = [
    { x: 500, y: 220 },
    { x: 640, y: 160 },
    { x: 780, y: 220 }
  ];
  lanternPositions.forEach(pos => {
    const lGlow = ctx.createRadialGradient(pos.x, pos.y, 5, pos.x, pos.y, 80);
    lGlow.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
    lGlow.addColorStop(0.3, 'rgba(245, 158, 11, 0.8)');
    lGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = lGlow;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 80, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.stroke();
  });

  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.fillRect(190, 280, 900, 220);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 4;
  ctx.strokeRect(190, 280, 900, 220);

  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 44px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('✨ PASAR MALAM BERJAYA! ✨', CONFIG.WIDTH / 2, 350);

  ctx.fillStyle = '#f3f4f6';
  ctx.font = '22px system-ui';
  ctx.fillText('Semua lentera menyala. Gerbang terbuka lebar menyambut warga.', CONFIG.WIDTH / 2, 410);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'italic 18px system-ui';
  ctx.fillText('Malam keaktifan dan kegembiraan resmi dimulai.', CONFIG.WIDTH / 2, 455);
}

function drawUI(ctx) {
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
