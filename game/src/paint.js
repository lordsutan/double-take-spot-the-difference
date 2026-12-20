// Shared canvas painters: sky, sun, clouds, trees, houses, boats and friends.
// Every scene is drawn with code — no images, no fonts, no network.

export const W = 560;
export const H = 420;

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function triangle(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fill();
}

export function sun(ctx, x, y, r, color = '#ffd94d', rays = true) {
  if (rays) {
    ctx.strokeStyle = 'rgba(255, 190, 60, 0.75)';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * (r + 7), y + Math.sin(a) * (r + 7));
      ctx.lineTo(x + Math.cos(a) * (r + 19), y + Math.sin(a) * (r + 19));
      ctx.stroke();
    }
  }
  circle(ctx, x, y, r, color);
  circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.55, 'rgba(255,255,255,0.35)');
  // smiley face
  circle(ctx, x - r * 0.32, y - r * 0.1, r * 0.09, '#8a5a00');
  circle(ctx, x + r * 0.32, y - r * 0.1, r * 0.09, '#8a5a00');
  ctx.strokeStyle = '#8a5a00';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y + r * 0.12, r * 0.42, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
}

export function moon(ctx, x, y, r, crescent = false) {
  circle(ctx, x, y, r, '#f7ead1');
  circle(ctx, x - r * 0.35, y - r * 0.2, r * 0.16, '#e3d3ae');
  circle(ctx, x + r * 0.3, y + r * 0.35, r * 0.12, '#e3d3ae');
  if (crescent) circle(ctx, x + r * 0.55, y - r * 0.25, r * 0.85, '#1b2a52');
}

export function cloud(ctx, x, y, s = 1, color = '#ffffff') {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 42 * s, 20 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x - 30 * s, y + 6 * s, 28 * s, 15 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 32 * s, y + 6 * s, 30 * s, 16 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 2 * s, y - 14 * s, 28 * s, 18 * s, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function bird(ctx, x, y, s = 1, color = '#33506e') {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function tree(ctx, x, y, s = 1, leaf = '#3f9e4d', apples = null) {
  ctx.fillStyle = '#7a4a21';
  ctx.fillRect(x - 7 * s, y - 52 * s, 14 * s, 54 * s);
  circle(ctx, x, y - 92 * s, 42 * s, leaf);
  circle(ctx, x - 34 * s, y - 66 * s, 30 * s, leaf);
  circle(ctx, x + 34 * s, y - 66 * s, 30 * s, leaf);
  circle(ctx, x - 14 * s, y - 104 * s, 16 * s, 'rgba(255,255,255,0.18)');
  if (apples) {
    const spots = [[-24, -88], [16, -108], [30, -64], [-38, -58], [2, -74], [-8, -122]];
    for (const [dx, dy] of spots) circle(ctx, x + dx * s, y + dy * s, 6.5 * s, apples);
  }
}

export function pine(ctx, x, y, s = 1, color = '#2e7d4f') {
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(x - 5 * s, y - 18 * s, 10 * s, 20 * s);
  triangle(ctx, x, y - 108 * s, x - 30 * s, y - 52 * s, x + 30 * s, y - 52 * s, color);
  triangle(ctx, x, y - 86 * s, x - 36 * s, y - 24 * s, x + 36 * s, y - 24 * s, color);
  triangle(ctx, x, y - 60 * s, x - 42 * s, y - 2 * s, x + 42 * s, y - 2 * s, color);
}

export function flower(ctx, x, y, s, petal) {
  ctx.strokeStyle = '#2e7d4f';
  ctx.lineWidth = 2.5 * s;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y - 14 * s);
  ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 6 * s, y - 18 * s + Math.sin(a) * 6 * s, 5 * s, petal);
  }
  circle(ctx, x, y - 18 * s, 4 * s, '#ffd94d');
}

export function house(ctx, x, y, s, wall, roof, curtain) {
  roundRect(ctx, x - 55 * s, y - 78 * s, 110 * s, 80 * s, 4 * s, wall);
  triangle(ctx, x - 68 * s, y - 76 * s, x, y - 128 * s, x + 68 * s, y - 76 * s, roof);
  roundRect(ctx, x + 30 * s, y - 118 * s, 16 * s, 34 * s, 3 * s, '#9b6b4a');
  // door
  roundRect(ctx, x - 13 * s, y - 46 * s, 26 * s, 48 * s, 10 * s, '#7a4a21');
  circle(ctx, x + 7 * s, y - 22 * s, 3 * s, '#ffd94d');
  // windows with curtains
  for (const dx of [-38, 38]) {
    roundRect(ctx, x + dx * s - 14 * s, y - 66 * s, 28 * s, 28 * s, 3 * s, '#bfe6ff');
    ctx.fillStyle = curtain;
    ctx.fillRect(x + dx * s - 14 * s, y - 66 * s, 9 * s, 28 * s);
    ctx.fillRect(x + dx * s + 5 * s, y - 66 * s, 9 * s, 28 * s);
    ctx.strokeStyle = '#7a4a21';
    ctx.lineWidth = 3 * s;
    ctx.strokeRect(x + dx * s - 14 * s, y - 66 * s, 28 * s, 28 * s);
  }
}

export function car(ctx, x, y, s, body) {
  roundRect(ctx, x - 52 * s, y - 30 * s, 104 * s, 30 * s, 12 * s, body);
  roundRect(ctx, x - 34 * s, y - 52 * s, 62 * s, 28 * s, 12 * s, body);
  roundRect(ctx, x - 28 * s, y - 47 * s, 24 * s, 18 * s, 5 * s, '#cfeeff');
  roundRect(ctx, x + 2 * s, y - 47 * s, 20 * s, 18 * s, 5 * s, '#cfeeff');
  circle(ctx, x + 46 * s, y - 18 * s, 6 * s, '#ffe98a');
  for (const dx of [-32, 32]) {
    circle(ctx, x + dx * s, y, 13 * s, '#26303c');
    circle(ctx, x + dx * s, y, 6 * s, '#cfd8e3');
  }
}

export function dog(ctx, x, y, s, spot) {
  ellipse(ctx, x, y - 22 * s, 34 * s, 20 * s, '#e8b06a');
  circle(ctx, x + 36 * s, y - 40 * s, 17 * s, '#e8b06a');
  ellipse(ctx, x + 28 * s, y - 52 * s, 8 * s, 14 * s, '#c98a3f', 0.4);
  circle(ctx, x + 43 * s, y - 44 * s, 3.2 * s, '#26303c');
  circle(ctx, x + 52 * s, y - 34 * s, 4.5 * s, '#26303c');
  if (spot) ellipse(ctx, x - 8 * s, y - 28 * s, 13 * s, 10 * s, '#a5672a', 0.3);
  ctx.strokeStyle = '#e8b06a';
  ctx.lineWidth = 7 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 32 * s, y - 32 * s);
  ctx.quadraticCurveTo(x - 48 * s, y - 52 * s, x - 42 * s, y - 62 * s);
  ctx.stroke();
  ctx.fillStyle = '#d99e52';
  for (const dx of [-22, 20]) ctx.fillRect(x + dx * s - 5 * s, y - 16 * s, 10 * s, 17 * s);
  roundRect(ctx, x + 24 * s, y - 34 * s, 16 * s, 7 * s, 3 * s, '#e63b4e');
}

export function kite(ctx, x, y, s, color, bows) {
  triangle(ctx, x, y - 34 * s, x - 24 * s, y, x + 24 * s, y, color);
  triangle(ctx, x - 24 * s, y, x, y + 42 * s, x + 24 * s, y, '#ffd94d');
  ctx.strokeStyle = 'rgba(38,48,60,0.55)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x, y + 42 * s);
  ctx.quadraticCurveTo(x - 26 * s, y + 84 * s, x - 8 * s, y + 128 * s);
  ctx.stroke();
  for (let i = 0; i < bows; i++) {
    const bx = x - 14 * s + Math.sin(i * 1.7) * 8 * s;
    const by = y + (58 + i * 22) * s;
    triangle(ctx, bx, by, bx - 10 * s, by - 6 * s, bx - 10 * s, by + 6 * s, '#ff6b9d');
    triangle(ctx, bx, by, bx + 10 * s, by - 6 * s, bx + 10 * s, by + 6 * s, '#4dc3ff');
  }
}

export function sailboat(ctx, x, y, s, sail, flag) {
  ctx.fillStyle = '#8a5a33';
  ctx.beginPath();
  ctx.moveTo(x - 46 * s, y);
  ctx.lineTo(x + 46 * s, y);
  ctx.lineTo(x + 32 * s, y + 22 * s);
  ctx.lineTo(x - 32 * s, y + 22 * s);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#6b4423';
  ctx.lineWidth = 4 * s;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y - 84 * s);
  ctx.stroke();
  triangle(ctx, x + 4 * s, y - 80 * s, x + 4 * s, y - 6 * s, x + 42 * s, y - 6 * s, sail);
  triangle(ctx, x - 4 * s, y - 72 * s, x - 4 * s, y - 6 * s, x - 34 * s, y - 6 * s, '#ffffff');
  if (flag) triangle(ctx, x, y - 84 * s, x + 22 * s, y - 77 * s, x, y - 70 * s, '#e63b4e');
}

export function lighthouse(ctx, x, y, s, stripe, lamp) {
  ctx.fillStyle = '#f4f7fc';
  ctx.beginPath();
  ctx.moveTo(x - 24 * s, y);
  ctx.lineTo(x - 16 * s, y - 130 * s);
  ctx.lineTo(x + 16 * s, y - 130 * s);
  ctx.lineTo(x + 24 * s, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = stripe;
  for (const [yy, hh] of [[-38, 24], [-84, 24]]) {
    ctx.beginPath();
    ctx.moveTo(x - 21 * s, y + yy * s);
    ctx.lineTo(x + 21 * s, y + yy * s);
    ctx.lineTo(x + 19 * s, y + (yy - hh) * s);
    ctx.lineTo(x - 19 * s, y + (yy - hh) * s);
    ctx.closePath();
    ctx.fill();
  }
  roundRect(ctx, x - 14 * s, y - 152 * s, 28 * s, 24 * s, 3 * s, lamp ? '#ffe98a' : '#5a6b7d');
  triangle(ctx, x - 20 * s, y - 152 * s, x, y - 176 * s, x + 20 * s, y - 152 * s, '#26303c');
  roundRect(ctx, x - 8 * s, y - 34 * s, 16 * s, 34 * s, 7 * s, '#26303c');
  if (lamp) {
    const g = ctx.createRadialGradient(x, y - 140 * s, 4, x, y - 140 * s, 90 * s);
    g.addColorStop(0, 'rgba(255, 233, 138, 0.55)');
    g.addColorStop(1, 'rgba(255, 233, 138, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y - 140 * s, 90 * s, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function umbrella(ctx, x, y, s, colorA, colorB) {
  ctx.strokeStyle = '#8a5a33';
  ctx.lineWidth = 5 * s;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 10 * s, y - 86 * s);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a0 = Math.PI + (i / 6) * Math.PI;
    const a1 = Math.PI + ((i + 1) / 6) * Math.PI;
    ctx.fillStyle = i % 2 ? colorA : colorB;
    ctx.beginPath();
    ctx.moveTo(x + 10 * s, y - 86 * s);
    ctx.arc(x + 10 * s, y - 86 * s, 62 * s, a0, a1);
    ctx.closePath();
    ctx.fill();
  }
}

export function crab(ctx, x, y, s) {
  ellipse(ctx, x, y, 24 * s, 15 * s, '#e63b4e');
  circle(ctx, x - 8 * s, y - 16 * s, 5 * s, '#ffffff');
  circle(ctx, x + 8 * s, y - 16 * s, 5 * s, '#ffffff');
  circle(ctx, x - 8 * s, y - 16 * s, 2.4 * s, '#26303c');
  circle(ctx, x + 8 * s, y - 16 * s, 2.4 * s, '#26303c');
  for (const side of [-1, 1]) {
    circle(ctx, x + side * 34 * s, y - 12 * s, 11 * s, '#e63b4e');
    triangle(ctx, x + side * 34 * s, y - 12 * s, x + side * 46 * s, y - 22 * s, x + side * 44 * s, y - 4 * s, '#f7ead1');
    ctx.strokeStyle = '#c22a3e';
    ctx.lineWidth = 4 * s;
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(x + side * 18 * s, y + 6 * s);
      ctx.lineTo(x + side * (34 + i * 4) * s, y + (14 + i * 3) * s);
      ctx.stroke();
    }
  }
}

export function starfish(ctx, x, y, s, color = '#ff9a3d') {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = (i % 2 ? 9 : 20) * s;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  circle(ctx, x, y, 3.4 * s, 'rgba(255,255,255,0.7)');
}

export function balloon(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 20 * s, 25 * s, color);
  ellipse(ctx, x - 7 * s, y - 9 * s, 6 * s, 10 * s, 'rgba(255,255,255,0.4)', 0.4);
  triangle(ctx, x - 4 * s, y + 24 * s, x + 4 * s, y + 24 * s, x, y + 31 * s, color);
  ctx.strokeStyle = 'rgba(244,247,252,0.75)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x, y + 31 * s);
  ctx.quadraticCurveTo(x + 8 * s, y + 58 * s, x, y + 84 * s);
  ctx.stroke();
}

export function tent(ctx, x, y, s, colorA, colorB, flagColor = '#ffd94d') {
  for (let i = 0; i < 6; i++) {
    const x0 = x - 78 * s + i * 26 * s;
    triangle(ctx, x, y - 104 * s, x0, y, x0 + 26 * s, y, i % 2 ? colorA : colorB);
  }
  triangle(ctx, x, y - 104 * s, x - 20 * s, y, x + 20 * s, y, '#3a2a4d');
  ctx.strokeStyle = '#f4f7fc';
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(x, y - 104 * s);
  ctx.lineTo(x, y - 130 * s);
  ctx.stroke();
  triangle(ctx, x, y - 130 * s, x + 30 * s, y - 121 * s, x, y - 112 * s, flagColor);
}

export function ferrisWheel(ctx, x, y, r, cabins, whiteCabin) {
  ctx.strokeStyle = '#8fb0d8';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x - r * 0.55, y + r + 46);
  ctx.lineTo(x, y);
  ctx.lineTo(x + r * 0.55, y + r + 46);
  ctx.stroke();
  ctx.strokeStyle = '#dbe7fa';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r * 0.72, 0, Math.PI * 2);
  ctx.stroke();
  const colors = ['#ff6b9d', '#ffd94d', '#4dc3ff', '#37d67a', '#ff9a3d', '#b388ff'];
  for (let i = 0; i < cabins; i++) {
    const a = (i / cabins) * Math.PI * 2 - Math.PI / 2;
    const cx = x + Math.cos(a) * r;
    const cy = y + Math.sin(a) * r;
    ctx.strokeStyle = 'rgba(219,231,250,0.7)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(cx, cy);
    ctx.stroke();
    const fill = whiteCabin === i ? '#ffffff' : colors[i % colors.length];
    roundRect(ctx, cx - 15, cy - 4, 30, 24, 8, fill);
    roundRect(ctx, cx - 9, cy + 1, 18, 10, 4, 'rgba(28,47,77,0.55)');
  }
  circle(ctx, x, y, 13, '#ffd94d');
  circle(ctx, x, y, 6, '#ff9a3d');
}
