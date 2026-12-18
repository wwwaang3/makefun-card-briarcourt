// Heuristic AI for all 3 guild rivals (intent planning) and smart simulation helper.
import { previewCardCombos } from './combos.js';

function scoreRivalPair(a, b, state) {
  const rival = state.rival;
  const player = state.player;
  const atk = (a.attack * (a.hits || 1)) + (b.attack * (b.hits || 1));
  const wrd = a.ward + b.ward + Math.floor((a.heal + b.heal) * 0.6);
  const comboSynergy = (a.suit !== b.suit) ? 2 : 1;

  if (rival.style === 'ember-tempo') {
    const pierceBonus = (a.pierce || b.pierce ? 3 : 0);
    return atk * 2.2 + pierceBonus + wrd * 0.6 + comboSynergy;
  }
  if (rival.style === 'tide-counter') {
    const defensiveNeed = rival.hp < 18 ? 1.8 : 1.15;
    return wrd * defensiveNeed + atk * 1.4 + (a.draw + b.draw) * 1.5 + comboSynergy * 1.4;
  }
  // Archivist Alder: calculates lethal vs defense and high value
  const lethalBonus = atk >= player.hp + player.ward ? 40 : 0;
  return lethalBonus + atk * 1.7 + wrd * 1.3 + (a.shatter + b.shatter > 0 && player.ward > 3 ? 4 : 0) + comboSynergy * 1.6;
}

export function chooseRivalIntent(state) {
  const hand = state.rival.hand;
  if (hand.length === 0) return { cards: [], totalAttack: 0, totalWard: 0 };
  if (hand.length === 1) {
    const c = hand[0];
    return {
      cards: [c],
      totalAttack: c.attack * (c.hits || 1),
      totalWard: c.ward + c.heal,
    };
  }

  let bestScore = -Infinity;
  let bestPair = [hand[0], hand[1]];
  for (let i = 0; i < hand.length; i += 1) {
    for (let j = i + 1; j < hand.length; j += 1) {
      const a = hand[i];
      const b = hand[j];
      if (a.cost + b.cost > 4) continue;
      const val = scoreRivalPair(a, b, state);
      if (val > bestScore) {
        bestScore = val;
        bestPair = [a, b];
      }
    }
  }

  const totalAttack = bestPair.reduce((sum, c) => sum + c.attack * (c.hits || 1), 0);
  const totalWard = bestPair.reduce((sum, c) => sum + c.ward + Math.floor(c.heal * 0.5), 0);
  return { cards: bestPair, totalAttack, totalWard };
}

/**
 * Evaluates the best affordable card in the player's hand for tutorials/simulations.
 */
export function chooseBestPlayerCardIndex(state, prioritizeSurvival = true) {
  let bestIdx = -1;
  let bestScore = -Infinity;
  const incoming = state.rival.intentAttack;

  for (let i = 0; i < state.player.hand.length; i += 1) {
    const c = state.player.hand[i];
    if (c.cost > state.player.energy) continue;
    const { synergy, resonance } = previewCardCombos(state.turn, c);
    let score = 0;
    const rawAtk = c.attack * (c.hits || 1) * (state.turn.doubleNextAttack ? 2 : 1);
    score += rawAtk * (rawAtk >= state.rival.hp + (c.pierce ? 0 : state.rival.ward) ? 8 : 2.1);
    if (c.shatter > 0 && state.rival.ward > 0) score += Math.min(state.rival.ward, c.shatter) * 1.8;
    if (prioritizeSurvival && incoming > state.player.ward) {
      score += (c.ward + c.parry * 1.4 + (state.player.hp < 22 ? c.heal * 1.6 : 0)) * 1.5;
    } else {
      score += c.ward * 0.8 + c.parry * 0.9 + c.heal * 0.7;
    }
    score += c.draw * 3.2 + c.energyGain * 4.5;
    if (synergy) score += 9.5;
    if (resonance) score += 6.0;
    if (score > bestScore) {
      bestScore = score;
      bestIdx = i;
    }
  }
  return bestIdx;
}
