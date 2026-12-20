// Game state and rules: timer, score, combo, hints, win/lose.
// Pure logic with no DOM, so the rules can be tested headlessly.

import { LEVELS } from './scenes.js';

export class Game {
  constructor(levelIndex = 0) {
    this.levelIndex = levelIndex;
    this.reset();
  }

  get level() { return LEVELS[this.levelIndex]; }
  get total() { return this.level.diffs.length; }
  get remaining() { return this.total - this.found.size; }

  reset() {
    this.found = new Set();
    this.foundAt = new Map();
    this.timeLeft = this.level.time;
    this.score = 0;
    this.combo = 0;
    this.comboUntil = 0;
    this.hintsLeft = this.level.hints;
    this.hintIndex = -1;
    this.hintUntil = 0;
    this.wrongMarks = [];
    this.status = 'playing'; // playing | paused | won | lost
    this.elapsed = 0;
  }

  setLevel(index) {
    this.levelIndex = ((index % LEVELS.length) + LEVELS.length) % LEVELS.length;
    this.reset();
  }

  /** Advance the clock; returns 'tick' once per whole second under 11 s. */
  tick(dt) {
    if (this.status !== 'playing') return null;
    const before = Math.ceil(this.timeLeft);
    this.timeLeft -= dt;
    this.elapsed += dt;
    if (this.combo > 0 && this.elapsed > this.comboUntil) this.combo = 0;
    if (this.hintIndex >= 0 && this.elapsed > this.hintUntil) this.hintIndex = -1;
    this.wrongMarks = this.wrongMarks.filter((m) => this.elapsed - m.at < 0.7);
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.status = 'lost';
      return 'lost';
    }
    const after = Math.ceil(this.timeLeft);
    if (after !== before && after <= 10) return 'tick';
    return null;
  }

  /**
   * Try a click at panel coordinates (560x420 space).
   * Returns { kind: 'found'|'wrong'|'already'|'ignored', index?, points? }.
   */
  click(x, y) {
    if (this.status !== 'playing') return { kind: 'ignored' };
    let best = -1;
    let bestDist = Infinity;
    this.level.diffs.forEach((d, i) => {
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
    });
    if (best === -1) {
      this.combo = 0;
      this.score = Math.max(0, this.score - 25);
      this.timeLeft = Math.max(0, this.timeLeft - 5);
      this.wrongMarks.push({ x, y, at: this.elapsed });
      if (this.timeLeft <= 0) this.status = 'lost';
      return { kind: 'wrong' };
    }
    if (this.found.has(best)) return { kind: 'already', index: best };
    this.found.add(best);
    this.foundAt.set(best, this.elapsed);
    if (this.hintIndex === best) this.hintIndex = -1;
    this.combo = Math.min(5, this.combo + 1);
    this.comboUntil = this.elapsed + 6;
    const points = 100 * this.combo;
    this.score += points;
    if (this.remaining === 0) {
      this.status = 'won';
      this.score += Math.round(this.timeLeft) * 5;
    }
    return { kind: 'found', index: best, points };
  }

  /** Reveal one unfound difference for a few seconds. Costs 50 points. */
  hint() {
    if (this.status !== 'playing' || this.hintsLeft <= 0) return -1;
    const open = this.level.diffs.map((_, i) => i).filter((i) => !this.found.has(i));
    if (!open.length) return -1;
    this.hintsLeft -= 1;
    this.score = Math.max(0, this.score - 50);
    this.combo = 0;
    this.hintIndex = open[Math.floor(Math.random() * open.length)];
    this.hintUntil = this.elapsed + 3.2;
    return this.hintIndex;
  }

  togglePause() {
    if (this.status === 'playing') this.status = 'paused';
    else if (this.status === 'paused') this.status = 'playing';
    return this.status;
  }

  /** 1-3 stars from time remaining when won. */
  stars() {
    if (this.status !== 'won') return 0;
    const share = this.timeLeft / this.level.time;
    return share > 0.45 ? 3 : share > 0.2 ? 2 : 1;
  }
}
