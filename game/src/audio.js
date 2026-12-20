// Synthesized sound effects with WebAudio — no audio files, no network.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export const sound = {
  get muted() { return muted; },
  toggle() { muted = !muted; return muted; },
  unlock() { ensureContext(); },
  found(combo = 1) {
    const base = 660 + Math.min(combo, 5) * 70;
    tone(base, 0, 0.14, 'triangle', 0.2);
    tone(base * 1.5, 0.07, 0.2, 'triangle', 0.18);
  },
  wrong() { tone(180, 0, 0.22, 'sawtooth', 0.08); tone(140, 0.05, 0.25, 'sawtooth', 0.07); },
  hint() { tone(1180, 0, 0.12, 'sine', 0.12); tone(1560, 0.1, 0.16, 'sine', 0.1); },
  tick() { tone(980, 0, 0.05, 'square', 0.04); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.32, 'triangle', 0.2)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.34, 'triangle', 0.16)); },
};
