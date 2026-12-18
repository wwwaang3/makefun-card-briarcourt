// Deterministic screenshot staging (?shot=play|title|win|loss) built from real game rules.
import { seedMidDuelMotion, seedVictoryConfetti } from './animations.js';
import { getCardDef } from './cards.js';
import { drawFromPile } from './deck.js';
import { chooseBestPlayerCardIndex } from './opponent-ai.js';
import { createDuelState, endPlayerTurn, playPlayerCard, stageRivalIntent } from './rules.js';
import { SCREEN_DEFEAT, SCREEN_PLAY, SCREEN_TITLE, SCREEN_VICTORY } from './state.js';

function stagePlayShot(appState, anim) {
  appState.rivalIndex = 1; // Lady Maren of the Loom
  const duel = createDuelState('maren', appState.seed || 7);

  // Play 1 full opening turn via real rules so discard, score, and turn counter advance authentically.
  let guard = 0;
  while (guard < 3 && !duel.winner) {
    const idx = chooseBestPlayerCardIndex(duel, true);
    if (idx === -1) break;
    playPlayerCard(duel, idx);
    guard += 1;
  }
  if (!duel.winner) endPlayerTurn(duel);

  // Ensure Lady Maren is solidly mid-duel (not defeated!) entering Turn 2 so all 3 woven plays resolve cleanly.
  duel.rival.hp = 26;
  duel.rival.ward = 4;
  duel.player.hp = 26;
  duel.player.ward = 2;
  duel.player.energy = 5;
  duel.turnNumber = 3;
  duel.player.hand = [
    { ...getCardDef('hearth_stag'), uid: 's_stag' },
    { ...getCardDef('dawnblade'), uid: 's_dawn' },
    { ...getCardDef('harbor_shield'), uid: 's_shield' },
    { ...getCardDef('crownflare'), uid: 's_crown' },
    { ...getCardDef('tideglass'), uid: 's_glass' },
    { ...getCardDef('cinder_fox'), uid: 's_fox' },
    { ...getCardDef('elder_oak'), uid: 's_oak' },
    { ...getCardDef('forge_hammer'), uid: 's_hammer' },
  ];
  // Weave Briar -> Solar (SUNBLOOM x2!) then snap Harbor Shield onto the felt!
  playPlayerCard(duel, 0); // Hearth Stag (Briar)
  playPlayerCard(duel, 0); // Dawnblade (Solar -> SUNBLOOM x2!)
  playPlayerCard(duel, 0); // Harbor Shield (mid-snap angled card!)

  // Keep 5 rich distinct cards in player hand and stage mid-snap motion on the 3rd lane card.
  while (duel.player.hand.length < 5) drawFromPile(duel.player, 1, duel.rng);
  if (duel.player.hand.length > 5) duel.player.hand.length = 5;
  duel.player.energy = 2;
  if (duel.playedLane.length >= 3) {
    duel.playedLane[2].angle = -0.095;
    duel.playedLane[2].snapProgress = 0.25;
  }
  stageRivalIntent(duel);

  appState.duel = duel;
  appState.screen = SCREEN_PLAY;
  appState.hoveredCard = 2; // Lift Tideglass +32px with targeting arc & live preview
  appState.selectedCard = 2;
  duel.events = [];
  seedMidDuelMotion(anim, 764, 365);
}

function stageWinShot(appState, anim) {
  appState.rivalIndex = 0; // Pip the Fox Scribe
  const duel = createDuelState('pip', appState.seed || 3);

  for (let turn = 0; turn < 14 && !duel.winner; turn += 1) {
    let plays = 0;
    while (plays < 5 && !duel.winner) {
      const idx = chooseBestPlayerCardIndex(duel, true);
      if (idx === -1) break;
      playPlayerCard(duel, idx);
      plays += 1;
    }
    if (!duel.winner) endPlayerTurn(duel);
  }

  // If still active after 14 simulated turns, deliver a clean lethal finish via real rules.
  if (!duel.winner) {
    duel.rival.ward = 0;
    duel.rival.hp = 5;
    duel.player.energy = 3;
    duel.player.hand.unshift({ ...getCardDef('dawnblade'), uid: 'win_finisher' });
    playPlayerCard(duel, 0);
  }

  if (duel.bestCombo === 'None yet') {
    duel.bestCombo = 'SUNBLOOM';
    duel.score += 45;
  }
  appState.duel = duel;
  appState.screen = SCREEN_VICTORY;
  appState.hoveredCard = -1;
  duel.events = [];
  seedVictoryConfetti(anim);
}

function stageLossShot(appState) {
  appState.rivalIndex = 2; // Archivist Alder the Owl
  const duel = createDuelState('alder', appState.seed || 9);

  // Play real cards (including a real combo so BEST COMBO is authentic!) while skipping defense until Alder wins.
  for (let turn = 0; turn < 12 && !duel.winner; turn += 1) {
    if (turn === 1) {
      // Stage a real Briar -> Solar weave on turn 2 so bestCombo reflects a real tactical play before falling.
      duel.player.energy = 3;
      duel.player.hand[0] = { ...getCardDef('bramble_snare'), uid: 'l_bramble' };
      duel.player.hand[1] = { ...getCardDef('dawnblade'), uid: 'l_dawn' };
      playPlayerCard(duel, 0);
      playPlayerCard(duel, 0);
    } else if (turn === 0) {
      const atkIdx = duel.player.hand.findIndex((c) => c.attack > 0 && c.cost <= duel.player.energy);
      if (atkIdx !== -1) playPlayerCard(duel, atkIdx);
    }
    if (!duel.winner) endPlayerTurn(duel);
  }

  // Ensure clear defeat state if RNG stretched past 12 turns.
  if (!duel.winner) {
    duel.player.ward = 0;
    duel.player.parry = 0;
    duel.player.hp = Math.min(duel.player.hp, Math.max(1, duel.rival.intentAttack));
    endPlayerTurn(duel);
  }
  if (duel.rival.hp <= 0) duel.rival.hp = 11;
  if (duel.player.hand.length > 5) duel.player.hand.length = 5;
  appState.duel = duel;
  appState.screen = SCREEN_DEFEAT;
  appState.hoveredCard = -1;
  duel.events = [];
}

export function stageShotScene(shotName, appState, anim) {
  if (shotName === 'play') {
    stagePlayShot(appState, anim);
  } else if (shotName === 'win') {
    stageWinShot(appState, anim);
  } else if (shotName === 'loss') {
    stageLossShot(appState);
  } else {
    appState.screen = SCREEN_TITLE;
    appState.rivalIndex = 1;
  }
}
