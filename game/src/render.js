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

  if (state.scene === CONFIG.SCENES.GATE) {
    ctx.fillStyle = 'rgba(15, 11, 30, 0.9)';
    ctx.fillRect(590, 285, 220, 30);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(590, 285, 220, 30);

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(610, 300, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('💡 NYALAKAN · Lentera Gerbang', 700, 305);
  }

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
  // Distant market silhouettes behind the arch
  ctx.fillStyle = '#17112c';
  ctx.beginPath();
  ctx.moveTo(420, 320);
  ctx.lineTo(460, 260);
  ctx.lineTo(500, 320);
  ctx.lineTo(550, 250);
  ctx.lineTo(600, 320);
  ctx.lineTo(680, 240);
  ctx.lineTo(760, 320);
  ctx.lineTo(820, 260);
  ctx.lineTo(860, 320);
  ctx.closePath();
  ctx.fill();

  // Extra upper string lights
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(80, 115);
  ctx.quadraticCurveTo(360, 150, 640, 115);
  ctx.quadraticCurveTo(920, 150, 1200, 115);
  ctx.stroke();

  for (let i = 0; i < 8; i++) {
    const t = (i + 0.5) / 8;
    const x = t * CONFIG.WIDTH;
    const y = 115 + Math.sin(t * Math.PI * 2) * 15 + 8;
    ctx.fillStyle = i % 2 === 0 ? '#f59e0b' : '#38bdf8';
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Slightly larger stars in upper sky
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  [[200, 65], [450, 55], [830, 70], [1080, 50], [600, 75]].forEach(([sx, sy]) => {
    ctx.fillRect(sx, sy, 3, 3);
    ctx.fillStyle = 'rgba(245, 158, 11, 0.5)';
    ctx.fillRect(sx - 1, sy - 1, 5, 5);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  });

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

  const archGrad = ctx.createLinearGradient(640, 260, 640, 520);
  archGrad.addColorStop(0, '#7c2d12');
  archGrad.addColorStop(0.5, '#4c1d95');
  archGrad.addColorStop(1, '#1e1b4b');
  ctx.fillStyle = archGrad;
  ctx.beginPath();
  ctx.moveTo(430, 520);
  ctx.lineTo(430, 260);
  ctx.arc(640, 260, 210, Math.PI, 0, false);
  ctx.lineTo(850, 520);
  ctx.fill();

  ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(480, 320);
  ctx.quadraticCurveTo(640, 380, 800, 320);
  ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const lx = 510 + i * 65;
    const ly = 330 + Math.sin(i) * 15;
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(lx, ly, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(15, 11, 30, 0.5)';
  ctx.fillRect(520, 400, 80, 120);

  ctx.fillStyle = '#451a03';
  ctx.fillRect(675, 415, 100, 110);
  ctx.fillStyle = '#d97706';
  ctx.fillRect(680, 420, 90, 100);
  ctx.fillStyle = '#92400e';
  ctx.fillRect(685, 450, 80, 8);
  ctx.fillRect(685, 485, 80, 8);

  // Market items on shelf 1 (y = 450)
  // Orange jar
  ctx.fillStyle = '#ea580c';
  ctx.fillRect(692, 430, 16, 20);
  ctx.fillStyle = '#c2410c';
  ctx.fillRect(690, 427, 20, 4);
  // Red jar
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(720, 430, 16, 20);
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(718, 427, 20, 4);
  // Green bottle
  ctx.fillStyle = '#15803d';
  ctx.fillRect(748, 426, 12, 24);
  ctx.fillStyle = '#166534';
  ctx.fillRect(751, 422, 6, 4);

  // Market items on shelf 2 (y = 485)
  // Orange fruit / persimmon
  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.arc(705, 472, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c2410c';
  ctx.fillRect(704, 461, 2, 3);
  // Red apple
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(732, 472, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#991b1b';
  ctx.fillRect(731, 461, 2, 3);
  // Yellow honey jar
  ctx.fillStyle = '#eab308';
  ctx.fillRect(752, 465, 16, 20);
  ctx.fillStyle = '#ca8a04';
  ctx.fillRect(750, 462, 20, 3);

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
    const glow = ctx.createRadialGradient(640, 340, 10, 640, 340, 110);
    glow.addColorStop(0, 'rgba(245, 158, 11, 0.8)');
    glow.addColorStop(0.5, 'rgba(245, 158, 11, 0.3)');
    glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(640, 340, 110, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = lanternLit ? '#f59e0b' : '#334155';
  ctx.beginPath();
  ctx.arc(640, 340, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fef3c7';
  ctx.lineWidth = 3;
  ctx.stroke();

  // 1. Warung Kiri (Painted Tea Stall)
  ctx.fillStyle = '#5c2c16';
  ctx.fillRect(72, 340, 176, 180);
  ctx.strokeStyle = '#9a3412';
  ctx.lineWidth = 2;
  ctx.strokeRect(72, 340, 176, 180);

  // Awning with red and cream stripes
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#dc2626' : '#fef3c7';
    ctx.fillRect(64 + i * 28, 305, 28, 40);
  }
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 2;
  ctx.strokeRect(64, 305, 196, 40);

  // Hanging lantern on right edge of awning
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(242, 335, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(242, 325);
  ctx.lineTo(242, 305);
  ctx.stroke();

  // Wooden counter table
  ctx.fillStyle = '#78350f';
  ctx.fillRect(92, 430, 136, 45);
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 2;
  ctx.strokeRect(92, 430, 136, 45);

  // Teapot on counter
  ctx.fillStyle = '#d97706';
  ctx.fillRect(132, 400, 32, 30);
  ctx.beginPath();
  ctx.arc(148, 400, 12, Math.PI, 0, false);
  ctx.fill();
  // Steam lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(148, 385);
  ctx.quadraticCurveTo(152, 375, 145, 365);
  ctx.stroke();

  // 2 small cups
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(180, 412, 12, 14);
  ctx.fillRect(200, 412, 12, 14);

  ctx.fillStyle = '#fef3c7';
  ctx.font = 'bold 13px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('Warung Teh Bu Melati', 160, 385);
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(160, 450, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 12px system-ui';
  ctx.fillText('💬 MASUK · Warung Teh', 160, 480);

  // 2. Pondok Kanan (Painted Wooden Hut for Key)
  ctx.fillStyle = '#3f2317';
  ctx.fillRect(1032, 340, 176, 180);
  ctx.strokeStyle = state.pondokUnlocked ? '#38bdf8' : '#71717a';
  ctx.lineWidth = 2;
  ctx.strokeRect(1032, 340, 176, 180);

  // Slanted roof top
  ctx.fillStyle = '#271c19';
  ctx.beginPath();
  ctx.moveTo(1020, 340);
  ctx.lineTo(1120, 300);
  ctx.lineTo(1220, 340);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#5c3a21';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Wooden door with brass padlock
  ctx.fillStyle = '#2d1810';
  ctx.fillRect(1090, 410, 60, 110);
  ctx.strokeStyle = '#5c3a21';
  ctx.lineWidth = 2;
  ctx.strokeRect(1090, 410, 60, 110);
  // Padlock
  ctx.fillStyle = '#eab308';
  ctx.beginPath();
  ctx.arc(1120, 460, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(1117, 460, 6, 8);

  // Hanging keys beside door
  for (let k = 0; k < 3; k++) {
    const kx = 1060 + k * 12;
    const ky = 430 + (k % 2) * 10;
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.arc(kx, ky, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(kx - 1, ky, 2, 8);
  }

  ctx.fillStyle = state.pondokUnlocked ? '#38bdf8' : '#a1a1aa';
  ctx.font = 'bold 13px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('Pondok Kunci', 1120, 385);
  ctx.font = '12px system-ui';
  ctx.fillText(state.pondokUnlocked ? 'Terbuka' : 'Terkunci 🔒', 1120, 410);
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(1120, 450, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 12px system-ui';
  ctx.fillText(state.pondokUnlocked ? '🔑 MASUK · Pondok Kunci' : '🔑 BUKA · Pondok Kunci', 1120, 480);

  // Tower button
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(560, 105, 160, 35);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(560, 105, 160, 35);
  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 14px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('🗼 NAIK · Menara', 640, 128);

  // 3. Top-left Chapter Badge & Top-right Progress Indicator
  // Chapter badge (top-left, below dialogue box)
  ctx.fillStyle = 'rgba(15, 11, 30, 0.85)';
  ctx.fillRect(72, 105, 185, 30);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(72, 105, 185, 30);
  ctx.fillStyle = '#fef3c7';
  ctx.font = 'bold 12px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('📖 BAB 1/4 · Gerbang Pasar', 164, 125);

  // Progress indicator (top-right)
  ctx.fillStyle = 'rgba(15, 11, 30, 0.85)';
  ctx.fillRect(1020, 105, 190, 30);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(1020, 105, 190, 30);

  // Three small lantern icons + text
  ctx.fillStyle = '#fef3c7';
  ctx.font = 'bold 12px system-ui';
  ctx.textAlign = 'left';
  ctx.fillText(`Lentera ${state.litLanterns}/3`, 1085, 125);

  for (let i = 0; i < 3; i++) {
    const lx = 1040 + i * 14;
    const ly = 120;
    const isLit = i < state.litLanterns;
    ctx.fillStyle = isLit ? '#f59e0b' : (i === 0 ? '#64748b' : '#334155');
    ctx.beginPath();
    ctx.arc(lx, ly, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawWarungScene(ctx) {
  ctx.fillStyle = '#1e1b4b';
  ctx.fillRect(0, 150, CONFIG.WIDTH, 370);

  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#991b1b' : '#fef3c7';
    ctx.fillRect(100 + i * 68, 150, 68, 40);
  }

  // Hanging lanterns on left and right edges of awning
  [180, 1080].forEach((lx) => {
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lx, 190);
    ctx.lineTo(lx, 210);
    ctx.stroke();

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(lx, 210, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Wall shelf with 3 small jars in upper left
  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(170, 250, 140, 12);
  const jarColors = ['#ea580c', '#15803d', '#eab308'];
  for(let j = 0; j < 3; j++) {
    ctx.fillStyle = jarColors[j];
    ctx.fillRect(190 + j * 40, 230, 16, 20);
    ctx.fillStyle = '#b45309';
    ctx.fillRect(188 + j * 40, 226, 20, 4);
  }

  ctx.fillStyle = '#451a03';
  ctx.fillRect(250, 420, 780, 100);
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 4;
  ctx.strokeRect(250, 420, 780, 100);

  ctx.fillStyle = '#b45309';
  ctx.fillRect(340, 370, 60, 50);
  ctx.beginPath();
  ctx.arc(370, 360, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d97706';
  ctx.beginPath();
  ctx.moveTo(330, 380);
  ctx.lineTo(315, 370);
  ctx.lineTo(330, 365);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(365, 335);
  ctx.quadraticCurveTo(370, 325, 365, 315);
  ctx.moveTo(375, 338);
  ctx.quadraticCurveTo(380, 328, 375, 318);
  ctx.stroke();

  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(430, 395, 18, 25);
  ctx.fillRect(460, 395, 18, 25);
  ctx.fillStyle = '#92400e';
  ctx.fillRect(432, 397, 14, 4);
  ctx.fillRect(462, 397, 14, 4);

  // Additional warm jars / cups on table right of teapot
  ctx.fillStyle = '#ea580c';
  ctx.fillRect(530, 390, 22, 30);
  ctx.fillStyle = '#c2410c';
  ctx.fillRect(528, 386, 26, 5);

  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(575, 398, 16, 22);
  ctx.fillStyle = '#d97706';
  ctx.fillRect(610, 392, 18, 28);

  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 26px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('☕ Warung Teh Bu Melati', CONFIG.WIDTH / 2, 130);

  // Bu Melati Body + Apron + Arms + Head
  ctx.fillStyle = '#7c2d12';
  ctx.fillRect(670, 275, 100, 145);

  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(685, 300, 70, 120);
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(685, 300, 70, 120);

  ctx.fillStyle = '#7c2d12';
  ctx.fillRect(655, 315, 20, 65);
  ctx.fillRect(765, 315, 20, 65);

  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(775, 385, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#d97706';
  ctx.fillRect(770, 375, 16, 14);
  ctx.beginPath();
  ctx.arc(778, 375, 6, Math.PI, 0, false);
  ctx.fill();

  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(720, 240, 35, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b45309';
  ctx.beginPath();
  ctx.arc(720, 230, 38, Math.PI, 0, false);
  ctx.fill();

  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.arc(710, 236, 3, 0, Math.PI * 2);
  ctx.arc(730, 236, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(720, 246, 7, 0, Math.PI, false);
  ctx.stroke();

  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.fillRect(630, 190, 180, 35);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(630, 190, 180, 35);
  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 15px system-ui';
  ctx.fillText('Bu Melati (Pemilik)', 720, 213);

  ctx.fillStyle = '#27272a';
  ctx.fillRect(60, 532, 180, 35);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.strokeRect(60, 532, 180, 35);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 15px system-ui';
  ctx.fillText('← Kembali ke Gerbang', 150, 555);
}

function drawPondokScene(ctx) {
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 150, CONFIG.WIDTH, 370);

  // Warm wood panel background
  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(250, 200, 780, 200);
  ctx.strokeStyle = '#38200d';
  ctx.lineWidth = 3;
  ctx.strokeRect(250, 200, 780, 200);

  // Vertical plank lines
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 2;
  for (let px = 300; px < 1030; px += 50) {
    ctx.beginPath();
    ctx.moveTo(px, 200);
    ctx.lineTo(px, 400);
    ctx.stroke();
  }

  ctx.fillStyle = '#f59e0b';
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(320 + i * 140, 250, 20, 35);
    ctx.beginPath();
    ctx.arc(330 + i * 140, 245, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(330 + i * 140, 245, 6, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Key 1 (x = 380)
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(377, 268, 6, 6);
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(380, 285, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.arc(380, 285, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(377, 297, 6, 25);
  ctx.fillRect(374, 315, 10, 4);
  ctx.fillRect(374, 320, 7, 3);

  // Key 2 (x = 510)
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(507, 268, 6, 6);
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(510, 285, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.arc(510, 285, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(507, 297, 6, 25);
  ctx.fillRect(504, 315, 10, 4);
  ctx.fillRect(504, 320, 7, 3);

  // Large Hammer (x = 810)
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(807, 268, 6, 6);
  ctx.fillStyle = '#78350f';
  ctx.fillRect(807, 274, 6, 36);
  ctx.fillStyle = '#475569';
  ctx.fillRect(793, 270, 34, 14);

  // Key 3 (x = 930)
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(927, 268, 6, 6);
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(930, 285, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.arc(930, 285, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(927, 297, 6, 25);
  ctx.fillRect(924, 315, 10, 4);
  ctx.fillRect(924, 320, 7, 3);

  // Key 4 (x = 990)
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(987, 268, 6, 6);
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(990, 285, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.arc(990, 285, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(987, 296, 6, 22);
  ctx.fillRect(984, 312, 10, 4);

  // Small circular window on upper right (x=870, y=240)
  ctx.fillStyle = '#332211';
  ctx.beginPath();
  ctx.arc(870, 240, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#bae6fd';
  ctx.beginPath();
  ctx.arc(870, 240, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(870, 240, 22, 0, Math.PI * 2);
  ctx.stroke();

  // Workbench contents: oil can, cleaning cloth, tool/screwdriver
  ctx.fillStyle = '#332211';
  ctx.fillRect(250, 400, 780, 120);
  ctx.fillStyle = '#78350f';
  ctx.fillRect(250, 400, 780, 20);

  ctx.fillStyle = '#10b981';
  ctx.fillRect(295, 375, 22, 25);
  ctx.fillStyle = '#047857';
  ctx.fillRect(293, 370, 26, 6);
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(315, 378, 12, 4);

  ctx.fillStyle = '#f43f5e';
  ctx.beginPath();
  ctx.ellipse(430, 395, 20, 10, 0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(545, 370, 35, 8);
  ctx.fillStyle = '#d97706';
  ctx.fillRect(575, 368, 25, 12);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 26px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('🔑 Pondok Tukang Kunci', CONFIG.WIDTH / 2, 130);

  ctx.fillStyle = '#0369a1';
  ctx.fillRect(660, 270, 120, 140);
  ctx.fillStyle = '#d97706';
  ctx.fillRect(680, 300, 80, 110);
  ctx.fillStyle = '#b45309';
  ctx.fillRect(710, 310, 20, 50);

  ctx.fillStyle = '#bae6fd';
  ctx.beginPath();
  ctx.arc(720, 230, 35, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(685, 205, 70, 18);
  ctx.beginPath();
  ctx.arc(720, 210, 35, Math.PI, 0, false);
  ctx.fill();

  ctx.fillStyle = '#0369a1';
  ctx.beginPath();
  ctx.arc(710, 228, 3.5, 0, Math.PI * 2);
  ctx.arc(730, 228, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#0369a1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(720, 238, 7, 0, Math.PI, false);
  ctx.stroke();

  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.fillRect(620, 175, 200, 35);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(620, 175, 200, 35);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 15px system-ui';
  ctx.fillText('Tukang Kunci Ahli', 720, 198);

  ctx.fillStyle = '#27272a';
  ctx.fillRect(60, 532, 180, 35);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.strokeRect(60, 532, 180, 35);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 15px system-ui';
  ctx.fillText('← Kembali ke Gerbang', 150, 555);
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
  ctx.fillRect(60, 532, 180, 35);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.strokeRect(60, 532, 180, 35);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 15px system-ui';
  ctx.fillText('← Kembali ke Gerbang', 150, 555);
}

function drawRani(ctx) {
  if (state.gameEnded) return;
  const isCover = (state.scene === CONFIG.SCENES.GATE);
  const rx = isCover ? 520 : 280;
  const ry = 520;
  const scale = isCover ? 1.7 : 1.0;

  ctx.save();
  ctx.translate(rx, ry);
  ctx.scale(scale, scale);

  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 45, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#db2777';
  ctx.beginPath();
  ctx.moveTo(-30, -140);
  ctx.lineTo(30, -140);
  ctx.lineTo(50, 0);
  ctx.lineTo(-50, 0);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(-28, -80, 56, 12);

  ctx.fillStyle = '#be185d';
  ctx.fillRect(-25, -140, 50, 65);

  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(0, -170, 26, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#831843';
  ctx.beginPath();
  ctx.arc(0, -178, 28, Math.PI, 0, false);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(12, -192, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#be185d';
  ctx.beginPath();
  ctx.arc(12, -192, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.arc(-7, -174, 2.5, 0, Math.PI * 2);
  ctx.arc(7, -174, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, -165, 5, 0, Math.PI, false);
  ctx.stroke();

  ctx.strokeStyle = '#be185d';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(20, -120);
  ctx.lineTo(60, -100);
  ctx.stroke();

  const lanternX = 65;
  const lanternY = -95;

  const glow = ctx.createRadialGradient(lanternX, lanternY, 5, lanternX, lanternY, 70);
  glow.addColorStop(0, 'rgba(250, 204, 21, 0.8)');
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

  ctx.restore();
}

function drawWinScreen(ctx) {
  const grad = ctx.createRadialGradient(CONFIG.WIDTH / 2, CONFIG.HEIGHT / 2, 50, CONFIG.WIDTH / 2, CONFIG.HEIGHT / 2, 700);
  grad.addColorStop(0, 'rgba(245, 158, 11, 0.45)');
  grad.addColorStop(0.5, 'rgba(124, 58, 237, 0.6)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0.95)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

  const gateLight = ctx.createRadialGradient(640, 360, 40, 640, 360, 350);
  gateLight.addColorStop(0, 'rgba(254, 243, 199, 0.95)');
  gateLight.addColorStop(0.4, 'rgba(245, 158, 11, 0.8)');
  gateLight.addColorStop(0.8, 'rgba(234, 88, 12, 0.4)');
  gateLight.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = gateLight;
  ctx.fillRect(200, 100, 880, 440);

  ctx.fillStyle = '#2d1810';
  ctx.fillRect(360, 140, 560, 380);

  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(320, 120, 70, 400);
  ctx.fillRect(890, 120, 70, 400);

  ctx.strokeStyle = '#3b2219';
  ctx.lineWidth = 2;
  ctx.strokeRect(320, 120, 70, 400);
  ctx.strokeRect(890, 120, 70, 400);

  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.moveTo(320, 180);
  ctx.lineTo(240, 220);
  ctx.lineTo(240, 480);
  ctx.lineTo(320, 500);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.moveTo(960, 180);
  ctx.lineTo(1040, 220);
  ctx.lineTo(1040, 480);
  ctx.lineTo(960, 500);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(340, 130);
  ctx.quadraticCurveTo(640, 170, 940, 130);
  ctx.stroke();

  const lanternPositions = [
    { x: 460, y: 165 },
    { x: 550, y: 145 },
    { x: 640, y: 135 },
    { x: 730, y: 145 },
    { x: 820, y: 165 }
  ];
  lanternPositions.forEach((pos, idx) => {
    const lGlow = ctx.createRadialGradient(pos.x, pos.y, 4, pos.x, pos.y, 60);
    lGlow.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
    lGlow.addColorStop(0.4, 'rgba(245, 158, 11, 0.8)');
    lGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = lGlow;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 60, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pos.x, 130);
    ctx.lineTo(pos.x, pos.y - 10);
    ctx.stroke();

    ctx.fillStyle = idx % 2 === 0 ? '#f59e0b' : '#ec4899';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  const citizens = [
    { x: 420, y: 535, color: '#ea580c', raiseHand: true, hasLantern: false },
    { x: 500, y: 530, color: '#dc2626', raiseHand: false, hasLantern: true },
    { x: 580, y: 540, color: '#10b981', raiseHand: false, hasLantern: false },
    { x: 700, y: 535, color: '#38bdf8', raiseHand: true, hasLantern: true },
    { x: 780, y: 540, color: '#a855f7', raiseHand: false, hasLantern: false },
    { x: 860, y: 530, color: '#f59e0b', raiseHand: true, hasLantern: false }
  ];

  citizens.forEach(c => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.ellipse(c.x, c.y + 15, 18, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.moveTo(c.x - 16, c.y + 15);
    ctx.lineTo(c.x + 16, c.y + 15);
    ctx.lineTo(c.x + 12, c.y - 15);
    ctx.lineTo(c.x - 12, c.y - 15);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(c.x, c.y - 25, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#451a03';
    ctx.beginPath();
    ctx.arc(c.x, c.y - 30, 13, Math.PI, 0, false);
    ctx.fill();

    if (c.raiseHand) {
      ctx.fillStyle = '#fed7aa';
      ctx.beginPath();
      ctx.arc(c.x + 16, c.y - 10, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    if (c.hasLantern) {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(c.x + 18, c.y - 15, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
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

  if (state.choices && state.choices.length > 0 && !state.gameEnded) {
    const pillW = 575;
    const pillH = 30;
    const pillY = 570;

    state.choices.forEach((choice, index) => {
      const pillX = 50 + index * 595;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
      ctx.fillRect(pillX, pillY, pillW, pillH);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(pillX, pillY, pillW, pillH);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 13px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(choice.text, pillX + pillW / 2, pillY + 20);
    });
  } else {
    ctx.fillStyle = 'rgba(15, 11, 30, 0.9)';
    ctx.fillRect(50, 570, CONFIG.WIDTH - 100, 30);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(50, 570, CONFIG.WIDTH - 100, 30);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'italic 14px system-ui';
    ctx.textAlign = 'left';
    const actionText = state.scene === CONFIG.SCENES.GATE ? 'Aksi Kursor: [💡 NYALAKAN · Lentera Gerbang] / [💬 MASUK · Warung Teh] / [🔑 BUKA · Pondok Kunci]' : 'Aksi Kursor: [Interaksi dengan objek aktif]';
    ctx.fillText(actionText, 75, 590);
  }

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

    if (item === 'teh') {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(ix + 40, iy + 17, 7, 0, Math.PI, false);
      ctx.fill();
      ctx.fillRect(ix + 36, iy + 17, 8, 8);
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(ix + 38, iy + 7);
      ctx.quadraticCurveTo(ix + 40, iy + 5, ix + 42, iy + 7);
      ctx.stroke();
    } else if (item === 'kunci') {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(ix + 40, iy + 18, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(ix + 38, iy + 18, 4, 14);
      ctx.fillRect(ix + 36, iy + 26, 8, 3);
    } else if (item === 'minyak') {
      ctx.fillStyle = '#10b981';
      ctx.fillRect(ix + 36, iy + 14, 8, 16);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(ix + 38, iy + 10, 4, 4);
    }

    ctx.fillStyle = CONFIG.COLORS.text;
    ctx.font = '11px system-ui';
    ctx.textAlign = 'center';
    const label = item === 'teh' ? 'Teh Hangat' : (item === 'kunci' ? 'Kunci' : 'Minyak');
    ctx.fillText(label, ix + 40, iy + 41);
  });
}
