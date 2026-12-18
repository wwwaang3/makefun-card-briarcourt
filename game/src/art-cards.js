// Bespoke multi-layer painted miniature illustrations for all 18 BRIARCOURT cards.

function skyGrad(ctx, x, y, w, h, top, mid, bot) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, bot);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

function glowOrb(ctx, cx, cy, r, inner, outer = 'rgba(255,255,255,0)') {
  const g = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
}

function sunbeam(ctx, x0, y0, x1, y1, width, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x0 - width * 0.25, y0);
  ctx.lineTo(x0 + width * 0.25, y0);
  ctx.lineTo(x1 + width, y1);
  ctx.lineTo(x1 - width, y1);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function paintMotes(ctx, x, y, w, h, count, color, seed = 1) {
  ctx.save();
  ctx.fillStyle = color;
  for (let i = 0; i < count; i += 1) {
    const px = x + (((i * 37 + seed * 19) % 88) + 6) * 0.01 * w;
    const py = y + (((i * 53 + seed * 29) % 84) + 8) * 0.01 * h;
    const r = (0.012 + (i % 3) * 0.006) * w;
    ctx.globalAlpha = 0.45 + (i % 3) * 0.18;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawDawnblade(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#2E3B6E', '#C96D3B', '#FFE18D');
  glowOrb(ctx, x + w * 0.5, y + h * 0.34, w * 0.46, 'rgba(255,244,185,0.9)', 'rgba(255,200,90,0)');
  sunbeam(ctx, x + w * 0.25, y, x + w * 0.62, y + h, w * 0.22, 'rgba(255,235,160,0.22)');
  // Sunlit cloud banks
  ctx.fillStyle = 'rgba(255,214,158,0.55)';
  ctx.beginPath();
  ctx.arc(x + w * 0.2, y + h * 0.72, w * 0.22, 0, Math.PI * 2);
  ctx.arc(x + w * 0.78, y + h * 0.7, w * 0.24, 0, Math.PI * 2);
  ctx.fill();
  // Altar stone base
  ctx.fillStyle = '#4A3628';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.14, y + h);
  ctx.lineTo(x + w * 0.3, y + h * 0.74);
  ctx.lineTo(x + w * 0.7, y + h * 0.74);
  ctx.lineTo(x + w * 0.86, y + h);
  ctx.closePath();
  ctx.fill();
  // Golden broadsword piercing sky
  const cx = x + w * 0.5;
  const bladeG = ctx.createLinearGradient(cx - w * 0.06, y, cx + w * 0.06, y);
  bladeG.addColorStop(0, '#FFF8DC');
  bladeG.addColorStop(0.5, '#F5B942');
  bladeG.addColorStop(1, '#9E5C0A');
  ctx.fillStyle = bladeG;
  ctx.beginPath();
  ctx.moveTo(cx, y + h * 0.08);
  ctx.lineTo(cx + w * 0.055, y + h * 0.65);
  ctx.lineTo(cx - w * 0.055, y + h * 0.65);
  ctx.closePath();
  ctx.fill();
  // Crossguard & ruby pommel
  ctx.fillStyle = '#C98318';
  ctx.fillRect(cx - w * 0.17, y + h * 0.62, w * 0.34, h * 0.06);
  ctx.fillStyle = '#D93644';
  ctx.beginPath();
  ctx.arc(cx, y + h * 0.65, w * 0.036, 0, Math.PI * 2);
  ctx.fill();
  paintMotes(ctx, x, y, w, h, 8, '#FFF7CC', 2);
}

function drawSunChalice(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#3D2212', '#8B4A1B', '#E79A3A');
  // Arched alcove glow
  glowOrb(ctx, x + w * 0.5, y + h * 0.36, w * 0.45, 'rgba(255,232,140,0.85)', 'rgba(255,170,45,0)');
  sunbeam(ctx, x + w * 0.5, y, x + w * 0.5, y + h * 0.85, w * 0.25, 'rgba(255,232,150,0.22)');
  // Crimson parlour cloth
  ctx.fillStyle = '#7A1F28';
  ctx.fillRect(x, y + h * 0.78, w, h * 0.22);
  // Overflowing light ribbons
  ctx.strokeStyle = 'rgba(255,244,185,0.85)';
  ctx.lineWidth = Math.max(1.5, w * 0.025);
  for (let i = -1; i <= 1; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + w * (0.5 + i * 0.08), y + h * 0.34);
    ctx.quadraticCurveTo(x + w * (0.5 + i * 0.18), y + h * 0.18, x + w * (0.5 + i * 0.05), y + h * 0.08);
    ctx.stroke();
  }
  // Ornate gold chalice
  const cx = x + w * 0.5;
  const g = ctx.createLinearGradient(cx - w * 0.2, y, cx + w * 0.2, y);
  g.addColorStop(0, '#9E5E0A');
  g.addColorStop(0.45, '#FFE48B');
  g.addColorStop(1, '#824604');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.2, y + h * 0.32);
  ctx.lineTo(cx + w * 0.2, y + h * 0.32);
  ctx.quadraticCurveTo(cx + w * 0.16, y + h * 0.58, cx + w * 0.04, y + h * 0.62);
  ctx.lineTo(cx + w * 0.05, y + h * 0.78);
  ctx.lineTo(cx + w * 0.16, y + h * 0.84);
  ctx.lineTo(cx - w * 0.16, y + h * 0.84);
  ctx.lineTo(cx - w * 0.05, y + h * 0.78);
  ctx.lineTo(cx - w * 0.04, y + h * 0.62);
  ctx.quadraticCurveTo(cx - w * 0.16, y + h * 0.58, cx - w * 0.2, y + h * 0.32);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#FFF9D2';
  ctx.beginPath();
  ctx.ellipse(cx, y + h * 0.32, w * 0.19, h * 0.045, 0, 0, Math.PI * 2);
  ctx.fill();
  paintMotes(ctx, x, y, w, h, 9, '#FFF5C4', 5);
}

function drawGildedOwl(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#282B54', '#BA682E', '#F6C25A');
  glowOrb(ctx, x + w * 0.72, y + h * 0.28, w * 0.38, 'rgba(255,235,160,0.8)', 'rgba(255,180,70,0)');
  // Rolling golden wheat hills
  ctx.fillStyle = '#9C621C';
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.quadraticCurveTo(x + w * 0.35, y + h * 0.72, x + w, y + h * 0.84);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();
  // Barn owl mid-glide
  const cx = x + w * 0.48;
  const cy = y + h * 0.46;
  ctx.fillStyle = '#F7E7C4';
  ctx.beginPath();
  ctx.moveTo(cx, cy - h * 0.08);
  ctx.quadraticCurveTo(cx - w * 0.36, cy - h * 0.26, cx - w * 0.42, cy + h * 0.04);
  ctx.quadraticCurveTo(cx - w * 0.22, cy + h * 0.12, cx, cy + h * 0.16);
  ctx.quadraticCurveTo(cx + w * 0.22, cy + h * 0.12, cx + w * 0.42, cy + h * 0.02);
  ctx.quadraticCurveTo(cx + w * 0.34, cy - h * 0.26, cx, cy - h * 0.08);
  ctx.fill();
  // Golden wingtips & chest
  ctx.fillStyle = '#D99326';
  ctx.beginPath();
  ctx.ellipse(cx, cy + h * 0.04, w * 0.11, h * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();
  // Crowned owl face & eyes
  ctx.fillStyle = '#FFF5DE';
  ctx.beginPath();
  ctx.arc(cx, cy - h * 0.12, w * 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#E89B12';
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.07, cy - h * 0.21);
  ctx.lineTo(cx, cy - h * 0.31);
  ctx.lineTo(cx + w * 0.07, cy - h * 0.21);
  ctx.fill();
  ctx.fillStyle = '#2A1A0C';
  ctx.beginPath();
  ctx.arc(cx - w * 0.04, cy - h * 0.12, w * 0.02, 0, Math.PI * 2);
  ctx.arc(cx + w * 0.04, cy - h * 0.12, w * 0.02, 0, Math.PI * 2);
  ctx.fill();
}

function drawCrownflare(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#241B40', '#7E4528', '#F2B84B');
  const cx = x + w * 0.5;
  const cy = y + h * 0.42;
  glowOrb(ctx, cx, cy, w * 0.44, 'rgba(255,244,170,0.92)', 'rgba(255,172,56,0)');
  // Clockwork spire silhouette
  ctx.fillStyle = '#2D1D14';
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.18, y + h);
  ctx.lineTo(cx - w * 0.08, y + h * 0.62);
  ctx.lineTo(cx + w * 0.08, y + h * 0.62);
  ctx.lineTo(cx + w * 0.18, y + h);
  ctx.closePath();
  ctx.fill();
  // Blazing sun rays
  ctx.fillStyle = '#FFE48A';
  for (let i = 0; i < 8; i += 1) {
    const a = (Math.PI * 2 * i) / 8;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * w * 0.11, cy + Math.sin(a) * w * 0.11);
    ctx.lineTo(cx + Math.cos(a - 0.14) * w * 0.25, cy + Math.sin(a - 0.14) * w * 0.25);
    ctx.lineTo(cx + Math.cos(a) * w * 0.34, cy + Math.sin(a) * w * 0.34);
    ctx.lineTo(cx + Math.cos(a + 0.14) * w * 0.25, cy + Math.sin(a + 0.14) * w * 0.25);
    ctx.closePath();
    ctx.fill();
  }
  // Spiked sun diadem
  ctx.fillStyle = '#E89B12';
  ctx.strokeStyle = '#FFF5C0';
  ctx.lineWidth = Math.max(1.2, w * 0.02);
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.2, cy + h * 0.1);
  ctx.lineTo(cx - w * 0.14, cy - h * 0.08);
  ctx.lineTo(cx - w * 0.05, cy + h * 0.01);
  ctx.lineTo(cx, cy - h * 0.14);
  ctx.lineTo(cx + w * 0.05, cy + h * 0.01);
  ctx.lineTo(cx + w * 0.14, cy - h * 0.08);
  ctx.lineTo(cx + w * 0.2, cy + h * 0.1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  paintMotes(ctx, x, y, w, h, 8, '#FFF2B2', 8);
}

function drawBeaconBell(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#2E3A5F', '#B67735', '#F7D279');
  const cx = x + w * 0.5;
  const cy = y + h * 0.45;
  glowOrb(ctx, cx, cy, w * 0.42, 'rgba(255,232,145,0.72)', 'rgba(255,190,65,0)');
  // Concentric shock rings
  ctx.strokeStyle = 'rgba(255,244,184,0.6)';
  ctx.lineWidth = Math.max(1.2, w * 0.02);
  for (let r = 0.22; r <= 0.42; r += 0.1) {
    ctx.beginPath();
    ctx.arc(cx, cy + h * 0.04, w * r, -0.4, Math.PI + 0.4);
    ctx.stroke();
  }
  // Timber beam
  ctx.fillStyle = '#4A2B16';
  ctx.fillRect(x, y + h * 0.08, w, h * 0.1);
  // Tilted brass sanctuary bell
  ctx.save();
  ctx.translate(cx, y + h * 0.18);
  ctx.rotate(-0.18);
  const bg = ctx.createLinearGradient(-w * 0.2, 0, w * 0.2, 0);
  bg.addColorStop(0, '#8A540E');
  bg.addColorStop(0.45, '#FFE084');
  bg.addColorStop(1, '#754207');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-w * 0.12, 0);
  ctx.quadraticCurveTo(-w * 0.14, h * 0.34, -w * 0.24, h * 0.45);
  ctx.lineTo(w * 0.24, h * 0.45);
  ctx.quadraticCurveTo(w * 0.14, h * 0.34, w * 0.12, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#E89B12';
  ctx.beginPath();
  ctx.arc(0, h * 0.49, w * 0.055, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawHarborShield(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#102B52', '#1C579C', '#5CA5E8');
  glowOrb(ctx, x + w * 0.28, y + h * 0.24, w * 0.34, 'rgba(205,236,255,0.55)', 'rgba(100,175,245,0)');
  // Churning sea spray waves
  ctx.fillStyle = '#14427A';
  ctx.fillRect(x, y + h * 0.65, w, h * 0.35);
  ctx.fillStyle = '#CBE7FF';
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.arc(x + w * (0.15 + i * 0.24), y + h * 0.72, w * 0.13, Math.PI, 0);
    ctx.fill();
  }
  // Sapphire kite shield
  const cx = x + w * 0.5;
  const cy = y + h * 0.47;
  const sg = ctx.createLinearGradient(cx - w * 0.24, cy, cx + w * 0.24, cy);
  sg.addColorStop(0, '#0D437D');
  sg.addColorStop(0.45, '#3D97F2');
  sg.addColorStop(1, '#123D6E');
  ctx.fillStyle = sg;
  ctx.strokeStyle = '#E7F3FF';
  ctx.lineWidth = Math.max(1.8, w * 0.032);
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.22, cy - h * 0.26);
  ctx.lineTo(cx + w * 0.22, cy - h * 0.26);
  ctx.quadraticCurveTo(cx + w * 0.23, cy + h * 0.08, cx, cy + h * 0.34);
  ctx.quadraticCurveTo(cx - w * 0.23, cy + h * 0.08, cx - w * 0.22, cy - h * 0.26);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Silver chevron & rivets
  ctx.fillStyle = '#F2F8FF';
  ctx.beginPath();
  ctx.moveTo(cx, cy - h * 0.15);
  ctx.lineTo(cx + w * 0.08, cy);
  ctx.lineTo(cx, cy + h * 0.14);
  ctx.lineTo(cx - w * 0.08, cy);
  ctx.closePath();
  ctx.fill();
}

function drawTideglass(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#0B2447', '#16528A', '#2EA3CC');
  const cx = x + w * 0.5;
  const cy = y + h * 0.5;
  glowOrb(ctx, cx, cy, w * 0.42, 'rgba(130,232,255,0.55)', 'rgba(20,90,150,0)');
  // Glass bulbs
  ctx.fillStyle = 'rgba(170,236,255,0.34)';
  ctx.strokeStyle = '#D7F3FF';
  ctx.lineWidth = Math.max(1.4, w * 0.025);
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.18, y + h * 0.18);
  ctx.lineTo(cx + w * 0.18, y + h * 0.18);
  ctx.quadraticCurveTo(cx + w * 0.16, cy, cx + w * 0.03, cy);
  ctx.quadraticCurveTo(cx + w * 0.16, cy, cx + w * 0.18, y + h * 0.82);
  ctx.lineTo(cx - w * 0.18, y + h * 0.82);
  ctx.quadraticCurveTo(cx - w * 0.16, cy, cx - w * 0.03, cy);
  ctx.quadraticCurveTo(cx - w * 0.16, cy, cx - w * 0.18, y + h * 0.18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Swirling ocean foam inside lower bulb
  ctx.fillStyle = '#33A2E8';
  ctx.beginPath();
  ctx.arc(cx, y + h * 0.72, w * 0.13, 0, Math.PI);
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(cx, y + h * 0.68, w * 0.08, 0.2, Math.PI * 1.4);
  ctx.stroke();
  // Brass endcaps
  ctx.fillStyle = '#D49A2A';
  ctx.fillRect(cx - w * 0.22, y + h * 0.13, w * 0.44, h * 0.06);
  ctx.fillRect(cx - w * 0.22, y + h * 0.81, w * 0.44, h * 0.06);
  paintMotes(ctx, x, y, w, h, 8, '#DDF7FF', 11);
}

function drawSilverHeron(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#10254D', '#1E4C85', '#153463');
  // Full moon & harbor reflection
  glowOrb(ctx, x + w * 0.72, y + h * 0.28, w * 0.28, 'rgba(235,245,255,0.9)', 'rgba(130,190,255,0)');
  ctx.fillStyle = '#EDF6FF';
  ctx.beginPath();
  ctx.arc(x + w * 0.72, y + h * 0.26, w * 0.1, 0, Math.PI * 2);
  ctx.fill();
  // Moonlit harbor water
  ctx.fillStyle = '#0F3360';
  ctx.fillRect(x, y + h * 0.68, w, h * 0.32);
  ctx.strokeStyle = 'rgba(200,235,255,0.65)';
  ctx.lineWidth = Math.max(1.2, w * 0.02);
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + w * (0.1 + i * 0.15), y + h * (0.76 + i * 0.07));
    ctx.quadraticCurveTo(x + w * 0.5, y + h * (0.71 + i * 0.07), x + w * 0.9, y + h * (0.78 + i * 0.06));
    ctx.stroke();
  }
  // Graceful silver heron
  const cx = x + w * 0.44;
  const cy = y + h * 0.48;
  ctx.fillStyle = '#EEF6FF';
  ctx.beginPath();
  ctx.ellipse(cx, cy, w * 0.16, h * 0.08, -0.22, 0, Math.PI * 2);
  ctx.fill();
  // Sweeping wings & S-curve neck
  ctx.fillStyle = '#C9E2FF';
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.06, cy - h * 0.02);
  ctx.quadraticCurveTo(cx - w * 0.32, cy - h * 0.32, cx - w * 0.34, cy - h * 0.05);
  ctx.quadraticCurveTo(cx - w * 0.18, cy + h * 0.06, cx - w * 0.02, cy + h * 0.04);
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = Math.max(2, w * 0.042);
  ctx.beginPath();
  ctx.moveTo(cx + w * 0.12, cy - h * 0.02);
  ctx.quadraticCurveTo(cx + w * 0.24, cy - h * 0.2, cx + w * 0.16, cy - h * 0.26);
  ctx.stroke();
  ctx.fillStyle = '#E8A838';
  ctx.beginPath();
  ctx.moveTo(cx + w * 0.17, cy - h * 0.27);
  ctx.lineTo(cx + w * 0.31, cy - h * 0.24);
  ctx.lineTo(cx + w * 0.17, cy - h * 0.22);
  ctx.closePath();
  ctx.fill();
}

function drawSunkenCompass(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#0B3A54', '#166882', '#1C858D');
  sunbeam(ctx, x + w * 0.3, y, x + w * 0.65, y + h, w * 0.22, 'rgba(170,248,255,0.18)');
  // Coral arch silhouette
  ctx.fillStyle = '#0B2F3D';
  ctx.beginPath();
  ctx.arc(x + w * 0.5, y + h * 0.72, w * 0.42, Math.PI, 0);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fill();
  // Brass astrolabe compass
  const cx = x + w * 0.5;
  const cy = y + h * 0.52;
  const r = w * 0.23;
  ctx.fillStyle = '#102C42';
  ctx.strokeStyle = '#F2C14E';
  ctx.lineWidth = Math.max(2, w * 0.04);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Compass star needle
  ctx.fillStyle = '#FFE894';
  ctx.beginPath();
  ctx.moveTo(cx, cy - r * 0.76);
  ctx.lineTo(cx + r * 0.2, cy);
  ctx.lineTo(cx, cy + r * 0.76);
  ctx.lineTo(cx - r * 0.2, cy);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#38B6FF';
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
  ctx.fill();
  paintMotes(ctx, x, y, w, h, 8, '#AEF3FF', 14);
}

function drawMistcloak(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#1A2D54', '#39619E', '#7AA8D8');
  glowOrb(ctx, x + w * 0.5, y + h * 0.34, w * 0.4, 'rgba(210,235,255,0.45)', 'rgba(80,130,200,0)');
  // Coastal cliffs & mist band
  ctx.fillStyle = '#162945';
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + h * 0.62);
  ctx.lineTo(x + w * 0.35, y + h * 0.78);
  ctx.lineTo(x + w, y + h * 0.68);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();
  // Billowing sea-mist mantle
  const cx = x + w * 0.5;
  const mg = ctx.createLinearGradient(cx - w * 0.26, y + h * 0.15, cx + w * 0.26, y + h * 0.85);
  mg.addColorStop(0, '#B9DCFF');
  mg.addColorStop(0.5, '#2965B5');
  mg.addColorStop(1, '#102B54');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.moveTo(cx, y + h * 0.16);
  ctx.quadraticCurveTo(cx + w * 0.22, y + h * 0.26, cx + w * 0.28, y + h * 0.78);
  ctx.quadraticCurveTo(cx, y + h * 0.66, cx - w * 0.3, y + h * 0.82);
  ctx.quadraticCurveTo(cx - w * 0.2, y + h * 0.3, cx, y + h * 0.16);
  ctx.closePath();
  ctx.fill();
  // Silver crescent clasp
  ctx.fillStyle = '#F3FAFF';
  ctx.beginPath();
  ctx.arc(cx, y + h * 0.34, w * 0.055, 0, Math.PI * 2);
  ctx.fill();
}

function drawElderOak(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#103D27', '#1E7043', '#8CC45B');
  sunbeam(ctx, x + w * 0.22, y, x + w * 0.58, y + h, w * 0.2, 'rgba(255,244,168,0.22)');
  // Ancient twisted trunk
  ctx.fillStyle = '#4B2E19';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.34, y + h);
  ctx.quadraticCurveTo(x + w * 0.42, y + h * 0.66, x + w * 0.38, y + h * 0.44);
  ctx.lineTo(x + w * 0.62, y + h * 0.44);
  ctx.quadraticCurveTo(x + w * 0.58, y + h * 0.66, x + w * 0.68, y + h);
  ctx.closePath();
  ctx.fill();
  // Lush layered jade canopy
  const circles = [
    [0.5, 0.3, 0.26, '#14693E'],
    [0.3, 0.38, 0.2, '#1A854D'],
    [0.7, 0.38, 0.2, '#187B47'],
    [0.5, 0.24, 0.19, '#2AA862'],
  ];
  for (const [cxr, cyr, rr, col] of circles) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(x + w * cxr, y + h * cyr, w * rr, 0, Math.PI * 2);
    ctx.fill();
  }
  paintMotes(ctx, x, y, w, h, 10, '#FFE985', 21);
}

function drawThornbuckler(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#1C3E2A', '#316143', '#497A52');
  const cx = x + w * 0.5;
  const cy = y + h * 0.5;
  const r = w * 0.27;
  // Woven bramble buckler
  ctx.fillStyle = '#5B3A1D';
  ctx.strokeStyle = '#1E9B5B';
  ctx.lineWidth = Math.max(2.5, w * 0.05);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Brass shield boss
  ctx.fillStyle = '#E8A838';
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.32, 0, Math.PI * 2);
  ctx.fill();
  // White briar blossoms on rim
  for (let i = 0; i < 4; i += 1) {
    const a = (Math.PI * 2 * i) / 4 + 0.4;
    const bx = cx + Math.cos(a) * r * 0.78;
    const by = cy + Math.sin(a) * r * 0.78;
    ctx.fillStyle = '#FFFDF5';
    ctx.beginPath();
    ctx.arc(bx, by, w * 0.048, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F2C14E';
    ctx.beginPath();
    ctx.arc(bx, by, w * 0.018, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawHearthStag(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#0C3625', '#1C6E45', '#8FD175');
  glowOrb(ctx, x + w * 0.52, y + h * 0.35, w * 0.45, 'rgba(255,244,170,0.65)', 'rgba(130,220,120,0)');
  sunbeam(ctx, x + w * 0.2, y, x + w * 0.68, y + h, w * 0.22, 'rgba(255,242,175,0.25)');
  // Forest glade floor
  ctx.fillStyle = '#114A2E';
  ctx.fillRect(x, y + h * 0.76, w, h * 0.24);
  // Noble stag silhouette with golden antlers
  const cx = x + w * 0.52;
  const cy = y + h * 0.62;
  ctx.fillStyle = '#A86228';
  ctx.beginPath();
  ctx.ellipse(cx - w * 0.04, cy + h * 0.04, w * 0.16, h * 0.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(cx - w * 0.14, cy + h * 0.06, w * 0.04, h * 0.18);
  ctx.fillRect(cx + w * 0.04, cy + h * 0.06, w * 0.04, h * 0.18);
  // Neck & head
  ctx.beginPath();
  ctx.moveTo(cx + w * 0.06, cy);
  ctx.lineTo(cx + w * 0.14, cy - h * 0.18);
  ctx.lineTo(cx + w * 0.22, cy - h * 0.14);
  ctx.lineTo(cx + w * 0.12, cy + h * 0.06);
  ctx.closePath();
  ctx.fill();
  // Luminous branched antlers
  ctx.strokeStyle = '#FFE48C';
  ctx.lineWidth = Math.max(1.5, w * 0.025);
  ctx.beginPath();
  ctx.moveTo(cx + w * 0.12, cy - h * 0.19);
  ctx.lineTo(cx + w * 0.02, cy - h * 0.38);
  ctx.moveTo(cx + w * 0.07, cy - h * 0.29);
  ctx.lineTo(cx - w * 0.06, cy - h * 0.3);
  ctx.moveTo(cx + w * 0.14, cy - h * 0.2);
  ctx.lineTo(cx + w * 0.22, cy - h * 0.37);
  ctx.stroke();
  paintMotes(ctx, x, y, w, h, 8, '#FFF5BC', 30);
}

function drawBrambleSnare(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#0B241A', '#134D34', '#268C58');
  glowOrb(ctx, x + w * 0.5, y + h * 0.5, w * 0.38, 'rgba(135,255,180,0.35)', 'rgba(15,80,45,0)');
  // Coiling thorny vines
  ctx.strokeStyle = '#25C470';
  ctx.lineWidth = Math.max(2.2, w * 0.042);
  ctx.beginPath();
  ctx.moveTo(x + w * 0.12, y + h * 0.85);
  ctx.bezierCurveTo(x + w * 0.3, y + h * 0.2, x + w * 0.72, y + h * 0.82, x + w * 0.88, y + h * 0.18);
  ctx.stroke();
  ctx.strokeStyle = '#126338';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.16, y + h * 0.24);
  ctx.bezierCurveTo(x + w * 0.68, y + h * 0.35, x + w * 0.28, y + h * 0.85, x + w * 0.84, y + h * 0.76);
  ctx.stroke();
  // Bright crimson-gold berries
  const berries = [[0.36, 0.44], [0.54, 0.56], [0.68, 0.36], [0.46, 0.32]];
  for (const [bx, by] of berries) {
    ctx.fillStyle = '#E83B4A';
    ctx.beginPath();
    ctx.arc(x + w * bx, y + h * by, w * 0.048, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFD1D6';
    ctx.beginPath();
    ctx.arc(x + w * bx - w * 0.015, y + h * by - w * 0.015, w * 0.015, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawHearthDrake(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#280B0F', '#6B1722', '#C94B29');
  glowOrb(ctx, x + w * 0.64, y + h * 0.44, w * 0.42, 'rgba(255,212,92,0.88)', 'rgba(220,55,40,0)');
  // Coiled ruby drake body
  const cx = x + w * 0.4;
  const cy = y + h * 0.58;
  ctx.fillStyle = '#D93644';
  ctx.beginPath();
  ctx.arc(cx, cy, w * 0.2, 0, Math.PI * 2);
  ctx.fill();
  // Wing & neck
  ctx.fillStyle = '#991826';
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.08, cy - h * 0.06);
  ctx.lineTo(cx - w * 0.28, y + h * 0.16);
  ctx.lineTo(cx + w * 0.04, y + h * 0.28);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#E64652';
  ctx.beginPath();
  ctx.moveTo(cx + w * 0.06, cy - h * 0.04);
  ctx.quadraticCurveTo(cx + w * 0.2, y + h * 0.22, cx + w * 0.08, y + h * 0.2);
  ctx.lineTo(cx + w * 0.24, y + h * 0.26);
  ctx.lineTo(cx + w * 0.16, cy + h * 0.04);
  ctx.closePath();
  ctx.fill();
  // Golden fire breath plume
  const fg = ctx.createLinearGradient(x + w * 0.5, y + h * 0.34, x + w * 0.92, y + h * 0.48);
  fg.addColorStop(0, '#FFF8C4');
  fg.addColorStop(0.5, '#FFB338');
  fg.addColorStop(1, 'rgba(217,54,68,0)');
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.52, y + h * 0.36);
  ctx.quadraticCurveTo(x + w * 0.78, y + h * 0.24, x + w * 0.92, y + h * 0.46);
  ctx.quadraticCurveTo(x + w * 0.74, y + h * 0.58, x + w * 0.52, y + h * 0.42);
  ctx.closePath();
  ctx.fill();
  paintMotes(ctx, x, y, w, h, 9, '#FFE180', 37);
}

function drawForgeHammer(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#241210', '#5E1E19', '#BA4B25');
  const sx = x + w * 0.54;
  const sy = y + h * 0.62;
  glowOrb(ctx, sx, sy, w * 0.42, 'rgba(255,244,175,0.95)', 'rgba(255,110,35,0)');
  // Anvil silhouette
  ctx.fillStyle = '#231D24';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.2, y + h * 0.68);
  ctx.lineTo(x + w * 0.82, y + h * 0.68);
  ctx.lineTo(x + w * 0.7, y + h * 0.8);
  ctx.lineTo(x + w * 0.76, y + h);
  ctx.lineTo(x + w * 0.28, y + h);
  ctx.lineTo(x + w * 0.34, y + h * 0.8);
  ctx.closePath();
  ctx.fill();
  // Heavy angled smith hammer
  ctx.save();
  ctx.translate(sx - w * 0.06, sy - h * 0.22);
  ctx.rotate(-0.48);
  ctx.fillStyle = '#754120';
  ctx.fillRect(-w * 0.03, -h * 0.22, w * 0.06, h * 0.42);
  ctx.fillStyle = '#D9DEE6';
  ctx.fillRect(-w * 0.14, h * 0.04, w * 0.28, h * 0.15);
  ctx.restore();
  // Bright white-hot sparks
  paintMotes(ctx, x + w * 0.2, y + h * 0.25, w * 0.65, h * 0.55, 12, '#FFF3AD', 41);
}

function drawCinderFox(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#281533', '#7A2535', '#DF6532');
  // Dusk lantern gables
  ctx.fillStyle = '#22101A';
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + h * 0.72);
  ctx.lineTo(x + w * 0.28, y + h * 0.58);
  ctx.lineTo(x + w * 0.55, y + h * 0.78);
  ctx.lineTo(x + w * 0.82, y + h * 0.62);
  ctx.lineTo(x + w, y + h * 0.75);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();
  // Flame-plume tail & leaping crimson fox
  const cx = x + w * 0.54;
  const cy = y + h * 0.44;
  const tg = ctx.createLinearGradient(x + w * 0.12, cy, cx, cy);
  tg.addColorStop(0, '#FFF199');
  tg.addColorStop(0.5, '#FF792E');
  tg.addColorStop(1, '#D93644');
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.06, cy + h * 0.04);
  ctx.quadraticCurveTo(x + w * 0.14, cy - h * 0.18, x + w * 0.14, cy + h * 0.12);
  ctx.quadraticCurveTo(x + w * 0.3, cy + h * 0.2, cx - w * 0.04, cy + h * 0.1);
  ctx.fill();
  ctx.fillStyle = '#E63D45';
  ctx.beginPath();
  ctx.ellipse(cx + w * 0.06, cy + h * 0.02, w * 0.14, h * 0.08, -0.3, 0, Math.PI * 2);
  ctx.fill();
  // Fox head & ears
  ctx.beginPath();
  ctx.arc(cx + w * 0.18, cy - h * 0.08, w * 0.075, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx + w * 0.14, cy - h * 0.14);
  ctx.lineTo(cx + w * 0.15, cy - h * 0.27);
  ctx.lineTo(cx + w * 0.21, cy - h * 0.15);
  ctx.fill();
  paintMotes(ctx, x, y, w, h, 8, '#FFE07A', 47);
}

function drawPyreLantern(ctx, x, y, w, h) {
  skyGrad(ctx, x, y, w, h, '#240C10', '#5E181E', '#9C2D23');
  const cx = x + w * 0.5;
  const cy = y + h * 0.48;
  glowOrb(ctx, cx, cy, w * 0.45, 'rgba(255,212,102,0.9)', 'rgba(217,54,68,0)');
  // Hanging chain & wrought-iron cage
  ctx.strokeStyle = '#2B2022';
  ctx.lineWidth = Math.max(1.8, w * 0.032);
  ctx.beginPath();
  ctx.moveTo(cx, y);
  ctx.lineTo(cx, y + h * 0.22);
  ctx.stroke();
  // Roaring inner flame
  ctx.fillStyle = '#FF6A2B';
  ctx.beginPath();
  ctx.moveTo(cx, y + h * 0.26);
  ctx.quadraticCurveTo(cx + w * 0.17, cy, cx + w * 0.11, y + h * 0.72);
  ctx.lineTo(cx - w * 0.11, y + h * 0.72);
  ctx.quadraticCurveTo(cx - w * 0.17, cy, cx, y + h * 0.26);
  ctx.fill();
  ctx.fillStyle = '#FFF3AA';
  ctx.beginPath();
  ctx.ellipse(cx, cy + h * 0.06, w * 0.07, h * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();
  // Iron bars
  ctx.strokeStyle = '#291D1E';
  ctx.lineWidth = Math.max(1.5, w * 0.025);
  ctx.strokeRect(cx - w * 0.16, y + h * 0.22, w * 0.32, h * 0.54);
  ctx.beginPath();
  ctx.moveTo(cx, y + h * 0.22);
  ctx.lineTo(cx, y + h * 0.76);
  ctx.stroke();
  paintMotes(ctx, x, y, w, h, 8, '#FFE38A', 52);
}

const ART_PAINTERS = {
  dawnblade: drawDawnblade,
  sun_chalice: drawSunChalice,
  gilded_owl: drawGildedOwl,
  crownflare: drawCrownflare,
  beacon_bell: drawBeaconBell,
  harbor_shield: drawHarborShield,
  tideglass: drawTideglass,
  silver_heron: drawSilverHeron,
  sunken_compass: drawSunkenCompass,
  mistcloak: drawMistcloak,
  elder_oak: drawElderOak,
  thornbuckler: drawThornbuckler,
  hearth_stag: drawHearthStag,
  bramble_snare: drawBrambleSnare,
  hearth_drake: drawHearthDrake,
  forge_hammer: drawForgeHammer,
  cinder_fox: drawCinderFox,
  pyre_lantern: drawPyreLantern,
};

export function drawCardArt(ctx, cardId, x, y, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  const painter = ART_PAINTERS[cardId];
  if (painter) painter(ctx, x, y, w, h);
  // Subtle warm top-left parlor sheen inside glass frame
  const sheen = ctx.createLinearGradient(x, y, x + w, y + h);
  sheen.addColorStop(0, 'rgba(255,244,205,0.16)');
  sheen.addColorStop(0.5, 'rgba(255,255,255,0)');
  sheen.addColorStop(1, 'rgba(18,10,5,0.22)');
  ctx.fillStyle = sheen;
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}
