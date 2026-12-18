// Pure tactical card combat rules, turn cycle, Rival intent resolution, and scoring.
import { getRivalById } from './cards.js';
import { findWovenSynergy } from './combos.js';
import { buildPlayerDeck, buildRivalDeck, createRandom, drawFromPile } from './deck.js';
import { chooseRivalIntent } from './opponent-ai.js';

export const MAX_PLAYER_HP = 30;
export const BASE_ENERGY = 3;
export const MAX_ENERGY = 5;

function createTurnTracker() {
  return {
    cardsPlayed: 0,
    lastSuit: null,
    suitCounts: { solar: 0, tide: 0, briar: 0, ember: 0 },
    doubleNextAttack: false,
    emberPierceActive: false,
    mirrorPrismActive: false,
    resonanceTriggered: { solar: false, tide: false, briar: false, ember: false },
  };
}

export function createDuelState(rivalId, seed) {
  const rng = createRandom(seed);
  const rivalInfo = getRivalById(rivalId);
  const state = {
    seed,
    rng,
    turnNumber: 1,
    score: 0,
    bestCombo: 'None yet',
    bestComboTier: 0,
    comboCount: 0,
    cardsTotalPlayed: 0,
    winner: null, // 'player' | 'rival' | null
    endReason: '',
    phase: 'player', // 'player' | 'over'
    player: {
      name: 'Weaver',
      hp: MAX_PLAYER_HP,
      maxHp: MAX_PLAYER_HP,
      ward: 0,
      parry: 0,
      energy: BASE_ENERGY,
      maxEnergy: BASE_ENERGY,
      deck: [],
      hand: [],
      discard: [],
    },
    rival: {
      id: rivalInfo.id,
      name: rivalInfo.name,
      shortName: rivalInfo.shortName,
      title: rivalInfo.title,
      accent: rivalInfo.accent,
      style: rivalInfo.style,
      hp: rivalInfo.maxHp,
      maxHp: rivalInfo.maxHp,
      ward: 0,
      deck: [],
      hand: [],
      discard: [],
      intentCards: [],
      intentAttack: 0,
      intentWard: 0,
    },
    playedLane: [], // { card, synergy, resonance, snapAge }
    activeLink: null, // { fromIndex, toIndex, label, color, accent }
    turn: createTurnTracker(),
    bannerText: 'Your turn — weave suits or counter Rival intent.',
    events: [],
  };

  state.player.deck = buildPlayerDeck(rng);
  state.rival.deck = buildRivalDeck(rivalInfo, rng);
  drawFromPile(state.player, 5, rng);
  drawFromPile(state.rival, 6, rng);
  stageRivalIntent(state);
  return state;
}

export function stageRivalIntent(state) {
  while (state.rival.hand.length < 6 && (state.rival.deck.length > 0 || state.rival.discard.length > 0)) {
    drawFromPile(state.rival, 1, state.rng);
  }
  const chosen = chooseRivalIntent(state);
  // Move the 2 telegraphed Intent cards out of Rival's hidden hand onto the Intent lane.
  for (const ic of chosen.cards) {
    const idx = state.rival.hand.findIndex((c) => c.uid === ic.uid);
    if (idx !== -1) state.rival.hand.splice(idx, 1);
  }
  while (state.rival.hand.length < 4 && (state.rival.deck.length > 0 || state.rival.discard.length > 0)) {
    drawFromPile(state.rival, 1, state.rng);
  }
  state.rival.intentCards = chosen.cards;
  state.rival.intentAttack = chosen.totalAttack;
  state.rival.intentWard = chosen.totalWard;
}

export function canPlayHandCard(state, handIndex) {
  if (state.phase !== 'player' || state.winner) return false;
  const card = state.player.hand[handIndex];
  return Boolean(card && state.player.energy >= card.cost);
}

function recordBestCombo(state, label, tier) {
  if (tier >= state.bestComboTier) {
    state.bestComboTier = tier;
    state.bestCombo = label;
  }
}

function dealDamage(target, amount, pierce) {
  if (amount <= 0) return { wardBlocked: 0, hpDamage: 0 };
  let remaining = amount;
  let wardBlocked = 0;
  if (!pierce && target.ward > 0) {
    wardBlocked = Math.min(target.ward, remaining);
    target.ward -= wardBlocked;
    remaining -= wardBlocked;
  }
  const hpDamage = Math.min(target.hp, remaining);
  target.hp -= hpDamage;
  return { wardBlocked, hpDamage };
}

export function playPlayerCard(state, handIndex) {
  if (!canPlayHandCard(state, handIndex)) return false;
  const card = state.player.hand.splice(handIndex, 1)[0];
  state.player.energy -= card.cost;
  state.cardsTotalPlayed += 1;

  const prevSuit = state.turn.lastSuit;
  state.turn.cardsPlayed += 1;
  state.turn.suitCounts[card.suit] = (state.turn.suitCounts[card.suit] ?? 0) + 1;

  const synergy = findWovenSynergy(prevSuit, card.suit);
  let resonanceLabel = null;
  const countInSuit = state.turn.suitCounts[card.suit];
  if (countInSuit >= 2 && !state.turn.resonanceTriggered[card.suit]) {
    state.turn.resonanceTriggered[card.suit] = true;
    if (card.suit === 'solar') {
      resonanceLabel = 'SOLAR RESONANCE +3 ATK';
      const resHit = dealDamage(state.rival, 3, state.turn.emberPierceActive);
      state.score += 25 + resHit.hpDamage * 3;
      recordBestCombo(state, 'SOLAR RESONANCE', 2);
      state.events.push({ type: 'damage', target: 'rival', amount: resHit.hpDamage, blocked: resHit.wardBlocked, label: '+3 SOLAR' });
    } else if (card.suit === 'tide') {
      resonanceLabel = 'TIDE RESONANCE +4 WRD';
      state.player.ward += 4;
      drawFromPile(state.player, 1, state.rng);
      state.score += 25;
      recordBestCombo(state, 'TIDE RESONANCE', 2);
      state.events.push({ type: 'ward', target: 'player', amount: 4, label: '+4 TIDE WRD' });
    } else if (card.suit === 'briar') {
      resonanceLabel = 'BRIAR RESONANCE +3 HP';
      const healed = Math.min(state.player.maxHp - state.player.hp, 3);
      state.player.hp += healed;
      state.player.energy = Math.min(MAX_ENERGY, state.player.energy + 1);
      state.score += 25;
      recordBestCombo(state, 'BRIAR RESONANCE', 2);
      state.events.push({ type: 'heal', target: 'player', amount: healed, label: '+3 HP +1 ENG' });
    } else if (card.suit === 'ember') {
      resonanceLabel = 'EMBER RESONANCE PIERCE';
      state.turn.emberPierceActive = true;
      state.score += 25;
      recordBestCombo(state, 'EMBER RESONANCE', 2);
    }
  }

  let bonusSplash = 0;
  if (synergy) {
    state.comboCount += 1;
    state.score += synergy.scoreBonus;
    recordBestCombo(state, synergy.name, 3);
    if (synergy.id === 'sunbloom') {
      state.turn.doubleNextAttack = true;
    } else if (synergy.id === 'steamflare') {
      state.rival.ward = 0;
      bonusSplash = 3;
    } else if (synergy.id === 'ashroot') {
      state.player.energy = Math.min(MAX_ENERGY, state.player.energy + 2);
      drawFromPile(state.player, 1, state.rng);
    } else if (synergy.id === 'mirror_prism') {
      state.turn.mirrorPrismActive = true;
    }
    state.events.push({ type: 'combo', name: synergy.badge, color: synergy.color, accent: synergy.accent });
  }

  // Card intrinsic shatter before attack
  if (card.shatter > 0 && state.rival.ward > 0) {
    const broken = Math.min(state.rival.ward, card.shatter);
    state.rival.ward -= broken;
    state.score += broken * 2;
    state.events.push({ type: 'shatter', target: 'rival', amount: broken });
  }

  // Card intrinsic attack (with Sunbloom 2x & Ember Pierce)
  let totalDealt = 0;
  if (card.attack > 0 || bonusSplash > 0) {
    const multiplier = (card.attack > 0 && state.turn.doubleNextAttack) ? 2 : 1;
    if (multiplier === 2) state.turn.doubleNextAttack = false;
    const hits = Math.max(1, card.hits || 1);
    const pierce = card.pierce || state.turn.emberPierceActive;
    for (let h = 0; h < hits; h += 1) {
      const hitVal = card.attack * multiplier + (h === 0 ? bonusSplash : 0);
      const res = dealDamage(state.rival, hitVal, pierce);
      totalDealt += res.hpDamage;
      state.score += res.hpDamage * 4 + res.wardBlocked * 2;
      state.events.push({
        type: 'damage',
        target: 'rival',
        amount: res.hpDamage,
        blocked: res.wardBlocked,
        pierce,
        multiplied: multiplier === 2,
      });
    }
  } else if (bonusSplash > 0) {
    const res = dealDamage(state.rival, bonusSplash, true);
    totalDealt += res.hpDamage;
    state.score += res.hpDamage * 4;
  }

  if (card.ward > 0) {
    state.player.ward += card.ward;
    state.score += card.ward * 2;
    state.events.push({ type: 'ward', target: 'player', amount: card.ward });
  }
  if (card.parry > 0) {
    state.player.parry += card.parry;
    state.score += card.parry * 2;
  }
  if (card.heal > 0) {
    const healed = Math.min(state.player.maxHp - state.player.hp, card.heal);
    state.player.hp += healed;
    state.score += healed * 3;
    if (healed > 0) state.events.push({ type: 'heal', target: 'player', amount: healed });
  }
  if (card.energyGain > 0) {
    state.player.energy = Math.min(MAX_ENERGY, state.player.energy + card.energyGain);
  }
  if (card.draw > 0) {
    drawFromPile(state.player, card.draw, state.rng);
  }

  state.turn.lastSuit = card.suit;
  const laneEntry = {
    card,
    synergy,
    resonance: resonanceLabel,
    snapProgress: 0,
    angle: -0.09,
    fromHandIndex: handIndex,
  };
  state.playedLane.push(laneEntry);

  if (synergy && state.playedLane.length >= 2) {
    state.activeLink = {
      fromIndex: state.playedLane.length - 2,
      toIndex: state.playedLane.length - 1,
      label: synergy.badge,
      color: synergy.color,
      accent: synergy.accent,
    };
  }

  state.score += 10;
  state.events.push({ type: 'card_play', card, totalDealt, synergy, resonanceLabel });
  state.bannerText = synergy
    ? `${synergy.name} woven! ${synergy.shortText}`
    : resonanceLabel
      ? `${resonanceLabel}!`
      : `Played ${card.name} (${card.summary}).`;

  if (state.rival.hp <= 0) {
    finishDuel(state, 'player', `${card.name} felled ${state.rival.shortName}!`);
  }
  return true;
}

export function endPlayerTurn(state) {
  if (state.phase !== 'player' || state.winner) return false;

  // Move played lane to player discard
  for (const item of state.playedLane) {
    state.player.discard.push(item.card);
  }
  state.playedLane = [];
  state.activeLink = null;

  // Resolve Rival's 2 telegraphed Intent cards (already staged out of Rival's hidden hand)
  const intentCards = state.rival.intentCards;
  for (const ic of intentCards) {
    state.rival.discard.push(ic);
  }

  if (state.rival.intentWard > 0) {
    state.rival.ward += state.rival.intentWard;
    state.events.push({ type: 'ward', target: 'rival', amount: state.rival.intentWard });
  }

  let incoming = state.rival.intentAttack;
  let reflected = 0;

  if (incoming > 0 && state.turn.mirrorPrismActive) {
    const prismReflect = Math.ceil(incoming * 0.5);
    reflected += prismReflect;
    incoming = Math.max(0, incoming - prismReflect);
  }
  if (incoming > 0 && state.player.parry > 0) {
    const parried = Math.min(incoming, state.player.parry);
    reflected += parried;
    incoming -= parried;
  }

  if (reflected > 0) {
    const refRes = dealDamage(state.rival, reflected, false);
    state.score += refRes.hpDamage * 5;
    state.events.push({ type: 'reflect', target: 'rival', amount: reflected, hpHit: refRes.hpDamage });
  }

  if (state.rival.hp <= 0) {
    finishDuel(state, 'player', `Countered ${state.rival.shortName} for lethal!`);
    return true;
  }

  if (incoming > 0) {
    const hit = dealDamage(state.player, incoming, false);
    state.events.push({ type: 'damage', target: 'player', amount: hit.hpDamage, blocked: hit.wardBlocked });
  }

  if (state.player.hp <= 0) {
    finishDuel(state, 'rival', `Fell to ${state.rival.name}'s ${intentCards.map((c) => c.name).join(' & ')}.`);
    return true;
  }

  // Advance to next turn
  state.turnNumber += 1;
  state.player.ward = Math.floor(state.player.ward * 0.5);
  state.player.parry = 0;
  state.player.energy = BASE_ENERGY;
  state.rival.ward = Math.floor(state.rival.ward * 0.5);
  state.turn = createTurnTracker();

  const need = Math.max(1, 5 - state.player.hand.length);
  drawFromPile(state.player, need, state.rng);
  drawFromPile(state.rival, 2, state.rng);
  stageRivalIntent(state);

  state.bannerText = `Turn ${state.turnNumber}: ${state.rival.shortName} readies ${state.rival.intentAttack} ATK, +${state.rival.intentWard} WARD.`;
  state.events.push({ type: 'turn_start', turn: state.turnNumber });
  return true;
}

function finishDuel(state, winner, reason) {
  state.winner = winner;
  state.phase = 'over';
  state.endReason = reason;
  if (winner === 'player') {
    state.score += state.player.hp * 8 + 120;
    state.events.push({ type: 'victory' });
  } else {
    state.events.push({ type: 'defeat' });
  }
}
