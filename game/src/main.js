// Double Take — DOM wiring, rendering loop, markers, confetti, keyboard play.
// The rules live in game.js, the pictures in scenes.js/paint.js.

import { Game } from './game.js';
import { LEVELS } from './scenes.js';
import { W, H } from './paint.js';
import { sound } from './audio.js';

const $ = (id) => document.getElementById(id);
const panels = [$('panel-a'), $('panel-b')];
const contexts = panels.map((c) => c.getContext('2d'));
const game = new Game(0);
window.__game = game;

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let frozen = false;

const cursor = { x: W / 2, y: H / 2, visible: false };
let confetti = [];
let lastHud = '';

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function syncHud() {
  const key = [game.remaining, formatTime(game.timeLeft), game.score, game.combo,
    game.hintsLeft, game.status, game.levelIndex].join('|');
  if (key === lastHud) return;
  lastHud = key;
  $('left-value').textContent = game.remaining;
  const time = $('time-value');
  time.textContent = formatTime(game.timeLeft);
  time.classList.toggle('low', game.timeLeft <= 30 && game.status === 'playing');
  $('score-value').textContent = game.score;
  $('combo-value').textContent = game.combo > 1 ? `×${game.combo}` : '';
  $('hint-count').textContent = game.hintsLeft;
  $('progress-bar').style.width = `${(game.found.size / game.total) * 100}%`;
  document.querySelectorAll('.chip').forEach((chip, i) => {
    chip.classList.toggle('active', i === game.levelIndex);
  });
  $('btn-pause').textContent = game.status === 'paused' ? '▶ Resume' : '⏸ Pause';
}

function drawMarker(ctx, d, age) {
  const pop = age < 0.35 ? 0.6 + (age / 0.35) * 0.55 : 1.15 - Math.min(0.15, (age - 0.35) * 0.4);
  const r = Math.max(24, d.r * 0.72) * pop;
  ctx.save();
  ctx.strokeStyle = '#1fae54';
  ctx.lineWidth = 5;
  ctx.shadowColor = 'rgba(0,0,0,0.35)';
  ctx.shadowBlur = 5;
  ctx.beginPath();
  ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(d.x, d.y, r + 4, 0, Math.PI * 2);
  ctx.stroke();
  // check badge
  const bx = d.x + r * 0.72;
  const by = d.y - r * 0.72;
  ctx.fillStyle = '#1fae54';
  ctx.beginPath();
  ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 6, by + 0.5);
  ctx.lineTo(bx - 1.5, by + 5);
  ctx.lineTo(bx + 6.5, by - 5);
  ctx.stroke();
  ctx.restore();
}

function drawHint(ctx, d, now) {
  const pulse = 1 + Math.sin(now * 6) * 0.13;
  ctx.save();
  ctx.strokeStyle = '#ffd94d';
  ctx.lineWidth = 5;
  ctx.setLineDash([12, 9]);
  ctx.lineDashOffset = -now * 34;
  ctx.shadowColor = 'rgba(0,0,0,0.4)';
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.arc(d.x, d.y, Math.max(30, d.r * 0.85) * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawWrong(ctx, mark) {
  const age = game.elapsed - mark.at;
  const alpha = Math.max(0, 1 - age / 0.7);
  ctx.save();
  ctx.strokeStyle = `rgba(230, 59, 78, ${alpha})`;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  const s = 15;
  ctx.beginPath();
  ctx.moveTo(mark.x - s, mark.y - s);
  ctx.lineTo(mark.x + s, mark.y + s);
  ctx.moveTo(mark.x + s, mark.y - s);
  ctx.lineTo(mark.x - s, mark.y + s);
  ctx.stroke();
  ctx.restore();
}

function drawCursor(ctx) {
  if (!cursor.visible) return;
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 4;
  ctx.beginPath();
  ctx.arc(cursor.x, cursor.y, 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cursor.x - 30, cursor.y);
  ctx.lineTo(cursor.x - 12, cursor.y);
  ctx.moveTo(cursor.x + 12, cursor.y);
  ctx.lineTo(cursor.x + 30, cursor.y);
  ctx.moveTo(cursor.x, cursor.y - 30);
  ctx.lineTo(cursor.x, cursor.y - 12);
  ctx.moveTo(cursor.x, cursor.y + 12);
  ctx.lineTo(cursor.x, cursor.y + 30);
  ctx.stroke();
  ctx.restore();
}

function spawnConfetti() {
  const colors = ['#ffd94d', '#ff6b9d', '#4dc3ff', '#37d67a', '#ff9a3d', '#b388ff'];
  confetti = Array.from({ length: 170 }, (_, i) => ({
    x: Math.random() * W,
    y: -30 - Math.random() * 220,
    vx: (Math.random() - 0.5) * 70,
    vy: 90 + Math.random() * 150,
    size: 5 + Math.random() * 7,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 9,
    color: colors[i % colors.length],
  }));
}

function drawConfetti(ctx, dt) {
  for (const p of confetti) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
    if (p.y > H + 24) { p.y = -24; p.x = Math.random() * W; }
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    ctx.restore();
  }
}

function render(now, dt) {
  contexts.forEach((ctx, variant) => {
    game.level.paint(ctx, variant);
    for (const i of game.found) {
      drawMarker(ctx, game.level.diffs[i], frozen ? 1 : game.elapsed - game.foundAt.get(i));
    }
    if (game.hintIndex >= 0) drawHint(ctx, game.level.diffs[game.hintIndex], now);
    for (const mark of game.wrongMarks) drawWrong(ctx, mark);
    if (game.status === 'paused') {
      ctx.fillStyle = 'rgba(13, 24, 40, 0.62)';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 44px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Paused', W / 2, H / 2);
    }
    drawCursor(ctx);
    if (confetti.length) drawConfetti(ctx, dt);
  });
}

function showOverlay() {
  const overlay = $('overlay');
  if (game.status === 'won') {
    $('overlay-stars').textContent = '★★★'.slice(0, game.stars()) + '☆☆☆'.slice(0, 3 - game.stars());
    $('overlay-stars').style.color = '#ffb400';
    $('overlay-title').textContent = 'You found them all!';
    $('overlay-text').textContent =
      `${game.level.name} complete with ${formatTime(game.timeLeft)} to spare · Score ${game.score}`;
    $('btn-next').style.display = '';
    overlay.hidden = false;
  } else if (game.status === 'lost') {
    $('overlay-stars').textContent = '⏰';
    $('overlay-title').textContent = "Time's up!";
    $('overlay-text').textContent =
      `${game.remaining} difference${game.remaining === 1 ? '' : 's'} still hiding in ${game.level.name} · Score ${game.score}`;
    $('btn-next').style.display = 'none';
    overlay.hidden = false;
  } else {
    overlay.hidden = true;
  }
}

function afterAction(result) {
  if (!result) return;
  if (result.kind === 'found') {
    sound.found(game.combo);
    if (game.status === 'won') { sound.win(); spawnConfetti(); }
  } else if (result.kind === 'wrong') {
    sound.wrong();
    if (game.status === 'lost') sound.lose();
  }
  showOverlay();
  syncHud();
}

function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

panels.forEach((canvas) => {
  canvas.addEventListener('pointerdown', (event) => {
    sound.unlock();
    cursor.visible = false;
    const p = panelPoint(canvas, event);
    afterAction(game.click(p.x, p.y));
  });
});

function startLevel(index) {
  game.setLevel(index);
  confetti = [];
  showOverlay();
  lastHud = '';
  syncHud();
}

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => { sound.unlock(); startLevel(Number(chip.dataset.level)); });
});
$('btn-hint').addEventListener('click', () => {
  sound.unlock();
  if (game.hint() >= 0) sound.hint();
  syncHud();
});
$('btn-pause').addEventListener('click', () => { game.togglePause(); syncHud(); });
$('btn-restart').addEventListener('click', () => startLevel(game.levelIndex));
$('btn-sound').addEventListener('click', (e) => {
  e.currentTarget.textContent = sound.toggle() ? '🔇 Muted' : '🔊 Sound';
});
$('btn-again').addEventListener('click', () => startLevel(game.levelIndex));
$('btn-next').addEventListener('click', () => startLevel(game.levelIndex + 1));

window.addEventListener('keydown', (event) => {
  const step = event.shiftKey ? 42 : 18;
  const moves = {
    ArrowLeft: [-step, 0], ArrowRight: [step, 0],
    ArrowUp: [0, -step], ArrowDown: [0, step],
  };
  if (moves[event.key]) {
    event.preventDefault();
    cursor.visible = true;
    cursor.x = Math.min(W - 8, Math.max(8, cursor.x + moves[event.key][0]));
    cursor.y = Math.min(H - 8, Math.max(8, cursor.y + moves[event.key][1]));
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    sound.unlock();
    cursor.visible = true;
    afterAction(game.click(cursor.x, cursor.y));
  } else if (event.key === 'h' || event.key === 'H') {
    if (game.hint() >= 0) sound.hint();
    syncHud();
  } else if (event.key === 'r' || event.key === 'R') {
    startLevel(game.levelIndex);
  } else if (event.key === 'p' || event.key === 'P') {
    game.togglePause();
    syncHud();
  } else if (['1', '2', '3'].includes(event.key)) {
    startLevel(Number(event.key) - 1);
  }
});

// Screenshot poses: freeze a real mid-game state for the entry screenshots.
function applyShotPose(name) {
  frozen = true;
  const poses = {
    cover: { level: 0, found: [1, 3, 5], timeLeft: 128, score: 650, combo: 3 },
    seaside: { level: 1, found: [2, 5, 8], timeLeft: 164, score: 800, combo: 2, hint: 3 },
    fair: { level: 2, found: [0, 2, 4, 7], timeLeft: 151, score: 1150, combo: 4 },
    win: { level: 0, found: 'all', timeLeft: 74, score: 2470, combo: 5 },
  };
  const pose = poses[name];
  if (!pose) { frozen = false; return; }
  game.setLevel(pose.level);
  const found = pose.found === 'all' ? game.level.diffs.map((_, i) => i) : pose.found;
  for (const i of found) { game.found.add(i); game.foundAt.set(i, 0); }
  game.timeLeft = pose.timeLeft;
  game.score = pose.score;
  game.combo = pose.combo;
  game.elapsed = 40;
  if (pose.hint !== undefined) { game.hintIndex = pose.hint; game.hintsLeft -= 1; }
  if (name === 'win') { game.status = 'won'; spawnConfetti(); }
  showOverlay();
  syncHud();
}

if (shot) applyShotPose(shot);
syncHud();

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  if (!frozen) {
    const event = game.tick(dt);
    if (event === 'tick') sound.tick();
    if (event === 'lost') { sound.lose(); showOverlay(); }
    syncHud();
  }
  render(nowMs / 1000, frozen ? 0.016 : dt);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

export { LEVELS };
