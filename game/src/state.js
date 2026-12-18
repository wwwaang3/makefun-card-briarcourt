// Centralized application state, screen transitions, hitboxes, and persistent high score.
import { RIVALS } from './cards.js';
import { createDuelState } from './rules.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_VICTORY = 'victory';
export const SCREEN_DEFEAT = 'defeat';

const BEST_SCORE_KEY = 'briarcourt_best_score_v1';

export function readBestScore() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_SCORE_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

export function writeBestScore(score) {
  try {
    window.localStorage.setItem(BEST_SCORE_KEY, String(score));
  } catch {
    // Ignore storage denial in restricted contexts.
  }
}

export function createAppState(seed) {
  return {
    screen: SCREEN_TITLE,
    seed,
    rivalIndex: 1, // Default showcase rival: Lady Maren
    duel: null,
    bestScore: readBestScore(),
    showHelp: false,
    muted: false,
    selectedCard: -1,
    hoveredCard: -1,
    hoveredButton: null,
    pointerX: 640,
    pointerY: 360,
    hitboxes: {
      handCards: [],
      buttons: [],
      rivals: [],
    },
    clock: 0,
  };
}

export function startDuel(appState, rivalIndex = appState.rivalIndex) {
  appState.rivalIndex = ((rivalIndex % RIVALS.length) + RIVALS.length) % RIVALS.length;
  const rival = RIVALS[appState.rivalIndex];
  const duelSeed = (appState.seed + appState.rivalIndex * 101 + Math.floor(appState.clock * 10)) | 0;
  appState.duel = createDuelState(rival.id, duelSeed || 7);
  appState.screen = SCREEN_PLAY;
  appState.selectedCard = 0;
  appState.hoveredCard = -1;
  appState.showHelp = false;
  return appState.duel;
}
