'use strict';
/* Enzo in Malta — sound and drawing helpers. All art, melodies and effects are original. */
const BEAT = 60 / 132, TAU = Math.PI * 2;
const $ = s => document.querySelector(s);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const mod = (a, n) => ((a % n) + n) % n;
const easeOut = t => { t = clamp(t, 0, 1); return 1 - (1 - t) * (1 - t); };
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const F_D = 'Bungee, Impact, "Arial Black", sans-serif';
const F_U = '"Chakra Petch", "Trebuchet MS", Verdana, sans-serif';

/* ---------------- Audio ---------------- */
const VOLS = [1, .3, 0]; // normal, low, mute
let volIdx = 0; try { const v = +localStorage.getItem('enzo.vol'); if (v === 1 || v === 2) volIdx = v; } catch (e) {}
let ac = null, master, musicBus, sfxBus, analyser, noiseBuf, freqData;
function initAudio() {
  if (ac) { if (ac.state !== 'running' && !window.enzoPaused) ac.resume().catch(() => {}); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ac = new AC();
  master = ac.createGain(); master.gain.value = 0.9 * VOLS[volIdx];
  const comp = ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination);
  musicBus = ac.createGain(); musicBus.gain.value = 0.42;
  analyser = ac.createAnalyser(); analyser.fftSize = 256; analyser.smoothingTimeConstant = 0.72;
  freqData = new Uint8Array(analyser.frequencyBinCount);
  musicBus.connect(analyser); analyser.connect(master);
  sfxBus = ac.createGain(); sfxBus.gain.value = 1; sfxBus.connect(master);
  noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  ac.resume().catch(() => {});
}
const audioNow = () => ac ? ac.currentTime : performance.now() / 1000;
const m2f = m => 440 * Math.pow(2, (m - 69) / 12);
function tone(bus, type, f, t, d, vol, f2, lp) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  if (lp) { const fl = ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.setValueAtTime(lp, t); fl.frequency.exponentialRampToValueAtTime(Math.max(80, lp * .25), t + d); o.connect(fl); fl.connect(g); }
  else o.connect(g);
  g.connect(bus); o.start(t); o.stop(t + d + 0.03);
}
function noise(bus, t, d, vol, freq, type) {
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = noiseBuf; s.loop = true; f.type = type || 'highpass'; f.frequency.value = freq;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(f); f.connect(g); g.connect(bus); s.start(t, Math.random() * .5); s.stop(t + d + 0.03);
}
function kick(bus, t, vol) { tone(bus, 'sine', 150, t, .24, vol, 42); }

const TRACKS = {
  harbour: { stepLen: 60 / 126 / 2, play(s, t, bus) {
    const i = s % 32;
    const mel = [76, 79, 84, 79, 76, 79, 81, 79, 77, 81, 84, 81, 77, 81, 79, 0, 76, 79, 84, 88, 86, 84, 81, 79, 77, 74, 79, 83, 84, 0, 84, 0];
    const root = [48, 48, 53, 53, 48, 48, 43, 48][i >> 2];
    if (mel[i]) tone(bus, 'square', m2f(mel[i]), t, .19, .1);
    if (i % 2 === 0) tone(bus, 'triangle', m2f(root + (i % 4 === 2 ? 7 : 0)), t, .22, .34);
    else { tone(bus, 'square', m2f(root + 24), t, .08, .035); tone(bus, 'square', m2f(root + 28), t, .08, .035); noise(bus, t, .03, .05, 7000); }
  } },
  jetski: { stepLen: 60 / 168 / 2, play(s, t, bus) {
    const i = s % 32;
    const mel = [69, 72, 76, 81, 79, 76, 72, 76, 74, 77, 81, 86, 84, 81, 77, 81, 79, 83, 86, 79, 83, 86, 91, 86, 76, 80, 83, 88, 86, 83, 80, 83];
    const root = [45, 50, 43, 40][i >> 3];
    tone(bus, 'sawtooth', m2f(mel[i]), t, .13, .075);
    tone(bus, 'square', m2f(mel[i] - 12), t, .1, .035);
    tone(bus, 'sawtooth', m2f(root + (i % 2 ? 12 : 0)), t, .15, .22, 0, 700);
    if (i % 2 === 0) kick(bus, t, .5); else noise(bus, t, .03, .07, 8000);
    if (i % 4 === 2) noise(bus, t, .09, .12, 1800, 'bandpass');
  } },
  techno: { stepLen: BEAT / 4, play(s, t, bus) {
    const i = s % 64, b = i % 16, bar = i >> 4;
    const root = [33, 33, 29, 31][bar], third = bar < 2 ? 3 : 4;
    if (i % 4 === 0) kick(bus, t, .95);
    if (i % 4 === 2) noise(bus, t, .07, .13, 8500); else if (i % 2) noise(bus, t, .02, .045, 9500);
    if (i % 8 === 4) noise(bus, t, .13, .16, 1600, 'bandpass');
    if (i % 4 !== 0) tone(bus, 'sawtooth', m2f(root + 12), t, .1, i % 4 === 1 ? .12 : .24, 0, 520);
    if (b === 3 || b === 6 || b === 11 || b === 14) for (const n of [36, 36 + third, 43]) tone(bus, 'square', m2f(root + n), t, .12, .035, 0, 2400);
    if (bar >= 2 && i % 2 === 0) tone(bus, 'triangle', m2f([69, 72, 76, 81, 76, 72, 84, 76][(i >> 1) % 8]), t, .1, .09);
    if ((s % 128) >= 64 && b % 4 === 3) tone(bus, 'sine', m2f(root + 48 + third), t, .09, .05);
  } }
};
const music = { id: null, bus: null, step: 0, next: 0, t0: 0 };
function stopMusic() {
  if (music.bus && ac) { const g = music.bus; g.gain.setTargetAtTime(0, ac.currentTime, 0.03); setTimeout(() => { try { g.disconnect(); } catch (e) {} }, 500); }
  music.id = null; music.bus = null;
}
function startMusic(id) {
  if (!ac || music.id === id) return;
  stopMusic();
  const g = ac.createGain(); g.connect(musicBus);
  music.bus = g; music.id = id; music.step = 0; music.t0 = music.next = ac.currentTime + 0.08;
}
setInterval(() => {
  if (!ac || !music.id || ac.state !== 'running') return;
  const tr = TRACKS[music.id], now = ac.currentTime;
  if (music.next < now - 0.05) { const n = Math.ceil((now - music.next) / tr.stepLen); music.next += n * tr.stepLen; music.step += n; }
  while (music.next < now + 0.2) { tr.play(music.step, music.next, music.bus); music.next += tr.stepLen; music.step++; }
}, 25);
const beatPhase = () => (ac && music.id === 'techno') ? (ac.currentTime - music.t0) / BEAT : performance.now() / 1000 / BEAT;

const sfx = {
  jump() { if (!ac) return; tone(sfxBus, 'square', 330, ac.currentTime, .17, .22, 920); },
  fail() { if (!ac) return; const t = ac.currentTime; [494, 392, 311, 233, 156].forEach((f, i) => tone(sfxBus, 'square', f, t + i * .09, .13, .22, f * .8)); noise(sfxBus, t, .3, .12, 900, 'lowpass'); },
  point() { if (!ac) return; const t = ac.currentTime; tone(sfxBus, 'square', 1319, t, .07, .2); tone(sfxBus, 'square', 1976, t + .06, .16, .2); },
  coin() { if (!ac) return; const t = ac.currentTime; tone(sfxBus, 'triangle', 2093, t, .05, .3); tone(sfxBus, 'triangle', 2794, t + .04, .14, .3); },
  kaching() { if (!ac) return; const t = ac.currentTime; noise(sfxBus, t, .08, .2, 5000); [1568, 2093, 2637, 3136].forEach((f, i) => tone(sfxBus, 'triangle', f, t + .05 + i * .05, .5, .22)); tone(sfxBus, 'sine', 3136, t + .25, .9, .15); },
  rope() { if (!ac) return; const t = ac.currentTime; tone(sfxBus, 'triangle', 220, t, .1, .25, 330); noise(sfxBus, t, .08, .08, 1200, 'bandpass'); },
  splash() { if (!ac) return; noise(sfxBus, ac.currentTime, .22, .12, 1400, 'bandpass'); },
  red() { if (!ac) return; tone(sfxBus, 'square', 140, ac.currentTime, .08, .1); },
  fanfare() { if (!ac) return; const t = ac.currentTime;
    [[67, 0, .12], [72, .12, .12], [76, .24, .12], [79, .36, .22], [76, .6, .1], [79, .72, .12], [84, .86, .6]].forEach(([n, at, d]) => { tone(sfxBus, 'square', m2f(n), t + at, d + .05, .2); tone(sfxBus, 'triangle', m2f(n - 12), t + at, d + .05, .22); });
    [60, 64, 67].forEach(n => tone(sfxBus, 'sawtooth', m2f(n), t + .86, .7, .06, 0, 1800)); }
};

/* ---------------- Canvas basics ---------------- */
const app = document.getElementById('app') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'app' }));
app.innerHTML = '<canvas id="cv"></canvas><div id="sa"></div>';
const cv = $('#cv'), ctx = cv.getContext('2d');
let VW = 640, SC = 1, OY = 0, TOP = 0, DPR = 1, SAFE = { l: 0, r: 0, b: 0, t: 0 };
const VH = 360;
function rr(x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
function star(x, y, r, rot, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fill(); ctx.restore(); }
function txt(s, x, y, font, col, align, stroke) { ctx.font = font; ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; if (stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = stroke[1]; ctx.strokeStyle = stroke[0]; ctx.strokeText(s, x, y); } ctx.fillStyle = col; ctx.fillText(s, x, y); }

/* particles: stars, floating numbers, water drops (screen coordinates) */
const fx = [];
function burst(x, y, n, col) { for (let i = 0; i < (n || 10); i++) { const a = Math.random() * TAU, sp = 60 + Math.random() * 130; fx.push({ k: 's', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 70, life: 0, max: .55 + Math.random() * .45, rot: Math.random() * 6, col: col || '#ffd23f' }); } }
function floatText(x, y, s, col) { fx.push({ k: 't', x, y, vx: 0, vy: -46, life: 0, max: 1.05, s, col: col || '#ffd23f' }); }
function splash(x, y, n) { for (let i = 0; i < (n || 12); i++) fx.push({ k: 'd', x: x + (Math.random() - .5) * 14, y, vx: (Math.random() - .5) * 120, vy: -80 - Math.random() * 140, life: 0, max: .6, col: '#e8fbff' }); }
function updFx(dt) { for (let i = fx.length - 1; i >= 0; i--) { const p = fx[i]; p.life += dt; if (p.life >= p.max) { fx.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; if (p.k !== 't') p.vy += (p.k === 'd' ? 520 : 240) * dt; } }
function drawFx() { for (const p of fx) { const a = 1 - p.life / p.max; ctx.globalAlpha = Math.min(1, a * 1.6);
  if (p.k === 's') star(p.x, p.y, 5.5, p.rot + p.life * 5, p.col);
  else if (p.k === 'd') { ctx.fillStyle = p.col; ctx.fillRect(p.x, p.y, 2.5, 2.5); }
  else txt(p.s, p.x, p.y, '18px ' + F_D, p.col, 'center', ['#1b1030', 4]); }
  ctx.globalAlpha = 1; }

/* ---------------- Scenery ---------------- */
const SKY = [['#2a2760', '#b8527a', '#ffb25a'], ['#161a4a', '#6d3a7c', '#ee8a5e'], ['#05071a', '#0e1438', '#1e2456']];
function drawSky(mode, hz, t) {
  const g = ctx.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, SKY[mode][0]); g.addColorStop(.6, SKY[mode][1]); g.addColorStop(1, SKY[mode][2]);
  ctx.fillStyle = g; ctx.fillRect(0, -TOP - 220, VW, hz + TOP + 220);
  if (mode < 2) { const sx = VW * .72, sy = hz - 16 + mode * 12; ctx.fillStyle = 'rgba(255,220,140,.25)'; ctx.beginPath(); ctx.arc(sx, sy, 44, 0, TAU); ctx.fill(); ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.arc(sx, sy, 24, 0, TAU); ctx.fill(); }
  else { for (let i = 0; i < 46; i++) { ctx.globalAlpha = .4 + .5 * Math.abs(Math.sin(t * 1.3 + i)); ctx.fillStyle = '#fff'; ctx.fillRect(rnd(i) * VW, rnd(i + 99) * hz * .85, 1.5, 1.5); } ctx.globalAlpha = 1; ctx.fillStyle = '#f5efd0'; ctx.beginPath(); ctx.arc(VW * .82, 44, 13, 0, TAU); ctx.fill(); ctx.fillStyle = SKY[2][1]; ctx.beginPath(); ctx.arc(VW * .82 - 6, 41, 11, 0, TAU); ctx.fill(); }
}
/* Valletta-inspired silhouette: flat roofs, a big dome and a slim spire */
function drawSkyline(cam, p, base, col) {
  ctx.fillStyle = col; const off = cam * p, st = Math.floor(off / 40) - 1;
  for (let i = st; i < st + VW / 40 + 3; i++) { const x = i * 40 - off, h = 14 + rnd(i) * 30; ctx.fillRect(x, base - h, 41, h + 2);
    const k = mod(i, 17);
    if (k === 5) { ctx.beginPath(); ctx.arc(x + 20, base - h, 17, Math.PI, 0); ctx.fill(); ctx.fillRect(x + 17.5, base - h - 26, 5, 12); }
    if (k === 11) { ctx.beginPath(); ctx.moveTo(x + 13, base - h); ctx.lineTo(x + 20, base - h - 50); ctx.lineTo(x + 27, base - h); ctx.fill(); } }
}
function drawTown(cam, p, base, mode) {
  const off = cam * p, bw = 62, st = Math.floor(off / bw) - 1, cols = ['#e8c98a', '#dfbb78', '#f0d59c', '#d9b06c'], bal = ['#2f7d4f', '#b8322a', '#2a5d9e', '#d9a020'];
  for (let i = st; i < st + VW / bw + 3; i++) { const x = i * bw - off, h = 30 + rnd(i + 7) * 30;
    ctx.fillStyle = cols[Math.floor(rnd(i + 3) * 4)]; ctx.fillRect(x, base - h, bw + 1, h + 1);
    ctx.fillStyle = 'rgba(120,70,30,.22)'; ctx.fillRect(x + bw - 7, base - h, 7, h); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x, base - h, bw, 2);
    for (let w = 0; w < 3; w++) for (let r = 0; r * 16 < h - 16; r++) { ctx.fillStyle = (mode && rnd(i * 9 + w + r * 3) > .45) ? '#ffd97a' : '#6b4a2a'; ctx.fillRect(x + 8 + w * 17, base - h + 7 + r * 16, 6, 9); }
    ctx.fillStyle = bal[Math.floor(rnd(i + 21) * 4)]; ctx.fillRect(x + 22, base - h + 5, 12, 14); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(x + 24, base - h + 7, 3, 9); ctx.fillRect(x + 29, base - h + 7, 3, 9); }
  if (mode) { ctx.fillStyle = mode === 2 ? 'rgba(8,10,40,.6)' : 'rgba(40,20,70,.32)'; ctx.fillRect(0, base - 64, VW, 66); }
}
const WATER = [['#2fb0a6', '#166d80'], ['#22808f', '#113f63'], ['#0f3152', '#07162c']];
function drawWater(y0, y1, mode, t, cam) {
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, WATER[mode][0]); g.addColorStop(1, WATER[mode][1]); ctx.fillStyle = g; ctx.fillRect(0, y0, VW, y1 - y0);
  if (mode < 2) { ctx.fillStyle = 'rgba(255,205,130,.22)'; for (let i = 0; i < 9; i++) { const w = 46 - i * 3 + Math.sin(t * 2 + i) * 6; ctx.fillRect(VW * .72 - w / 2, y0 + 3 + i * 7, w, 2.5); } }
  ctx.fillStyle = 'rgba(255,255,255,.2)';
  for (let i = 0; i < 44; i++) { const d = rnd(i + 20), x = mod(rnd(i) * 1700 - cam * (.4 + d * .6) + t * 9, VW + 60) - 30; ctx.fillRect(x, y0 + 4 + d * (y1 - y0 - 8), 8 + rnd(i + 9) * 16, 1.5); }
}
function drawBirds(t) { ctx.strokeStyle = '#fff7e0'; ctx.lineWidth = 1.6; for (let i = 0; i < 5; i++) { const x = mod(rnd(i + 60) * 900 + t * (16 + i * 5), VW + 80) - 40, y = 34 + rnd(i + 70) * 70 + Math.sin(t + i) * 5, f = Math.sin(t * 7 + i * 2) * 4; ctx.beginPath(); ctx.moveTo(x - 7, y - f); ctx.quadraticCurveTo(x - 3, y - 3, x, y); ctx.quadraticCurveTo(x + 3, y - 3, x + 7, y - f); ctx.stroke(); } }
function luzzu(x, y, s, t, o) {
  o = o || {}; ctx.save(); ctx.translate(x, y + Math.sin(t * 1.5 + x * .01) * 1.3); ctx.rotate(Math.sin(t * 1.2 + x) * .02); ctx.scale(s, s);
  if (o.sail || o.mast) { ctx.fillStyle = '#6b4226'; ctx.fillRect(-1.5, -52, 3, 46); }
  if (o.sail) { ctx.fillStyle = '#f6ecd0'; ctx.beginPath(); ctx.moveTo(2, -50); ctx.quadraticCurveTo(30, -30, 24, -12); ctx.lineTo(2, -12); ctx.fill(); ctx.fillStyle = '#e5d6ad'; ctx.beginPath(); ctx.moveTo(-2, -46); ctx.lineTo(-20, -12); ctx.lineTo(-2, -12); ctx.fill(); }
  const hull = () => { ctx.beginPath(); ctx.moveTo(-38, -14); ctx.quadraticCurveTo(-32, 4, -18, 6); ctx.lineTo(18, 6); ctx.quadraticCurveTo(32, 4, 38, -14); ctx.quadraticCurveTo(0, -3, -38, -14); ctx.closePath(); };
  ctx.fillStyle = o.c1 || '#1f6fc2'; hull(); ctx.fill(); ctx.save(); hull(); ctx.clip();
  ctx.fillStyle = '#8a3b22'; ctx.fillRect(-40, 2, 80, 6);
  ctx.strokeStyle = o.c2 || '#ffd23f'; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(-38, -13); ctx.quadraticCurveTo(0, -2, 38, -13); ctx.stroke();
  ctx.strokeStyle = o.c3 || '#d6312b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-38, -8.5); ctx.quadraticCurveTo(0, 2.5, 38, -8.5); ctx.stroke(); ctx.restore();
  ctx.fillStyle = o.c3 || '#d6312b'; ctx.fillRect(35, -24, 4, 12); ctx.fillRect(-39, -21, 4, 9);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(26, -3.5, 4, 2.4, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#12213a'; ctx.beginPath(); ctx.arc(26.5, -3.5, 1.5, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- People ---------------- */
const ENZO = { skin: '#e9b384', shirt: '#1f9d55', pants: '#f7f4ea', hair: '#2a1a12', hat: '#f2c94c', band: '#d6312b', shoe: '#d6312b' };
const DRIVER = { skin: '#c98d5e', shirt: '#ff8a3c', pants: '#22283a', hair: '#141414', shoe: '#222', shades: 1 };
const FISHER = { skin: '#d9a074', shirt: '#2a5d9e', pants: '#5a4630', hair: '#e8e8e8', hat: '#3a3f55', band: '#3a3f55', shoe: '#222', beard: 1 };
function mkPerson(i) {
  const pk = (a, k) => a[Math.floor(rnd(i * 3.7 + k) * a.length)];
  return { skin: pk(['#f1c9a5', '#d9a074', '#a86f48', '#f6d7b8', '#7c4f33'], 1), shirt: pk(['#ff5d8f', '#3ec6ff', '#ffd23f', '#9b6bff', '#ff8a3c', '#3ddc97', '#ffffff', '#e23c3c'], 2),
    pants: pk(['#2b3a67', '#f4f1e6', '#33384a', '#7a4b2a', '#1d6b6b'], 3), hair: pk(['#2a1a12', '#6b3e1e', '#d9b45a', '#111', '#b0412e'], 4),
    hat: rnd(i + 5) < .22 ? pk(['#fff', '#ff5d8f', '#3ec6ff'], 6) : null, dress: rnd(i + 8) < .3, long: rnd(i + 11) < .4, shoe: '#20202c' };
}
function limb(px, py, ang, len, w, col) { ctx.save(); ctx.translate(px, py); ctx.rotate(-ang); ctx.fillStyle = col; ctx.fillRect(-w / 2, 0, w, len); ctx.restore(); }
/* draws a blocky arcade person; (x,y) is the feet, or the seat when sitting */
function person(x, y, c, o) {
  o = o || {}; const pose = o.pose || 'stand', ph = o.ph || 0; ctx.save(); ctx.translate(x, y); ctx.scale((o.dir || 1) * (o.s || 1), o.s || 1);
  let bob = 0, l1 = 0, l2 = 0, a1 = .12, a2 = -.12, sway = 0; const s = Math.sin(ph);
  if (pose === 'walk') { l1 = s * .6; l2 = -l1; a1 = -l1 * .8; a2 = l1 * .8; bob = -Math.abs(s); }
  else if (pose === 'jump') { l1 = .5; l2 = -.45; a1 = 2.5; a2 = -2.5; }
  else if (pose === 'wave') { a1 = 2.6 + Math.sin(ph * 2) * .45; }
  else if (pose === 'climb') { a1 = 2.7 + s * .4; a2 = 2.7 - s * .4; l1 = .5 * s; l2 = -.5 * s; }
  else if (pose === 'dance0') { bob = -Math.abs(s) * 3; a1 = 2.5 + s * .5; a2 = -2.5 + s * .5; }
  else if (pose === 'dance1') { bob = -Math.abs(s) * 2; sway = s * 2.5; a1 = .9 + s * .6; a2 = -.9 + s * .6; l1 = s * .15; l2 = s * .15; }
  else if (pose === 'dance2') { bob = -Math.abs(s) * 6; a1 = 2.9; a2 = -.4 - Math.abs(s) * .6; l1 = .2; l2 = -.2; }
  else if (pose === 'dance3') { bob = -Math.abs(s) * 2; a1 = 1.3 + s * .7; a2 = 1.3 - s * .7; }
  if (pose === 'sit') { ctx.translate(0, 12); limb(0, -13, 1.35, 9, 4.2, c.pants); limb(8, -13, .1, 9, 4, c.pants); ctx.fillStyle = c.shoe; ctx.fillRect(6, -5, 6, 3); a1 = 1.15; a2 = 1.15; }
  else { limb(-1.8, -12, l2, 12, 4, c.pants); limb(1.8, -12, l1, 12, 4.2, c.pants);
    ctx.fillStyle = c.shoe; ctx.fillRect(-4 + Math.sin(l2) * 11, -2.5 + (1 - Math.cos(l2)) * -6, 5.5, 2.5); ctx.fillRect(-.5 + Math.sin(l1) * 11, -2.5 + (1 - Math.cos(l1)) * -6, 5.5, 2.5); }
  ctx.translate(sway, bob);
  limb(-3.5, -24, a2, 11, 3.2, c.long ? c.shirt : c.skin);
  ctx.fillStyle = c.shirt; ctx.fillRect(-5, -26, 10, 15);
  if (c.dress) { ctx.beginPath(); ctx.moveTo(-5, -14); ctx.lineTo(5, -14); ctx.lineTo(8, -5); ctx.lineTo(-8, -5); ctx.fill(); }
  ctx.fillStyle = c.skin; rr(-4.5, -35.5, 9.5, 9.5, 3); ctx.fill();
  ctx.fillStyle = c.hair; ctx.fillRect(-4.8, -36.2, 9.5, 3.4); ctx.fillRect(-4.8, -36, 2.6, 7);
  if (c.beard) { ctx.fillStyle = '#eee'; ctx.fillRect(-1, -29.5, 6, 4); }
  if (c.shades) { ctx.fillStyle = '#111'; ctx.fillRect(0, -32.5, 5.5, 2.4); } else { ctx.fillStyle = '#1b1320'; ctx.fillRect(2.2, -32, 1.6, 2); }
  if (c.hat) { ctx.fillStyle = c.hat; ctx.fillRect(-7.5, -36.8, 15.5, 2.2); ctx.fillRect(-4.5, -41, 9.5, 4.6); ctx.fillStyle = c.band || c.hat; ctx.fillRect(-4.5, -38.4, 9.5, 1.6); }
  limb(3.5, -24, a1, 11, 3.4, c.long ? c.shirt : c.skin);
  ctx.restore();
}

/* ---------------- The jet ski: turquoise top, white accents, dark hull ---------------- */
function jetski(x, y, tilt, spray, t, rider, riderPose) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  if (spray > 0.02) { ctx.fillStyle = '#fff'; for (let i = 0; i < 12; i++) { const k = mod(t * 2.2 + i / 12, 1), a = (1 - k) * spray; ctx.globalAlpha = a * .85; const px = -32 - k * (50 + rnd(i) * 40) * spray, py = -2 - Math.sin(k * Math.PI) * (16 + rnd(i + 4) * 22) * spray; ctx.beginPath(); ctx.arc(px, py, 2.2 + rnd(i + 2) * 2.6, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
  ctx.fillStyle = '#1c2330'; ctx.beginPath(); ctx.moveTo(-31, 3); ctx.lineTo(-33, -7); ctx.lineTo(22, -7); ctx.lineTo(38, -13); ctx.lineTo(31, 0); ctx.lineTo(20, 4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#17c5c0'; ctx.beginPath(); ctx.moveTo(-32, -7); ctx.lineTo(-29, -13); ctx.lineTo(-5, -14); ctx.lineTo(3, -22); ctx.lineTo(10, -22); ctx.lineTo(15, -14); ctx.lineTo(38, -13); ctx.lineTo(22, -7); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#0e9c9a'; ctx.beginPath(); ctx.moveTo(3, -22); ctx.lineTo(10, -22); ctx.lineTo(15, -14); ctx.lineTo(-5, -14); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.fillRect(-30, -9.5, 50, 2.2); ctx.beginPath(); ctx.moveTo(18, -13.2); ctx.lineTo(36, -12.6); ctx.lineTo(24, -8.5); ctx.fill();
  ctx.fillStyle = '#e9fbfb'; ctx.beginPath(); ctx.moveTo(8, -22); ctx.lineTo(13, -27); ctx.lineTo(15, -20); ctx.fill();
  ctx.fillStyle = '#2b3140'; rr(-27, -17, 22, 4.5, 2); ctx.fill();
  ctx.strokeStyle = '#11151d'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(6, -21); ctx.lineTo(3, -27); ctx.stroke(); ctx.fillStyle = '#11151d'; ctx.fillRect(0, -28.5, 6, 2.6);
  if (rider) person(-13, -17, rider, { pose: riderPose || 'sit' });
  ctx.restore();
}

/* ---------------- The Captain Morgan sightseeing ship ---------------- */
const TOURISTS = Array.from({ length: 16 }, (_, i) => mkPerson(i + 100));
function ship(x, y, s, t, o) {
  o = o || {}; ctx.save(); ctx.translate(x, y + (o.still ? 0 : Math.sin(t * 1.1) * 1)); ctx.scale(s, s);
  ctx.fillStyle = '#fff'; for (let i = 0; i < 9; i++) { const wx = -172 - i * 15 - mod(t * 26, 15), r = 5 - i * .42; ctx.globalAlpha = .75 - i * .08; ctx.beginPath(); ctx.ellipse(wx, 1, r * 2.3, r * .62, 0, 0, TAU); ctx.fill(); }
  ctx.globalAlpha = .8; ctx.beginPath(); ctx.ellipse(162, 1, 15, 2.6, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
  ctx.fillStyle = '#f6f4ec'; ctx.fillRect(-150, -46, 270, 24);
  for (let i = 0; i < 13; i++) { ctx.fillStyle = '#2c6f9c'; ctx.fillRect(-143 + i * 20, -41, 13, 10); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(-143 + i * 20, -41, 4, 10); }
  ctx.fillStyle = '#f6f4ec'; ctx.fillRect(66, -74, 50, 26); ctx.fillStyle = '#2c6f9c'; ctx.fillRect(84, -69, 28, 10);
  ctx.fillStyle = '#c8202a'; ctx.fillRect(38, -88, 18, 40); ctx.fillStyle = '#fff'; ctx.fillRect(38, -80, 18, 5); ctx.fillStyle = '#222'; ctx.fillRect(38, -90, 18, 3);
  ctx.fillStyle = '#c8202a'; ctx.fillRect(-148, -82, 176, 4); ctx.fillStyle = '#fff'; for (let i = 0; i < 5; i++) ctx.fillRect(-146 + i * 43, -78, 2, 29);
  for (let i = 0; i < 12; i++) person(-138 + i * 13.6, -49, TOURISTS[i], { s: .52, pose: i % 4 === 1 ? 'wave' : (i % 5 === 3 ? 'dance1' : 'stand'), ph: t * 3 + i, dir: i % 3 ? 1 : -1 });
  person(128, -22, TOURISTS[12], { s: .52, pose: 'wave', ph: t * 3 }); person(140, -22, TOURISTS[13], { s: .52 });
  ctx.fillStyle = '#e3dfd2'; ctx.fillRect(-154, -50, 280, 4);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-152, -58.5); ctx.lineTo(64, -58.5); ctx.moveTo(-152, -54.5); ctx.lineTo(64, -54.5); for (let i = 0; i <= 18; i++) { ctx.moveTo(-152 + i * 12, -59); ctx.lineTo(-152 + i * 12, -50); } ctx.moveTo(120, -30.5); ctx.lineTo(160, -30.5); ctx.stroke();
  ctx.fillStyle = '#c8202a'; ctx.beginPath(); ctx.moveTo(-170, -22); ctx.lineTo(152, -22); ctx.lineTo(180, -28); ctx.lineTo(160, 0); ctx.lineTo(-166, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.fillRect(-170, -24, 324, 3); ctx.fillStyle = '#7d1218'; ctx.fillRect(-166, -3, 326, 3);
  txt('CAPTAIN MORGAN CRUISES', -10, -11.5, '700 11.5px ' + F_U, '#fff');
  ctx.fillStyle = '#ddd'; ctx.fillRect(-167, -50, 1.5, 28); ctx.fillStyle = '#c8202a'; ctx.beginPath(); ctx.moveTo(-167, -50); ctx.lineTo(-182 + Math.sin(t * 5) * 2, -46); ctx.lineTo(-167, -42); ctx.fill();
  ctx.restore();
}

/* ---------------- Piggy bank and coins ---------------- */
function coin(x, y, r) { ctx.fillStyle = '#b8860b'; ctx.beginPath(); ctx.arc(x, y + 1, r, 0, TAU); ctx.fill(); ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff3b0'; ctx.beginPath(); ctx.arc(x - r * .25, y - r * .25, r * .45, 0, TAU); ctx.fill(); }
function piggy(x, y, s, bounce) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + bounce * .1), s * (1 - bounce * .12));
  ctx.fillStyle = '#e0668a'; ctx.fillRect(-26, 20, 10, 16); ctx.fillRect(14, 20, 10, 16);
  ctx.fillStyle = '#ff8fb0'; ctx.beginPath(); ctx.ellipse(0, 0, 44, 32, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#ffb3c9'; ctx.beginPath(); ctx.ellipse(-8, -10, 26, 14, -.2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#ff8fb0'; ctx.fillRect(-34, 22, 11, 16); ctx.fillRect(22, 22, 11, 16);
  ctx.beginPath(); ctx.moveTo(-36, -18); ctx.lineTo(-30, -40); ctx.lineTo(-18, -26); ctx.fill();
  ctx.fillStyle = '#ff6f9a'; ctx.beginPath(); ctx.ellipse(-44, 2, 10, 12, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#b83a62'; ctx.fillRect(-48, -1, 2.5, 5); ctx.fillRect(-43, -1, 2.5, 5);
  ctx.fillStyle = '#2a1020'; ctx.beginPath(); ctx.arc(-26, -8, 3, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#ff6f9a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(46, -8, 6, 1, 5.5); ctx.stroke();
  ctx.fillStyle = '#3a1226'; rr(-13, -33, 30, 6.5, 3); ctx.fill(); ctx.fillStyle = '#ffd23f'; ctx.fillRect(-10, -31, 24, 1.5);
  ctx.restore();
}
