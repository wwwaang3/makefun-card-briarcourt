// High-craft card stock, color+shape suit crests, card backs, and thumbnail-legible badges.
import { drawCardArt } from './art-cards.js';
import { SUITS } from './cards.js';

export function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

/**
 * Distinct geometric suit crest (8-point sunburst, crescent wave, three-leaf crown, twin-flame).
 */
export function drawSuitCrest(ctx, suitId, cx, cy, r, withBadge = true) {
  const suit = SUITS[suitId] ?? SUITS.solar;
  ctx.save();
  if (withBadge) {
    const bg = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.25, r * 0.1, cx, cy, r);
    bg.addColorStop(0, suit.light);
    bg.addColorStop(0.45, suit.color);
    bg.addColorStop(1, suit.dark);
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFF5D2';
    ctx.lineWidth = Math.max(1.4, r * 0.12);
    ctx.stroke();
  }

  ctx.fillStyle = '#FFFDF5';
  ctx.strokeStyle = '#2B170B';
  ctx.lineWidth = Math.max(0.8, r * 0.06);
  const ir = r * 0.62;

  if (suit.crest === 'sunburst') {
    ctx.beginPath();
    for (let i = 0; i < 16; i += 1) {
      const a = (Math.PI * 2 * i) / 16 - Math.PI / 2;
      const dist = i % 2 === 0 ? ir * 1.05 : ir * 0.48;
      const px = cx + Math.cos(a) * dist;
      const py = cy + Math.sin(a) * dist;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (suit.crest === 'wave') {
    // Bold crescent wave crest
    ctx.beginPath();
    ctx.arc(cx + ir * 0.12, cy, ir * 0.92, Math.PI * 0.35, Math.PI * 1.65);
    ctx.quadraticCurveTo(cx - ir * 0.1, cy + ir * 0.15, cx + ir * 0.42, cy + ir * 0.56);
    ctx.quadraticCurveTo(cx - ir * 0.05, cy - ir * 0.05, cx + ir * 0.42, cy - ir * 0.52);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (suit.crest === 'trefoil') {
    // Three-leaf crown crest
    const pts = [
      [0, -0.44],
      [-0.4, 0.24],
      [0.4, 0.24],
    ];
    for (const [dx, dy] of pts) {
      ctx.beginPath();
      ctx.arc(cx + dx * ir, cy + dy * ir, ir * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillRect(cx - ir * 0.1, cy + ir * 0.25, ir * 0.2, ir * 0.56);
  } else {
    // Twin-flame crest
    ctx.beginPath();
    ctx.moveTo(cx - ir * 0.12, cy - ir * 0.98);
    ctx.quadraticCurveTo(cx + ir * 0.62, cy - ir * 0.2, cx + ir * 0.55, cy + ir * 0.46);
    ctx.quadraticCurveTo(cx + ir * 0.22, cy + ir * 0.92, cx - ir * 0.04, cy + ir * 0.9);
    ctx.quadraticCurveTo(cx - ir * 0.68, cy + ir * 0.72, cx - ir * 0.55, cy + ir * 0.08);
    ctx.quadraticCurveTo(cx - ir * 0.35, cy - ir * 0.45, cx - ir * 0.12, cy - ir * 0.98);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export function drawCardBack(ctx, cx, cy, w, h, angle = 0, shadow = true) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  const x = -w * 0.5;
  const y = -h * 0.5;
  const rad = Math.max(5, w * 0.08);

  if (shadow) {
    ctx.fillStyle = 'rgba(8,5,2,0.42)';
    roundRectPath(ctx, x + 3, y + 6, w, h, rad);
    ctx.fill();
  }

  // Thick parchment rim
  ctx.fillStyle = '#EFE3C4';
  roundRectPath(ctx, x, y, w, h, rad);
  ctx.fill();
  ctx.strokeStyle = '#3B2514';
  ctx.lineWidth = Math.max(1.2, w * 0.02);
  ctx.stroke();

  // Royal walnut & emerald tapestry interior
  const inset = Math.max(4, w * 0.075);
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, '#1B4F37');
  g.addColorStop(0.5, '#123A27');
  g.addColorStop(1, '#26170D');
  ctx.fillStyle = g;
  roundRectPath(ctx, x + inset, y + inset, w - inset * 2, h - inset * 2, rad * 0.6);
  ctx.fill();
  ctx.strokeStyle = '#D6A43D';
  ctx.lineWidth = Math.max(1, w * 0.018);
  ctx.stroke();

  // Center guild compass diamond
  const dr = Math.min(w, h) * 0.22;
  ctx.fillStyle = '#E8B342';
  ctx.beginPath();
  ctx.moveTo(0, -dr);
  ctx.lineTo(dr * 0.72, 0);
  ctx.lineTo(0, dr);
  ctx.lineTo(-dr * 0.72, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#123A27';
  ctx.beginPath();
  ctx.arc(0, 0, dr * 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawCard(ctx, card, cx, cy, w, h, opts = {}) {
  const {
    angle = 0,
    lifted = false,
    playable = true,
    synergyGlow = null,
    dimmed = false,
    compact = false,
    motionTrail = false,
  } = opts;

  const suit = SUITS[card.suit] ?? SUITS.solar;
  const s = w / 116;
  const x = -w * 0.5;
  const y = -h * 0.5;
  const rad = 8 * s;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  // Subtle motion streak behind mid-snap card
  if (motionTrail) {
    ctx.save();
    for (let t = 1; t <= 3; t += 1) {
      ctx.globalAlpha = 0.14 * (4 - t) * 0.45;
      ctx.fillStyle = suit.light;
      roundRectPath(ctx, x - t * 9 * s, y + t * 5 * s, w, h, rad);
      ctx.fill();
    }
    ctx.restore();
  }

  // Soft cast shadow (elongated when lifted)
  ctx.fillStyle = lifted ? 'rgba(6,4,2,0.56)' : 'rgba(8,5,2,0.38)';
  const sxOff = lifted ? 8 * s : 3 * s;
  const syOff = lifted ? 22 * s : 6 * s;
  roundRectPath(ctx, x + sxOff, y + syOff, w, h, rad);
  ctx.fill();

  // Glow halo for synergy / hover
  if (lifted || synergyGlow) {
    ctx.save();
    ctx.shadowColor = synergyGlow ?? '#FFD65C';
    ctx.shadowBlur = (lifted ? 20 : 14) * s;
    ctx.strokeStyle = synergyGlow ?? '#FFE384';
    ctx.lineWidth = 3 * s;
    roundRectPath(ctx, x - 1.5 * s, y - 1.5 * s, w + 3 * s, h + 3 * s, rad + 1 * s);
    ctx.stroke();
    ctx.restore();
  }

  // 3px layered lower parchment paper edge thickness
  ctx.fillStyle = '#B7A27A';
  roundRectPath(ctx, x, y + 3.2 * s, w, h, rad);
  ctx.fill();

  // Thick cream parchment stock
  const stockG = ctx.createLinearGradient(x, y, x, y + h);
  stockG.addColorStop(0, '#FCF6E6');
  stockG.addColorStop(0.65, '#F2E5C6');
  stockG.addColorStop(1, '#E4D0A8');
  ctx.fillStyle = stockG;
  roundRectPath(ctx, x, y, w, h, rad);
  ctx.fill();

  ctx.strokeStyle = lifted ? '#F5C445' : '#3A2515';
  ctx.lineWidth = (lifted ? 2.2 : 1.5) * s;
  ctx.stroke();

  // Beveled vibrant suit inner frame
  const inset = 4.5 * s;
  ctx.fillStyle = suit.tint;
  roundRectPath(ctx, x + inset, y + inset, w - inset * 2, h - inset * 2, rad * 0.72);
  ctx.fill();
  ctx.strokeStyle = suit.color;
  ctx.lineWidth = 2.4 * s;
  ctx.stroke();

  // Artwork window (46% height)
  const artX = x + 8 * s;
  const artY = y + 20 * s;
  const artW = w - 16 * s;
  const artH = h * 0.455;
  drawCardArt(ctx, card.id, artX, artY, artW, artH);
  ctx.strokeStyle = suit.dark;
  ctx.lineWidth = 1.6 * s;
  ctx.strokeRect(artX, artY, artW, artH);

  // Huge Top-Left Cost Gem (>= 28px at s=1 -> r = 14.5px -> 29px diameter)
  const gemR = 14.5 * s;
  const gemX = x + 15 * s;
  const gemY = y + 15 * s;
  const gemG = ctx.createRadialGradient(gemX - 4 * s, gemY - 4 * s, 2 * s, gemX, gemY, gemR);
  gemG.addColorStop(0, playable ? '#FFF2A6' : '#C9C4BA');
  gemG.addColorStop(0.5, playable ? '#E89B12' : '#78736C');
  gemG.addColorStop(1, playable ? '#784505' : '#45413C');
  ctx.fillStyle = gemG;
  ctx.beginPath();
  ctx.arc(gemX, gemY, gemR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#FFF5CE';
  ctx.lineWidth = 1.8 * s;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold ${Math.round(16 * s)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 2.8 * s;
  ctx.strokeStyle = '#2B170B';
  ctx.strokeText(String(card.cost), gemX, gemY + 0.5 * s);
  ctx.fillText(String(card.cost), gemX, gemY + 0.5 * s);

  // Top-Right Color + Shape Suit Crest (29px diameter)
  drawSuitCrest(ctx, card.suit, x + w - 15 * s, y + 15 * s, 14.2 * s, true);

  // Crisp Nameplate Banner
  const nameY = artY + artH + 2 * s;
  const nameH = 20 * s;
  const bannerG = ctx.createLinearGradient(x + 7 * s, nameY, x + w - 7 * s, nameY);
  bannerG.addColorStop(0, suit.dark);
  bannerG.addColorStop(0.5, suit.color);
  bannerG.addColorStop(1, suit.dark);
  ctx.fillStyle = bannerG;
  roundRectPath(ctx, x + 7 * s, nameY, w - 14 * s, nameH, 4 * s);
  ctx.fill();

  ctx.fillStyle = '#FFFDF5';
  ctx.font = `bold ${Math.round((compact ? 11 : 11.5) * s)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(card.name, 0, nameY + nameH * 0.52, w - 20 * s);

  // Oversized Bottom Stat Badge (>= 26px tall) & Concise Keyword with >= 8px bottom margin
  const statY = nameY + nameH + 5 * s;
  const statH = 28 * s;
  const bottomLimit = y + h - 8.5 * s;
  const drawH = Math.min(statH, Math.max(22 * s, bottomLimit - statY));

  if (compact) {
    // Full-width oversized stat pill for compact Intent cards
    ctx.fillStyle = '#24160E';
    roundRectPath(ctx, x + 9 * s, statY, w - 18 * s, drawH, 5 * s);
    ctx.fill();
    ctx.strokeStyle = suit.color;
    ctx.lineWidth = 1.4 * s;
    ctx.stroke();

    ctx.fillStyle = '#FFE999';
    ctx.font = `bold ${Math.round(14.5 * s)}px system-ui, sans-serif`;
    ctx.fillText(`${card.statType} ${card.statValue}`, 0, statY + drawH * 0.53, w - 22 * s);
  } else {
    // Oversized left Stat badge + crisp right Keyword badge
    const statW = (w - 20 * s) * 0.52;
    const keyW = (w - 20 * s) * 0.44;
    const statX = x + 8 * s;
    const keyX = statX + statW + 4 * s;

    ctx.fillStyle = '#24160E';
    roundRectPath(ctx, statX, statY, statW, drawH, 5 * s);
    ctx.fill();
    ctx.strokeStyle = suit.color;
    ctx.lineWidth = 1.4 * s;
    ctx.stroke();

    ctx.fillStyle = '#FFE899';
    ctx.font = `bold ${Math.round(13.5 * s)}px system-ui, sans-serif`;
    ctx.fillText(`${card.statType} ${card.statValue}`, statX + statW * 0.5, statY + drawH * 0.53, statW - 6 * s);

    ctx.fillStyle = suit.dark;
    roundRectPath(ctx, keyX, statY + 1 * s, keyW, drawH - 2 * s, 5 * s);
    ctx.fill();
    ctx.fillStyle = '#FFFDF5';
    ctx.font = `bold ${Math.round(10 * s)}px system-ui, sans-serif`;
    ctx.fillText(card.keyword, keyX + keyW * 0.5, statY + drawH * 0.53, keyW - 6 * s);
  }

  if (dimmed) {
    ctx.fillStyle = 'rgba(20, 14, 10, 0.34)';
    roundRectPath(ctx, x, y, w, h, rad);
    ctx.fill();
  }
  ctx.restore();
}
