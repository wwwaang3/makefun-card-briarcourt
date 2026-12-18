[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/wwwaang3/makefun-card-briarcourt/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/wwwaang3/makefun-card-briarcourt/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

# BRIARCOURT

A painterly sunlit guild-parlour tactical card duel played offline in any desktop browser with zero external assets.

## Rules & Combos

Each duel matches **Weaver** (30 HP) against one of three guild rivals (*Pip the Fox Scribe*, *Lady Maren of the Loom*, *Archivist Alder the Owl*). Both sides draw a 5-card hand, gain 3 Energy per turn (max 5), and weave cards across **four suits** identified by both color and unique geometric crest:

- **Solar** (Amber Gold · 8-Point Sunburst): high-impact strikes, buffs, and light bursts.
- **Tide** (Cerulean Cobalt · Crescent Wave): Ward fortification, card draw, and parry reflection.
- **Briar** (Emerald Jade · Three-Leaf Crown): healing restoration, energy bloom, and thorns.
- **Ember** (Ruby Crimson · Twin-Flame Crest): shield-shattering and Ward-piercing attacks.

### Reading & Countering Rival Intents
At the start of every turn, your rival reveals **2 face-up Intent Cards** showing exact incoming attack and ward totals so you can plan counters, build Ward, or shatter their defense before ending your turn.

### Three Combo Layers
1. **Suit Resonance** (2+ cards of the same suit in one turn):
   - *Solar*: `+3` Bonus Strike
   - *Tide*: `+4` Ward and Draw 1 card
   - *Briar*: `+3` HP and `+1` Energy
   - *Ember*: Attacks bypass Rival Ward
2. **Woven Cross-Suit Synergies** (play two suits sequentially):
   - `Briar -> Solar` (**SUNBLOOM**): `2x` damage on your next attack
   - `Tide -> Ember` (**STEAMFLARE**): shatter Rival Ward and deal `+3` splash damage
   - `Ember -> Briar` (**ASHROOT**): gain `+2` Energy and Draw 1 card
   - `Solar -> Tide` (**MIRROR PRISM**): reflect `50%` of the Rival's telegraphed attack
3. **Keyword Tactics**: `DOUBLE`, `SHATTER`, `PIERCE`, `DRAW 1`, `COUNTER`.

## Controls

- **Mouse**: Click cards to play, hover to preview combo synergy & targeting arc, click Rival portrait or cards for title/table buttons, click **END TURN** to resolve Rival intent.
- **Keyboard**:
  - `1`–`6`: Play card in hand slot
  - `Left` / `Right`: Select card in hand
  - `Enter` / `Space`: Play selected card (or Start / Next Rival / Rematch on menus)
  - `E`: End Turn
  - `H`: Toggle Rules / Combo Codex
  - `M`: Toggle Audio Mute
  - `R`: Quick Restart / Play Again
  - `T`: Return to Title Screen (or select Rival on Title via `1`–`3` / `Left`–`Right`)

## Local Run & Verification

```bash
node serve.ts
# Open http://localhost:8080

mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
