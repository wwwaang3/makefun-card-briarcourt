// Three-layer combo engine: Suit Resonance, 4 Woven Cross-Suit Synergies, and live hover preview.
import { SUITS } from './cards.js';

export const SYNERGY_RECIPES = [
  {
    id: 'sunbloom',
    from: 'briar',
    to: 'solar',
    name: 'SUNBLOOM',
    badge: 'SUNBLOOM ×2!',
    shortText: '2× Next Attack',
    color: '#E89B12',
    accent: '#1A9E5C',
    scoreBonus: 45,
  },
  {
    id: 'steamflare',
    from: 'tide',
    to: 'ember',
    name: 'STEAMFLARE',
    badge: 'STEAMFLARE!',
    shortText: 'Shatter Ward & +3 Dmg',
    color: '#D93644',
    accent: '#1A75D2',
    scoreBonus: 45,
  },
  {
    id: 'ashroot',
    from: 'ember',
    to: 'briar',
    name: 'ASHROOT',
    badge: 'ASHROOT +2 ENG!',
    shortText: '+2 Energy & Draw 1',
    color: '#1A9E5C',
    accent: '#D93644',
    scoreBonus: 40,
  },
  {
    id: 'mirror_prism',
    from: 'solar',
    to: 'tide',
    name: 'MIRROR PRISM',
    badge: 'MIRROR PRISM!',
    shortText: 'Reflect 50% Intent',
    color: '#1A75D2',
    accent: '#E89B12',
    scoreBonus: 45,
  },
];

export function findWovenSynergy(prevSuit, nextSuit) {
  if (!prevSuit || !nextSuit) return null;
  return SYNERGY_RECIPES.find((r) => r.from === prevSuit && r.to === nextSuit) ?? null;
}

/**
 * Computes what combos playing `card` right now would trigger on the current turn.
 */
export function previewCardCombos(turn, card) {
  if (!card) return { resonance: null, synergy: null, labels: [] };
  const priorSameSuit = (turn.suitCounts[card.suit] ?? 0);
  const willResonate = priorSameSuit === 1;
  const resonance = willResonate ? SUITS[card.suit] : null;
  const synergy = findWovenSynergy(turn.lastSuit, card.suit);
  const labels = [];
  if (synergy) labels.push(synergy.badge);
  if (resonance) labels.push(resonance.resonanceLabel);
  if (turn.doubleNextAttack && card.attack > 0) labels.push('2× EMPOWERED');
  return { resonance, synergy, labels };
}
