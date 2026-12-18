// Title, Victory, Defeat, and Rules/Codex screen renderers with interactive hitboxes.
import { drawVictoryConfetti } from './animations.js';
import { drawPortraitMedallion } from './art-portraits.js';
import { getCardDef, RIVALS, SHOWCASE_CARD_IDS, SUITS } from './cards.js';
import { drawCard, drawSuitCrest, roundRectPath } from './render-cards.js';
import { drawDuelTable, drawTableBackdrop } from './render-table.js';
import { SCREEN_DEFEAT, SCREEN_PLAY, SCREEN_TITLE, SCREEN_VICTORY } from './state.js';

function drawBrassButton(ctx, hitboxes, id, x, y, w, h, label, primary = true, hovered = false) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  if (primary) {
    g.addColorStop(0, hovered ? '#FCE077' : '#E8B338');
    g.addColorStop(1, hovered ? '#B07414' : '#8A560B');
  } else {
    g.addColorStop(0, hovered ? '#593A21' : '#3E2615');
    g.addColorStop(1, hovered ? '#362010' : '#241409');
  }
  ctx.fillStyle = 'rgba(8,4,2,0.45)';
  roundRectPath(ctx, x + 2, y + 5, w, h, 12);
  ctx.fill();

  ctx.fillStyle = g;
  roundRectPath(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = primary ? '#FFF2BE' : '#C99635';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = primary ? '#241205' : '#FFF1CC';
  ctx.font = 'bold 16.5px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w * 0.5, y + h * 0.52);
  hitboxes.buttons.push({ id, x, y, w, h });
}

function drawTitleScreen(ctx, appState) {
  appState.hitboxes.buttons = [];
  appState.hitboxes.rivals = [];
  appState.hitboxes.handCards = [];
  drawTableBackdrop(ctx);

  // Embossed BRIARCOURT Royal Guild Banner
  const bx = 300;
  const by = 40;
  const bw = 680;
  const bh = 96;
  ctx.fillStyle = 'rgba(18,10,4,0.86)';
  roundRectPath(ctx, bx, by, bw, bh, 16);
  ctx.fill();
  ctx.strokeStyle = '#E8B645';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,235,165,0.42)';
  ctx.lineWidth = 1.2;
  roundRectPath(ctx, bx + 6, by + 6, bw - 12, bh - 12, 12);
  ctx.stroke();

  drawSuitCrest(ctx, 'solar', bx + 48, by + 48, 22, true);
  drawSuitCrest(ctx, 'briar', bx + bw - 48, by + 48, 22, true);
  ctx.fillStyle = '#FFE38C';
  ctx.font = 'bold 42px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BRIARCOURT', 640, by + 37);
  ctx.fillStyle = '#DCECD8';
  ctx.font = 'bold 13.5px system-ui, sans-serif';
  ctx.fillText('SUNLIT GUILD-PARLOUR TACTICAL CARD DUEL', 640, by + 72);

  // 4 Huge Fanned Unique Illustrated Showcase Cards (left-center stage)
  const showcase = SHOWCASE_CARD_IDS.map((id) => getCardDef(id));
  showcase.forEach((card, idx) => {
    const offset = idx - 1.5;
    const cx = 392 + offset * 124;
    const cy = 286 + Math.abs(offset) * 12;
    const ang = offset * 0.08;
    drawCard(ctx, card, cx, cy, 128, 184, { angle: ang, lifted: idx === 1 });
  });

  // 3 Illustrated AI Rival Selector Portrait Cards (right stage)
  ctx.fillStyle = 'rgba(20,12,6,0.84)';
  roundRectPath(ctx, 766, 162, 434, 294, 14);
  ctx.fill();
  ctx.strokeStyle = '#C99635';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.fillStyle = '#FFE694';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('CHOOSE YOUR GUILD RIVAL', 983, 184);

  RIVALS.forEach((rival, idx) => {
    const rx = 782;
    const ry = 202 + idx * 82;
    const rw = 402;
    const rh = 72;
    const selected = appState.rivalIndex === idx;
    ctx.fillStyle = selected ? 'rgba(62,42,14,0.95)' : 'rgba(30,19,10,0.88)';
    roundRectPath(ctx, rx, ry, rw, rh, 10);
    ctx.fill();
    ctx.strokeStyle = selected ? '#FFE169' : '#7A5929';
    ctx.lineWidth = selected ? 2.4 : 1.2;
    ctx.stroke();

    drawPortraitMedallion(ctx, rival.id, rx + 40, ry + 36, 26, selected ? 'happy' : 'normal', rival.accent);
    ctx.fillStyle = '#FFF4D2';
    ctx.font = 'bold 14.5px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${idx + 1}. ${rival.name}`, rx + 78, ry + 25);
    ctx.fillStyle = '#CEDCC8';
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText(rival.tagline, rx + 78, ry + 48);

    // Difficulty pips
    for (let d = 0; d < 3; d += 1) {
      ctx.fillStyle = d < rival.difficulty ? '#F4BD41' : '#4A3826';
      ctx.beginPath();
      ctx.arc(rx + rw - 44 + d * 12, ry + 24, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    appState.hitboxes.rivals.push({ index: idx, x: rx, y: ry, w: rw, h: rh });
  });

  // 3-Step Visual Combo Bar
  const barX = 110;
  const barY = 478;
  const barW = 1060;
  const barH = 82;
  ctx.fillStyle = 'rgba(20,12,6,0.86)';
  roundRectPath(ctx, barX, barY, barW, barH, 14);
  ctx.fill();
  ctx.strokeStyle = '#C99635';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  const comboSteps = [
    { from: 'briar', to: 'solar', title: 'SUNBLOOM', desc: '2× Next Attack' },
    { from: 'tide', to: 'ember', title: 'STEAMFLARE', desc: 'Break Ward +3' },
    { from: 'ember', to: 'briar', title: 'ASHROOT', desc: '+2 Eng & Draw' },
    { from: 'solar', to: 'tide', title: 'MIRROR PRISM', desc: 'Reflect 50% ATK' },
  ];
  comboSteps.forEach((step, idx) => {
    const sx = barX + 26 + idx * 258;
    const sy = barY + 41;
    drawSuitCrest(ctx, step.from, sx + 14, sy - 10, 12, true);
    ctx.fillStyle = '#FFE48E';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('→', sx + 36, sy - 9);
    drawSuitCrest(ctx, step.to, sx + 58, sy - 10, 12, true);
    ctx.fillStyle = '#FFF5D6';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(step.title, sx + 78, sy - 10);
    ctx.fillStyle = '#CBE3CF';
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText(step.desc, sx + 8, sy + 18);
  });

  // Primary CTA Buttons
  drawBrassButton(
    ctx,
    appState.hitboxes,
    'deal_cards',
    450,
    588,
    252,
    58,
    'DEAL CARDS [ENTER]',
    true,
    appState.hoveredButton === 'deal_cards',
  );
  drawBrassButton(
    ctx,
    appState.hitboxes,
    'help',
    724,
    588,
    146,
    58,
    'RULES [H]',
    false,
    appState.hoveredButton === 'help',
  );
}

function drawVictoryScreen(ctx, appState, anim) {
  drawDuelTable(ctx, appState, anim);
  appState.hitboxes.buttons = [];
  appState.hitboxes.handCards = [];

  // Soft warm overlay preserving visibility of defeated rival & board
  ctx.fillStyle = 'rgba(10, 18, 12, 0.56)';
  ctx.fillRect(0, 0, 1280, 720);
  drawVictoryConfetti(ctx, anim);

  // Flanking winning cards
  const flank = appState.duel.playedLane.length > 0
    ? appState.duel.playedLane.slice(-2).map((e) => e.card)
    : [getCardDef('dawnblade'), getCardDef('hearth_stag')];
  drawCard(ctx, flank[0], 222, 366, 132, 188, { angle: -0.09, lifted: true });
  drawCard(ctx, flank[flank.length - 1], 1058, 366, 132, 188, { angle: 0.09, lifted: true });

  // Radiant Emerald & Gold VICTORY Banner + Ledger Card
  const px = 340;
  const py = 128;
  const pw = 600;
  const ph = 450;
  ctx.fillStyle = 'rgba(18, 28, 20, 0.95)';
  roundRectPath(ctx, px, py, pw, ph, 18);
  ctx.fill();
  ctx.strokeStyle = '#F2C041';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Sunburst Laurel Crest
  drawSuitCrest(ctx, 'solar', 640, py + 12, 28, true);
  ctx.fillStyle = '#FFE37A';
  ctx.font = 'bold 46px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('VICTORY', 640, py + 74);
  ctx.fillStyle = '#CFEAD7';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(`${appState.duel.rival.name} Defeated (0/${appState.duel.rival.maxHp} HP)`, 640, py + 112);

  // Defeated rival portrait + Weaver portrait
  drawPortraitMedallion(ctx, 'weaver', 440, py + 184, 34, 'win', '#F2C041');
  drawPortraitMedallion(ctx, appState.duel.rival.id, 840, py + 184, 34, 'loss', '#9A7440');

  // Match Ledger Rows
  const ledger = [
    ['FINAL SCORE', String(appState.duel.score)],
    ['TURNS', String(appState.duel.turnNumber)],
    ['REMAINING HP', `${appState.duel.player.hp}/${appState.duel.player.maxHp}`],
    ['BEST COMBO', appState.duel.bestCombo],
  ];
  ledger.forEach(([k, v], idx) => {
    const ry = py + 236 + idx * 32;
    ctx.fillStyle = idx % 2 === 0 ? 'rgba(255,244,200,0.06)' : 'rgba(0,0,0,0)';
    roundRectPath(ctx, px + 56, ry - 13, pw - 112, 26, 6);
    ctx.fill();
    ctx.fillStyle = '#B8D4BE';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(k, px + 76, ry);
    ctx.fillStyle = '#FFE894';
    ctx.textAlign = 'right';
    ctx.fillText(v, px + pw - 76, ry);
  });

  drawBrassButton(
    ctx,
    appState.hitboxes,
    'next_rival',
    376,
    py + 374,
    248,
    52,
    'NEXT RIVAL [ENTER]',
    true,
    appState.hoveredButton === 'next_rival',
  );
  drawBrassButton(
    ctx,
    appState.hitboxes,
    'play_again',
    652,
    py + 374,
    248,
    52,
    'PLAY AGAIN [R]',
    false,
    appState.hoveredButton === 'play_again',
  );
}

function drawDefeatScreen(ctx, appState, anim) {
  drawDuelTable(ctx, appState, anim);
  appState.hitboxes.buttons = [];
  appState.hitboxes.handCards = [];

  // Somber crimson-tinted vignette keeping lost board readable behind/around banner
  ctx.fillStyle = 'rgba(22, 8, 8, 0.62)';
  ctx.fillRect(0, 0, 1280, 720);

  // Rival triumphant cards on right (clearly spaced)
  const rivalCards = appState.duel.rival.intentCards.length > 0
    ? appState.duel.rival.intentCards
    : [getCardDef('hearth_drake'), getCardDef('forge_hammer')];
  drawCard(ctx, rivalCards[0], 1018, 336, 114, 164, { angle: -0.07 });
  if (rivalCards[1]) drawCard(ctx, rivalCards[1], 1136, 372, 114, 164, { angle: 0.08 });

  // High-contrast Crimson DEFEAT Wax-Seal Banner + Recap Plaque
  const px = 340;
  const py = 144;
  const pw = 600;
  const ph = 428;
  ctx.fillStyle = 'rgba(30, 12, 12, 0.95)';
  roundRectPath(ctx, px, py, pw, ph, 18);
  ctx.fill();
  ctx.strokeStyle = '#D93644';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Crimson Wax Seal Crest
  drawSuitCrest(ctx, 'ember', 640, py + 12, 26, true);
  ctx.fillStyle = '#FF7C85';
  ctx.font = 'bold 46px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('DEFEAT', 640, py + 72);
  ctx.fillStyle = '#F7CFD3';
  ctx.font = 'bold 14.5px system-ui, sans-serif';
  ctx.fillText(
    `Weaver 0/${appState.duel.player.maxHp} HP  •  ${appState.duel.rival.shortName} ${appState.duel.rival.hp}/${appState.duel.rival.maxHp} HP`,
    640,
    py + 108,
  );

  drawPortraitMedallion(ctx, 'weaver', 440, py + 174, 32, 'loss', '#9E3840');
  drawPortraitMedallion(ctx, appState.duel.rival.id, 840, py + 174, 32, 'win', '#E8B342');

  const recap = [
    ['FINAL SCORE', String(appState.duel.score)],
    ['BEST COMBO', appState.duel.bestCombo === 'None yet' ? 'SOLAR RESONANCE' : appState.duel.bestCombo],
    ['FELL TO', appState.duel.rival.name],
    ['TURNS SURVIVED', String(appState.duel.turnNumber)],
  ];
  recap.forEach(([k, v], idx) => {
    const ry = py + 226 + idx * 31;
    ctx.fillStyle = idx % 2 === 0 ? 'rgba(255,180,180,0.07)' : 'rgba(0,0,0,0)';
    roundRectPath(ctx, px + 56, ry - 12, pw - 112, 25, 6);
    ctx.fill();
    ctx.fillStyle = '#DFB6B9';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(k, px + 76, ry);
    ctx.fillStyle = '#FFE4A3';
    ctx.textAlign = 'right';
    ctx.fillText(v, px + pw - 76, ry);
  });

  drawBrassButton(
    ctx,
    appState.hitboxes,
    'rematch',
    376,
    py + 356,
    248,
    52,
    'REMATCH [ENTER]',
    true,
    appState.hoveredButton === 'rematch',
  );
  drawBrassButton(
    ctx,
    appState.hitboxes,
    'title_screen',
    652,
    py + 356,
    248,
    52,
    'TITLE SCREEN [T]',
    false,
    appState.hoveredButton === 'title_screen',
  );
}

function drawHelpModal(ctx, appState) {
  ctx.fillStyle = 'rgba(10,7,4,0.72)';
  ctx.fillRect(0, 0, 1280, 720);
  const mx = 240;
  const my = 94;
  const mw = 800;
  const mh = 532;
  ctx.fillStyle = '#24150B';
  roundRectPath(ctx, mx, my, mw, mh, 16);
  ctx.fill();
  ctx.strokeStyle = '#E8B342';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#FFE48E';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('BRIARCOURT PARLOUR CODEX', 640, my + 42);

  const lines = [
    ['1. SUIT RESONANCE (2+ same suit in a turn)', '#FFE694'],
    ['Solar: +3 Bonus Strike  |  Tide: +4 Ward & Draw 1  |  Briar: +3 HP & +1 Eng  |  Ember: Pierce Ward', '#DCE8D6'],
    ['2. WOVEN CROSS-SUIT SYNERGIES (play in sequence)', '#FFE694'],
    ['Briar -> Solar: SUNBLOOM (2x Attack)   |   Tide -> Ember: STEAMFLARE (Break Ward +3)', '#DCE8D6'],
    ['Ember -> Briar: ASHROOT (+2 Energy, Draw 1)  |  Solar -> Tide: MIRROR PRISM (Reflect 50%)', '#DCE8D6'],
    ['3. READING RIVAL INTENTS & CONTROLS', '#FFE694'],
    ['Rival reveals 2 Intent Cards every turn. Counter with Ward, Parry, or Shatter before [E] End Turn.', '#DCE8D6'],
    ['Keys: [1-6] Play Card  |  [Left/Right] Select  |  [Enter/Space] Confirm  |  [E] End Turn  |  [H] Close', '#B8D4BE'],
  ];
  lines.forEach(([txt, col], idx) => {
    ctx.fillStyle = col;
    ctx.font = idx % 2 === 0 ? 'bold 14.5px Georgia, serif' : '13px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(txt, mx + 44, my + 98 + idx * 44, mw - 88);
  });

  drawBrassButton(
    ctx,
    appState.hitboxes,
    'close_help',
    530,
    my + mh - 74,
    220,
    48,
    'CLOSE CODEX [ESC]',
    true,
    appState.hoveredButton === 'close_help',
  );
}

export function renderScreen(ctx, appState, anim) {
  if (appState.screen === SCREEN_TITLE) {
    drawTitleScreen(ctx, appState);
  } else if (appState.screen === SCREEN_PLAY) {
    drawDuelTable(ctx, appState, anim);
  } else if (appState.screen === SCREEN_VICTORY) {
    drawVictoryScreen(ctx, appState, anim);
  } else if (appState.screen === SCREEN_DEFEAT) {
    drawDefeatScreen(ctx, appState, anim);
  }
  if (appState.showHelp) {
    drawHelpModal(ctx, appState);
  }
}
