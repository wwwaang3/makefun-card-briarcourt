// Warm painted character portraits inside brass-rimmed medallions with reactive moods.

function paintBackdrop(ctx, cx, cy, r, topCol, botCol) {
  const g = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  g.addColorStop(0, topCol);
  g.addColorStop(1, botCol);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
}

function drawEyesAndMouth(ctx, cx, cy, r, mood, eyeColor = '#2A180D') {
  const eyeY = cy - r * 0.04;
  const eyeDx = r * 0.22;
  ctx.fillStyle = eyeColor;
  if (mood === 'hurt' || mood === 'loss') {
    ctx.strokeStyle = eyeColor;
    ctx.lineWidth = Math.max(1.5, r * 0.07);
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + dir * eyeDx - r * 0.09, eyeY - r * 0.05);
      ctx.lineTo(cx + dir * eyeDx + r * 0.09, eyeY + r * 0.05);
      ctx.moveTo(cx + dir * eyeDx + r * 0.09, eyeY - r * 0.05);
      ctx.lineTo(cx + dir * eyeDx - r * 0.09, eyeY + r * 0.05);
      ctx.stroke();
    }
  } else {
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(cx + dir * eyeDx, eyeY, r * 0.075, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFDF5';
      ctx.beginPath();
      ctx.arc(cx + dir * eyeDx - r * 0.02, eyeY - r * 0.02, r * 0.025, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = eyeColor;
    }
  }

  // Mouth expression
  ctx.strokeStyle = '#4B2418';
  ctx.lineWidth = Math.max(1.5, r * 0.065);
  ctx.beginPath();
  if (mood === 'win' || mood === 'happy') {
    ctx.arc(cx, cy + r * 0.16, r * 0.14, 0.2, Math.PI - 0.2);
  } else if (mood === 'hurt' || mood === 'loss') {
    ctx.arc(cx, cy + r * 0.3, r * 0.12, Math.PI + 0.3, -0.3);
  } else {
    ctx.moveTo(cx - r * 0.1, cy + r * 0.22);
    ctx.quadraticCurveTo(cx, cy + r * 0.26, cx + r * 0.11, cy + r * 0.21);
  }
  ctx.stroke();
}

function drawWeaver(ctx, cx, cy, r, mood) {
  paintBackdrop(ctx, cx, cy, r, '#2D6B4A', '#122E21');
  // Emerald guild cloak & gold trim
  ctx.fillStyle = '#186E42';
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.72, r * 0.7, Math.PI, 0);
  ctx.fill();
  // Warm face with subtle cheek blush & shading
  const faceG = ctx.createRadialGradient(cx - r * 0.1, cy - r * 0.08, r * 0.05, cx, cy + r * 0.04, r * 0.44);
  faceG.addColorStop(0, '#FFE0BE');
  faceG.addColorStop(1, '#DDA274');
  ctx.fillStyle = faceG;
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.04, r * 0.42, 0, Math.PI * 2);
  ctx.fill();
  // Auburn hood/hair
  ctx.fillStyle = '#73341D';
  ctx.beginPath();
  ctx.arc(cx, cy - r * 0.12, r * 0.46, Math.PI * 0.92, Math.PI * 2.08);
  ctx.fill();
  // Gold collar trim & brooch
  ctx.strokeStyle = '#F2C041';
  ctx.lineWidth = Math.max(1.5, r * 0.07);
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.56, r * 0.25, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.fillStyle = '#F2C041';
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.56, r * 0.11, 0, Math.PI * 2);
  ctx.fill();
  drawEyesAndMouth(ctx, cx, cy + r * 0.02, r, mood);
}

function drawPip(ctx, cx, cy, r, mood) {
  paintBackdrop(ctx, cx, cy, r, '#82282B', '#330F13');
  // Crimson waistcoat
  ctx.fillStyle = '#A82632';
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.74, r * 0.68, Math.PI, 0);
  ctx.fill();
  // Fox ears
  ctx.fillStyle = '#D96426';
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx + dir * r * 0.16, cy - r * 0.28);
    ctx.lineTo(cx + dir * r * 0.44, cy - r * 0.68);
    ctx.lineTo(cx + dir * r * 0.42, cy - r * 0.16);
    ctx.closePath();
    ctx.fill();
  }
  // Fox head + white cheek fur
  ctx.fillStyle = '#E57428';
  ctx.beginPath();
  ctx.ellipse(cx, cy + r * 0.04, r * 0.44, r * 0.38, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFF0D6';
  ctx.beginPath();
  ctx.ellipse(cx, cy + r * 0.16, r * 0.32, r * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();
  // Quill feather tucked behind ear
  ctx.strokeStyle = '#FFF5CC';
  ctx.lineWidth = Math.max(1.5, r * 0.07);
  ctx.beginPath();
  ctx.moveTo(cx + r * 0.22, cy - r * 0.2);
  ctx.lineTo(cx + r * 0.56, cy - r * 0.54);
  ctx.stroke();
  drawEyesAndMouth(ctx, cx, cy, r, mood);
  ctx.fillStyle = '#24130D';
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.1, r * 0.075, 0, Math.PI * 2);
  ctx.fill();
}

function drawMaren(ctx, cx, cy, r, mood) {
  paintBackdrop(ctx, cx, cy, r, '#1C4B85', '#0D2240');
  // Sapphire velvet cloak
  ctx.fillStyle = '#185094';
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.72, r * 0.7, Math.PI, 0);
  ctx.fill();
  // Silver coiffure & face
  ctx.fillStyle = '#E2ECFA';
  ctx.beginPath();
  ctx.arc(cx, cy - r * 0.05, r * 0.48, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F2C9A8';
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.06, r * 0.38, 0, Math.PI * 2);
  ctx.fill();
  // Crescent diadem
  ctx.fillStyle = '#FFE084';
  ctx.beginPath();
  ctx.arc(cx, cy - r * 0.36, r * 0.12, 0.2, Math.PI - 0.2);
  ctx.fill();
  drawEyesAndMouth(ctx, cx, cy + r * 0.04, r, mood, '#16355E');
}

function drawAlder(ctx, cx, cy, r, mood) {
  paintBackdrop(ctx, cx, cy, r, '#5B3E17', '#291808');
  // Scholarly robe
  ctx.fillStyle = '#4B3219';
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.74, r * 0.68, Math.PI, 0);
  ctx.fill();
  // Owl head plumage
  ctx.fillStyle = '#8F6232';
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.02, r * 0.46, 0, Math.PI * 2);
  ctx.fill();
  // Cream facial disc
  ctx.fillStyle = '#F5E7C8';
  ctx.beginPath();
  ctx.arc(cx - r * 0.16, cy, r * 0.2, 0, Math.PI * 2);
  ctx.arc(cx + r * 0.16, cy, r * 0.2, 0, Math.PI * 2);
  ctx.fill();
  // Brass spectacles
  ctx.strokeStyle = '#E8A838';
  ctx.lineWidth = Math.max(1.4, r * 0.06);
  ctx.beginPath();
  ctx.arc(cx - r * 0.18, cy, r * 0.15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx + r * 0.18, cy, r * 0.15, 0, Math.PI * 2);
  ctx.stroke();
  drawEyesAndMouth(ctx, cx, cy + r * 0.04, r, mood, '#2A180B');
  // Owl beak
  ctx.fillStyle = '#E89B12';
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.07, cy + r * 0.06);
  ctx.lineTo(cx + r * 0.07, cy + r * 0.06);
  ctx.lineTo(cx, cy + r * 0.21);
  ctx.closePath();
  ctx.fill();
}

const PORTRAITS = {
  weaver: drawWeaver,
  pip: drawPip,
  maren: drawMaren,
  alder: drawAlder,
};

export function drawPortraitMedallion(ctx, id, cx, cy, r, mood = 'normal', ringColor = '#D4A13B') {
  ctx.save();
  // Drop shadow
  ctx.fillStyle = 'rgba(12,7,3,0.45)';
  ctx.beginPath();
  ctx.arc(cx + 2, cy + 4, r + 4, 0, Math.PI * 2);
  ctx.fill();

  // Clip interior portrait
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  const fn = PORTRAITS[id] ?? drawWeaver;
  fn(ctx, cx, cy, r, mood);
  ctx.restore();

  // Riveted brass frame ring
  const rg = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  rg.addColorStop(0, '#FFE48E');
  rg.addColorStop(0.5, ringColor);
  rg.addColorStop(1, '#70490D');
  ctx.strokeStyle = rg;
  ctx.lineWidth = Math.max(3, r * 0.15);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
