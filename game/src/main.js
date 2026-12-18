// Boot, module wiring in dossier order, event effects, shot staging, and 60fps duel loop.
import './cards.js';
import './deck.js';
import './combos.js';
import { RIVALS } from './cards.js';
import { endPlayerTurn, playPlayerCard } from './rules.js';
import './opponent-ai.js';
import { createAppState, SCREEN_DEFEAT, SCREEN_PLAY, SCREEN_TITLE, SCREEN_VICTORY, startDuel, writeBestScore } from './state.js';
import {
  createAnimationEngine,
  seedVictoryConfetti,
  spawnImpactSparks,
  spawnPopup,
  spawnSnapRipple,
  stepAnimations,
} from './animations.js';
import { createAudioEngine } from './audio.js';
import './art-cards.js';
import './art-portraits.js';
import './render-cards.js';
import './render-table.js';
import { renderScreen } from './render-screens.js';
import { createInputController } from './input.js';
import { stageShotScene } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : 7;

const canvas = document.getElementById('game');
const statusEl = document.getElementById('status');
const ctx = canvas.getContext('2d');

const appState = createAppState(seed);
const anim = createAnimationEngine();
const audio = createAudioEngine();

function announce(msg) {
  if (statusEl) statusEl.textContent = msg;
}

function resizeCanvas() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(1, Math.floor(window.innerWidth * dpr));
  const h = Math.max(1, Math.floor(window.innerHeight * dpr));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
}

function renderFrame() {
  resizeCanvas();
  const scale = Math.min(canvas.width / 1280, canvas.height / 720);
  const offX = (canvas.width - 1280 * scale) * 0.5;
  const offY = (canvas.height - 720 * scale) * 0.5;

  ctx.save();
  ctx.fillStyle = '#140B05';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const shakeX = anim.screenShake > 0 ? Math.sin(anim.time * 55) * anim.screenShake : 0;
  const shakeY = anim.screenShake > 0 ? Math.cos(anim.time * 47) * anim.screenShake : 0;
  ctx.translate(offX + shakeX * scale, offY + shakeY * scale);
  ctx.scale(scale, scale);
  renderScreen(ctx, appState, anim);
  ctx.restore();
}

function processDuelEvents() {
  const duel = appState.duel;
  if (!duel || duel.events.length === 0) return;

  for (const ev of duel.events) {
    if (ev.type === 'card_play') {
      audio.playCardSnap();
      spawnSnapRipple(anim, 640, 368, '#F4C14E');
    } else if (ev.type === 'combo') {
      audio.playComboChime();
      spawnImpactSparks(anim, 640, 340, ev.color || '#FFE37A', 16);
      spawnPopup(anim, 640, 308, ev.name, '#FFE894');
    } else if (ev.type === 'damage') {
      audio.playAttackHit(ev.pierce);
      if (ev.target === 'rival') {
        spawnImpactSparks(anim, 640, 290, '#FF7D5E', 10);
        if (ev.amount > 0) spawnPopup(anim, 640, 286, `-${ev.amount} HP`, '#FF9A8A');
        anim.screenShake = Math.min(7, 2 + ev.amount * 0.5);
      } else if (ev.amount > 0) {
        spawnPopup(anim, 310, 520, `-${ev.amount} HP`, '#FF8088');
        anim.screenShake = Math.min(8, 3 + ev.amount * 0.5);
      }
    } else if (ev.type === 'ward') {
      audio.playShieldClang();
      if (ev.target === 'player') spawnPopup(anim, 310, 500, `+${ev.amount} WARD`, '#8DD2FF');
    } else if (ev.type === 'heal' && ev.amount > 0) {
      audio.playHealBloom();
      spawnPopup(anim, 310, 480, `+${ev.amount} HP`, '#89F2AE');
    } else if (ev.type === 'reflect' && ev.amount > 0) {
      audio.playShieldClang();
      spawnPopup(anim, 640, 292, `REFLECT ${ev.amount}!`, '#9CE3FF');
    } else if (ev.type === 'victory') {
      audio.playVictoryFanfare();
      appState.screen = SCREEN_VICTORY;
      seedVictoryConfetti(anim);
      if (duel.score > appState.bestScore) {
        appState.bestScore = duel.score;
        writeBestScore(duel.score);
      }
      announce(`Victory! Defeated ${duel.rival.name}. Score ${duel.score}.`);
    } else if (ev.type === 'defeat') {
      audio.playDefeatCadence();
      appState.screen = SCREEN_DEFEAT;
      announce(`Defeat. Fell to ${duel.rival.name}. Score ${duel.score}.`);
    }
  }
  duel.events = [];
}

function handleStartDuel(rivalIndex = appState.rivalIndex) {
  const duel = startDuel(appState, rivalIndex);
  audio.playDealFlick();
  announce(`Duel started against ${duel.rival.name}. Turn 1.`);
}

function handlePlayCard(idx) {
  if (appState.screen !== SCREEN_PLAY || !appState.duel || appState.showHelp) return;
  if (playPlayerCard(appState.duel, idx)) {
    processDuelEvents();
    const rem = appState.duel.player.hand.length;
    if (appState.selectedCard >= rem) appState.selectedCard = Math.max(0, rem - 1);
    announce(appState.duel.bannerText);
  } else {
    announce('Not enough Energy to play that card.');
  }
}

function handleEndTurn() {
  if (appState.screen !== SCREEN_PLAY || !appState.duel || appState.showHelp) return;
  endPlayerTurn(appState.duel);
  audio.playDealFlick();
  processDuelEvents();
  appState.selectedCard = 0;
  announce(appState.duel.bannerText);
}

function handleButton(id) {
  if (id === 'deal_cards') {
    handleStartDuel(appState.rivalIndex);
  } else if (id === 'end_turn') {
    handleEndTurn();
  } else if (id === 'next_rival') {
    handleStartDuel((appState.rivalIndex + 1) % RIVALS.length);
  } else if (id === 'play_again' || id === 'rematch') {
    handleStartDuel(appState.rivalIndex);
  } else if (id === 'title_screen') {
    appState.screen = SCREEN_TITLE;
    announce('Title screen. Choose your rival.');
  } else if (id === 'help') {
    appState.showHelp = !appState.showHelp;
  } else if (id === 'close_help') {
    appState.showHelp = false;
  } else if (id === 'mute') {
    appState.muted = !appState.muted;
    audio.setMuted(appState.muted);
  }
}

function handleKey(key) {
  if (key === 'h') {
    appState.showHelp = !appState.showHelp;
    return;
  }
  if (key === 'escape' && appState.showHelp) {
    appState.showHelp = false;
    return;
  }
  if (appState.showHelp) return;

  if (key === 'm') {
    appState.muted = !appState.muted;
    audio.setMuted(appState.muted);
    return;
  }
  if (key === 't' && appState.screen !== SCREEN_TITLE) {
    appState.screen = SCREEN_TITLE;
    return;
  }
  if (key === 'r' && (appState.screen === SCREEN_PLAY || appState.screen === SCREEN_VICTORY || appState.screen === SCREEN_DEFEAT)) {
    handleStartDuel(appState.rivalIndex);
    return;
  }

  if (appState.screen === SCREEN_TITLE) {
    if (key === 'arrowleft' || key === 'arrowup') {
      appState.rivalIndex = (appState.rivalIndex + RIVALS.length - 1) % RIVALS.length;
    } else if (key === 'arrowright' || key === 'arrowdown') {
      appState.rivalIndex = (appState.rivalIndex + 1) % RIVALS.length;
    } else if (key === '1' || key === '2' || key === '3') {
      appState.rivalIndex = Number(key) - 1;
    } else if (key === 'enter' || key === ' ') {
      handleStartDuel(appState.rivalIndex);
    }
    return;
  }

  if (appState.screen === SCREEN_PLAY && appState.duel) {
    const handLen = appState.duel.player.hand.length;
    if (key === 'arrowleft' && handLen > 0) {
      appState.selectedCard = (appState.selectedCard - 1 + handLen) % handLen;
      appState.hoveredCard = -1;
    } else if (key === 'arrowright' && handLen > 0) {
      appState.selectedCard = (appState.selectedCard + 1) % handLen;
      appState.hoveredCard = -1;
    } else if (key === 'enter' || key === ' ') {
      const idx = appState.hoveredCard >= 0 ? appState.hoveredCard : appState.selectedCard;
      if (idx >= 0 && idx < handLen) handlePlayCard(idx);
    } else if (key === 'e') {
      handleEndTurn();
    } else if (key >= '1' && key <= '6') {
      const idx = Number(key) - 1;
      if (idx < handLen) handlePlayCard(idx);
    }
    return;
  }

  if (appState.screen === SCREEN_VICTORY && (key === 'enter' || key === ' ')) {
    handleStartDuel((appState.rivalIndex + 1) % RIVALS.length);
  } else if (appState.screen === SCREEN_DEFEAT && (key === 'enter' || key === ' ')) {
    handleStartDuel(appState.rivalIndex);
  }
}

if (shot) {
  stageShotScene(shot, appState, anim);
  let painted = 0;
  function paintShot() {
    renderFrame();
    painted += 1;
    if (painted < 2) requestAnimationFrame(paintShot);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paintShot);
} else {
  createInputController(canvas, {
    getHitboxes: () => appState.hitboxes,
    unlockAudio: () => audio.unlock(),
    onHover: ({ x, y, buttonId, cardIndex, rivalIndex }) => {
      appState.pointerX = x;
      appState.pointerY = y;
      appState.hoveredButton = buttonId;
      appState.hoveredCard = cardIndex;
      if (cardIndex >= 0) appState.selectedCard = cardIndex;
      if (rivalIndex >= 0 && appState.screen === SCREEN_TITLE) {
        appState.hoveredButton = `rival_${rivalIndex}`;
      }
    },
    onButton: handleButton,
    onCardClick: handlePlayCard,
    onRivalSelect: (idx) => { appState.rivalIndex = idx; },
    onKey: handleKey,
  });

  window.addEventListener('resize', resizeCanvas);
  let last = performance.now();
  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    appState.clock += dt;
    stepAnimations(anim, appState.duel, dt);
    renderFrame();
  }
  announce('BRIARCOURT. Press Enter or click Deal Cards to begin.');
  requestAnimationFrame(loop);
}
