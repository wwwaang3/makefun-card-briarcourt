// Seeded PRNG, deck construction, shuffling, and draw pile recycling.
import { CARD_CATALOG, getCardDef } from './cards.js';

export function createRandom(seed) {
  let a = seed | 0;
  return function random() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(items, rng) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function buildPlayerDeck(rng) {
  const ids = CARD_CATALOG.map((c) => c.id);
  ids.push('dawnblade', 'tideglass', 'bramble_snare', 'cinder_fox');
  return shuffle(ids.map((id, idx) => ({ ...getCardDef(id), uid: `p_${idx}_${id}` })), rng);
}

export function buildRivalDeck(rival, rng) {
  const ids = [];
  for (const card of CARD_CATALOG) {
    ids.push(card.id);
    if (rival.favoredSuits.includes(card.suit)) {
      ids.push(card.id);
    }
  }
  return shuffle(ids.map((id, idx) => ({ ...getCardDef(id), uid: `r_${idx}_${id}` })), rng);
}

export function drawFromPile(actor, count, rng) {
  const drawn = [];
  for (let i = 0; i < count; i += 1) {
    if (actor.hand.length >= 6) break;
    if (actor.deck.length === 0) {
      if (actor.discard.length === 0) break;
      actor.deck = shuffle(actor.discard, rng);
      actor.discard = [];
    }
    const top = actor.deck.pop();
    if (top) {
      actor.hand.push(top);
      drawn.push(top);
    }
  }
  return drawn;
}
