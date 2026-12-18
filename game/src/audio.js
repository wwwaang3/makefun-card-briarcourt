// Procedural Web Audio API parlour foley & chimes with graceful fallback.

export function createAudioEngine() {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, dur, type = 'triangle', gainVal = 0.08, delay = 0) {
    const ac = ensureContext();
    if (!ac) return;
    const t0 = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(gainVal, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function noiseBurst(dur, filterFreq, gainVal = 0.05) {
    const ac = ensureContext();
    if (!ac) return;
    const sampleCount = Math.max(1, Math.floor(ac.sampleRate * dur));
    const buf = ac.createBuffer(1, sampleCount, ac.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < sampleCount; i += 1) {
      ch[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
    }
    const src = ac.createBufferSource();
    src.buffer = buf;
    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq;
    const gain = ac.createGain();
    gain.gain.value = gainVal;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    src.start();
  }

  return {
    setMuted(flag) { muted = Boolean(flag); },
    isMuted() { return muted; },
    unlock() { ensureContext(); },
    playDealFlick() {
      noiseBurst(0.055, 1600, 0.04);
      tone(320, 0.05, 'sine', 0.03);
    },
    playCardSnap() {
      noiseBurst(0.06, 900, 0.055);
      tone(155, 0.09, 'triangle', 0.09);
    },
    playComboChime() {
      tone(523.25, 0.22, 'triangle', 0.07, 0);
      tone(659.25, 0.24, 'triangle', 0.07, 0.06);
      tone(783.99, 0.3, 'sine', 0.08, 0.12);
    },
    playAttackHit(pierce = false) {
      noiseBurst(0.08, pierce ? 2100 : 720, 0.06);
      tone(pierce ? 240 : 120, 0.14, 'sawtooth', 0.06);
    },
    playShieldClang() {
      tone(440, 0.18, 'sine', 0.06);
      tone(660, 0.16, 'triangle', 0.04, 0.02);
    },
    playHealBloom() {
      tone(440, 0.22, 'sine', 0.06, 0);
      tone(554.37, 0.25, 'sine', 0.06, 0.07);
    },
    playVictoryFanfare() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        tone(f, 0.36, 'triangle', 0.08, idx * 0.09);
      });
    },
    playDefeatCadence() {
      [392.0, 349.23, 311.13, 261.63].forEach((f, idx) => {
        tone(f, 0.38, 'sine', 0.07, idx * 0.12);
      });
    },
  };
}
