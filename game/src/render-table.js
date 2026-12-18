// Painterly sunlit guild parlour table, 3D draw/discard stacks, HUD plaques, and duel arena.
import { drawAnimations } from './animations.js';
import { drawPortraitMedallion } from './art-portraits.js';
import { previewCardCombos } from './combos.js';
import { drawCard, drawCardBack, roundRectPath } from './render-cards.js';

let cachedTableSurface = null;

function buildTableSurface() {
  if (typeof document === 'undefined') return null;
  const off = document.createElement('canvas');
  off.width = 1280;
  off.height = 720;
  const c = off.getContext('2d');

  // Carved honey-walnut wood surround
  const woodG = c.createLinearGradient(0, 0, 1280, 720);
  woodG.addColorStop(0, '#6E4020');
  woodG.addColorStop(0.45, '#522E15');
  woodG.addColorStop(1, '#391E0D');
  c.fillStyle = woodG;
  c.fillRect(0, 0, 1280, 720);

  // Subtle plank & woodgrain streaks
  c.strokeStyle = 'rgba(28,12,4,0.22)';
  c.lineWidth = 2;
  for (let y = 24; y < 720; y += 52) {
    c.beginPath();
    c.moveTo(0, y);
    c.bezierCurveTo(380, y + 6, 860, y - 5, 1280, y + 2);
    c.stroke();
  }

  // Carved wood inner bevel shadow
  c.fillStyle = 'rgba(18,8,2,0.55)';
  roundRectPath(c, 38, 28, 1204, 664, 22);
  c.fill();

  // Woven royal-emerald baize playmat
  const feltG = c.createRadialGradient(540, 260, 60, 640, 360, 700);
  feltG.addColorStop(0, '#22724B');
  feltG.addColorStop(0.55, '#175939');
  feltG.addColorStop(1, '#0F3D27');
  c.fillStyle = feltG;
  roundRectPath(c, 44, 34, 1192, 652, 18);
  c.fill();

  // Deterministic cloth stipple weave on felt
  c.save();
  roundRectPath(c, 44, 34, 1192, 652, 18);
  c.clip();
  c.fillStyle = 'rgba(255,245,210,0.025)';
  for (let i = 0; i < 2400; i += 1) {
    const px = 48 + ((i * 97) % 1184);
    const py = 38 + ((i * 53) % 644);
    c.fillRect(px, py, 2, 2);
  }
  // Diagonal warm upper-left sunbeam wash
  const beam = c.createLinearGradient(60, 20, 960, 620);
  beam.addColorStop(0, 'rgba(255,234,165,0.22)');
  beam.addColorStop(0.45, 'rgba(255,220,140,0.08)');
  beam.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = beam;
  c.beginPath();
  c.moveTo(44, 34);
  c.lineTo(520, 34);
  c.lineTo(1060, 686);
  c.lineTo(310, 686);
  c.closePath();
  c.fill();
  c.restore();

  // Double-stitched gold border filigree on felt
  c.strokeStyle = 'rgba(232, 188, 86, 0.52)';
  c.lineWidth = 2;
  roundRectPath(c, 58, 46, 1164, 628, 13);
  c.stroke();
  c.setLineDash([7, 5]);
  c.strokeStyle = 'rgba(255, 229, 152, 0.34)';
  c.lineWidth = 1.2;
  roundRectPath(c, 65, 53, 1150, 614, 10);
  c.stroke();
  c.setLineDash([]);

  // Antique riveted brass corner brackets
  const corners = [
    [14, 14, 1, 1],
    [1266, 14, -1, 1],
    [14, 706, 1, -1],
    [1266, 706, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    c.fillStyle = '#C99635';
    c.beginPath();
    c.moveTo(cx, cy);
    c.lineTo(cx + dx * 42, cy);
    c.lineTo(cx + dx * 42, cy + dy * 11);
    c.lineTo(cx + dx * 11, cy + dy * 11);
    c.lineTo(cx + dx * 11, cy + dy * 42);
    c.lineTo(cx, cy + dy * 42);
    c.closePath();
    c.fill();
    c.fillStyle = '#4A2C0A';
    c.beginPath();
    c.arc(cx + dx * 6, cy + dy * 6, 2.2, 0, Math.PI * 2);
    c.arc(cx + dx * 32, cy + dy * 5.5, 2, 0, Math.PI * 2);
    c.arc(cx + dx * 5.5, cy + dy * 32, 2, 0, Math.PI * 2);
    c.fill();
  }
  return off;
}

export function drawTableBackdrop(ctx) {
  if (!cachedTableSurface) cachedTableSurface = buildTableSurface();
  if (cachedTableSurface) {
    ctx.drawImage(cachedTableSurface, 0, 0);
  } else {
    ctx.fillStyle = '#175939';
    ctx.fillRect(0, 0, 1280, 720);
  }

  // Miniature brass parlour lantern on upper-left ledge
  const lx = 54;
  const ly = 72;
  const halo = ctx.createRadialGradient(lx, ly, 4, lx, ly, 62);
  halo.addColorStop(0, 'rgba(255,222,124,0.45)');
  halo.addColorStop(1, 'rgba(255,180,60,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(lx, ly, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#D49A2A';
  ctx.fillRect(lx - 11, ly - 15, 22, 4);
  ctx.fillRect(lx - 12, ly + 12, 24, 5);
  ctx.fillStyle = '#FFE899';
  ctx.fillRect(lx - 8, ly - 11, 16, 23);
  ctx.strokeStyle = '#523212';
  ctx.lineWidth = 2;
  ctx.strokeRect(lx - 8, ly - 11, 16, 23);

  // Stacked gold guild coins on upper-right ledge
  for (let s = 0; s < 4; s += 1) {
    const cy = 94 - s * 4.5;
    ctx.fillStyle = s % 2 === 0 ? '#E8AD35' : '#FFD96B';
    ctx.strokeStyle = '#734808';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(1224, cy, 14, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}

function drawHealthBar(ctx, x, y, w, h, hp, maxHp, ward, accent = '#28A866') {
  ctx.save();
  ctx.fillStyle = '#1E120A';
  roundRectPath(ctx, x, y, w, h, h * 0.45);
  ctx.fill();
  ctx.strokeStyle = '#9C7430';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const ratio = Math.max(0, Math.min(1, hp / Math.max(1, maxHp)));
  if (ratio > 0) {
    const fg = ctx.createLinearGradient(x, y, x, y + h);
    fg.addColorStop(0, accent);
    fg.addColorStop(1, '#124D2E');
    ctx.fillStyle = fg;
    roundRectPath(ctx, x + 2, y + 2, Math.max(8, (w - 4) * ratio), h - 4, h * 0.4);
    ctx.fill();
  }
  ctx.fillStyle = '#FFF9E8';
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`HP ${hp}/${maxHp}`, x + w * 0.5, y + h * 0.54);

  if (ward > 0) {
    const wx = x + w + 8;
    ctx.fillStyle = '#1A75D2';
    roundRectPath(ctx, wx, y - 1, 64, h + 2, 7);
    ctx.fill();
    ctx.strokeStyle = '#9BD2FF';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 11.5px system-ui, sans-serif';
    ctx.fillText(`WRD ${ward}`, wx + 32, y + h * 0.54);
  }
  ctx.restore();
}

function drawBraidedLink(ctx, x1, y1, x2, y2, link, time) {
  ctx.save();
  const labelText = link.badge ?? link.name ?? 'SYNERGY';
  const midX = (x1 + x2) * 0.5;
  const midY = Math.min(y1, y2) - 36;
  // Two braided silk sine ribbons
  for (let strand = 0; strand < 2; strand += 1) {
    ctx.strokeStyle = strand === 0 ? link.color : link.accent;
    ctx.lineWidth = 4;
    ctx.shadowColor = link.color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    const steps = 28;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * midX + t * t * x2;
      const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * midY + t * t * y2;
      const wave = Math.sin(t * Math.PI * 5 + time * 4 + strand * Math.PI) * 4.5;
      if (i === 0) ctx.moveTo(bx, by + wave);
      else ctx.lineTo(bx, by + wave);
    }
    ctx.stroke();
  }

  // Glowing synergy badge above braided arc
  ctx.shadowBlur = 0;
  ctx.font = 'bold 12px system-ui, sans-serif';
  const tw = ctx.measureText(labelText).width + 24;
  ctx.fillStyle = '#24140A';
  roundRectPath(ctx, midX - tw * 0.5, midY - 22, tw, 24, 12);
  ctx.fill();
  ctx.strokeStyle = '#FFD55E';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.fillStyle = '#FFE894';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(labelText, midX, midY - 10);
  ctx.restore();
}

function drawTargetingArc(ctx, x0, y0, x1, y1, color = '#FFD55E') {
  ctx.save();
  const cx = Math.max(x0, x1) + 178;
  const cy = (y0 + y1) * 0.5 + 8;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.4;
  ctx.setLineDash([10, 7]);
  ctx.shadowColor = color;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo(cx, cy, x1, y1);
  ctx.stroke();
  ctx.setLineDash([]);

  // Arrowhead at target end
  const ang = Math.atan2(y1 - cy, x1 - cx);
  ctx.translate(x1, y1);
  ctx.rotate(ang);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(9, 0);
  ctx.lineTo(-9, -7);
  ctx.lineTo(-5, 0);
  ctx.lineTo(-9, 7);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawDeckAndDiscard(ctx, duel) {
  // 3D thickness-stacked Draw Deck on left felt
  const dx = 122;
  const dy = 352;
  const stackCount = Math.min(6, Math.max(1, Math.ceil(duel.player.deck.length / 3)));
  for (let i = 0; i < stackCount; i += 1) {
    const off = (stackCount - 1 - i) * 2.6;
    drawCardBack(ctx, dx - off, dy - off * 1.1, 78, 112, 0, i === 0);
  }
  ctx.fillStyle = 'rgba(26,15,8,0.86)';
  roundRectPath(ctx, dx - 44, dy + 64, 88, 22, 8);
  ctx.fill();
  ctx.strokeStyle = '#C99635';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#FFE9A8';
  ctx.font = 'bold 11.5px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`DECK ${duel.player.deck.length}`, dx, dy + 75);

  // Angled face-up Discard Fan on right felt
  const rx = 1152;
  const ry = 352;
  if (duel.player.discard.length > 0) {
    const topSlice = duel.player.discard.slice(-3);
    topSlice.forEach((card, idx) => {
      const ang = (idx - (topSlice.length - 1) * 0.5) * 0.12;
      drawCard(ctx, card, rx + idx * 4, ry - idx * 2, 78, 112, { angle: ang, compact: true });
    });
  } else {
    ctx.strokeStyle = 'rgba(232,190,90,0.35)';
    ctx.setLineDash([5, 5]);
    roundRectPath(ctx, rx - 39, ry - 56, 78, 112, 8);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.fillStyle = 'rgba(26,15,8,0.86)';
  roundRectPath(ctx, rx - 48, ry + 64, 96, 22, 8);
  ctx.fill();
  ctx.strokeStyle = '#C99635';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#FFE9A8';
  ctx.font = 'bold 11.5px system-ui, sans-serif';
  ctx.fillText(`DISCARD ${duel.player.discard.length}`, rx, ry + 75);
}

export function drawDuelTable(ctx, appState, anim) {
  const duel = appState.duel;
  appState.hitboxes.handCards = [];
  appState.hitboxes.buttons = [];
  drawTableBackdrop(ctx);

  // Top Rival Plaque
  const rMood = duel.rival.hp <= 0 ? 'loss' : duel.player.hp <= 0 ? 'win' : 'normal';
  drawPortraitMedallion(ctx, duel.rival.id, 112, 86, 33, rMood, duel.rival.accent);
  ctx.fillStyle = 'rgba(24,14,7,0.85)';
  roundRectPath(ctx, 154, 52, 260, 68, 12);
  ctx.fill();
  ctx.strokeStyle = '#C99635';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#FFF4D4';
  ctx.font = 'bold 14.5px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(duel.rival.name, 166, 70, 240);
  drawHealthBar(ctx, 166, 86, 158, 22, duel.rival.hp, duel.rival.maxHp, duel.rival.ward, '#D93644');

  // Rival 4-card hand fan at top center
  const rHandCount = Math.min(4, Math.max(1, duel.rival.hand.length));
  const rSpan = 42;
  for (let i = 0; i < rHandCount; i += 1) {
    const t = rHandCount === 1 ? 0 : i - (rHandCount - 1) * 0.5;
    drawCardBack(ctx, 640 + t * rSpan, 70 + Math.abs(t) * 2.5, 52, 74, t * 0.09, true);
  }
  ctx.fillStyle = 'rgba(22,12,6,0.84)';
  roundRectPath(ctx, 590, 108, 100, 18, 8);
  ctx.fill();
  ctx.fillStyle = '#F7DBA0';
  ctx.font = 'bold 10.5px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`RIVAL HAND: ${duel.rival.hand.length}`, 640, 117.5);

  // Top-Right Score & Turn Plaque + Small Sound/Help Buttons
  ctx.fillStyle = 'rgba(24,14,7,0.86)';
  roundRectPath(ctx, 944, 52, 244, 64, 12);
  ctx.fill();
  ctx.strokeStyle = '#C99635';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#FFE48E';
  ctx.font = 'bold 14px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`SCORE ${duel.score}`, 960, 72);
  ctx.fillStyle = '#D8EBD8';
  ctx.font = 'bold 12.5px system-ui, sans-serif';
  ctx.fillText(`TURN ${duel.turnNumber}`, 960, 96);

  const btnSpecs = [
    { id: 'help', x: 1094, y: 66, w: 38, h: 34, label: '?', title: 'Rules [H]' },
    { id: 'mute', x: 1138, y: 66, w: 38, h: 34, label: appState.muted ? 'OFF' : 'SFX', title: 'Mute [M]' },
  ];
  for (const b of btnSpecs) {
    const hovered = appState.hoveredButton === b.id;
    ctx.fillStyle = hovered ? '#8F5B19' : '#3C2312';
    roundRectPath(ctx, b.x, b.y, b.w, b.h, 7);
    ctx.fill();
    ctx.strokeStyle = '#D4A13B';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.fillStyle = '#FFF5D4';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w * 0.5, b.y + b.h * 0.52);
    appState.hitboxes.buttons.push({ id: b.id, x: b.x, y: b.y, w: b.w, h: b.h });
  }

  // Upper-Center Rival 2 Telegraphed Intent Cards
  const intents = duel.rival.intentCards;
  intents.forEach((ic, idx) => {
    const ix = 640 + (idx - (intents.length - 1) * 0.5) * 94;
    drawCard(ctx, ic, ix, 181, 76, 104, { compact: true, angle: (idx - 0.5) * 0.05 });
  });
  const intentText = `RIVAL INTENT: ${duel.rival.intentAttack} ATK  •  +${duel.rival.intentWard} WARD`;
  ctx.font = 'bold 12px system-ui, sans-serif';
  const itw = ctx.measureText(intentText).width + 32;
  ctx.fillStyle = 'rgba(38,14,14,0.92)';
  roundRectPath(ctx, 640 - itw * 0.5, 237, itw, 24, 11);
  ctx.fill();
  ctx.strokeStyle = '#E87358';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#FFE4D8';
  ctx.textAlign = 'center';
  ctx.fillText(intentText, 640, 249.5);

  // 3D Draw Deck & Angled Discard Fan
  drawDeckAndDiscard(ctx, duel);

  // Mid-Clash Arena (played cards + braided synergy link + mid-snap angled card)
  const played = duel.playedLane;
  const lanePositions = [];
  if (played.length > 0) {
    const spacing = played.length >= 3 ? 124 : 138;
    played.forEach((entry, idx) => {
      const lx = 640 + (idx - (played.length - 1) * 0.5) * spacing;
      const ly = 365 + (idx % 2 === 1 ? -3 : 3);
      lanePositions.push({ x: lx, y: ly, entry });
    });

    lanePositions.forEach((pos, idx) => {
      drawCard(ctx, pos.entry.card, pos.x, pos.y, 100, 140, {
        angle: pos.entry.angle ?? 0,
        motionTrail: Math.abs(pos.entry.angle ?? 0) > 0.04,
      });
      if (idx > 0 && pos.entry.synergy) {
        const prev = lanePositions[idx - 1];
        drawBraidedLink(ctx, prev.x + 26, prev.y - 38, pos.x - 26, pos.y - 38, pos.entry.synergy, anim.time);
      }
    });
  } else {
    ctx.strokeStyle = 'rgba(255,230,158,0.22)';
    ctx.setLineDash([8, 6]);
    roundRectPath(ctx, 440, 314, 400, 106, 14);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(255,242,202,0.68)';
    ctx.font = 'bold 13.5px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('PLAY CARDS HERE TO WEAVE SUIT SYNERGIES', 640, 367);
  }

  // Animations (snap-ripples, sparks, arena popups) strictly inside center arena
  drawAnimations(ctx, anim);

  // Player Medallion, HP/Ward, Energy Gems
  const pMood = duel.player.hp <= 0 ? 'loss' : duel.rival.hp <= 0 ? 'win' : 'normal';
  drawPortraitMedallion(ctx, 'weaver', 112, 608, 36, pMood, '#E8B342');
  ctx.fillStyle = 'rgba(24,14,7,0.88)';
  roundRectPath(ctx, 158, 566, 244, 84, 12);
  ctx.fill();
  ctx.strokeStyle = '#C99635';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#FFF5D6';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Weaver (You)', 170, 584);
  drawHealthBar(ctx, 170, 597, 154, 21, duel.player.hp, duel.player.maxHp, duel.player.ward, '#26B56A');

  // Energy Crystal Row
  ctx.fillStyle = '#FFE48E';
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.fillText(`ENERGY ${duel.player.energy}/${duel.player.maxEnergy}`, 170, 634);
  for (let e = 0; e < duel.player.maxEnergy; e += 1) {
    const gx = 278 + e * 21;
    const gy = 634;
    const lit = e < duel.player.energy;
    ctx.fillStyle = lit ? '#F7B731' : '#3A281A';
    ctx.strokeStyle = lit ? '#FFF5B8' : '#73583D';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(gx, gy - 7);
    ctx.lineTo(gx + 6, gy);
    ctx.lineTo(gx, gy + 7);
    ctx.lineTo(gx - 6, gy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Curved 5-Card Player Hand Fan
  const hand = duel.player.hand;
  const activeIdx = appState.hoveredCard >= 0 ? appState.hoveredCard : appState.selectedCard;
  const cardW = 112;
  const cardH = 160;
  const spacing = hand.length <= 4 ? 118 : hand.length === 5 ? 106 : 92;
  const handDraws = [];

  for (let i = 0; i < hand.length; i += 1) {
    const offset = i - (hand.length - 1) * 0.5;
    const ang = offset * 0.048; // ~ -8 deg to +8 deg
    const isLifted = i === activeIdx && appState.screen === 'play';
    const baseY = 588 + offset * offset * 3.8;
    const cx = 668 + offset * spacing;
    const cy = isLifted ? baseY - 32 : baseY;
    const card = hand[i];
    const affordable = duel.player.energy >= card.cost;
    const preview = previewCardCombos(duel.turn, card);
    handDraws.push({ i, card, cx, cy, ang, isLifted, affordable, preview });
  }

  // Draw non-lifted cards first, lifted card last so it sits cleanly on top
  for (const item of handDraws) {
    if (item.isLifted) continue;
    drawCard(ctx, item.card, item.cx, item.cy, cardW, cardH, {
      angle: item.ang,
      playable: item.affordable,
      dimmed: !item.affordable,
      synergyGlow: item.preview.labels.length > 0 && item.affordable ? '#7BE3A5' : null,
    });
    appState.hitboxes.handCards.push({ index: item.i, x: item.cx - cardW * 0.5, y: item.cy - cardH * 0.5, w: cardW, h: cardH });
  }

  const liftedItem = handDraws.find((d) => d.isLifted);
  if (liftedItem) {
    const { i, card, cx, cy, ang, affordable, preview } = liftedItem;
    // Graceful curved dashed golden targeting arc sweeping around right flank toward Rival / Arena
    if (affordable) {
      const targetX = card.attack > 0 ? 748 : 832;
      const targetY = card.attack > 0 ? 212 : 362;
      drawTargetingArc(ctx, cx + 52, cy - cardH * 0.28, targetX, targetY, preview.synergy ? '#FFE26A' : '#F4C14E');
    }
    drawCard(ctx, card, cx, cy, cardW, cardH, {
      angle: ang * 0.35,
      lifted: true,
      playable: affordable,
      dimmed: !affordable,
      synergyGlow: preview.labels.length > 0 ? '#FFE26A' : '#FFD65C',
    });
    appState.hitboxes.handCards.push({ index: i, x: cx - cardW * 0.5, y: cy - cardH * 0.5, w: cardW, h: cardH });

    // Clean tooltip pill right above lifted card
    const tipText = preview.labels.length > 0
      ? `${preview.labels[0]} • ${card.summary}`
      : affordable
        ? `${card.name}: ${card.summary}`
        : `Need ${card.cost} Energy`;
    ctx.font = 'bold 11.5px system-ui, sans-serif';
    const tw = ctx.measureText(tipText).width + 22;
    ctx.fillStyle = 'rgba(22,13,6,0.92)';
    roundRectPath(ctx, cx - tw * 0.5, cy - cardH * 0.5 - 32, tw, 24, 10);
    ctx.fill();
    ctx.strokeStyle = preview.labels.length > 0 ? '#FFE169' : '#C99635';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = preview.labels.length > 0 ? '#FFE994' : '#FFF4D4';
    ctx.textAlign = 'center';
    ctx.fillText(tipText, cx, cy - cardH * 0.5 - 20);
  }

  // Gleaming END TURN [E] Button at bottom-right
  const endBtn = { id: 'end_turn', x: 1036, y: 582, w: 174, h: 54 };
  const endHover = appState.hoveredButton === 'end_turn';
  const btnG = ctx.createLinearGradient(endBtn.x, endBtn.y, endBtn.x, endBtn.y + endBtn.h);
  btnG.addColorStop(0, endHover ? '#F5C953' : '#DAA130');
  btnG.addColorStop(1, endHover ? '#9E6810' : '#7A4D09');
  ctx.fillStyle = btnG;
  roundRectPath(ctx, endBtn.x, endBtn.y, endBtn.w, endBtn.h, 12);
  ctx.fill();
  ctx.strokeStyle = '#FFF0B5';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#241205';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('END TURN [E]', endBtn.x + endBtn.w * 0.5, endBtn.y + endBtn.h * 0.53);
  appState.hitboxes.buttons.push(endBtn);
}
