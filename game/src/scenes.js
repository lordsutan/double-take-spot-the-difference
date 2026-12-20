// The three scenes. Each paint(ctx, variant) draws the same picture twice;
// variant 1 plants the differences listed beside it. Coordinates are in the
// 560x420 panel space and double as the click targets.

import {
  W, H, skyGradient, circle, ellipse, roundRect, triangle,
  sun, moon, cloud, bird, tree, pine, flower, house, car, dog, kite,
  sailboat, lighthouse, umbrella, crab, starfish, balloon, tent, ferrisWheel,
} from './paint.js';
import { scatter } from './rng.js';

function grassBand(ctx, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(0, y, W, H - y);
}

function hill(ctx, x, y, rx, ry, color) {
  ellipse(ctx, x, y, rx, ry, color);
}

function fence(ctx, x, y, n, color = '#c98a4b') {
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const px = x + i * 34;
    ctx.fillRect(px, y - 30, 9, 34);
    triangle(ctx, px, y - 30, px + 4.5, y - 40, px + 9, y - 30, color);
  }
  ctx.fillRect(x - 4, y - 24, n * 34, 6);
  ctx.fillRect(x - 4, y - 10, n * 34, 6);
}

function bench(ctx, x, y) {
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(x - 38, y - 26, 76, 8);
  ctx.fillRect(x - 38, y - 12, 76, 8);
  ctx.fillRect(x - 34, y - 4, 8, 18);
  ctx.fillRect(x + 26, y - 4, 8, 18);
  ctx.fillRect(x - 38, y - 44, 76, 7);
  ctx.fillRect(x - 36, y - 44, 6, 20);
  ctx.fillRect(x + 30, y - 44, 6, 20);
}

function butterfly(ctx, x, y, color) {
  ellipse(ctx, x - 9, y - 6, 10, 7, color, -0.6);
  ellipse(ctx, x + 9, y - 6, 10, 7, color, 0.6);
  ellipse(ctx, x - 7, y + 6, 8, 6, color, 0.6);
  ellipse(ctx, x + 7, y + 6, 8, 6, color, -0.6);
  ellipse(ctx, x, y, 3, 10, '#26303c');
}

function duck(ctx, x, y, s) {
  ellipse(ctx, x, y, 20 * s, 12 * s, '#ffffff');
  circle(ctx, x + 16 * s, y - 12 * s, 9 * s, '#ffffff');
  triangle(ctx, x + 23 * s, y - 13 * s, x + 34 * s, y - 9 * s, x + 23 * s, y - 6 * s, '#ff9a3d');
  circle(ctx, x + 18 * s, y - 14 * s, 2 * s, '#26303c');
  ellipse(ctx, x - 4 * s, y - 3 * s, 11 * s, 6 * s, '#dbe7fa', -0.3);
}

// ---------------------------------------------------------------- Sunny Park
function paintPark(ctx, v) {
  skyGradient(ctx, [[0, '#6ec3f7'], [0.55, '#a8dcff'], [1, '#dff4ff']]);
  sun(ctx, 72, 66, 30, v ? '#ff9a3d' : '#ffd94d');
  cloud(ctx, 218, 58, 0.85);
  if (!v) cloud(ctx, 404, 64, 1.05);
  cloud(ctx, 512, 118, 0.7);
  bird(ctx, 300, 44, 0.9);
  bird(ctx, 344, 66, 0.7);
  bird(ctx, 468, 36, 0.8);
  kite(ctx, 302, 104, 0.95, v ? '#12b5a5' : '#ff6b9d', 3);

  hill(ctx, 90, 330, 260, 95, '#7cc96a');
  hill(ctx, 480, 340, 280, 105, '#69bd58');
  grassBand(ctx, 322, '#57b04a');
  ellipse(ctx, 280, 448, 340, 66, '#4da343');

  // winding path
  ctx.fillStyle = '#ecd9a8';
  ctx.beginPath();
  ctx.moveTo(238, 420);
  ctx.quadraticCurveTo(262, 356, 300, 330);
  ctx.lineTo(348, 330);
  ctx.quadraticCurveTo(322, 362, 336, 420);
  ctx.closePath();
  ctx.fill();

  house(ctx, 168, 272, 1, '#fff3d6', '#e63b4e', v ? '#12b5a5' : '#ff6b9d');
  tree(ctx, 66, 322, 1.05, '#3f9e4d', v ? '#9b59d0' : '#e63b4e');
  pine(ctx, 486, 322, 1.05);
  pine(ctx, 530, 330, 0.8, '#35915c');
  tree(ctx, 404, 318, 0.72, '#4cab57', '#e63b4e');

  fence(ctx, 246, 322, 4);
  bench(ctx, 452, 372);

  // pond with a duck
  ellipse(ctx, 118, 386, 86, 27, '#4db8e8');
  ellipse(ctx, 118, 382, 72, 20, '#74cdf2');
  duck(ctx, 128, 380, 0.9);
  ellipse(ctx, 74, 392, 16, 5, 'rgba(255,255,255,0.55)');
  ellipse(ctx, 168, 396, 20, 5, 'rgba(255,255,255,0.45)');

  dog(ctx, 222, 384, 0.95, !v);
  car(ctx, 452, 404, 0.92, v ? '#2f7fe0' : '#e63b4e');
  butterfly(ctx, 330, 262, '#b388ff');
  butterfly(ctx, 96, 168, '#ff9a3d');

  const petals = ['#ff6b9d', '#ffd94d', '#ffffff', '#ff9a3d'];
  for (const p of scatter(41, 26, 8, 336, 544, 76)) {
    flower(ctx, p.x, p.y, 0.75 * p.s, petals[Math.floor(p.r * petals.length)]);
  }
}

// ------------------------------------------------------------------- Seaside
function paintSeaside(ctx, v) {
  skyGradient(ctx, [[0, '#5db9f2'], [0.5, '#a5e0ff'], [1, '#e6f7ff']]);
  sun(ctx, 76, 64, 29);
  cloud(ctx, 226, 52, 0.8);
  cloud(ctx, 392, 84, 0.65);
  bird(ctx, 286, 96, 0.85);
  if (!v) bird(ctx, 336, 64, 0.75);
  bird(ctx, 150, 118, 0.65);

  // sea
  const sea = ctx.createLinearGradient(0, 196, 0, 330);
  sea.addColorStop(0, '#1f9bb8');
  sea.addColorStop(1, '#37c4d8');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 196, W, 140);
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const p of scatter(7, 22, 10, 210, 540, 104)) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 13 * p.s, Math.PI * 1.08, Math.PI * 1.72);
    ctx.stroke();
  }

  sailboat(ctx, 158, 252, 1.05, v ? '#12b5a5' : '#ff6b9d', !v);
  sailboat(ctx, 356, 226, 0.62, '#ffd94d', true);
  ellipse(ctx, 158, 288, 52, 7, 'rgba(255,255,255,0.5)');

  // rocky point + lighthouse
  ellipse(ctx, 486, 348, 96, 34, '#8d99a8');
  ellipse(ctx, 452, 336, 58, 26, '#a7b4c2');
  lighthouse(ctx, 486, 338, 1, v ? '#9b59d0' : '#e63b4e', !v);

  // sand
  ctx.fillStyle = '#f6dd9e';
  ctx.beginPath();
  ctx.moveTo(0, 322);
  ctx.quadraticCurveTo(190, 300, 360, 330);
  ctx.quadraticCurveTo(480, 350, 560, 338);
  ctx.lineTo(560, 420);
  ctx.lineTo(0, 420);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 324);
  ctx.quadraticCurveTo(190, 302, 360, 332);
  ctx.stroke();

  umbrella(ctx, 118, 392, 1, v ? '#2f7fe0' : '#ff6b9d', '#ffffff');
  // towel + beach ball
  roundRect(ctx, 150, 386, 76, 30, 6, '#4dc3ff');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(150, 396, 76, 7);
  circle(ctx, 252, 392, 17, '#e63b4e');
  ctx.fillStyle = '#ffd94d';
  ctx.beginPath();
  ctx.arc(252, 392, 17, -0.6, 0.9);
  ctx.lineTo(252, 392);
  ctx.closePath();
  ctx.fill();
  circle(ctx, 252, 392, 5, '#ffffff');

  // bucket and spade
  ctx.fillStyle = v ? '#37d67a' : '#e63b4e';
  ctx.beginPath();
  ctx.moveTo(300, 378);
  ctx.lineTo(334, 378);
  ctx.lineTo(328, 408);
  ctx.lineTo(306, 408);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a5a33';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(317, 378, 15, Math.PI, Math.PI * 2);
  ctx.stroke();

  if (!v) crab(ctx, 408, 384, 0.95);
  starfish(ctx, 96, 352, 0.9, v ? '#9b59d0' : '#ff9a3d');
  starfish(ctx, 470, 402, 0.7, '#ff6b9d');
  for (const p of scatter(13, 14, 14, 344, 500, 66)) {
    ellipse(ctx, p.x, p.y, 7 * p.s, 5 * p.s, p.r > 0.5 ? '#fff6e3' : '#f2c9d8');
  }

  // palm
  ctx.strokeStyle = '#8a5a33';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(36, 420);
  ctx.quadraticCurveTo(30, 330, 58, 268);
  ctx.stroke();
  ctx.strokeStyle = '#2e9e5b';
  ctx.lineWidth = 7;
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * (0.95 + i * 0.22);
    ctx.beginPath();
    ctx.moveTo(58, 268);
    ctx.quadraticCurveTo(58 + Math.cos(a) * 52, 268 + Math.sin(a) * 40 - 22,
      58 + Math.cos(a) * 84, 268 + Math.sin(a) * 62 + 16);
    ctx.stroke();
  }
  circle(ctx, 52, 276, 8, '#7a4a21');
  circle(ctx, 66, 278, 8, '#7a4a21');
}

// ---------------------------------------------------------------- Night Fair
function bigStar(ctx, x, y, s, color = '#ffe98a') {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = (i % 2 ? 6 : 17) * s;
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function stringLights(ctx, x0, y0, x1, y1, sag, n, flipIndex) {
  const colors = ['#ffd94d', '#ff6b9d', '#4dc3ff', '#37d67a', '#ff9a3d'];
  ctx.strokeStyle = 'rgba(219,231,250,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
  ctx.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + sag) + t * t * y1;
    const color = i === flipIndex ? '#ffffff' : colors[i % colors.length];
    circle(ctx, x, y + 7, 9, 'rgba(255,233,138,0.28)');
    circle(ctx, x, y + 7, 5, color);
  }
}

function paintFair(ctx, v) {
  skyGradient(ctx, [[0, '#101c3d'], [0.6, '#1b2a52'], [1, '#2c3a6e']]);
  for (const p of scatter(99, 70, 6, 6, 548, 210)) {
    circle(ctx, p.x, p.y, 1.6 * p.s, 'rgba(255,255,255,0.85)');
  }
  if (!v) bigStar(ctx, 66, 58, 1);
  bigStar(ctx, 262, 40, 0.7);
  bigStar(ctx, 392, 96, 0.6);
  moon(ctx, 498, 64, 30, v);

  // distant hills + ground
  hill(ctx, 70, 392, 240, 80, '#22355c');
  hill(ctx, 510, 398, 260, 86, '#1d2f52');
  grassBand(ctx, 344, '#274067');
  ellipse(ctx, 280, 452, 350, 70, '#1f3457');
  ctx.fillStyle = '#3d5480';
  ctx.beginPath();
  ctx.moveTo(238, 420);
  ctx.quadraticCurveTo(272, 368, 310, 348);
  ctx.lineTo(362, 348);
  ctx.quadraticCurveTo(338, 374, 356, 420);
  ctx.closePath();
  ctx.fill();

  stringLights(ctx, 8, 128, 300, 84, 46, 9, v ? 4 : -1);
  stringLights(ctx, 300, 84, 552, 140, 46, 9, -1);

  ferrisWheel(ctx, 148, 176, 102, 8, v ? 0 : -1);
  if (v) circle(ctx, 148, 176, 13, '#ff6b9d');

  balloon(ctx, 306, 128, 0.95, '#ff6b9d');
  if (!v) balloon(ctx, 342, 104, 1.05, '#ffd94d');
  balloon(ctx, 374, 132, 0.9, '#4dc3ff');

  tent(ctx, 438, 356, 1.02, v ? '#9b59d0' : '#e63b4e', '#ffffff', v ? '#37d67a' : '#ffd94d');

  // popcorn stall, bottom left
  roundRect(ctx, 34, 356, 108, 56, 6, '#fff3d6');
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 ? '#ffffff' : (v ? '#12b5a5' : '#ff6b9d');
    ctx.fillRect(28 + i * 24, 330, 24, 28);
  }
  triangle(ctx, 24, 332, 88, 306, 152, 332, v ? '#0e8f83' : '#e63b4e');
  roundRect(ctx, 52, 372, 72, 26, 4, '#8a5a33');
  for (let i = 0; i < 6; i++) circle(ctx, 62 + i * 11, 366, 7, '#fff6e3');
  circle(ctx, 88, 344, 4, '#ffd94d');

  // lanterns along the path
  for (const [lx, ly] of [[228, 392], [392, 398]]) {
    ctx.strokeStyle = '#8fb0d8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx, ly - 34);
    ctx.stroke();
    circle(ctx, lx, ly - 42, 13, 'rgba(255,217,77,0.3)');
    circle(ctx, lx, ly - 42, 8, '#ffd94d');
  }
  if (!v) {
    circle(ctx, 310, 368, 11, 'rgba(255,107,157,0.35)');
    circle(ctx, 310, 368, 7, '#ff6b9d');
  }

  pine(ctx, 196, 366, 0.72, '#1d4a38');
  pine(ctx, 530, 372, 0.8, '#1d4a38');
}

export const LEVELS = [
  {
    id: 'park',
    name: 'Sunny Park',
    time: 180,
    hints: 3,
    paint: paintPark,
    diffs: [
      { x: 72, y: 66, r: 46, label: 'The sun turned orange' },
      { x: 404, y: 64, r: 52, label: 'A cloud vanished' },
      { x: 302, y: 104, r: 42, label: 'The kite changed colour' },
      { x: 66, y: 214, r: 46, label: 'The apples turned purple' },
      { x: 168, y: 206, r: 52, label: 'The curtains changed colour' },
      { x: 214, y: 356, r: 40, label: "The dog lost its spot" },
      { x: 452, y: 378, r: 56, label: 'The car was repainted blue' },
    ],
  },
  {
    id: 'seaside',
    name: 'Seaside',
    time: 210,
    hints: 3,
    paint: paintSeaside,
    diffs: [
      { x: 336, y: 64, r: 32, label: 'A seagull flew away' },
      { x: 158, y: 158, r: 30, label: "The boat's flag is gone" },
      { x: 178, y: 206, r: 46, label: 'The big sail changed colour' },
      { x: 486, y: 196, r: 38, label: 'The lighthouse lamp went out' },
      { x: 486, y: 272, r: 44, label: 'The lighthouse stripes turned purple' },
      { x: 128, y: 306, r: 58, label: 'The umbrella changed colour' },
      { x: 96, y: 352, r: 30, label: 'The starfish turned purple' },
      { x: 317, y: 392, r: 32, label: 'The bucket turned green' },
      { x: 408, y: 384, r: 44, label: 'The crab scuttled off' },
    ],
  },
  {
    id: 'fair',
    name: 'Night Fair',
    time: 240,
    hints: 2,
    paint: paintFair,
    diffs: [
      { x: 66, y: 58, r: 30, label: 'The brightest star faded' },
      { x: 498, y: 64, r: 42, label: 'The moon became a crescent' },
      { x: 148, y: 74, r: 34, label: 'The top cabin turned white' },
      { x: 148, y: 176, r: 28, label: "The wheel's hub turned pink" },
      { x: 342, y: 104, r: 38, label: 'A balloon floated away' },
      { x: 154, y: 132, r: 30, label: 'A string light turned white' },
      { x: 438, y: 282, r: 62, label: 'The tent stripes turned purple' },
      { x: 88, y: 336, r: 48, label: 'The stall awning changed colour' },
      { x: 310, y: 368, r: 30, label: 'The pink lantern went out' },
      { x: 438, y: 222, r: 34, label: 'The tent flag changed colour' },
    ],
  },
];
