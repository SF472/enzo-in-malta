'use strict';
/* Enzo in Malta — painted Level 1 harbour (layered, pre-rendered) and the articulated character rig.
   World units are the same as the original level; the camera is simply zoomed in (Z1) so Enzo reads large on a phone. */
const Z1 = 2, GY1 = 270, RES = 3, QRES = Z1 * 2;
const L1X = wx => (wx - g1.cx) * Z1, L1Y = wy => GY1 + (wy - 250) * Z1;
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function mkCanvas(w, h, res) { const c = document.createElement('canvas'); c.width = Math.ceil(w * res); c.height = Math.ceil(h * res); const x = c.getContext('2d'); x.scale(res, res); return [c, x]; }
function daub(c, R, x, y, w, h, cols, n, len, alpha, atop) {
  c.save(); if (atop) c.globalCompositeOperation = 'source-atop'; c.lineCap = 'round';
  for (let i = 0; i < n; i++) { const px = x + R() * w, py = y + R() * h, a = (R() - .5) * .6, l = len * (.4 + R()); c.globalAlpha = alpha * (.4 + R() * .6); c.strokeStyle = cols[(R() * cols.length) | 0]; c.lineWidth = .7 + R() * 2; c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); c.stroke(); }
  c.restore();
}

/* ---------- pre-rendered layers ---------- */
const SKY_TOP = '#e56f80';
function paintSky() {
  const W = 1000, H = 262, [cvs, c] = mkCanvas(W, H, 1.5), R = rng(7);
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, SKY_TOP); g.addColorStop(.35, '#f48d6d'); g.addColorStop(.7, '#fbb166'); g.addColorStop(1, '#ffdba6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) { const x = R() * W, y = R() * H * .82, w = 70 + R() * 230, h = 4 + R() * 15; c.globalAlpha = .08 + R() * .2; c.fillStyle = ['#e0507c', '#ffd2a2', '#c75c92', '#ffe6bd', '#f37a8b', '#ffbb8c', '#f9a05e'][(R() * 7) | 0]; c.beginPath(); c.ellipse(x, y, w, h, -.1 + R() * .08, 0, TAU); c.fill(); }
  c.globalAlpha = 1; daub(c, R, 0, 0, W, H, ['#ffdcb4', '#e7688a', '#f9a272', '#fff1d4', '#d9628f'], 700, 46, .13);
  return cvs;
}
function paintSkyline() {
  const W = 1500, H = 170, base = 160, [cvs, c] = mkCanvas(W, H, RES), R = rng(11);
  const hill = x => 24 + 40 * Math.exp(-(((x - 800) / 400) ** 2)) + 12 * Math.exp(-(((x - 280) / 240) ** 2));
  c.fillStyle = '#d58aa3'; c.globalAlpha = .6; for (let x = 0; x < W; x += 20) { const h = hill(x) + 16 + R() * 14; c.fillRect(x, base - 22 - h, 21, h); } c.globalAlpha = 1;
  const tones = [['#f7d59c', '#dcab7c'], ['#f1c688', '#d09c74'], ['#fce2b0', '#e2b588'], ['#eaba7a', '#c79270']];
  const box = (x, y, w, h) => { const t = tones[(R() * 4) | 0]; c.fillStyle = t[0]; c.fillRect(x, y, w, h + 2); c.fillStyle = t[1]; c.fillRect(x + w * .62, y, w * .38, h + 2); c.fillStyle = 'rgba(255,244,210,.6)'; c.fillRect(x, y, w, 1.1);
    c.fillStyle = 'rgba(112,62,56,.72)'; for (let wy = y + 4; wy < y + h - 5; wy += 7) for (let wx = x + 3; wx < x + w - 3; wx += 6) if (R() > .32) c.fillRect(wx, wy, 1.7, 3.1);
    if (R() > .7 && h > 20) { const bx = x + 2 + R() * Math.max(1, w - 9), by = y + 6 + R() * (h - 18); c.fillStyle = ['#2f8a57', '#c23b2e', '#2f8a57', '#3a6aa8', '#c98a2b'][(R() * 5) | 0]; c.fillRect(bx, by, 6, 7.5); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(bx + 1, by + 1.5, 1.4, 4); c.fillRect(bx + 3.6, by + 1.5, 1.4, 4); } };
  const church = (cx, top, s) => { // dome + drum + lantern
    c.fillStyle = '#f0c98f'; c.fillRect(cx - 30 * s, top + 26 * s, 60 * s, 60 * s); c.fillStyle = '#cf9c7a'; c.fillRect(cx + 8 * s, top + 26 * s, 22 * s, 60 * s);
    c.fillStyle = '#f5d6a2'; c.fillRect(cx - 23 * s, top + 8 * s, 46 * s, 20 * s); c.fillStyle = 'rgba(120,70,70,.6)'; for (let i = 0; i < 7; i++) c.fillRect(cx - 20 * s + i * 6.2 * s, top + 11 * s, 2.6 * s, 13 * s);
    const g = c.createLinearGradient(cx - 24 * s, 0, cx + 24 * s, 0); g.addColorStop(0, '#fbe3b6'); g.addColorStop(.55, '#e9b98a'); g.addColorStop(1, '#b98792'); c.fillStyle = g; c.beginPath(); c.ellipse(cx, top + 9 * s, 24 * s, 28 * s, 0, Math.PI, 0); c.fill();
    c.strokeStyle = 'rgba(150,95,80,.45)'; c.lineWidth = .7; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(cx + i * 7 * s, top + 9 * s); c.quadraticCurveTo(cx + i * 4.5 * s, top - 10 * s, cx, top - 19 * s); c.stroke(); }
    c.fillStyle = '#f3d3a0'; c.fillRect(cx - 3.5 * s, top - 28 * s, 7 * s, 10 * s); c.beginPath(); c.arc(cx, top - 28 * s, 3.8 * s, Math.PI, 0); c.fill(); c.fillRect(cx - .6, top - 37 * s, 1.2, 6 * s); };
  for (let row = 0; row < 3; row++) { let x = -8; while (x < W) { const w = 15 + R() * 26, h = hill(x) * (1 - row * .27) * (.72 + R() * .42) + 6; box(x, base - 22 - h, w, h); x += w * (.8 + R() * .3); }
    if (row === 0) { church(800, base - 22 - hill(800) - 30, 1); church(285, base - 22 - hill(285) - 14, .55);
      const sx = 965, sy = base - 22 - hill(sx) - 8; c.fillStyle = '#eec38a'; c.fillRect(sx - 7, sy - 26, 14, 46); c.fillStyle = '#c9987a'; c.fillRect(sx + 2, sy - 26, 5, 46); c.fillStyle = 'rgba(112,62,56,.7)'; c.fillRect(sx - 2.5, sy - 21, 4, 8); c.fillRect(sx - 2.5, sy - 8, 4, 8);
      c.fillStyle = '#e6b583'; c.beginPath(); c.moveTo(sx - 7.5, sy - 26); c.lineTo(sx, sy - 68); c.lineTo(sx + 7.5, sy - 26); c.fill(); c.fillStyle = '#b98792'; c.beginPath(); c.moveTo(sx + 1, sy - 26); c.lineTo(sx, sy - 68); c.lineTo(sx + 7.5, sy - 26); c.fill(); } }
  // trees and the bastion walls along the shore
  for (let i = 0; i < 46; i++) { const x = R() * W, y = base - 22 - R() * 4; c.fillStyle = ['#4f7d45', '#3d6a3d', '#6a9050'][(R() * 3) | 0]; c.beginPath(); c.ellipse(x, y, 5 + R() * 6, 3.5 + R() * 3, 0, 0, TAU); c.fill(); }
  c.fillStyle = '#dcaa72'; c.fillRect(0, base - 22, W, 22);
  for (let x = -40; x < W; x += 96 + R() * 40) { const w = 62 + R() * 30; c.fillStyle = '#f3c986'; c.beginPath(); c.moveTo(x, base - 25 - R() * 5); c.lineTo(x + w, base - 25); c.lineTo(x + w + 9, base); c.lineTo(x - 7, base); c.fill(); c.fillStyle = '#c99672'; c.beginPath(); c.moveTo(x + w, base - 25); c.lineTo(x + w + 9, base); c.lineTo(x + w + 22, base); c.lineTo(x + w + 16, base - 22); c.fill(); c.fillStyle = 'rgba(255,244,210,.6)'; c.fillRect(x, base - 25.5, w, 1); }
  c.fillStyle = '#b98a66'; c.fillRect(0, base - 2.2, W, 2.2);
  c.save(); c.globalCompositeOperation = 'source-atop'; let g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(255,205,130,.16)'); g.addColorStop(.6, 'rgba(255,190,140,.05)'); g.addColorStop(1, 'rgba(196,128,180,.42)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  g = c.createLinearGradient(0, base - 40, 0, base); g.addColorStop(0, 'rgba(160,100,150,0)'); g.addColorStop(1, 'rgba(150,92,150,.3)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
  daub(c, R, 0, 0, W, H, ['#fff0cc', '#e9a070', '#c98a8a', '#ffd9a0'], 1600, 9, .16, true);
  return cvs;
}
const FERRY = { w: 300, h: 100, wl: 90, waves: [] };
function paintFerry() {
  const [cvs, c] = mkCanvas(FERRY.w, FERRY.h, RES), R = rng(23);
  // lower deck
  c.fillStyle = '#f7f3ea'; c.fillRect(22, 48, 228, 25); c.fillStyle = '#d9d3c8'; c.fillRect(22, 68, 228, 5);
  for (let i = 0; i < 13; i++) { const x = 30 + i * 16.6; c.fillStyle = '#2d5f7c'; c.fillRect(x, 53, 12, 11); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x, 53, 3.5, 11); if (R() > .25) { c.fillStyle = ['#e9b384', '#c98d5e', '#f1c9a5'][(R() * 3) | 0]; c.beginPath(); c.arc(x + 4 + R() * 5, 58.5, 2, 0, TAU); c.fill(); c.fillStyle = ['#ff5d8f', '#ffd23f', '#3ec6ff', '#fff'][(R() * 4) | 0]; c.fillRect(x + 2 + R() * 4, 60.5, 5, 3.5); } }
  // wheelhouse, funnel, mast
  c.fillStyle = '#f7f3ea'; c.fillRect(214, 26, 44, 23); c.fillStyle = '#2d5f7c'; c.fillRect(226, 30, 29, 9); c.fillStyle = '#e4ded2'; c.fillRect(214, 44, 44, 5);
  c.fillStyle = '#c8242c'; c.fillRect(186, 8, 13, 20); c.fillStyle = '#fff'; c.fillRect(186, 13, 13, 3.5); c.fillStyle = '#3a2a2a'; c.fillRect(186, 6.5, 13, 2);
  c.fillStyle = '#eee'; c.fillRect(238, 8, 1.4, 18); c.fillRect(233, 13, 11, 1.2);
  // upper deck: canopy, posts, tourists, railing with lifebuoys
  c.fillStyle = '#c8242c'; c.fillRect(18, 22, 196, 3.5); c.fillStyle = '#f7f3ea'; c.fillRect(18, 25.5, 196, 1.5); c.fillStyle = '#efe9dd'; for (let i = 0; i < 6; i++) c.fillRect(20 + i * 38.4, 27, 1.8, 22);
  FERRY.waves = [];
  for (let i = 0; i < 17; i++) { const x = 28 + i * 10.8 + R() * 3, sk = ['#f1c9a5', '#d9a074', '#a86f48', '#f6d7b8', '#8a5a3c'][(R() * 5) | 0], sh = ['#ff5d8f', '#3ec6ff', '#ffd23f', '#9b6bff', '#ff8a3c', '#3ddc97', '#ffffff', '#e23c3c', '#2b3a67'][(R() * 9) | 0];
    c.fillStyle = sh; c.fillRect(x - 2.4, 37.5, 4.8, 8.5); c.fillStyle = sk; c.beginPath(); c.arc(x, 35, 2.3, 0, TAU); c.fill(); c.fillStyle = ['#2a1a12', '#6b3e1e', '#d9b45a', '#111'][(R() * 4) | 0]; c.beginPath(); c.arc(x, 34.3, 2.3, Math.PI, 0); c.fill();
    if (R() > .75) { c.fillStyle = '#fff'; c.fillRect(x - 3.4, 32.4, 6.8, 1.1); } if (i % 4 === 1) FERRY.waves.push([x, sk]); }
  c.fillStyle = '#e4ded2'; c.fillRect(14, 46.5, 240, 3);
  c.strokeStyle = '#fff'; c.lineWidth = .9; c.beginPath(); c.moveTo(16, 40.5); c.lineTo(214, 40.5); c.moveTo(16, 43.6); c.lineTo(214, 43.6); for (let i = 0; i <= 22; i++) { c.moveTo(16 + i * 9, 40); c.lineTo(16 + i * 9, 47); } c.moveTo(258, 62); c.lineTo(290, 60.5); c.stroke();
  for (const bx of [70, 150]) { c.strokeStyle = '#ff7a2c'; c.lineWidth = 1.6; c.beginPath(); c.arc(bx, 43.5, 2.8, 0, TAU); c.stroke(); }
  // hull
  const g = c.createLinearGradient(0, 72, 0, 90); g.addColorStop(0, '#d92d35'); g.addColorStop(1, '#a8161f'); c.fillStyle = g; c.beginPath(); c.moveTo(8, 90); c.lineTo(3, 71); c.lineTo(260, 71); c.quadraticCurveTo(284, 69, 297, 62); c.lineTo(281, 90); c.closePath(); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(3, 71); c.lineTo(260, 71); c.quadraticCurveTo(284, 69, 297, 62); c.lineTo(296, 65); c.quadraticCurveTo(284, 72, 260, 74); c.lineTo(3.8, 74); c.fill();
  c.fillStyle = '#7d1218'; c.fillRect(8, 87.2, 273.5, 2.8);
  c.font = '800 9.6px Outfit, "Chakra Petch", "Trebuchet MS", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText('CAPTAIN MORGAN CRUISES', 140, 81.2);
  c.fillStyle = '#ddd'; c.fillRect(6, 50, 1.3, 21); c.fillStyle = '#c8242c'; c.beginPath(); c.moveTo(6, 50); c.lineTo(-6, 53.5); c.lineTo(6, 57); c.fill();
  daub(c, R, 0, 0, 300, 100, ['#fff', '#ffd9b0', '#7d3040'], 500, 7, .12, true);
  return cvs;
}
function paintQuay(x0, x1, brokeL, brokeR) {
  const w = x1 - x0, H = 34, [cvs, c] = mkCanvas(w, H, QRES), R = rng(x0 + 999);
  const cols = ['#f2c27e', '#eab26b', '#f6cf93', '#e3a862', '#f0bb74'];
  const block = (x, y, bw, bh, light) => { c.fillStyle = light ? ['#f9dfab', '#f6d79c', '#fbe4b6'][(R() * 3) | 0] : cols[(R() * cols.length) | 0]; c.fillRect(x, y, bw, bh); c.fillStyle = 'rgba(140,80,40,.42)'; c.fillRect(x + bw - .8, y, .8, bh); c.fillRect(x, y + bh - .8, bw, .8); c.fillStyle = 'rgba(255,246,214,.55)'; c.fillRect(x, y, bw, .7); c.fillRect(x, y, .6, bh);
    if (R() > .7) { c.strokeStyle = 'rgba(120,70,40,.35)'; c.lineWidth = .4; c.beginPath(); const cx = x + R() * bw; c.moveTo(cx, y + 1); c.lineTo(cx + (R() - .5) * 5, y + bh * .6); c.stroke(); } };
  for (let x = 0; x < w;) { const bw = Math.min(w - x, 30 + R() * 18); block(x, 0, bw, 7.5, true); x += bw; }
  for (let r = 0; r < 2; r++) for (let x = -(r * 9 + R() * 8); x < w;) { const bw = 20 + R() * 15; block(x, 7.5 + r * 11.5, bw, 11.5, false); x += bw; }
  c.fillStyle = '#fff7da'; c.fillRect(0, 0, w, 1.3); c.fillStyle = 'rgba(150,90,50,.4)'; c.fillRect(0, 7.2, w, 1);
  daub(c, R, 0, 0, w, 30, ['#fff2cc', '#d99a5a', '#f7d9a0', '#c98a5a'], w * 6, 4, .22, true);
  let g = c.createLinearGradient(0, 20, 0, 31); g.addColorStop(0, 'rgba(70,110,50,0)'); g.addColorStop(.6, 'rgba(78,120,52,.75)'); g.addColorStop(1, 'rgba(30,70,60,.95)'); c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = g; c.fillRect(0, 20, w, 12);
  for (let i = 0; i < w * .8; i++) { c.fillStyle = ['rgba(100,150,60,.4)', 'rgba(60,100,45,.4)', 'rgba(140,170,70,.35)'][(R() * 3) | 0]; c.beginPath(); c.ellipse(R() * w, 24 + R() * R() * 6, 1.6 + R() * 2, .9 + R(), 0, 0, TAU); c.fill(); } c.restore();
  c.globalCompositeOperation = 'destination-out'; // chipped, broken ends below the capstone
  const bite = (side) => { for (let i = 0; i < 5; i++) { const y = 9 + R() * 20, d = 1.5 + R() * 4.5, x = side ? w : 0; c.beginPath(); c.moveTo(x, y - 4); c.lineTo(x + (side ? -d : d), y); c.lineTo(x, y + 4 + R() * 3); c.fill(); } };
  if (brokeL) bite(0); if (brokeR) bite(1); c.globalCompositeOperation = 'source-over';
  for (let rx = 200 - mod(x0, 200) + 40; rx < w - 20; rx += 210) { c.fillStyle = '#4a3630'; c.beginPath(); c.arc(rx, 13, 2.6, 0, TAU); c.fill(); c.strokeStyle = '#3a2a26'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(rx, 18.5, 3.6, 5, 0, 0, TAU); c.stroke(); c.strokeStyle = 'rgba(210,140,90,.6)'; c.lineWidth = .5; c.beginPath(); c.ellipse(rx - .4, 18.3, 3.6, 5, 0, 2.4, 4); c.stroke(); }
  return cvs;
}
const HOUSE = { x0: -112, x1: 70, h: 152 };
function paintHouse() {
  const W = HOUSE.x1 - HOUSE.x0, H = HOUSE.h, [cvs, c] = mkCanvas(W, H, QRES), R = rng(41); c.translate(-HOUSE.x0, H); // now draw in world-relative units, ground at y=0
  const wr = 40; // wall right edge
  for (let y = -H; y < 0; y += 12.5) for (let x = HOUSE.x0 - R() * 14; x < wr;) { const bw = Math.min(wr - x, 20 + R() * 14); c.fillStyle = ['#f6d39a', '#f1c888', '#f9dcaa', '#ecbf7c'][(R() * 4) | 0]; c.fillRect(x, y, bw, 12.5); c.fillStyle = 'rgba(170,110,60,.4)'; c.fillRect(x + bw - .6, y, .6, 12.5); c.fillRect(x, y + 11.9, bw, .6); c.fillStyle = 'rgba(255,246,214,.5)'; c.fillRect(x, y, bw, .6); x += bw; }
  for (let y = -H, i = 0; y < 0; y += 12.5, i++) { c.fillStyle = '#fbe2b2'; c.fillRect(wr - (i % 2 ? 9 : 15), y, i % 2 ? 9 : 15, 12.5); c.fillStyle = 'rgba(170,110,60,.4)'; c.fillRect(wr - (i % 2 ? 9 : 15), y + 11.9, 15, .6); }
  c.fillStyle = '#d9a66c'; c.fillRect(HOUSE.x0, -7, wr - HOUSE.x0, 7); c.fillStyle = 'rgba(255,246,214,.5)'; c.fillRect(HOUSE.x0, -7, wr - HOUSE.x0, .7);
  daub(c, R, HOUSE.x0, -H, W, H, ['#fff2cc', '#dba060', '#f7d9a0', '#c98a6a'], 2600, 5, .2, true);
  let g = c.createLinearGradient(0, -98, 0, -60); g.addColorStop(0, 'rgba(120,70,120,.42)'); g.addColorStop(1, 'rgba(120,70,120,0)'); c.fillStyle = g; c.fillRect(-40, -98, 80, 40);
  // arched blue door with stone surround
  const dx = -24, dw = 17, dt = -50; c.fillStyle = '#fbe6bd'; c.beginPath(); c.moveTo(dx - dw - 4.5, 0); c.lineTo(dx - dw - 4.5, dt); c.arc(dx, dt, dw + 4.5, Math.PI, 0); c.lineTo(dx + dw + 4.5, 0); c.fill(); c.strokeStyle = 'rgba(170,110,60,.5)'; c.lineWidth = .5; for (let a = 0; a <= 8; a++) { const an = Math.PI + a * Math.PI / 8; c.beginPath(); c.moveTo(dx + Math.cos(an) * dw, dt + Math.sin(an) * dw); c.lineTo(dx + Math.cos(an) * (dw + 4.5), dt + Math.sin(an) * (dw + 4.5)); c.stroke(); }
  g = c.createLinearGradient(dx - dw, 0, dx + dw, 0); g.addColorStop(0, '#3559b0'); g.addColorStop(1, '#22397e'); c.fillStyle = g; c.beginPath(); c.moveTo(dx - dw, 0); c.lineTo(dx - dw, dt); c.arc(dx, dt, dw, Math.PI, 0); c.lineTo(dx + dw, 0); c.fill();
  c.fillStyle = '#16254f'; c.beginPath(); c.arc(dx, dt, dw - 2, Math.PI, 0); c.fill(); c.strokeStyle = '#4a70c8'; c.lineWidth = 1; for (let a = 1; a < 6; a++) { const an = Math.PI + a * Math.PI / 6; c.beginPath(); c.moveTo(dx, dt); c.lineTo(dx + Math.cos(an) * (dw - 2), dt + Math.sin(an) * (dw - 2)); c.stroke(); } c.beginPath(); c.arc(dx, dt, 6, Math.PI, 0); c.stroke(); c.fillStyle = '#3559b0'; c.fillRect(dx - dw, dt - .8, dw * 2, 1.8);
  c.strokeStyle = 'rgba(15,25,60,.7)'; c.lineWidth = .8; c.beginPath(); c.moveTo(dx, dt + 1); c.lineTo(dx, 0); c.stroke(); c.strokeStyle = 'rgba(110,150,230,.7)'; c.lineWidth = .6; for (const px of [dx - dw + 3, dx + 2.5]) { c.strokeRect(px, dt + 5, dw - 5.5, 18); c.strokeRect(px, dt + 27, dw - 5.5, 18); }
  c.fillStyle = '#e0b040'; c.beginPath(); c.arc(dx + 3, -22, 1.2, 0, TAU); c.fill(); c.fillStyle = '#e9c48c'; c.fillRect(dx - dw - 7, -3, dw * 2 + 14, 3);
  // gallarija: enclosed painted balcony on stone corbels
  const bx = -34, bw = 84, by = -H, bh = 56; for (let i = 0; i < 4; i++) { const cx = bx + 6 + i * 24; c.fillStyle = '#f3d3a0'; c.beginPath(); c.moveTo(cx, by + bh); c.lineTo(cx + 9, by + bh); c.quadraticCurveTo(cx + 8, by + bh + 9, cx + 1, by + bh + 11); c.lineTo(cx, by + bh + 11); c.fill(); c.fillStyle = 'rgba(150,90,80,.35)'; c.fillRect(cx + 6, by + bh, 3, 6); }
  c.fillStyle = '#e9c48c'; c.fillRect(bx - 3, by + bh - 3, bw + 6, 4);
  g = c.createLinearGradient(bx, 0, bx + bw, 0); g.addColorStop(0, '#2f8a5c'); g.addColorStop(1, '#1f6446'); c.fillStyle = g; c.fillRect(bx, by, bw, bh - 3);
  for (let i = 0; i < 4; i++) { const px = bx + 4 + i * 20; c.fillStyle = '#16402f'; c.fillRect(px, by + 4, 16, 24); c.fillStyle = '#e8c98a'; c.fillRect(px + 1.5, by + 5.5, 5.6, 21); c.fillRect(px + 8.9, by + 5.5, 5.6, 21); c.fillStyle = 'rgba(40,90,90,.55)'; c.fillRect(px + 1.5, by + 5.5, 5.6, 9); c.fillRect(px + 8.9, by + 5.5, 5.6, 9); c.strokeStyle = '#3fa070'; c.lineWidth = .7; c.strokeRect(px + 1, by + 33, 14, 15); c.strokeRect(px + 3.5, by + 35.5, 9, 10); }
  c.fillStyle = '#184a35'; c.fillRect(bx - 1.5, by + 29.5, bw + 3, 2.2); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(bx, by, bw, 1);
  // lantern on a wrought-iron bracket
  c.strokeStyle = '#2a2024'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(wr, -112); c.lineTo(wr + 20, -112); c.moveTo(wr, -100); c.quadraticCurveTo(wr + 12, -101, wr + 15, -112); c.stroke(); c.beginPath(); c.arc(wr + 7, -106.5, 2.6, 0, TAU); c.stroke();
  c.fillStyle = '#2a2024'; c.fillRect(wr + 18.2, -112, 1.2, 4); c.beginPath(); c.moveTo(wr + 14, -108); c.lineTo(wr + 23.6, -108); c.lineTo(wr + 21.6, -111); c.lineTo(wr + 16, -111); c.fill(); c.fillStyle = '#ffd98a'; c.fillRect(wr + 15.2, -108, 7.2, 9); c.strokeStyle = '#2a2024'; c.lineWidth = .9; c.strokeRect(wr + 15.2, -108, 7.2, 9); c.fillStyle = '#2a2024'; c.fillRect(wr + 16.8, -99, 4, 1.6);
  // pots: prickly pear and geraniums
  const pot = (x, w, h) => { const pg = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0); pg.addColorStop(0, '#d9713f'); pg.addColorStop(1, '#a84c2a'); c.fillStyle = pg; c.beginPath(); c.moveTo(x - w / 2, -h); c.lineTo(x + w / 2, -h); c.lineTo(x + w * .36, 0); c.lineTo(x - w * .36, 0); c.fill(); c.fillStyle = '#e88a52'; c.fillRect(x - w / 2 - 1, -h - 2.5, w + 2, 3.2); };
  for (const [px, py, r, a] of [[-97, -30, 8, -.2], [-88, -38, 7, .5], [-103, -42, 6.5, -.5], [-93, -50, 5.5, .1], [-84, -27, 5, .9]]) { c.fillStyle = '#5c9a55'; c.beginPath(); c.ellipse(px, py, r * .72, r, a, 0, TAU); c.fill(); c.fillStyle = 'rgba(210,235,160,.5)'; c.beginPath(); c.ellipse(px - 1.2, py - 1.5, r * .3, r * .55, a, 0, TAU); c.fill(); }
  c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(-92, -56.5, 2, 0, TAU); c.fill(); c.beginPath(); c.arc(-104, -49, 1.7, 0, TAU); c.fill(); pot(-95, 25, 22);
  for (let i = 0; i < 26; i++) { c.fillStyle = ['#3f7d3a', '#5a9a4a'][i % 2]; c.beginPath(); c.ellipse(-62 + (R() - .5) * 22, -17 - R() * 12, 3.4, 2.2, R() * 3, 0, TAU); c.fill(); }
  for (let i = 0; i < 20; i++) { c.fillStyle = ['#e2332c', '#ff5a3c', '#c81e28'][i % 3]; c.beginPath(); c.arc(-62 + (R() - .5) * 24, -22 - R() * 12, 1.9, 0, TAU); c.fill(); } pot(-62, 19, 14);
  // bougainvillea cascading over the corner
  const clusters = []; for (let i = 0; i < 26; i++) { const k = i / 25; clusters.push([HOUSE.x0 + 4 + k * 60 + R() * 16, -H + 6 + (1 - k) * (1 - k) * 78 + R() * 16, 9 + R() * 8]); } for (let i = 0; i < 9; i++) clusters.push([-52 + i * 9 + R() * 6, -H + 2 + R() * 10 + i * 1.2, 6 + R() * 5]);
  for (const [cx, cy, r] of clusters) for (let j = 0; j < 9; j++) { c.fillStyle = ['#2f6a35', '#3f8040', '#255a30'][j % 3]; c.beginPath(); c.ellipse(cx + (R() - .5) * r * 2.2, cy + (R() - .5) * r * 2.2, 2.6, 1.5, R() * 3, 0, TAU); c.fill(); }
  for (const [cx, cy, r] of clusters) for (let j = 0; j < 34; j++) { const a = R() * TAU, d = Math.sqrt(R()) * r; c.fillStyle = ['#d4127a', '#ee3f97', '#b10d63', '#f76fb3', '#e02688'][(R() * 5) | 0]; c.beginPath(); c.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d * .9, .9 + R() * 1.5, 0, TAU); c.fill(); }
  return cvs;
}
let ART1 = null;
/* painted artwork supplied as image files; the code-drawn versions above stay as the fallback while these load */
const IMG = {}, TPX = 2 / 5.2265; // TPX: virtual units per pixel of the reference painting
for (const [k, f] of [['skyline', 'harbour-skyline.webp'], ['house', 'harbour-house.webp'], ['ferry', 'ferry.webp'], ['luzzu', 'luzzu.webp'], ['stone', 'quay-ring.webp'], ['enzo', 'enzo-sheet.webp'], ['fist', 'enzo-fist.webp'], ['fisher', 'fisherman.webp'], ['driver', 'driver.webp'], ['ski', 'jetski.webp'], ['dseat', 'driver-seated.webp'], ['dwalk', 'driver-walk.webp'], ['sea', 'sea.webp'], ['fish', 'sardine.webp'], ['ferryL', 'ferry-large.webp'], ['deck', 'party-deck.webp'], ['dancers', 'dancers.webp'], ['console', 'cdj-console.webp'], ['piggy', 'piggy.webp']]) { const im = new Image(); im.onload = () => { IMG[k] = im; if (k === 'stone') stoneQuays(); if (k === 'skyline') skyTop(); if (k === 'sea') seaBuild(); }; im.src = 'assets/' + f + '?v=18'; }
let SKY_EDGE = SKY_TOP, STONE_Q = null;
/* painted Enzo: 6 x 2 cells of 256 x 512, soles 24 px above each cell's bottom. ax = where his body centre sits in each cell, so frames don't jitter. */
const EZ = { base: 488, s: .205, ax: [[141, 132, 135, 130, 127, 133], [128, 128, 126, 128, 120, 105]] };
function enzoSprite(x, y, dir, row, col, k) { const s = EZ.s * (k || 1); ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s); ctx.drawImage(IMG.enzo, col * 256, row * 512, 256, 512, -EZ.ax[row][col], -EZ.base, 256, 512); ctx.restore(); }
/* single painted figures: h = height on screen, ax = body centre in the image (px), soles at the bottom edge */
const STAND = { fist: { h: 83.2, ax: 148 }, fisher: { h: 78, ax: 132.7 }, driver: { h: 88, ax: 174.4 }, dwalk: { h: 79.9, ax: 160.5 } };
/* painted jet ski. (x, y) is the middle of the craft at the waterline; riders are placed by putting their hands on the grips. */
const SKI = { w: 186, wl: .85, grip: [.496, .078], rider: .9 };
function skiArt(x, y, face, tilt, k, rider, t, spray) {
  const im = IMG.ski, w = SKI.w, h = w * im.naturalHeight / im.naturalWidth, gx = (SKI.grip[0] - .5) * w, gy = (SKI.grip[1] - SKI.wl) * h;
  ctx.save(); ctx.translate(x, y); ctx.scale(k * face, k); ctx.rotate(tilt);
  if (spray > .02) { ctx.fillStyle = '#fff'; for (let i = 0; i < 16; i++) { const q = mod(t * 2.2 + i / 16, 1), a = (1 - q) * spray; ctx.globalAlpha = a * .85; ctx.beginPath(); ctx.arc(-w * .47 - q * (60 + rnd(i) * 60) * spray, -5 - Math.sin(q * Math.PI) * (20 + rnd(i + 4) * 34) * spray, 2.6 + rnd(i + 2) * 3.4, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
  ctx.drawImage(im, -w / 2, -h * SKI.wl, w, h);
  if (rider === 'driver' && IMG.dseat) { const dh = 46, dw = dh * IMG.dseat.naturalWidth / IMG.dseat.naturalHeight; ctx.drawImage(IMG.dseat, gx - .923 * dw, gy - .423 * dh + 3, dw, dh); }
  else if (rider === 'enzo' && IMG.enzo) { const es = EZ.s * SKI.rider; ctx.drawImage(IMG.enzo, 1280, 512, 256, 512, gx - 225 * es, gy - 292.7 * es, 256 * es, 512 * es); }
  ctx.restore();
}
function standee(k, x, y, dir, scale) { const im = IMG[k], d = STAND[k], s = d.h / im.naturalHeight * (scale || 1); ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s); ctx.drawImage(im, -d.ax, -im.naturalHeight); ctx.restore(); }
function enzoFrame(e, won) { // [row, column, lift]
  const a = g1.anim;
  if (e.pose === 'jump' || !e.on) return a.air < .06 && e.pose !== 'jump' ? [1, 1, 0] : (e.vy < 40 || e.pose === 'jump') ? [1, 2, 0] : [1, 3, 0];
  if (won) { const h = Math.sin(T * 8); return [1, h > 0 ? 2 : 0, h > 0 ? h * 9 : 0]; }
  if (a.land < .12) return [1, 4, 0];
  if (e.vx || e.pose === 'walk') return [0, Math.floor(e.ph * .85) % 6, 0];
  return [1, 0, 0];
}
function skyTop() { try { const [c, x] = mkCanvas(1, 1, 1); x.drawImage(IMG.skyline, 0, 0, IMG.skyline.naturalWidth, 6, 0, 0, 1, 1); const d = x.getImageData(0, 0, 1, 1).data; SKY_EDGE = `rgb(${d[0]},${d[1]},${d[2]})`; } catch (e) {} }
function stoneQuays() { // build each quay from the painted stone: a plain course mirrored end to end, with mooring rings laid on top
  const im = IMG.stone, PW = 202, H = im.naturalHeight, mk = (x0, x1, brokeL, brokeR) => {
    const w = Math.ceil((x1 - x0) / TPX * Z1), c = document.createElement('canvas'); c.width = w; c.height = H; const x = c.getContext('2d'), R = rng(x0 + 5);
    for (let px = 0, i = 0; px < w; px += PW, i++) { x.save(); if (i % 2) { x.translate(px + PW, 0); x.scale(-1, 1); } else x.translate(px, 0); x.drawImage(im, 0, 0, PW, H, 0, 0, PW + .5, H); x.restore(); }
    const [rc, rx] = mkCanvas(74, 100, 1); rx.drawImage(im, 206, 42, 74, 100, 0, 0, 74, 100); rx.globalCompositeOperation = 'destination-in'; const g = rx.createRadialGradient(37, 48, 26, 37, 48, 46); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); rx.fillStyle = g; rx.fillRect(0, 0, 74, 100);
    for (let px = 330 + R() * 200; px < w - 120; px += 620 + R() * 260) x.drawImage(rc, px, 42);
    x.globalCompositeOperation = 'destination-out'; const bite = side => { for (let k = 0; k < 6; k++) { const y = 40 + R() * 130, d = 5 + R() * 16, ex = side ? w : 0; x.beginPath(); x.moveTo(ex, y - 14); x.lineTo(ex + (side ? -d : d), y); x.lineTo(ex, y + 14 + R() * 10); x.fill(); } };
    if (brokeL) bite(0); if (brokeR) bite(1); x.globalCompositeOperation = 'source-atop';
    for (const side of [0, 1]) { const gg = x.createLinearGradient(side ? w - 14 : 0, 0, side ? w : 14, 0); gg.addColorStop(side ? 0 : 1, 'rgba(90,40,30,0)'); gg.addColorStop(side ? 1 : 0, 'rgba(90,40,30,.38)'); x.fillStyle = gg; x.fillRect(side ? w - 14 : 0, 0, 14, H); }
    return c; };
  STONE_Q = [mk(-112, 520, false, true), mk(600, 900, true, true), mk(1500, 1960, true, false)];
}
function buildArt1() { ART1 = { sky: paintSky(), skyline: paintSkyline(), ferry: paintFerry(), house: paintHouse(), quays: [paintQuay(-112, 520, false, true), paintQuay(600, 900, true, true), paintQuay(1500, 1960, true, false)], qx: [-112, 600, 1500] }; }

/* ---------- live-drawn pieces ---------- */
function luzzuArt(x, y, s, t, o) {
  o = o || {}; const bob = Math.sin(t * 1.4 + x * .01) * 1.2;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s);
  ctx.save(); ctx.scale(1, -.5); ctx.globalAlpha = .28; luzzuHull(o, true); ctx.restore(); // reflection
  ctx.rotate(Math.sin(t * 1.1 + x) * .018);
  ctx.strokeStyle = '#6b4226'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(4, -12); ctx.lineTo(4, -62); ctx.stroke(); ctx.strokeStyle = 'rgba(80,50,30,.6)'; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(4, -60); ctx.lineTo(44, -22); ctx.moveTo(4, -60); ctx.lineTo(-40, -18); ctx.stroke();
  if (o.sail) { ctx.fillStyle = '#f6ecd0'; ctx.beginPath(); ctx.moveTo(6, -58); ctx.quadraticCurveTo(34, -38, 30, -16); ctx.lineTo(6, -16); ctx.fill(); ctx.fillStyle = 'rgba(200,160,110,.35)'; ctx.beginPath(); ctx.moveTo(6, -58); ctx.quadraticCurveTo(18, -36, 14, -16); ctx.lineTo(6, -16); ctx.fill(); }
  ctx.fillStyle = '#2a6fb0'; ctx.fillRect(-20, -24, 26, 12); ctx.fillStyle = '#e9f4ff'; ctx.fillRect(-16, -21, 6, 5); ctx.fillRect(-7, -21, 6, 5); ctx.fillStyle = o.tarp || '#2f8a57'; ctx.beginPath(); ctx.moveTo(-23, -24); ctx.quadraticCurveTo(-8, -32, 9, -24); ctx.fill();
  luzzuHull(o, false);
  for (const fx_ of [-22, -6, 12]) { ctx.fillStyle = '#f4efe2'; ctx.beginPath(); ctx.ellipse(fx_, -1, 2.4, 3.6, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(x - 46 * s, y + 1.5, 92 * s, 1.2);
}
function luzzuHull(o, flat) {
  const p = () => { ctx.beginPath(); ctx.moveTo(-50, -17); ctx.quadraticCurveTo(-46, 2, -30, 5); ctx.lineTo(30, 5); ctx.quadraticCurveTo(46, 2, 52, -19); ctx.quadraticCurveTo(2, -6, -50, -17); ctx.closePath(); };
  ctx.fillStyle = o.c1 || '#1f6fc2'; p(); ctx.fill(); ctx.save(); p(); ctx.clip();
  ctx.fillStyle = '#8a3b22'; ctx.fillRect(-55, 1.5, 110, 6);
  ctx.lineCap = 'butt'; const band = (col, w, off) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(-52, -17 + off); ctx.quadraticCurveTo(2, -6 + off, 54, -19 + off); ctx.stroke(); };
  band(o.c2 || '#ffd23f', 5, 1.5); band(o.c3 || '#d6312b', 2.4, 5.4); band('#2f9d57', 1.6, 7.6);
  if (!flat) { ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(-55, -20, 110, 9); } ctx.restore();
  ctx.fillStyle = o.c3 || '#d6312b'; ctx.fillRect(49, -31, 4.5, 13); ctx.fillRect(-52, -27, 4.5, 11); ctx.fillStyle = o.c2 || '#ffd23f'; ctx.fillRect(49, -33, 4.5, 3);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(37, -6.5, 5, 2.8, -.1, 0, TAU); ctx.fill(); ctx.fillStyle = '#12213a'; ctx.beginPath(); ctx.arc(37.6, -6.5, 1.8, 0, TAU); ctx.fill();
}
function gulls(t) { for (let i = 0; i < 4; i++) { const cyc = mod(t * (9 + i * 3) + rnd(i + 60) * 900, VW + 500) - 60, x = cyc, y = 60 + rnd(i + 70) * 80 + Math.sin(t * .8 + i) * 6 - TOP * .2, f = Math.sin(t * 6.5 + i * 2), s = .7 + rnd(i + 5) * .5;
  ctx.strokeStyle = '#fffaf0'; ctx.lineWidth = 1.7 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 9 * s, y - f * 5 * s); ctx.quadraticCurveTo(x - 4 * s, y - 4 * s - f, x, y); ctx.quadraticCurveTo(x + 4 * s, y - 4 * s - f, x + 9 * s, y - f * 5 * s); ctx.stroke(); ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.ellipse(x, y + .6, 2.6 * s, 1.3 * s, 0, 0, TAU); ctx.fill(); } }
const HZ = 192; // horizon / far shoreline on screen
function waterBack(t, cam) {
  const g = ctx.createLinearGradient(0, HZ, 0, VH); g.addColorStop(0, '#6fc6cc'); g.addColorStop(.1, '#2fb0c4'); g.addColorStop(.5, '#1296b6'); g.addColorStop(1, '#0a6d97'); ctx.fillStyle = g; ctx.fillRect(0, HZ, VW, VH - HZ);
  for (let i = 0; i < 150; i++) { const d = rnd(i + 20), dd = d * d, y = HZ + 2 + dd * (VH - HZ - 4), sp = .25 + dd * .9, w = (6 + rnd(i + 9) * 22) * (.5 + dd * 1.6) * (.75 + .25 * Math.sin(t * 1.7 + i)), x = mod(rnd(i) * 2400 - cam * sp + t * (4 + dd * 9) * (i % 2 ? 1 : -.6), VW + 120) - 60, k = i % 5;
    if (i < 56) { ctx.fillStyle = k === 0 ? `rgba(255,170,110,${.42 - dd * .25})` : k === 1 ? 'rgba(8,84,140,.26)' : k === 2 ? 'rgba(96,226,220,.28)' : k === 3 ? 'rgba(255,214,170,.22)' : 'rgba(20,120,170,.3)'; rr(x - w, y, w * 3.2, 1.6 + dd * 2.6, 1.5); ctx.fill(); }
    ctx.fillStyle = k === 0 ? `rgba(255,196,130,${.5 - dd * .3})` : k === 1 ? `rgba(255,150,150,${.3 - dd * .2})` : k === 2 ? 'rgba(200,255,246,.42)' : k === 3 ? 'rgba(12,84,128,.3)' : 'rgba(120,230,225,.3)'; ctx.fillRect(x, y, w, .9 + dd * 1.6); }
}
function waterFront(t) {
  const y0 = L1Y(280) - 2, g = ctx.createLinearGradient(0, y0, 0, VH); g.addColorStop(0, 'rgba(34,160,178,.9)'); g.addColorStop(1, '#0d6a8a'); ctx.fillStyle = g; ctx.fillRect(0, y0, VW, VH - y0 + 2);
  for (const q of QUAYS) { const x0 = Math.max(L1X(Math.max(q.x, -112)), -5), x1 = Math.min(L1X(q.x + q.w), VW + 5); if (x1 < 0 || x0 > VW) continue;
    const rg = ctx.createLinearGradient(0, y0, 0, y0 + 34); rg.addColorStop(0, 'rgba(232,178,110,.55)'); rg.addColorStop(1, 'rgba(232,178,110,0)'); ctx.fillStyle = rg; ctx.fillRect(x0, y0, x1 - x0, 34);
    ctx.fillStyle = 'rgba(255,255,255,.75)'; for (let x = x0; x < x1; x += 13) ctx.fillRect(x + Math.sin(t * 2 + x * .3) * 3, y0 + Math.sin(t * 2.4 + x * .2) * .8, 7 + Math.sin(x) * 2, 1.4); }
  for (let i = 0; i < 46; i++) { const d = rnd(i + 300), y = y0 + 4 + d * (VH - y0 - 6), w = 14 + rnd(i + 310) * 30, x = mod(rnd(i + 320) * 1800 - g1.cx * Z1 * (1 + d * .15) + t * (i % 2 ? 11 : -7), VW + 100) - 50; ctx.fillStyle = i % 3 === 0 ? 'rgba(10,74,112,.4)' : i % 3 === 1 ? 'rgba(190,255,246,.4)' : 'rgba(255,205,150,.28)'; ctx.fillRect(x, y, w * (.8 + .2 * Math.sin(t * 2 + i)), 1.6); }
}
function bollardArt(wx) { const x = L1X(wx), y = L1Y(250); ctx.fillStyle = '#2c2a33'; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x - 4.5, y - 15); ctx.lineTo(x + 4.5, y - 15); ctx.lineTo(x + 6, y); ctx.fill(); rr(x - 8, y - 20, 16, 7, 3); ctx.fill(); ctx.fillStyle = 'rgba(255,200,150,.35)'; ctx.fillRect(x - 6.5, y - 19, 3, 5); ctx.fillStyle = '#d9c7a0'; ctx.fillRect(x - 5.4, y - 9, 10.8, 2); ctx.fillRect(x - 5.2, y - 6, 10.4, 2); }
function ropeLine(x0, y0, x1, y1, sag) { const mx = (x0 + x1) / 2, my = Math.max(y0, y1) + sag; ctx.lineCap = 'round'; ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx, my, x1, y1); ctx.stroke(); ctx.strokeStyle = '#e6cfa3'; ctx.lineWidth = 2.2; ctx.setLineDash([3, 1.6]); ctx.stroke(); ctx.setLineDash([]); }
function pontoonArt(p, t) {
  ctx.save(); ctx.translate(L1X(p.x), L1Y(p.y) + pontoonBob(t)); ctx.scale(Z1, Z1);
  ctx.fillStyle = '#34363f'; for (let i = 0; i < 3; i++) { rr(7 + i * 36, 7.5, 26, 9, 4); ctx.fill(); } ctx.fillStyle = 'rgba(255,255,255,.14)'; for (let i = 0; i < 3; i++) ctx.fillRect(10 + i * 36, 8.5, 20, 1.4);
  ctx.fillStyle = '#7a4a26'; ctx.fillRect(1, 4.5, 108, 4.5);
  let g = ctx.createLinearGradient(0, 0, 0, 5); g.addColorStop(0, '#d79a5c'); g.addColorStop(1, '#a96c38'); ctx.fillStyle = g; ctx.fillRect(0, 0, 110, 5); ctx.fillStyle = '#f3c58c'; ctx.fillRect(0, 0, 110, 1.1);
  ctx.fillStyle = 'rgba(70,38,16,.55)'; for (let i = 1; i < 12; i++) ctx.fillRect(i * 9.2, .9, .7, 4.1);
  for (const px of [2, 103]) { ctx.fillStyle = '#5d3a1e'; ctx.fillRect(px, -9, 5, 15); ctx.fillStyle = '#7d5230'; ctx.fillRect(px, -9, 1.6, 15); ctx.fillStyle = '#e6cfa3'; ctx.fillRect(px - .6, -5.5, 6.2, 1.3); ctx.fillRect(px - .6, -3.4, 6.2, 1.3); ctx.fillStyle = '#4a2c16'; ctx.fillRect(px - .5, -10, 6, 1.6); }
  if (!p.tied) { ctx.strokeStyle = '#e6cfa3'; ctx.lineWidth = 1.2; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(17, -1.2 - i * .9, 5 - i * .6, 1.5, 0, 0, TAU); ctx.stroke(); } }
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 9; i++) ctx.fillRect(L1X(p.x) - 4 + i * 25 + Math.sin(t * 2.2 + i) * 3, L1Y(p.y) + 17 * Z1 + Math.sin(t * 2 + i), 12, 1.3);
}
const pontoonBob = t => Math.sin(t * 2.1) * .9;

/* ---------- articulated character rig (100 units tall, origin at the soles) ---------- */
const PAL_ENZO = { skin: '#eb9a5f', skinD: '#c9773f', hair: '#3b2416', hairL: '#6b4426', shirt: '#8a9a3e', shirtD: '#6c7c2e', pants: '#f2e2bd', pantsD: '#d8c49a', cuff: '#f8edd2', shoe: '#b9472b', sole: '#f4e8d2', bag: '#9a5324', belt: '#6b3a1c', wavy: 1 };
const PAL_FISHER = { skin: '#d99a6c', skinD: '#b97a4c', hair: '#e9e6df', hairL: '#fff', shirt: '#3a6aa8', shirtD: '#2a4f85', pants: '#6b5a44', pantsD: '#54442f', cuff: '#7c6a52', shoe: '#3a2a22', sole: '#d8cdb8', belt: '#3a2a22', cap: '#2f3550', beard: 1 };
const PAL_DRIVER = { skin: '#d98a4e', skinD: '#b96c36', hair: '#2a1c14', hairL: '#4a3424', shirt: '#d8382c', shirtD: '#a8261e', pants: '#2f9c94', pantsD: '#237a74', cuff: '#d98a4e', shoe: '#33353c', sole: '#5a5c63', belt: '#2a2a2e' };
function ik2(ax, ay, bx, by, l1, l2, dir) { let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || .001; const m = l1 + l2 - .05; if (d > m) { dx *= m / d; dy *= m / d; d = m; bx = ax + dx; by = ay + dy; } const a = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), ang = Math.atan2(dy, dx) + dir * a; return [ax + Math.cos(ang) * l1, ay + Math.sin(ang) * l1, bx, by]; }
const POSES = {
  idle: t => { const b = Math.sin(t * 2.2); return { hip: [0, -46.6 + b * .5], lean: .03, fF: [6, -4], fB: [-5, -4], hF: [8, -41 + b * .7], hB: [-6, -42 + b * .7], blow: 0 }; },
  run: ph => { const s = Math.sin(ph), c = Math.cos(ph), A = 23; return { hip: [0, -44.5 - Math.abs(c) * 2], lean: .3, fF: [-A * c, -4 - 15 * Math.max(0, s)], fB: [A * c, -4 - 15 * Math.max(0, -s)], hF: [5 + 13 * c, -53 - 6 * c], hB: [3 - 13 * c, -53 + 6 * c], blow: 1, fr: [Math.max(0, s) * .5 - Math.max(0, -c) * .25, Math.max(0, -s) * .5 - Math.max(0, c) * .25] }; },
  takeoff: () => ({ hip: [1, -46], lean: .24, fF: [-4, -4], fB: [-15, -9], hF: [15, -80], hB: [9, -76], blow: .6, fr: [.5, .9] }),
  up: () => ({ hip: [0, -46], lean: .16, fF: [12, -19], fB: [-14, -6], hF: [14, -72], hB: [-12, -57], blow: .8, fr: [-.2, .8] }),
  down: () => ({ hip: [0, -46], lean: -.03, fF: [10, -5], fB: [-7, -13], hF: [13, -64], hB: [-14, -68], blow: -.8, fr: [-.35, .5] }),
  land: () => ({ hip: [0, -35], lean: .34, fF: [8, -4], fB: [-8, -4], hF: [14, -30], hB: [-11, -34], blow: -.4 }),
  cheer: t => { const s = Math.sin(t * 8); return { hip: [0, -46 - Math.abs(s) * 4], lean: 0, fF: [6, -4 - Math.abs(s) * 5], fB: [-6, -4 - Math.abs(s) * 5], hF: [12 + s * 3, -86], hB: [-9 + s * 3, -84], blow: s * .4 }; },
  wave: t => ({ hip: [0, -46.5], lean: .02, fF: [6, -4], fB: [-5, -4], hF: [13 + Math.sin(t * 7) * 5, -84], hB: [-6, -42], blow: 0 }),
  sit: () => ({ hip: [0, -17], lean: .26, fF: [15, -4], fB: [12, -4], hF: [19, -34], hB: [17, -33], blow: .7 })
};
function lerpPose(a, b, k) { const o = {}; for (const key in b) { const v = b[key], w = a[key]; o[key] = Array.isArray(v) ? [lerp(w ? w[0] : v[0], v[0], k), lerp(w ? w[1] : v[1], v[1], k)] : lerp(w === undefined ? v : w, v, k); } if (!b.fr) o.fr = [lerp(a.fr ? a.fr[0] : 0, 0, k), lerp(a.fr ? a.fr[1] : 0, 0, k)]; return o; }
function drawRig(x, y, s, dir, P, pal) {
  ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const [hx, hy] = P.hip, ln = P.lean, nx = hx + Math.sin(ln) * 29, ny = hy - Math.cos(ln) * 29, shx = nx - Math.sin(ln) * 3, shy = ny + 3.5, hdx = nx + Math.sin(ln * .6) * 11 + 1.5, hdy = ny - Math.cos(ln * .6) * 11.5;
  const fr = P.fr || [0, 0], OUT = 'rgba(70,36,22,.5)';
  const limb = (pts, w, col) => { ctx.strokeStyle = OUT; ctx.lineWidth = w + 1.6; ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); };
  const leg = (f, rot, back) => { const [kx, ky, ax, ay] = ik2(hx + (back ? -1.5 : 1.5), hy, f[0], f[1], 22.5, 22, -1), dx = ax - kx, dy = ay - ky, dl = Math.hypot(dx, dy) || 1, ux = dx / dl, uy = dy / dl;
    limb([hx + (back ? -1.5 : 1.5), hy, kx, ky, ax - ux * 5, ay - uy * 5], 9.2, back ? pal.pantsD : pal.pants);
    limb([ax - ux * 6.5, ay - uy * 6.5, ax - ux * 3.2, ay - uy * 3.2], 10.6, back ? pal.pantsD : pal.cuff); limb([ax - ux * 2, ay - uy * 2, ax, ay], 4.4, back ? pal.skinD : pal.skin);
    ctx.save(); ctx.translate(ax, ay); ctx.rotate(rot); ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(-5.6, 4.6); ctx.lineTo(-5.6, -2.6); ctx.quadraticCurveTo(2, -4.6, 11.6, 1.2); ctx.lineTo(11.6, 4.6); ctx.fill();
    ctx.fillStyle = pal.shoe; ctx.beginPath(); ctx.moveTo(-4.8, 3); ctx.lineTo(-4.8, -2); ctx.quadraticCurveTo(2, -3.8, 10.6, 1.4); ctx.lineTo(10.6, 3); ctx.fill(); ctx.fillStyle = pal.sole; rr(-5, 2.2, 15.8, 1.9, .9); ctx.fill(); ctx.beginPath(); ctx.ellipse(8.6, 1.6, 2.4, 1.7, .3, 0, TAU); ctx.fill();
    ctx.strokeStyle = pal.sole; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(1, -2.2); ctx.lineTo(2.4, -.2); ctx.moveTo(3.4, -1.6); ctx.lineTo(4.8, .4); ctx.stroke(); ctx.restore(); };
  const arm = (h, back) => { const [ex, ey, wx, wy] = ik2(shx, shy, h[0], h[1], 13.5, 13, 1); limb([shx, shy, ex, ey, wx, wy], 5.6, back ? pal.skinD : pal.skin); limb([shx, shy, lerp(shx, ex, .72), lerp(shy, ey, .72)], 8.6, back ? pal.shirtD : pal.shirt); limb([lerp(shx, ex, .66), lerp(shy, ey, .66), lerp(shx, ex, .8), lerp(shy, ey, .8)], 9.2, back ? pal.shirtD : pal.shirt);
    ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(wx, wy, 4.4, 0, TAU); ctx.fill(); ctx.fillStyle = back ? pal.skinD : pal.skin; ctx.beginPath(); ctx.arc(wx, wy, 3.6, 0, TAU); ctx.fill(); };
  arm(P.hB, true); leg(P.fB, fr[1], true);
  // torso
  limb([hx, hy - 4, nx - Math.sin(ln) * 6, ny + 6], 17, pal.shirt); limb([hx - .5, hy - 1.5, hx + .5, hy - 1.5], 15.5, pal.belt); limb([hx, hy + 2, hx, hy + 1], 15.5, pal.pants);
  ctx.strokeStyle = pal.shirtD; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(hx + 7.6, hy - 6); ctx.lineTo(nx + 5.5, ny + 8); ctx.stroke(); ctx.fillStyle = pal.shirtD; ctx.fillRect(hx + 2.5 + Math.sin(ln) * 14, hy - 20, 4.6, 3.4);
  leg(P.fF, fr[0], false);
  if (pal.bag) { const bxp = hx - 10 + Math.sin(P.blow * 2) * .8, byp = hy + 1; ctx.strokeStyle = OUT; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(nx + 3, ny + 5); ctx.lineTo(bxp + 3, byp - 6); ctx.stroke(); ctx.strokeStyle = pal.bag; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.fillStyle = OUT; rr(bxp - 7.6, byp - 7.6, 15.2, 13.2, 3.4); ctx.fill(); ctx.fillStyle = pal.bag; rr(bxp - 6.8, byp - 6.8, 13.6, 11.6, 3); ctx.fill(); ctx.fillStyle = '#b76a32'; rr(bxp - 6.8, byp - 6.8, 13.6, 6.2, 3); ctx.fill(); ctx.fillStyle = '#e0b040'; ctx.beginPath(); ctx.arc(bxp, byp - .4, 1.1, 0, TAU); ctx.fill(); }
  // neck, head, hair, face
  limb([nx, ny + 1, hdx - 1.5, hdy + 5], 5, pal.skin); ctx.fillStyle = pal.shirt; ctx.beginPath(); ctx.moveTo(nx - 5, ny + 4); ctx.lineTo(nx + 6.5, ny + 2); ctx.lineTo(nx + 4, ny + 8); ctx.fill();
  const bl = P.blow || 0;
  if (!pal.cap) { ctx.fillStyle = pal.hair; for (const [ox, oy, r] of [[-9.5, -1, 5], [-10.5, -6.5, 5.2], [-8, 3.5, 4.2]]) { ctx.beginPath(); ctx.arc(hdx + ox - bl * 2.2, hdy + oy + Math.abs(bl) * .6, r, 0, TAU); ctx.fill(); } }
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(hdx, hdy, 9.5, 0, TAU); ctx.fill(); ctx.fillStyle = pal.skin; ctx.beginPath(); ctx.arc(hdx, hdy, 8.8, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(hdx + 7, hdy - 2.5); ctx.quadraticCurveTo(hdx + 12.2, hdy + .6, hdx + 8, hdy + 2.4); ctx.fill(); ctx.beginPath(); ctx.ellipse(hdx + 2, hdy + 5.5, 6, 4.6, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = pal.skinD; ctx.beginPath(); ctx.ellipse(hdx - 3.4, hdy + .8, 2, 2.8, 0, 0, TAU); ctx.fill();
  if (pal.beard) { ctx.fillStyle = pal.hair; ctx.beginPath(); ctx.ellipse(hdx + 3, hdy + 7, 6, 4.4, 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = pal.hair; ctx.beginPath(); ctx.arc(hdx - 1.8, hdy - 3.6, 9.2, Math.PI * .95, Math.PI * 1.93); ctx.quadraticCurveTo(hdx + 2, hdy - 4.5, hdx - 5, hdy - 1); ctx.quadraticCurveTo(hdx - 7, hdy + 3, hdx - 9.5, hdy + 2); ctx.fill();
  if (pal.wavy) { for (const [ox, oy, r] of [[-3, -11.5, 4.6], [3, -11.6, 4.4], [7.6, -9.2, 3.6], [-8, -8.5, 4.6]]) { ctx.beginPath(); ctx.arc(hdx + ox - bl * 1.4, hdy + oy, r, 0, TAU); ctx.fill(); } ctx.strokeStyle = pal.hairL; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(hdx - 2 - bl, hdy - 9, 5, 3.6, 5.2); ctx.stroke(); ctx.beginPath(); ctx.arc(hdx + 4 - bl, hdy - 10, 4, 3.9, 5.4); ctx.stroke(); }
  if (pal.cap) { ctx.fillStyle = pal.cap; ctx.beginPath(); ctx.arc(hdx - 1, hdy - 4, 9.3, Math.PI, 0); ctx.fill(); rr(hdx - 2, hdy - 5.4, 14, 2.6, 1.2); ctx.fill(); }
  if (pal.shades) { ctx.fillStyle = '#111'; rr(hdx + 1.5, hdy - 3, 7.5, 3.6, 1.4); ctx.fill(); ctx.fillRect(hdx - 6, hdy - 2.2, 8, 1); }
  else { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(hdx + 4.6, hdy - .8, 2, 2.3, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#24140e'; ctx.beginPath(); ctx.ellipse(hdx + 5.2, hdy - .6, 1.25, 1.7, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = pal.hair; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(hdx + 2.2, hdy - 4.4); ctx.quadraticCurveTo(hdx + 5, hdy - 5.8, hdx + 7.4, hdy - 4.2); ctx.stroke(); }
  if (!pal.beard) { ctx.strokeStyle = '#8a3a22'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(hdx + 3.2, hdy + 5); ctx.quadraticCurveTo(hdx + 6, hdy + 6.8, hdx + 7.8, hdy + 4.2); ctx.stroke(); }
  arm(P.hF, false);
  ctx.restore();
}
/* keeps a smoothed pose per character so states blend instead of snapping */
const RIGS = {};
function rigPose(id, target, dt, rate) { const r = RIGS[id] || (RIGS[id] = { p: target }); r.p = lerpPose(r.p, target, 1 - Math.exp(-dt * (rate || 22))); return r.p; }
const RS = .38 * Z1; // rig units -> screen units in Level 1
function enzoPose(e, won, dt) {
  const a = g1.anim || (g1.anim = { on: true, land: 9, air: 0, t: T });
  if (e.on && !a.on) { a.land = 0; if (scene === 'l1') for (let i = 0; i < 5; i++) fx.push({ k: 'd', x: L1X(e.x) + (Math.random() - .5) * 16, y: L1Y(e.y) - 1, vx: (Math.random() - .5) * 60, vy: -20 - Math.random() * 30, life: 0, max: .35, col: '#f6e3bd' }); }
  if (!e.on && a.on) a.air = 0; a.on = e.on; a.land += dt; a.air += dt;
  let tgt, rate = 22;
  if (e.pose === 'jump' || !e.on) { tgt = a.air < .09 ? POSES.takeoff() : e.vy < -60 || e.pose === 'jump' ? POSES.up() : POSES.down(); rate = 30; }
  else if (won) tgt = POSES.cheer(T);
  else if (a.land < .13) { tgt = POSES.land(); rate = 45; }
  else if (e.vx || e.pose === 'walk') { tgt = POSES.run(e.ph * 1.25); rate = 60; }
  else tgt = POSES.idle(T);
  return rigPose('enzo', tgt, dt, rate);
}

/* ---------- camera + the full Level 1 frame ---------- */
function camL1(dt, target) {
  const vw = VW / Z1; if (target === undefined) target = clamp(g1.e.x - vw * .3, -32, 2075 - vw);
  g1.cx = g1.cx === undefined ? target : lerp(g1.cx, target, Math.min(1, dt * 5)); g1.cam = g1.cx;
}
let l1Last = 0;
function drawL1() {
  if (!ART1) buildArt1(); if (g1.cx === undefined) camL1(1);
  const t = T, e = g1.e, p = g1.p, cam = g1.cx, c = cut && cut.k === 'handoff' ? cut : null, dt = clamp(t - l1Last, 0, .05); l1Last = t;
  // 1 sky (screen-fixed), 2 skyline (slow), 3 water, 4 ferry, 5 luzzijiet — each moves independently
  const painted = IMG.skyline, skw = painted ? painted.naturalWidth * HZ / painted.naturalHeight : 1500;
  const camMax = 2075 - VW / Z1, skh = painted ? HZ * Math.max(1, (VW + 2) / skw) : HZ, skW = painted ? skw * skh / HZ : skw; // one continuous painting, panned across the whole level
  const sx = painted ? -clamp((cam + 32) / (camMax + 32), 0, 1) * (skW - VW) : -375 - cam * Z1 * .05;
  if (painted) { ctx.fillStyle = SKY_EDGE; ctx.fillRect(0, -TOP - 2, VW, TOP + 4); ctx.drawImage(painted, sx, HZ - skh, skW, skh + .5); }
  else { ctx.fillStyle = SKY_TOP; ctx.fillRect(0, -TOP - 2, VW, TOP + 4); ctx.drawImage(ART1.sky, mod(t * 1.2, 60) - 60, -70, Math.max(VW + 60, 700) + 60, 262); ctx.drawImage(ART1.skyline, sx, HZ - 160, 1500, 170); }
  gulls(t);
  waterBack(t, cam * Z1);
  ctx.save(); ctx.beginPath(); ctx.rect(0, HZ, VW, 46); ctx.clip(); ctx.globalAlpha = painted ? .3 : .2; ctx.translate(Math.sin(t * .9) * 1.2, HZ); ctx.scale(1, -.4); if (painted) ctx.drawImage(painted, sx, -skh, skW, skh); else ctx.drawImage(ART1.skyline, sx, -160, 1500, 170); ctx.restore();
  const FW = IMG.ferry ? 236 : 300, fx_ = mod(520 + t * 9 - cam * Z1 * .22 + 320, VW + 1100) - 320, fy = 221 + Math.sin(t * .9) * .7;
  ctx.fillStyle = 'rgba(190,40,50,.22)'; ctx.fillRect(fx_ + 8, fy - 1, FW - 28, 9); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(fx_ + 20, fy + 8, FW - 70, 6);
  const wake = () => { ctx.fillStyle = '#fff'; for (let i = 0; i < 11; i++) { ctx.globalAlpha = .8 - i * .07; ctx.beginPath(); ctx.ellipse(fx_ + 2 - i * 15 - mod(t * 22, 15), fy + .5 + (i % 2), 11 - i * .6, 1.8, 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = .85; ctx.beginPath(); ctx.ellipse(fx_ + FW - 12, fy, 13, 2.2, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; };
  if (IMG.ferry) { const fh = FW * IMG.ferry.naturalHeight / IMG.ferry.naturalWidth; ctx.drawImage(IMG.ferry, fx_, fy + 3 - fh, FW, fh); wake(); ctx.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 16; i++) ctx.fillRect(fx_ + 6 + i * (FW - 20) / 16 + Math.sin(t * 3 + i) * 2, fy + 1 + Math.sin(t * 2 + i * 2) * .7, 9, 1.3); }
  else { wake(); ctx.drawImage(ART1.ferry, fx_, fy - FERRY.wl, FERRY.w, FERRY.h);
    for (const [wx, sk] of FERRY.waves) { ctx.strokeStyle = sk; ctx.lineWidth = 1.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(fx_ + wx + 2, fy - FERRY.wl + 39); ctx.lineTo(fx_ + wx + 4.5 + Math.sin(t * 7 + wx) * 2, fy - FERRY.wl + 31.5); ctx.stroke(); } }
  const LC = [{ c1: '#1f6fc2' }, { c1: '#2f9d57', c3: '#1f6fc2', tarp: '#d6312b', sail: 1 }, { c1: '#d6312b', c3: '#2f9d57', tarp: '#1f6fc2' }, { c1: '#1f6fc2', sail: 1 }];
  for (let i = 0; i < 6; i++) { const lx = (i * 470 + 262 - cam) * Z1 * .62 + 40, ly = 243 + (i % 2) * 5; if (lx < -100 || lx > VW + 100) continue;
    if (!IMG.luzzu) { luzzuArt(lx, ly - 3, 1.05, t + i, LC[i % 4]); continue; }
    const lw = 126, lh = lw * IMG.luzzu.naturalHeight / IMG.luzzu.naturalWidth, bobL = Math.sin(t * 1.4 + i * 2) * 1.6;
    ctx.save(); ctx.translate(lx, ly + bobL); ctx.save(); ctx.scale(1, -.45); ctx.globalAlpha = .25; ctx.drawImage(IMG.luzzu, -lw / 2, -lh + 6, lw, lh); ctx.restore();
    ctx.rotate(Math.sin(t * 1.1 + i) * .022); ctx.drawImage(IMG.luzzu, -lw / 2, -lh + 5, lw, lh); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.65)'; for (let k = 0; k < 8; k++) ctx.fillRect(lx - 60 + k * 15 + Math.sin(t * 2.4 + k) * 2.5, ly + 1.4 + Math.sin(t * 2 + k * 1.7) * .8, 9, 1.3); }
  // 6 foreground: house, quays, pontoon, people
  const glow = (lx, ly) => { const gl = ctx.createRadialGradient(lx, ly, 1, lx, ly, 34); gl.addColorStop(0, `rgba(255,225,150,${.5 + Math.sin(t * 9) * .04})`); gl.addColorStop(1, 'rgba(255,225,150,0)'); ctx.fillStyle = gl; ctx.fillRect(lx - 34, ly - 34, 68, 68); };
  if (IMG.house) { const hw = 148, hh = hw * IMG.house.naturalHeight / IMG.house.naturalWidth, hx = L1X(-36), hy = L1Y(250) - hh * .9622; if (hx + hw > 0) { ctx.drawImage(IMG.house, hx, hy, hw, hh); glow(hx + hw * .93, hy + hh * .455); } }
  else { const hx0 = L1X(HOUSE.x0); if (hx0 + (HOUSE.x1 - HOUSE.x0) * Z1 > 0) { ctx.drawImage(ART1.house, hx0, L1Y(250) - HOUSE.h * Z1, (HOUSE.x1 - HOUSE.x0) * Z1, HOUSE.h * Z1); glow(L1X(40 + 18.8), L1Y(250 - 103.5)); } }
  if (STONE_Q) STONE_Q.forEach((img, i) => { const x = L1X(ART1.qx[i]), w = img.width * TPX; if (x < VW && x + w > 0) ctx.drawImage(img, x, L1Y(250) - .4, w, img.height * TPX); });
  else ART1.quays.forEach((img, i) => { const x = L1X(ART1.qx[i]), w = img.width / QRES * Z1; if (x < VW && x + w > 0) ctx.drawImage(img, x, L1Y(250), w, 34 * Z1); });
  [300, 880, 1512, 1720].forEach(bollardArt);
  const bob = pontoonBob(t);
  if (p.tied) { if (p.x < 1100) ropeLine(L1X(880), L1Y(250) - 8, L1X(p.x + 4.5), L1Y(p.y) - 8 + bob, 9); else ropeLine(L1X(p.x + 105.5), L1Y(p.y) - 8 + bob, L1X(1512), L1Y(250) - 8, 9); }
  pontoonArt(p, t);
  const shadow = (wx, wy, k) => { ctx.fillStyle = `rgba(90,40,60,${.26 * k})`; ctx.beginPath(); ctx.ellipse(L1X(wx), L1Y(wy) + 1, 17 * k, 3.4 * k, 0, 0, TAU); ctx.fill(); };
  const FX = 850; shadow(FX, 250, 1);
  if (IMG.fisher) standee('fisher', L1X(FX), L1Y(250) + .6, 1, 1 + Math.sin(t * 2) * .004); else drawRig(L1X(FX), L1Y(250), RS, 1, rigPose('fisher', g1.sail ? POSES.cheer(t * .5) : POSES.idle(t + 2), dt, 10), PAL_FISHER);
  if (!g1.sail) { const sx2 = L1X(SAIL_X), gy = L1Y(250), b = Math.sin(t * 3) * 3; ctx.save(); ctx.translate(sx2, gy); ctx.scale(Z1, Z1);
    ctx.fillStyle = '#8a5a2e'; ctx.fillRect(-13, -11, 26, 11); ctx.fillStyle = '#a97440'; ctx.fillRect(-13, -11, 26, 2); ctx.fillStyle = 'rgba(60,30,10,.5)'; ctx.fillRect(-4.6, -9, 1, 9); ctx.fillRect(4, -9, 1, 9); ctx.fillStyle = '#6b4226'; ctx.fillRect(-1.2, -50, 2.4, 40);
    ctx.fillStyle = '#f8eed2'; ctx.beginPath(); ctx.moveTo(2, -49); ctx.quadraticCurveTo(28, -34, 21, -13); ctx.lineTo(2, -13); ctx.fill(); ctx.fillStyle = '#e8d9b0'; ctx.beginPath(); ctx.moveTo(-2, -44); ctx.lineTo(-17, -13); ctx.lineTo(-2, -13); ctx.fill(); ctx.strokeStyle = 'rgba(180,140,90,.5)'; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(5, -40); ctx.quadraticCurveTo(15, -30, 14, -14); ctx.stroke(); ctx.restore();
    const gl = ctx.createRadialGradient(sx2, gy - 60, 2, sx2, gy - 60, 60); gl.addColorStop(0, 'rgba(255,240,180,.4)'); gl.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = gl; ctx.fillRect(sx2 - 60, gy - 120, 120, 120); star(sx2, gy - 112 + b, 9, t * 2, '#ffd23f'); }
  let skiFront = null;
  if (c) { // jet-ski handoff (the craft itself is drawn last, in front of the water)
    const seat = c.ph === 'arrive' || c.ph === 'settle', sky_ = L1Y(WL + 2) + Math.sin(t * 3) * 1.5, turn = c.ph === 'arrive' ? clamp((c.t - 2.5) / .7, 0, 1) : 1, face = -Math.cos(Math.PI * turn) || 1;
    if (IMG.ski) skiFront = () => { skiArt(L1X(c.sx), L1Y(283.5) + Math.sin(t * 3) * 1.5, face, -c.spray * .06, 1, seat ? 'driver' : c.ph === 'seated' ? 'enzo' : null, t, c.spray); ctx.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 11; i++) ctx.fillRect(L1X(c.sx) - 80 + i * 15 + Math.sin(t * 2.6 + i) * 3, L1Y(283.5) + 1 + Math.sin(t * 2 + i * 2), 9, 1.4); };
    else { ctx.save(); ctx.translate(L1X(c.sx), sky_); ctx.scale(Z1, Z1); jetski(0, 0, -c.spray * .08, c.spray, t, null); ctx.restore(); if (seat) drawRig(L1X(c.sx - 13), L1Y(WL - 14), RS, -1, POSES.sit(), PAL_DRIVER); if (c.ph === 'seated') drawRig(L1X(c.sx - 13), L1Y(WL - 14), RS, 1, POSES.sit(), PAL_ENZO); }
    if (!seat) {
      if (IMG.driver && c.dpose === 'wave') { shadow(c.dx, c.dy, 1.1); standee('driver', L1X(c.dx), L1Y(c.dy) + .8, -1, 1 + Math.sin(t * 2.4) * .004); }
      else if (IMG.dwalk) { if (c.dpose !== 'jump') shadow(c.dx, c.dy, 1); standee('dwalk', L1X(c.dx), L1Y(c.dy) + .6 - (c.dpose === 'walk' ? Math.abs(Math.sin(t * 9)) * 1.6 : 0), -1); }
      else { if (c.dpose !== 'jump') shadow(c.dx, c.dy, 1); drawRig(L1X(c.dx), L1Y(c.dy), RS, c.ddir, rigPose('driver', c.dpose === 'walk' ? POSES.run(t * 9) : c.dpose === 'jump' ? POSES.up() : POSES.wave(t), dt, 18), PAL_DRIVER); }
    }
  }
  if (e.dead <= 0 && !(c && c.ph === 'seated')) {
    const P = enzoPose(e, g1.won > 0, dt), oy = e.on && e.gr === p ? bob : 0;
    if (e.on) shadow(e.x, e.y, 1); else { const gy = groundBelow(e.x); if (gy) shadow(e.x, gy, clamp(1 - (gy - e.y) / 110, .35, 1)); }
    if (IMG.fist && g1.won > 0 && e.on) standee('fist', L1X(e.x), L1Y(e.y) + .4, e.dir);
    else if (IMG.enzo) { const [fr, fc, lift] = enzoFrame(e, g1.won > 0); enzoSprite(L1X(e.x), L1Y(e.y) + oy - lift, e.dir, fr, fc); } else drawRig(L1X(e.x), L1Y(e.y) + oy, RS, e.dir, P, PAL_ENZO);
    if (g1.sail && g1.won > 0 && !IMG.fist) { const sx2 = L1X(e.x), sy2 = L1Y(e.y) - 96 * RS - Math.abs(Math.sin(t * 8)) * 4; ctx.fillStyle = '#f8eed2'; rr(sx2 - 24, sy2 - 7, 48, 13, 6); ctx.fill(); ctx.fillStyle = '#d6312b'; ctx.fillRect(sx2 - 3, sy2 - 7, 6, 13); }
  }
  waterFront(t);
  if (skiFront) skiFront();
}
function groundBelow(x) { for (const s of [QUAYS[0], QUAYS[1], QUAYS[2], g1.p]) if (x >= s.x - 4 && x <= s.x + s.w + 4) return s.y; return 0; }

/* ---------- painted sea: one painting, mirrored so it tiles without a seam, drawn in thin bands that scroll faster toward the viewer ---------- */
let SEA = null;
function seaBuild() { const im = IMG.sea, w = im.naturalWidth, h = im.naturalHeight, c = document.createElement('canvas'); c.width = w * 4; c.height = h; const x = c.getContext('2d'); for (let i = 0; i < 4; i++) { x.save(); if (i % 2) { x.translate((i + 1) * w, 0); x.scale(-1, 1); } else x.translate(i * w, 0); x.drawImage(im, 0, 0); x.restore(); } SEA = { c, w, h }; }
function seaDraw(y0, y1, scroll, t, n) {
  n = n || 30; const k = SEA.h / (y1 - y0), period = SEA.w * 2 / k, bh = (y1 - y0) / n, sw = Math.min(VW * k, SEA.w * 2);
  for (let i = 0; i < n; i++) { const d = (i + .5) / n, f = .08 + 2.6 * Math.pow(d, 1.5), off = mod(scroll * f + Math.sin(t * .8 + i * .55) * (1 + d * 3), period) * k; ctx.drawImage(SEA.c, off, i * SEA.h / n, sw, SEA.h / n, 0, y0 + i * bh, VW, bh + .6); }
}
const seaF = (y, y0, y1) => .08 + 2.6 * Math.pow(clamp((y - y0) / (y1 - y0), 0, 1), 1.5);

/* ---------- Level 2, painted ---------- */
const HZ2 = 188;
function l2Backdrop(prog, scroll, t) {
  const sk = IMG.skyline, skw = sk.naturalWidth * HZ2 / sk.naturalHeight, skh = HZ2 * Math.max(1, (VW + 2) / skw), skW = skw * skh / HZ2, sx = -clamp(prog, 0, 1) * (skW - VW);
  ctx.fillStyle = SKY_EDGE; ctx.fillRect(0, -TOP - 2, VW, TOP + 4); ctx.drawImage(sk, sx, HZ2 - skh, skW, skh + .5);
  seaDraw(HZ2, VH, scroll, t);
  ctx.save(); ctx.beginPath(); ctx.rect(0, HZ2, VW, 40); ctx.clip(); ctx.globalAlpha = .26; ctx.translate(Math.sin(t * .9) * 1.2, HZ2); ctx.scale(1, -.36); ctx.drawImage(sk, sx, -skh, skW, skh); ctx.restore();
  const g = ctx.createLinearGradient(0, HZ2, 0, HZ2 + 14); g.addColorStop(0, 'rgba(255,214,160,.5)'); g.addColorStop(1, 'rgba(255,214,160,0)'); ctx.fillStyle = g; ctx.fillRect(0, HZ2, VW, 14);
  gulls(t);
}
function ferryAt(x, y, w, t) { const im = IMG.ferry, h = w * im.naturalHeight / im.naturalWidth; ctx.fillStyle = 'rgba(190,40,50,.2)'; ctx.fillRect(x + 8, y, w - 28, 8); ctx.drawImage(im, x, y + 3 - h + Math.sin(t * .9) * .7, w, h);
  ctx.fillStyle = '#fff'; for (let i = 0; i < 11; i++) { ctx.globalAlpha = .8 - i * .07; ctx.beginPath(); ctx.ellipse(x + 2 - i * 15 - mod(t * 22, 15), y + .5 + (i % 2), 11 - i * .6, 1.8, 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = .7; for (let i = 0; i < 16; i++) ctx.fillRect(x + 6 + i * (w - 20) / 16 + Math.sin(t * 3 + i) * 2, y + 1 + Math.sin(t * 2 + i * 2) * .7, 9, 1.3); ctx.globalAlpha = 1; }
function drawL2Painted() {
  const g = g2, t = T, sx = VW * .28, cam = g.x - sx;
  l2Backdrop(g.x / L2_FIN, cam, t);
  const shx = sx + (L2_FIN + 430 - g.x) * .8; if (shx < VW + 320 && shx > -320) ferryAt(shx, 236, 236, t);
  if (IMG.luzzu) for (let i = 0; i < 9; i++) { const lx = i * 860 + 420 - cam * seaF(226, HZ2, VH); if (lx < -80 || lx > VW + 80) continue; const lw = 84, lh = lw * IMG.luzzu.naturalHeight / IMG.luzzu.naturalWidth, by = 226 + Math.sin(t * 1.4 + i * 2) * 1.2; ctx.save(); ctx.translate(lx, by); ctx.rotate(Math.sin(t * 1.1 + i) * .022); ctx.drawImage(IMG.luzzu, -lw / 2, -lh + 3.5, lw, lh); ctx.restore(); ctx.fillStyle = 'rgba(255,255,255,.6)'; for (let k = 0; k < 6; k++) ctx.fillRect(lx - 40 + k * 14 + Math.sin(t * 2.4 + k) * 2, by + 1, 8, 1.2); }
  for (let b = Math.floor(cam / 450) * 450; b < cam + VW + 50; b += 450) { const bx = b - cam + 200, by = W2 - 6 + Math.sin(t * 2 + b) * 1.5; ctx.fillStyle = '#e23c3c'; ctx.beginPath(); ctx.arc(bx, by, 6.5, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(bx - 6.3, by - 2, 12.6, 3); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(bx - 9, W2 + 1, 18, 1.3); }
  const fxp = L2_FIN - cam; if (fxp < VW + 60) { ctx.fillStyle = '#e23c3c'; ctx.beginPath(); ctx.arc(fxp, W2 - 2, 9, 0, TAU); ctx.fill(); ctx.fillStyle = '#f4f1e6'; ctx.fillRect(fxp - 1.5, W2 - 96, 3, 92);
    for (let r = 0; r < 4; r++) for (let q = 0; q < 6; q++) { ctx.fillStyle = (r + q) % 2 ? '#111' : '#fff'; ctx.fillRect(fxp + 2 + q * 7, W2 - 96 + r * 7 + Math.sin(t * 6 + q * .7) * 1.6, 7, 7); }
    txt('FINISH', fxp + 22, W2 - 106, '700 11px ' + F_U, '#fff', 'center', ['rgba(60,20,40,.8)', 3]); }
  const fw = 31, fh = fw * IMG.fish.naturalHeight / IMG.fish.naturalWidth;
  for (const f of g.fish) { const x = f.x - cam; if (f.got || x < -40 || x > VW + 40) continue; const a = T * f.w + f.ph, sn = Math.sin(a);
    if (Math.abs(sn) < .18) { ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(x, W2 + 3, 11, 3, 0, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.8)'; for (let k = 0; k < 4; k++) ctx.fillRect(x - 9 + k * 6, W2 - 2 - Math.abs(sn) * 30 * rnd(k + f.x), 1.8, 1.8); }
    if (sn <= 0) continue; ctx.save(); ctx.translate(x, W2 + 6 - sn * f.h); ctx.rotate(.27 - Math.cos(a) * .95); ctx.drawImage(IMG.fish, -fw / 2, -fh / 2, fw, fh); ctx.restore(); }
  const onW = g.y >= 0, k = g.sp / 330;
  if (onW) { ctx.fillStyle = '#fff'; for (let i = 0; i < 16; i++) { ctx.globalAlpha = (.8 - i * .05) * (.4 + k * .6); ctx.beginPath(); ctx.ellipse(sx - 58 - i * 15 - mod(t * g.sp * .5, 15), W2 + 4 + (i % 2), 10 - i * .45, 2.6, 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
  skiArt(sx, W2 + 6 + g.y + (onW ? Math.sin(t * 9) : 0), 1, onW ? -.03 - k * .05 : clamp(g.vy / 900, -.4, .4), .6, 'enzo', t, onW ? .35 + k * .65 : 0);
  if (onW) { ctx.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 9; i++) ctx.fillRect(sx - 52 + i * 12 + Math.sin(t * 5 + i) * 2.5, W2 + 6 + Math.sin(t * 4 + i * 2), 8, 1.4); }
}

/* ---------- finish-line clip: pulling alongside the ferry and stepping aboard ---------- */
function drawBoardPainted() {
  const c = cut, t = T, FWd = 700, im = IMG.ferryL, FH = FWd * im.naturalHeight / im.naturalWidth, wl = 304, fx0 = Math.min(150, VW - 560), K = .7;
  l2Backdrop(1, 4000 + c.t * 26, t);
  ctx.fillStyle = 'rgba(190,40,50,.2)'; ctx.fillRect(fx0 + 20, wl, FWd - 60, 14);
  ctx.drawImage(im, fx0, wl + 5 - FH + Math.sin(t * .9) * .8, FWd, FH);
  ctx.fillStyle = '#fff'; for (let i = 0; i < 12; i++) { ctx.globalAlpha = .8 - i * .06; ctx.beginPath(); ctx.ellipse(fx0 + 4 - i * 22 - mod(t * 30, 22), wl + 2 + (i % 2), 18 - i, 3, 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = .75; for (let i = 0; i < 30; i++) ctx.fillRect(fx0 + 10 + i * 23 + Math.sin(t * 3 + i) * 3, wl + 3 + Math.sin(t * 2 + i * 2), 13, 1.6); ctx.globalAlpha = 1;
  const park = fx0 + 26, deckX = fx0 + 36, deckY = wl + 5 - FH + .81 * FH, es = EZ.s * K, k = easeOut(c.t / 3), skx = lerp(-90, park, k), sky = wl + 12 + Math.sin(t * 3) * 1.2, riding = c.t < 3.3;
  const enzo = (x, y, row, col, a) => { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(es, es); ctx.drawImage(IMG.enzo, col * 256, row * 512, 256, 512, -EZ.ax[row][col], -EZ.base, 256, 512); ctx.restore(); };
  if (!riding) { // hop from the saddle to the stern platform, then walk into the ship
    if (c.t < 3.9) { const h = clamp((c.t - 3.3) / .6, 0, 1); enzo(lerp(park - 8, deckX, h), lerp(sky - 14, deckY, h) - Math.sin(h * Math.PI) * 22, 1, h < .55 ? 2 : 3, 1); }
    else if (c.t < 4.05) enzo(deckX, deckY, 1, 4, 1);
    else { const h = clamp((c.t - 4.05) / 1.1, 0, 1), u = clamp((c.t - 5.15) / .75, 0, 1); enzo(deckX + h * 60 + u * 14, deckY - u * 46, 0, Math.floor(c.t * 10) % 6, 1 - u); } // along the stern platform, then up the stairs
  }
  skiArt(skx, sky, 1, -(1 - k) * .06, K, riding ? 'enzo' : null, t, 1 - k);
  ctx.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 8; i++) ctx.fillRect(skx - 46 + i * 12 + Math.sin(t * 4 + i) * 2, sky + 1 + Math.sin(t * 3 + i * 2), 8, 1.3);
  if (c.t > 5.9) { ctx.fillStyle = `rgba(5,7,26,${clamp((c.t - 5.9) / .6, 0, 1)})`; ctx.fillRect(0, -TOP - 1, VW, VH + TOP + 1); }
}
const paintedL2 = () => !!(SEA && IMG.skyline && IMG.fish && IMG.ski && IMG.enzo && IMG.ferry);

/* ---------- Level 3, painted: party deck, dancers, console view, piggy bank ---------- */
const DK = { k: 1079 / 1400, W: 1079, floor: 322 };
/* Proportions: the DJ stand is the 110 cm reference. In the painting it measures 126 px from the floor at its base (y 539) to the surface the CDJs sit on (y 413).
   A 165 cm adult is 1.5x that = 189 px at the stand's distance. Size then grows with how far below the horizon (y 284) the feet are. */
/* Proportions: the drinks bar is the reference. In the painting its counter is 156 px above the deck at its base (floor y 548, countertop y 392) = 110 cm.
   A 165 cm adult is 1.5x that = 234 px at the bar's depth; size then grows with how far below the horizon (y 284) the feet are. */
const PX3 = 360 / 667, BAR = { floor: 548, top: 392 }, adultH = y => 1.5 * (BAR.floor - BAR.top) * PX3 * (y - 284 * PX3) / ((BAR.floor - 284) * PX3);
const UPRIGHT = { enzo: 402, w: 376, x: 376, m: 382, n: 382 }; // upright height of each character in their own artwork, soles to crown. Dancers: taken from the upright reference paintings, matched to the dance poses by face size, hat or earring, and shoulder width
const DSPR = {"w0": [0, 76, 198, 318, 44.5], "x0": [206, 76, 198, 318, 44.5], "w1": [412, 81, 233, 313, 85.0], "x1": [653, 81, 233, 313, 85.0], "w2": [894, 14, 109, 380, 41.5], "x2": [1011, 14, 109, 380, 41.5], "m0": [1128, 66, 197, 328, 65.0], "n0": [1333, 66, 197, 328, 65.0], "m1": [1538, 63, 246, 331, 62.0], "n1": [1792, 63, 246, 331, 62.0], "m2": [2046, 0, 124, 394, 31.5], "n2": [2178, 0, 124, 394, 31.5]}; // per frame: x, y, w, h in the sheet, then the planted (left) foot. Frame 2 is the upright pose.
const DANCE = [{ c: 'w', x: 500, y: 300, off: 0, dir: 1 }, { c: 'm', x: 622, y: 308, off: 1.5, dir: -1 }, { c: 'x', x: 716, y: 297, off: 2, dir: -1 }, { c: 'n', x: 752, y: 306, off: .5, dir: 1 }, { c: 'w', x: 868, y: 299, off: 1, dir: -1 }, { c: 'm', x: 404, y: 310, off: 2.5, dir: 1 }];
function dancer(d, x, y, sc, bp) { // feet stay planted; the pose flips on the beat with a small bounce
  const b = bp + d.off + 66, pose = mod(Math.floor(b), 3), q = DSPR[d.c + pose], k = sc * adultH(d.y) / UPRIGHT[d.c]; // one fixed scale per dancer: nothing stretches between frames // bend, bend, stand; the left foot never moves
  ctx.fillStyle = 'rgba(40,10,40,.3)'; ctx.beginPath(); ctx.ellipse(x + d.dir * 14 * sc, y + 1, 28 * sc, 5 * sc, 0, 0, TAU); ctx.fill();
  ctx.save(); ctx.translate(x, y); ctx.scale(d.dir * k, k); ctx.drawImage(IMG.dancers, q[0], q[1], q[2], q[3], -q[4], -q[3], q[2], q[3]); ctx.restore();
}
const paintedL3 = () => !!(IMG.deck && IMG.dancers && IMG.enzo);
function drawDeckPainted(logicCam, enzo) {
  const t = T, bp = beatPhase(), camP = clamp((enzo ? g3.e.x * DK.k - VW * .42 : 640 - VW / 2), 0, Math.max(0, DK.W - VW));
  ctx.fillStyle = '#2a2a7a'; ctx.fillRect(0, -TOP - 2, VW, TOP + 4);
  if (TOP > 0) ctx.drawImage(IMG.deck, 0, 0, IMG.deck.naturalWidth, 4, -camP, -TOP - 1, DK.W, TOP + 2);
  ctx.drawImage(IMG.deck, -camP, 0, DK.W, VH);
  const glow = .1 + .1 * (1 - mod(bp, 1)); ctx.fillStyle = `rgba(255,170,90,${glow})`; ctx.fillRect(0, 272, VW, 88);
  const list = DANCE.map(d => ({ d, y: d.y })); if (enzo) list.push({ e: 1, y: DK.floor }); list.sort((a, b) => a.y - b.y);
  for (const it of list) {
    if (it.d) { dancer(it.d, it.d.x - camP, it.d.y, 1, bp); continue; }
    const e = g3.e, x = e.x * DK.k - camP, y = DK.floor + e.y;
    ctx.fillStyle = 'rgba(40,10,40,.32)'; ctx.beginPath(); ctx.ellipse(x, DK.floor + 1, 34, 6, 0, 0, TAU); ctx.fill();
    const fr = e.y < 0 ? [1, e.vy < 0 ? 2 : 3] : e.mv ? [0, Math.floor(e.ph * .85) % 6] : [1, 0];
    enzoSprite(x, y, e.dir, fr[0], fr[1], adultH(DK.floor) / UPRIGHT.enzo / EZ.s);
    if (!dj && scene === 'l3') star(950 - camP, 150 + Math.sin(t * 4) * 5, 9, t * 2, '#ffd23f');
  }
}
/* console geometry, as fractions of the painting */
const CON = { jog: [[.203, .533, .098, .205], [.823, .533, .098, .205]], deckW: .345 };
function djLayoutPainted() {
  const im = IMG.console, ml = Math.max(8, SAFE.l / SC), mr = Math.max(8, SAFE.r / SC), w = Math.min(VW - ml - mr, 590), h = w * im.naturalHeight / im.naturalWidth, x = ml + (VW - ml - mr - w) / 2, y = Math.max(132, VH - SAFE.b / SC - h + 16);
  return { C: { x, y, w, h }, L: { x, y: y + h * .04, w: w * CON.deckW, h: h * .96 }, M: { x: x + w * CON.deckW, y, w: w * (1 - 2 * CON.deckW), h }, R: { x: x + w * (1 - CON.deckW), y: y + h * .04, w: w * CON.deckW, h: h * .96 }, hx: Math.max(VW * .26, ml + 40) };
}
function drawDJPainted() {
  const L = djLayoutPainted(), now = audioNow(), bp = beatPhase(), t = T, C = L.C;
  // the deck beyond the console, slightly zoomed out, with the dancers spread across the view
  const z = .8, bw = DK.W * z, bx = -(bw - VW) * .45, by = 196 - DK.floor * z;
  ctx.fillStyle = '#2a2a7a'; ctx.fillRect(0, -TOP - 2, VW, VH + TOP + 2); ctx.drawImage(IMG.deck, bx, by, bw, VH * z); { const ih = IMG.deck.naturalHeight, iw = IMG.deck.naturalWidth, fy = by + VH * z - 1; ctx.drawImage(IMG.deck, 0, ih * .86, iw, ih * .14, bx, fy, bw, VH - fy + 2); }
  const n = DANCE.length, order = [5, 0, 1, 2, 3, 4]; order.forEach((di, i) => dancer(DANCE[di], VW * (i + .5) / n - DANCE[di].dir * 10, 198 + (i % 2) * 5, .72, bp));
  // top panel: live spectrum between the score and bank, then the timing lane
  ctx.fillStyle = '#060818'; ctx.fillRect(0, -TOP - 1, VW, TOP + 1); ctx.fillStyle = 'rgba(6,8,24,.9)'; ctx.fillRect(0, 0, VW, 93);
  const ar = app.getBoundingClientRect(), tall = OY > 70, sx0 = tall ? 12 : Math.max(150, ($('#score').getBoundingClientRect().right - ar.left) / SC + 10), sx1 = VW - (tall ? 12 : Math.max(150, (ar.right - $('.hudR').getBoundingClientRect().left) / SC + 10)), nb = 40, bwid = (sx1 - sx0) / nb;
  if (analyser) analyser.getByteFrequencyData(freqData);
  for (let i = 0; i < nb; i++) { const v = analyser ? freqData[Math.floor(1 + i * 1.6)] / 255 : 0, hh = 2 + v * 38; ctx.fillStyle = `hsl(${310 - i * 3.4},90%,${52 + v * 20}%)`; ctx.fillRect(sx0 + i * bwid + 1, 48 - hh, bwid - 2, hh); }
  ctx.fillStyle = '#0c1030'; ctx.fillRect(0, 52, VW, 39); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(0, 71, VW, 1);
  const hx = L.hx, pps = (VW - hx - 12) / 2.5, mw = clamp(dj.step * pps * .5, 4, 15);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 51, VW, 41); ctx.clip();
  for (const m of dj.marks) { const x = hx + (m.t - now) * pps; if (x < -20 || x > VW + 20) continue;
    if (m.g) { ctx.fillStyle = m.st === 1 ? '#ffd23f' : m.st === 2 ? '#5d6278' : '#3ddc97'; ctx.globalAlpha = m.st ? clamp(1 - (now - m.t) * 1.6, 0, 1) : 1; rr(x - mw / 2, 54, mw, 35, 2); ctx.fill(); if (m.st === 0 && x - hx > 14) txt('TAP', x, 60, '700 6.5px ' + F_U, '#06281a'); ctx.globalAlpha = 1; }
    else { ctx.fillStyle = x < hx ? 'rgba(226,60,60,.4)' : '#e23c3c'; rr(x - mw / 2, 62, mw, 19, 2); ctx.fill(); } }
  ctx.restore();
  ctx.fillStyle = '#fff'; ctx.fillRect(hx - 1.5, 50, 3, 43); ctx.beginPath(); ctx.moveTo(hx - 5, 50); ctx.lineTo(hx + 5, 50); ctx.lineTo(hx, 56); ctx.fill();
  // the console, with live jog-wheel lights and a flash on the tapped deck
  const sh = ctx.createLinearGradient(0, C.y - 10, 0, C.y + 30); sh.addColorStop(0, 'rgba(10,5,25,0)'); sh.addColorStop(1, 'rgba(10,5,25,.55)'); ctx.fillStyle = sh; ctx.fillRect(0, C.y - 10, VW, VH);
  ctx.drawImage(IMG.console, C.x, C.y, C.w, C.h);
  ['L', 'R'].forEach((side, i) => { const j = CON.jog[i], jx = C.x + j[0] * C.w, jy = C.y + j[1] * C.h, rx = j[2] * C.w, ry = j[3] * C.h, lit = dj.flash[side], a = bp * 1.3 + i * 2;
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.ellipse(jx, jy, rx * .9, ry * .9, 0, a, a + .5); ctx.stroke(); ctx.strokeStyle = 'rgba(120,230,255,.7)'; ctx.beginPath(); ctx.ellipse(jx, jy, rx * .9, ry * .9, 0, a + Math.PI, a + Math.PI + .35); ctx.stroke();
    const kp = 1 - mod(bp, 1); ctx.fillStyle = `rgba(120,220,255,${.15 + kp * .35})`; ctx.beginPath(); ctx.ellipse(jx, jy, rx * .2, ry * .2, 0, 0, TAU); ctx.fill();
    if (lit > 0) { ctx.strokeStyle = `rgba(255,214,90,${lit})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(jx, jy, rx * 1.02, ry * 1.02, 0, 0, TAU); ctx.stroke(); ctx.fillStyle = `rgba(255,214,90,${lit * .28})`; ctx.fill(); } });
}
function piggyPainted(x, y, w, bounce) { const im = IMG.piggy, h = w * im.naturalHeight / im.naturalWidth; ctx.save(); ctx.translate(x, y + h * .5); ctx.scale(1 + bounce * .07, 1 - bounce * .09); ctx.drawImage(im, -w / 2, -h, w, h); ctx.restore(); return { sx: x - w * .01, sy: y - h * .5 + h * .215, h }; }
