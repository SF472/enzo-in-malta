'use strict';
/* Enzo in Malta — levels, celebrations, cut-scenes, controls and menus. */
const LEVELS = { 1: { name: 'The Broken Quay', max: 10, label: 'SAIL', ico: 'sail' }, 2: { name: 'Jet Ski Fish Run', max: 26, label: 'FISH', ico: 'fish' }, 3: { name: 'Captain Morgan Party Deck', short: 'Party Deck', max: 200, label: 'DJ SET', ico: 'disc' } };
const svg = (d, extra) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"${extra || ''}>${d}</svg>`;
const ICO = {
  sail: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.6 2.5v13.2H5.2z" fill="#fff"/><path d="M14 6.2c3.4 2.6 5 5.8 5.2 9.500H14z" fill="#ffe9b0"/><path d="M3 17.500h18l-2.600 3.800H5.600z" fill="#ffc94d"/></svg>`,
  fish: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 12c3-4.500 9-6 13.500-2.200L21 6.500v11l-5-3.300C11.500 18 5.500 16.500 2.500 12z" fill="#7fe9e0"/><circle cx="7.500" cy="11" r="1.300" fill="#123"/></svg>`,
  disc: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.500" fill="#fff"/><circle cx="12" cy="12" r="6" fill="none" stroke="#b9a7ff" stroke-width="1.500"/><circle cx="12" cy="12" r="2.200" fill="#ff8fb0"/></svg>`,
  pig: `<svg viewBox="0 0 24 20" aria-hidden="true"><ellipse cx="12" cy="11" rx="9" ry="6.500" fill="#ff8fb0"/><rect x="6" y="15" width="3" height="4" rx="1" fill="#ff8fb0"/><rect x="15" y="15" width="3" height="4" rx="1" fill="#ff8fb0"/><ellipse cx="3.600" cy="11" rx="2.400" ry="2.800" fill="#ff6f9a"/><path d="M6 6 7.500 2 10 5z" fill="#ff8fb0"/><rect x="10" y="5" width="6" height="1.600" rx=".8" fill="#7a2146"/><circle cx="7.500" cy="9.500" r="1" fill="#2a1020"/></svg>`,
  vol0: svg('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor" stroke-width="1.500"/><path d="M16 9.500l5 5M21 9.500l-5 5"/>'),
  vol1: svg('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor" stroke-width="1.500"/><path d="M15.500 9.500a3.500 3.500 0 0 1 0 5"/>'),
  vol2: svg('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor" stroke-width="1.500"/><path d="M15.500 9.500a3.500 3.500 0 0 1 0 5M17.800 7a7 7 0 0 1 0 10M20 4.800a10 10 0 0 1 0 14.400" stroke-width="1.900"/>'),
  restart: svg('<path d="M19.500 12a7.500 7.500 0 1 1-2.400-5.500"/><path d="M19.800 3.800v4.400h-4.400"/>'),
  fs: svg('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'),
  fsExit: svg('<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>'),
  left: svg('<path d="M15 5l-7 7 7 7"/>', ' stroke-width="3"'), right: svg('<path d="M9 5l7 7-7 7"/>', ' stroke-width="3"'),
  slow: svg('<path d="M12 6l-6 6 6 6M19 6l-6 6 6 6"/>'), gas: svg('<path d="M5 6l6 6-6 6M12 6l6 6-6 6"/>'),
  up: svg('<path d="M12 20V5M5.500 11.500 12 5l6.500 6.500"/>', ' stroke-width="3"'),
  rope: svg('<path d="M3 12h3.500c2.500 0 3.500-3 5.500-3s3 3 5.500 3 2.500-3 0-3-3.500 6-5.500 6-3-3-5.500-3"/><path d="M17.500 12H21"/>', ' stroke-width="2"')
};
const STORY = 'Enzo came to Malta for a holiday. By sunset, he had a sail to find and a boat to catch.';
const FS_HELP = 'Open in Safari → Share → Add to Home Screen → Open as Web App, if offered. Launch from the icon.';
const INFO = {
  '1': ['Cross the broken harbour quay at sunset and bring back the cream sail. Jump the gap, ride the wooden pontoon over the water, then jump ashore.', 'iPhone: hold ◀ ▶ to walk, tap Jump, tap Rope on the pontoon. Mac: Left/Right or A/D to walk, Space to jump, M for the rope.'],
  '2': ['Ride the turquoise jet ski across the harbour. Catch up to 26 jumping fish, then cross the finish flag.', 'iPhone: hold Gas or Slow, tap Jump. Mac: Right to accelerate, Left to slow down, Space to jump.'],
  '3': ['Come aboard the Captain Morgan party cruise. Walk past the bar and the dancers to the DJ booth, then play the set.', 'iPhone: hold ◀ ▶ to walk, tap Play CDJs, then tap either deck on the green marker. Mac: Left/Right or A/D, M or Space to start, Space to tap the beat.'],
  'dj': ['Start right at the decks. Tap when the green marker crosses the white line. 20 hits makes 200 points.', 'iPhone: tap either CDJ. Mac: press Space or click a deck.']
};
app.insertAdjacentHTML('beforeend', `
<div id="hud" hidden>
  <div id="score" class="glass">
    <span class="ico" id="scoreIco"></span>
    <span class="col"><span class="lvl" id="scoreLvl"></span><span class="line"><span class="lab" id="scoreLab">SAIL</span><span class="val" id="scoreVal">0</span><span class="max" id="scoreMax">/ 10</span></span></span>
  </div>
  <div id="hint" class="glass" role="status" hidden></div>
  <div class="hudR">
    <div id="bank" class="glass" title="Piggy bank total">${ICO.pig}<span class="lab">BANK</span><span class="val" id="bankVal">0</span></div>
    <button id="btnRestart" class="glass round" type="button" aria-label="Restart level" title="Restart level">${ICO.restart}</button>
    <button id="btnFs" class="glass round" type="button" aria-label="Full screen" title="Full screen">${ICO.fs}</button>
    <button id="btnVol" class="glass round" type="button" aria-label="Sound: normal" title="Sound"></button>
    <button id="btnPause" class="glass round letter" type="button" aria-label="Pause" title="Pause (P)">P</button>
    <button id="btnExit" class="glass round letter" type="button" aria-label="Exit to title" title="Exit to title (X)">X</button>
  </div>
</div>
<div id="pads" hidden>
  <div class="padL"><button class="pad glass" type="button" data-k="left" id="padA" aria-label="Move left"></button><button class="pad glass" type="button" data-k="right" id="padB" aria-label="Move right"></button></div>
  <div class="padR"><button class="pad glass teal" type="button" data-k="rope" id="padRope" aria-label="Rope">${ICO.rope}<span><b class="k">M · </b>ROPE</span></button><button class="pad glass amber" type="button" data-k="jump" id="padJump" aria-label="Jump">${ICO.up}<span>JUMP</span></button></div>
</div>
<button id="btnAct" type="button" hidden>Board</button>
<div id="toast" role="status" hidden></div>
<section id="menu">
  <div class="mLeft">
    <h1>Enzo <span>in Malta</span></h1>
    <p class="story">${STORY}</p>
    <div id="profile">
      <div class="pView">
        <p class="pLab">Your avatar</p>
        <p class="pName" id="pName"></p>
        <p class="pBank" id="pBank" hidden></p>
        <div class="pRow"><button id="btnPlay" type="button" class="glassBtn primary">Play</button><button id="btnRename" type="button" class="glassBtn">Change avatar name</button></div>
      </div>
      <form class="pEdit" id="pEdit" hidden novalidate>
        <label class="pLab" for="pInput">Avatar name</label>
        <input id="pInput" type="text" maxlength="20" autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="done">
        <p class="pErr" id="pErr" role="alert" hidden>Enter a name to save.</p>
        <div class="pRow"><button id="btnSaveName" type="submit" class="glassBtn primary">Save</button><button id="btnCancelName" type="button" class="glassBtn">Cancel</button></div>
      </form>
      <p class="pNote">Saved on this device. Clearing browser data can erase your coins.</p>
    </div>
    <button id="btnA2hs" class="linkBtn" type="button" hidden>Add to Home Screen</button>
  </div>
  <div class="mRight">
    <h2>Practice</h2>
    <p class="pracNote">Try any level. Practice coins are not added to your piggy bank.</p>
    <div class="opts" role="radiogroup" aria-label="Practice level">
      <button type="button" role="radio" class="opt" data-c="1" aria-checked="true">Level 1 — The Broken Quay</button>
      <button type="button" role="radio" class="opt" data-c="2" aria-checked="false">Level 2 — Jet Ski Fish Run</button>
      <button type="button" role="radio" class="opt" data-c="3" aria-checked="false">Level 3 — Captain Morgan Party Deck</button>
      <button type="button" role="radio" class="opt" data-c="dj" aria-checked="false">DJ Booth Shortcut</button>
    </div>
    <div class="info"><p id="infoA"></p><p id="infoB" class="ctl"></p><button id="btnPractice" type="button" class="glassBtn">Practice this level</button></div>
  </div>
</section>
<section id="a2hs" role="dialog" aria-modal="true" aria-labelledby="a2Title" data-view="ask" hidden>
  <div class="card">
    <div class="vAsk">
      <h2 id="a2Title">Add Enzo in Malta to your Home Screen?</h2>
      <p>Launch the game from its own icon and play in landscape.</p>
      <div class="row"><button id="a2Add" type="button" class="primary">Add to Home Screen</button><button id="a2Play" type="button">Play now</button></div>
    </div>
    <div class="vSteps">
      <h2 id="a2StepsTitle">Add to Home Screen</h2>
      <p id="a2Warn" class="warn" hidden></p>
      <div class="how"><svg id="a2Share" viewBox="0 0 24 24" width="40" height="40" aria-label="Safari Share icon" role="img"><path d="M12 15V3.5M7.5 7.5 12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 10H6.5A1.5 1.5 0 0 0 5 11.500V19.500A1.5 1.5 0 0 0 6.500 21h11a1.500 1.500 0 0 0 1.500-1.500V11.500A1.500 1.500 0 0 0 17.500 10H16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><ol id="a2List"></ol></div>
      <a id="a2Safari" class="bigBtn" href="x-safari-https://sf472.github.io/enzo-in-malta/" hidden>Open in Safari</a>
      <p id="a2Note" class="note" hidden></p>
      <p id="a2Msg" class="msg" role="status" hidden></p>
      <div class="row"><button id="a2Copy" type="button" hidden>Copy game link</button><button id="a2Done" type="button">Play now</button></div>
    </div>
  </div>
</section>
<section id="pause" role="dialog" aria-modal="true" aria-labelledby="pauseTitle" data-view="pause" hidden>
  <div class="card glass" tabindex="-1">
    <div class="vPause"><h2 id="pauseTitle">Paused</h2><div class="row"><button id="btnResume" type="button" class="glassBtn primary">Resume</button><button id="btnPauseExit" type="button" class="glassBtn">Exit to title</button></div><p class="k kHint">P · Resume &nbsp;&nbsp; X · Exit to title</p></div>
    <div class="vExit"><h2 id="exitTitle">Exit to title?</h2><p>Your avatar and banked coins are kept.</p><div class="row"><button id="btnKeep" type="button" class="glassBtn primary">Keep playing</button><button id="btnExitYes" type="button" class="glassBtn">Exit</button></div></div>
  </div>
</section>
<section id="done" hidden>
  <h1>GAME COMPLETE!</h1>
  <p>Enzo found the sail, caught the boat and played the set.</p>
  <p class="final"><span id="finalLab">Enzo’s piggy bank:</span> <b id="finalBank">0</b> coins</p>
  <p id="finalNote" hidden></p>
  <div class="row"><button id="btnAgain" type="button">Play Again</button><button id="btnChoose" type="button">Choose Level</button></div>
</section>`);
const hud = $('#hud'), pads = $('#pads'), btnAct = $('#btnAct'), menuEl = $('#menu'), doneEl = $('#done'), toastEl = $('#toast');

/* ---------------- State ---------------- */
let scene = 'menu', T = 0, bank = 0, score = 0, awarded = {}, choice = '1', runId = 0;
let g1 = null, g2 = null, g3 = null, dj = null, cel = null, cut = null, caption = null, lvl = 1;
const keys = { left: 0, right: 0, jump: 0, rope: 0 };

/* ---------------- Layout ---------------- */
function resize() {
  const r = app.getBoundingClientRect(), w = Math.max(1, r.width), h = Math.max(1, r.height);
  DPR = Math.min(window.devicePixelRatio || 1, 2.5);
  cv.width = Math.round(w * DPR); cv.height = Math.round(h * DPR);
  SC = Math.min(w / 560, h / VH); VW = w / SC;
  // the playfield sits at the bottom; any spare height becomes extra sky above it (portrait keeps a strip below for the thumb buttons)
  OY = Math.max(0, h - VH * SC - (h > w ? 104 : 0)); TOP = OY / SC;
  const cs = getComputedStyle($('#sa')); SAFE = { l: parseFloat(cs.paddingLeft) || 0, r: parseFloat(cs.paddingRight) || 0, b: parseFloat(cs.paddingBottom) || 0, t: parseFloat(cs.paddingTop) || 0 };
  app.classList.toggle('portrait', h > w);
}
addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 60));
if (window.ResizeObserver) new ResizeObserver(resize).observe(app);
const toV = ev => { const r = cv.getBoundingClientRect(); return { x: (ev.clientX - r.left) / SC, y: (ev.clientY - r.top - OY) / SC }; };

/* ---------------- HUD helpers ---------------- */
function pulse(el) { el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse'); }
function setScoreHud(n) { const L = LEVELS[n]; lvl = n; $('#scoreIco').innerHTML = ICO[L.ico]; $('#scoreLvl').textContent = `LEVEL ${n} · ${(L.short || L.name).toUpperCase()}`; $('#scoreLab').textContent = L.label; $('#scoreMax').textContent = '/ ' + L.max; $('#scoreVal').textContent = score; }
function addScore(n, x, y) { score += n; $('#scoreVal').textContent = score; pulse($('#score')); burst(x, y, 12); floatText(x, y - 14, '+' + n); sfx.point(); }
function setBankHud(v) { $('#bankVal').textContent = v; }
let toastT = 0, hintNow = '';
function toast(msg, ms) { toastEl.textContent = msg; toastEl.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => toastEl.hidden = true, ms || 2600); }
function say(s, d) { caption = { s, t: d || 4 }; }
const KB = () => app.classList.contains('kbd');
function showAct(label) { btnAct.dataset.s = scene; if (label) { if (btnAct.hidden || btnAct.dataset.label !== label) { btnAct.dataset.label = label; btnAct.innerHTML = '<b class="k">M · </b>' + label; btnAct.setAttribute('aria-label', label); btnAct.hidden = false; } } else if (!btnAct.hidden) btnAct.hidden = true; }
function clearInputs() { for (const k in keys) keys[k] = 0; document.querySelectorAll('.pad.on').forEach(b => b.classList.remove('on')); }
function setScene(s) {
  scene = s; clearInputs();
  const play = s === 'l1' || s === 'l2' || s === 'l3' || s === 'dj';
  hud.hidden = s === 'menu' || s === 'complete'; hud.dataset.mode = play ? 'play' : 'cut';
  pads.hidden = !(s === 'l1' || s === 'l2' || s === 'l3'); pads.dataset.s = s;
  const l2 = s === 'l2', pa = $('#padA'), pb = $('#padB'); hud.dataset.s = s;
  pa.innerHTML = l2 ? ICO.slow + '<span>SLOW</span>' : ICO.left; pb.innerHTML = l2 ? ICO.gas + '<span>GAS</span>' : ICO.right;
  pa.setAttribute('aria-label', l2 ? 'Slow' : 'Move left'); pb.setAttribute('aria-label', l2 ? 'Gas' : 'Move right');
  $('#padRope').hidden = s !== 'l1'; $('#padJump').hidden = s === 'l3';
  btnAct.hidden = true; menuEl.hidden = s !== 'menu'; doneEl.hidden = s !== 'complete'; if (s !== 'menu') $('#a2hs').hidden = true;
}

/* ---------------- Level 1: The Broken Quay ---------------- */
const QUAYS = [{ x: -300, w: 820, y: 250 }, { x: 600, w: 300, y: 250 }, { x: 1500, w: 460, y: 250 }];
const P_START = 905, P_END = 1388, SAIL_X = 1800, WL = 284;
function freshL1() { return { e: { x: 60, y: 250, vx: 0, vy: 0, on: true, gr: QUAYS[0], dir: 1, coy: 0, buf: 0, ph: 0, cp: 60, dead: 0, pose: null }, p: { x: P_START, w: 110, y: 266, tied: true, vx: 0, away: 0 }, cam: 0, sail: false, won: 0 }; }
function startL1() { score = 0; cut = null; g1 = freshL1(); setScoreHud(1); setScene('l1'); startMusic('harbour'); say('Find the fisherman’s missing sail on the far quay', 3.2); }
function resetPontoon() { const p = g1.p; p.x = P_START; p.tied = true; p.vx = 0; p.away = 0; }
function ropeAction() {
  const e = g1.e, p = g1.p;
  if (e.gr !== p) { toast('Step onto the wooden pontoon first.'); return; }
  if (p.tied) { p.tied = false; p.vx = 55; sfx.rope();  }
  else if (p.x >= P_END - 70) { p.tied = true; p.vx = 0; sfx.rope();  }
  else if (p.x <= P_START + 30) { p.tied = true; p.vx = 0; p.x = P_START; sfx.rope(); }
  else toast('Wait until the pontoon is near a mooring post.');
}
function updateL1(dt) {
  const e = g1.e, p = g1.p;
  if (g1.won > 0) { g1.won -= dt; e.ph += dt * 10; if (g1.won <= 0) celebrate(1, score, startHandoff); camL1(dt); return; }
  if (e.dead > 0) { e.dead -= dt; if (e.dead <= 0) { e.x = e.cp; e.y = 250; e.vx = e.vy = 0; e.dead = 0; if (e.cp < 1500) resetPontoon(); } return; }
  const mv = (keys.right ? 1 : 0) - (keys.left ? 1 : 0); e.vx = mv * 150; if (mv) { e.dir = mv; e.ph += dt * 13; }
  if (!p.tied) { const ox = p.x; p.x += p.vx * dt; if (p.x >= P_END) { p.x = P_END; p.vx = -18; } else if (p.vx < 0 && p.x < P_END - 60) p.vx = 55; if (e.on && e.gr === p) e.x += p.x - ox; }
  e.buf -= dt; e.coy -= dt; if (e.on) e.coy = .11;
  if (e.buf > 0 && e.coy > 0) { e.vy = -470; e.on = false; e.coy = 0; e.buf = 0; sfx.jump(); }
  e.vy = Math.min(e.vy + 1400 * dt, 720);
  const oy = e.y; e.x = clamp(e.x + e.vx * dt, 20, 1950); e.y += e.vy * dt;
  e.on = false; e.gr = null;
  for (const s of [QUAYS[0], QUAYS[1], QUAYS[2], p]) if (e.x >= s.x - 4 && e.x <= s.x + s.w + 4 && e.vy >= 0 && oy <= s.y + .5 && e.y >= s.y) { e.y = s.y; e.vy = 0; e.on = true; e.gr = s; }
  for (const q of QUAYS) if (e.y > q.y + 2 && e.x > q.x - 6 && e.x < q.x + q.w + 6) e.x = e.x < q.x + q.w / 2 ? q.x - 6 : q.x + q.w + 6;
  if (e.on) { if (e.gr === QUAYS[1] && e.x > 625) e.cp = Math.max(e.cp, 640); if (e.gr === QUAYS[2]) e.cp = 1530; }
  if (!p.tied && e.on && e.gr !== p && e.cp < 1500) { p.away += dt; if (p.away > 2.5) { resetPontoon(); toast('The pontoon was pulled back to its mooring.'); } } else if (e.gr === p) p.away = 0;
  if (e.y > 294) { splash(L1X(e.x), L1Y(281), 18); sfx.fail(); e.dead = .75; }
  if (!g1.sail && e.on && Math.abs(e.x - SAIL_X) < 18) { g1.sail = true; g1.won = 1.1; addScore(10, L1X(e.x), L1Y(e.y) - 84); }
  camL1(dt);
}
function l1Hint() {
  const e = g1.e, p = g1.p; if (g1.sail || e.dead > 0) return '';
  if (e.cp === 1530) return 'Collect the sail';
  if (e.gr === p) return p.tied ? (p.x < 1100 ? (KB() ? 'Press M to cast off' : 'Tap Rope to cast off') : 'Jump onto the far quay') : (p.x >= P_END - 70 ? (KB() ? 'Press M to tie up, or jump ashore' : 'Tap Rope to tie up, or jump ashore') : 'Ride the current');
  return e.x < 600 ? 'Jump across the gap' : 'Step onto the wooden pontoon';
}

/* ---------------- Cut-scene: the jet-ski handoff ---------------- */
function startHandoff() { const park = 2008; cut = { k: 'handoff', ph: 'arrive', t: 0, sx: park + VW, spray: 1, dx: park - 13, dy: WL - 19, dpose: 'stand', ddir: -1, park }; g1.won = 0; g1.e.pose = null; g1.e.vx = 0; setScene('handoff'); startMusic('harbour'); say('A jet ski pulls in beside the quay…', 3.4); }
function updateHandoff(dt) {
  const c = cut, e = g1.e; c.t += dt; camL1(dt * .5, 1960 - VW / Z1 * .5);
  const walkTo = (x, sp) => { if (Math.abs(e.x - x) > 2) { e.dir = x > e.x ? 1 : -1; e.x += e.dir * Math.min(sp * dt, Math.abs(x - e.x)); e.ph += dt * 13; e.pose = 'walk'; return false; } e.pose = null; e.vx = 0; return true; };
  if (c.ph === 'arrive') { walkTo(1850, 110); e.dir = 1; const k = easeOut(c.t / 3.2); c.sx = lerp(c.park + VW * .55 + 80, c.park, k); c.spray = 1 - k; if (c.t >= 3.2) { c.ph = 'settle'; c.t = 0; c.spray = 0; } }
  else if (c.ph === 'settle') { if (c.t > .5) { c.ph = 'off'; c.t = 0; say('The driver parks, steps off and comes ashore.', 3); } }
  else if (c.ph === 'off') { const k = clamp(c.t / .7, 0, 1); c.dx = lerp(c.park - 13, 1938, k); c.dy = lerp(WL - 19, 250, k) - Math.sin(k * Math.PI) * 20; c.dpose = 'jump'; if (k >= 1) { c.ph = 'walk'; c.t = 0; } }
  else if (c.ph === 'walk') { c.dpose = 'walk'; c.dx -= 70 * dt; if (c.dx <= 1893) { c.dx = 1893; c.ph = 'wait'; c.dpose = 'wave'; say(KB() ? 'The seat is free. Press M to board!' : 'The seat is free. Tap Board!', 60); } }
  else if (c.ph === 'wait') showAct('Board');
  else if (c.ph === 'board') { c.ddir = 1; if (walkTo(1946, 150)) { c.ph = 'hop'; c.t = 0; sfx.jump(); } }
  else if (c.ph === 'hop') { const k = clamp(c.t / .55, 0, 1); e.x = lerp(1946, c.park - 13, k); e.y = lerp(250, WL - 12, k) - Math.sin(k * Math.PI) * 26; e.pose = 'jump'; if (k >= 1) { c.ph = 'seated'; c.t = 0; splash(L1X(c.sx), L1Y(WL + 2), 8); } }
  else if (c.ph === 'seated') { if (c.t > .8) startL2(); }
}
function boardNow() { if (cut && cut.k === 'handoff' && cut.ph === 'wait') { cut.ph = 'board'; cut.t = 0; showAct(null); caption = null; } }

/* ---------------- Level 2: Jet Ski Fish Run ---------------- */
const W2 = 270, L2_FIN = 760 + 26 * 235 + 300;
function startL2() {
  score = 0; cut = null; setScoreHud(2);
  g2 = { x: 0, y: 0, vy: 0, sp: 175, buf: 0, done: false, fish: Array.from({ length: 26 }, (_, i) => ({ x: 760 + i * 235, h: [36, 38, 84, 40, 98, 36, 72, 96][i % 8], w: 2.4 + rnd(i) * 1.2, ph: rnd(i + 40) * TAU, got: false, kind: i % 3 })) };
  setScene('l2'); startMusic('jetski'); say('Catch the jumping fish, then cross the finish flag.', 4.5);
}
const fishS = f => Math.sin(T * f.w + f.ph);
function updateL2(dt) {
  const g = g2; if (g.done) return;
  const target = keys.right ? 330 : keys.left ? 85 : 175; g.sp += (target - g.sp) * Math.min(1, dt * 2.4); g.x += g.sp * dt;
  g.buf -= dt; if (g.buf > 0 && g.y >= 0) { g.vy = -400; g.y = -0.01; g.buf = 0; sfx.jump(); }
  if (g.y < 0) { g.vy += 950 * dt; g.y += g.vy * dt; if (g.y >= 0) { g.y = 0; g.vy = 0; splash(VW * .28, W2 + 2, 10); sfx.splash(); } }
  for (const f of g.fish) { if (f.got) continue; const s = fishS(f); if (s < .06 || Math.abs(f.x - g.x) > 44) continue; const fy = W2 + 6 - s * f.h, top = W2 + g.y - 50;
    if (fy > top && fy < W2 + g.y + 6) { f.got = true; addScore(1, VW * .28 - 8, W2 + g.y - 40); } }
  if (g.x >= L2_FIN) { g.done = true; celebrate(2, score, startBoardShip); }
}
function drawL2() {
  if (paintedL2()) return drawL2Painted();
  const g = g2, t = T, sx = VW * .28, cam = g.x - sx;
  drawSky(1, 192, t); drawBirds(t); drawSkyline(cam, .06, 182, '#3a2760'); drawTown(cam, .18, 195, 1); drawWater(193, VH, 1, t, cam);
  const shx = sx + (L2_FIN + 430 - g.x) * .8; if (shx < VW + 320 && shx > -320) ship(shx, 240, 1, t);
  for (let i = 0; i < 9; i++) { const lx = i * 860 + 420 - cam * .5; if (lx > -60 && lx < VW + 60) luzzu(lx, 236, .8, t, { sail: 1, c1: ['#1f6fc2', '#2f9d57', '#d6312b'][i % 3] }); }
  for (let b = Math.floor(cam / 450) * 450; b < cam + VW + 50; b += 450) { const bx = b - cam + 200; ctx.fillStyle = '#e23c3c'; ctx.beginPath(); ctx.arc(bx, W2 - 6 + Math.sin(t * 2 + b) * 1.5, 6, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(bx - 6, W2 - 8, 12, 2.5); }
  const fxp = L2_FIN - cam; if (fxp < VW + 60) { ctx.fillStyle = '#e23c3c'; ctx.beginPath(); ctx.arc(fxp, W2 - 2, 9, 0, TAU); ctx.fill(); ctx.fillStyle = '#f4f1e6'; ctx.fillRect(fxp - 1.5, W2 - 96, 3, 92);
    for (let r = 0; r < 4; r++) for (let q = 0; q < 6; q++) { ctx.fillStyle = (r + q) % 2 ? '#111' : '#fff'; ctx.fillRect(fxp + 2 + q * 7, W2 - 96 + r * 7 + Math.sin(t * 6 + q * .7) * 1.6, 7, 7); }
    txt('FINISH', fxp + 22, W2 - 106, '11px ' + F_D, '#ffd23f', 'center', ['#1b1030', 3]); }
  for (const f of g.fish) { const x = f.x - cam; if (f.got || x < -30 || x > VW + 30) continue; const a = T * f.w + f.ph, s = Math.sin(a);
    if (Math.abs(s) < .16) { ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x, W2 + 3, 9, 2.5, 0, 0, TAU); ctx.stroke(); }
    if (s <= 0) continue; ctx.save(); ctx.translate(x, W2 + 6 - s * f.h); ctx.rotate(-Math.cos(a) * 1.1 - .2);
    ctx.fillStyle = ['#ffb347', '#bfe6ff', '#ff8fb0'][f.kind]; ctx.beginPath(); ctx.ellipse(0, 0, 9, 4.6, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-15, -5); ctx.lineTo(-15, 5); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-5, -4.4, 9, 2); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(5, -1, 1.8, 0, TAU); ctx.fill(); ctx.fillStyle = '#111'; ctx.fillRect(5, -1.6, 1.2, 1.2); ctx.restore(); }
  const onW = g.y >= 0, k = g.sp / 330;
  if (onW) { ctx.fillStyle = '#fff'; for (let i = 0; i < 14; i++) { ctx.globalAlpha = (.75 - i * .05) * (.4 + k * .6); ctx.beginPath(); ctx.ellipse(sx - 36 - i * 15 - mod(t * g.sp * .5, 15), W2 + 3 + (i % 2), 9 - i * .4, 2.6, 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
  const skY = W2 + 2 + g.y + (onW ? Math.sin(t * 9) * 1 : 0), skT = onW ? -.03 - k * .05 : clamp(g.vy / 900, -.4, .4), skS = onW ? .35 + k * .65 : 0;
  if (IMG.ski && IMG.enzo) skiArt(sx, skY + 4, 1, skT, .6, 'enzo', t, skS); else jetski(sx, skY, skT, skS, t, ENZO);
  ctx.fillStyle = 'rgba(17,63,99,.5)'; ctx.fillRect(0, W2 + 4, VW, 8); ctx.fillStyle = 'rgba(255,255,255,.4)'; for (let i = 0; i < 16; i++) ctx.fillRect(mod(i * 70 - g.x * 1.1, VW + 40) - 20, W2 + 5 + (i % 3) * 14, 22, 1.5);
}

/* ---------------- Cut-scene: boarding the ship ---------------- */
function startBoardShip() { cut = { k: 'board', t: 0, music: false }; setScene('board'); startMusic('jetski'); say('Enzo rides alongside the Captain Morgan…', 3); }
function updateBoard(dt) { const c = cut; c.t += dt; if (c.t > 3.3 && !c.said) { c.said = 1; say('…parks the jet ski and steps aboard.', 3); sfx.jump(); } if (c.t >= 5.0 && !c.music) { c.music = true; startMusic('techno'); } if (c.t >= 6.5) startL3(); }
function drawBoard() {
  if (paintedL2() && IMG.ferryL) return drawBoardPainted();
  const c = cut, t = T, wl = 300, shx = VW / 2 + 60, lx = shx - 224, park = lx - 30;
  drawSky(2, 200, t); drawSkyline(c.t * 6, 1, 198, '#0a0e26'); harbourLights(c.t * 6, 196); drawWater(198, VH, 2, t, c.t * 20);
  ship(shx, wl, 2, t, { still: 1 });
  ctx.strokeStyle = '#f4f1e6'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(lx - 7, wl - 50); ctx.lineTo(lx - 7, wl + 4); ctx.moveTo(lx + 7, wl - 50); ctx.lineTo(lx + 7, wl + 4); for (let y = wl - 44; y < wl + 4; y += 8) { ctx.moveTo(lx - 7, y); ctx.lineTo(lx + 7, y); } ctx.stroke();
  const k = easeOut(c.t / 3), skx = lerp(-70, park, k), riding = c.t < 3.3;
  let ex, ey, pose = 'stand', dir = 1;
  if (c.t < 3.8) { const h = clamp((c.t - 3.3) / .5, 0, 1); ex = lerp(park - 13, lx, h); ey = lerp(wl + 14 - 5, wl - 6, h) - Math.sin(h * Math.PI) * 18; pose = 'jump'; }
  else if (c.t < 5) { const h = (c.t - 3.8) / 1.2; ex = lx; ey = lerp(wl - 6, wl - 44, h); pose = 'climb'; }
  else { const h = clamp((c.t - 5) / 1, 0, 1); ex = lerp(lx, lx + 46, h); ey = wl - 44; pose = h < 1 ? 'walk' : 'wave'; }
  if (!riding && c.t >= 3.8) person(ex, ey, ENZO, { pose, ph: t * (pose === 'wave' ? 3 : 11), dir });
  jetski(skx, wl + 14 + Math.sin(t * 3) * 1.2, -(1 - k) * .08, 1 - k, t, riding ? ENZO : null);
  if (!riding && c.t < 3.8) person(ex, ey, ENZO, { pose });
  ctx.fillStyle = 'rgba(7,22,44,.55)'; ctx.fillRect(0, wl + 18, VW, VH - wl - 18);
  if (c.t > 5.9) { ctx.fillStyle = `rgba(5,7,26,${clamp((c.t - 5.9) / .6, 0, 1)})`; ctx.fillRect(0, -TOP - 1, VW, VH + TOP + 1); }
}
function harbourLights(off, y) { for (let i = 0; i < 60; i++) { const x = mod(rnd(i) * 1600 - off, VW + 20) - 10; ctx.fillStyle = rnd(i + 5) > .5 ? '#ffd97a' : '#ffb25a'; ctx.fillRect(x, y - 3 - rnd(i + 3) * 16, 2, 2); ctx.fillStyle = 'rgba(255,217,122,.22)'; ctx.fillRect(x, y + 3, 2, 10 + rnd(i + 8) * 14); } }

/* ---------------- Level 3: Captain Morgan Party Deck ---------------- */
const DANCERS = Array.from({ length: 17 }, (_, i) => ({ x: 610 + i * 27 + rnd(i + 30) * 14, y: 296 + rnd(i + 50) * 12, c: mkPerson(i + 200), st: 'dance' + (i % 4), off: (i % 2) * .5, dir: i % 3 ? 1 : -1 })).sort((a, b) => a.y - b.y);
const BARMAN = { skin: '#d9a074', shirt: '#fff', pants: '#111', hair: '#111', shoe: '#111', long: 1 };
function startL3() { score = 0; cut = null; dj = null; setScoreHud(3); g3 = { e: { x: 70, y: 0, vy: 0, dir: 1, ph: 0, mv: 0 }, cam: 0 }; setScene('l3'); startMusic('techno'); say('Welcome aboard! Walk past the bar and the dancers to the DJ booth.', 4.5); }
const atBooth = () => scene === 'l3' && g3.e.x > 1125;
function updateL3(dt) {
  const e = g3.e, mv = (keys.right ? 1 : 0) - (keys.left ? 1 : 0); e.mv = mv; if (mv) { e.dir = mv; e.ph += dt * 13; }
  e.x = clamp(e.x + mv * 145 * dt, 30, 1165);
  if (e.y < 0 || e.vy < 0) { e.vy += 1200 * dt; e.y = Math.min(0, e.y + e.vy * dt); if (e.y >= 0) e.vy = 0; }
  g3.cam = lerp(g3.cam, clamp(e.x - VW * .42, 0, 1400 - VW), Math.min(1, dt * 6));
  showAct(atBooth() ? 'Play CDJs' : null);
}
function drawDeck(cam, yo, enzo) {
  if (paintedL3() && !yo) return drawDeckPainted(cam, enzo);
  const t = T, bp = beatPhase(), bph = bp * Math.PI, kickP = 1 - mod(bp, 1);
  ctx.save(); ctx.translate(0, yo);
  drawSky(2, 180, t); drawSkyline(cam * .05 + 300, 1, 178, '#0a0e26'); harbourLights(cam * .05, 176); drawWater(178, 262, 2, t, cam * .1);
  ctx.translate(-cam, 0);
  ctx.fillStyle = '#6e4226'; ctx.fillRect(-60, 250, 1520, 220); ctx.fillStyle = '#8a5632'; ctx.fillRect(-60, 250, 1520, 4);
  ctx.fillStyle = 'rgba(0,0,0,.2)'; for (let y = 268; y < 380; y += 18) ctx.fillRect(-60, y, 1520, 1.5);
  ctx.fillStyle = '#f4f1e6'; ctx.fillRect(-60, 212, 1520, 3); ctx.fillRect(-60, 230, 1520, 2); for (let x = -40; x < 1460; x += 40) ctx.fillRect(x, 212, 3, 38);
  ctx.fillStyle = '#c8202a'; ctx.fillRect(-60, 244, 1520, 6);
  for (let x = -60; x < 1460; x += 28) { ctx.fillStyle = (x / 28) % 2 ? '#c8202a' : '#f4f1e6'; ctx.fillRect(x, -TOP - 120, 28, TOP + 136); } ctx.fillStyle = '#7d1218'; ctx.fillRect(-60, 16, 1520, 3);
  for (let x = 20; x < 1460; x += 150) { ctx.fillStyle = '#f4f1e6'; ctx.fillRect(x, 16, 4, 234); }
  for (let i = 0; i < 70; i++) { const x = i * 21.4 + 24, seg = mod(x - 20, 150) / 150, y = 26 + Math.sin(seg * Math.PI) * 16; ctx.fillStyle = ['#ffd23f', '#ff5d8f', '#3ec6ff', '#3ddc97'][(i + Math.floor(bp)) % 4]; ctx.globalAlpha = .55 + .45 * kickP; ctx.beginPath(); ctx.arc(x, y, 3, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
  // the bar
  ctx.fillStyle = '#3a2416'; ctx.fillRect(268, 168, 196, 84); ctx.fillStyle = '#5a3a22'; ctx.fillRect(272, 198, 188, 3); ctx.fillRect(272, 226, 188, 3);
  for (let i = 0; i < 14; i++) for (let r = 0; r < 2; r++) { const bx = 278 + i * 13, by = 198 + r * 28, col = ['#3ddc97', '#ffd23f', '#ff5d8f', '#3ec6ff', '#ff8a3c', '#e8e8e8'][(i * 5 + r * 3) % 6]; ctx.fillStyle = col; ctx.fillRect(bx, by - 13, 6, 13); ctx.fillRect(bx + 1.8, by - 19, 2.4, 6); }
  txt('BAR', 366, 181, '15px ' + F_D, '#ff5d8f', 'center', ['rgba(255,93,143,.35)', 5]);
  person(366, 290, BARMAN, { pose: 'dance3', ph: bph });
  person(420, 290, mkPerson(301), { pose: 'stand', dir: -1 });
  ctx.fillStyle = '#a8672f'; ctx.fillRect(256, 264, 222, 38); ctx.fillStyle = '#e0a55c'; ctx.fillRect(250, 259, 234, 6); ctx.fillStyle = 'rgba(0,0,0,.2)'; for (let x = 270; x < 470; x += 26) ctx.fillRect(x, 268, 2, 34);
  ctx.fillStyle = '#ffd23f'; ctx.fillRect(300, 250, 5, 9); ctx.fillStyle = '#ff5d8f'; ctx.fillRect(440, 251, 5, 8);
  person(236, 300, mkPerson(302), { pose: 'dance1', ph: bph }); person(498, 302, mkPerson(303), { pose: 'wave', ph: t * 3, dir: -1 });
  // speakers
  for (const sx of [548, 1090, 1336]) { ctx.fillStyle = '#15171f'; rr(sx, 232, 38, 70, 4); ctx.fill(); for (const [cy, r] of [[250, 8], [280, 13]]) { ctx.fillStyle = '#2c303d'; ctx.beginPath(); ctx.arc(sx + 19, cy, r + kickP * 2.2, 0, TAU); ctx.fill(); ctx.fillStyle = '#0c0d12'; ctx.beginPath(); ctx.arc(sx + 19, cy, r * .45, 0, TAU); ctx.fill(); } }
  // dancers
  for (const d of DANCERS) person(d.x, d.y, d.c, { pose: d.st, ph: (bp + d.off) * Math.PI, dir: d.dir });
  // DJ booth
  ctx.globalAlpha = .16; for (let i = 0; i < 3; i++) { ctx.fillStyle = ['#ff5d8f', '#3ec6ff', '#ffd23f'][i]; const a = Math.sin(bp * .5 + i * 2) * 60; ctx.beginPath(); ctx.moveTo(1200 + i * 50, 18); ctx.lineTo(1160 + i * 50 + a, 300); ctx.lineTo(1230 + i * 50 + a, 300); ctx.fill(); } ctx.globalAlpha = 1;
  txt('DJ', 1252, 190, '22px ' + F_D, '#3ec6ff', 'center', ['rgba(62,198,255,.35)', 6]);
  ctx.fillStyle = '#1a1c28'; ctx.fillRect(1182, 262, 146, 40); ctx.fillStyle = `hsl(${mod(bp * 45, 360)},90%,60%)`; ctx.fillRect(1182, 296, 146, 3); ctx.fillRect(1182, 262, 146, 2);
  ctx.fillStyle = '#2c303d'; ctx.fillRect(1190, 252, 44, 10); ctx.fillRect(1276, 252, 44, 10); ctx.fillStyle = '#444a5c'; ctx.fillRect(1240, 254, 30, 8);
  ctx.fillStyle = '#17c5c0'; ctx.fillRect(1196, 254, 14, 3); ctx.fillRect(1282, 254, 14, 3);
  if (enzo) { const e = g3.e; if (!dj && scene === 'l3') star(1252, 150 + Math.sin(t * 4) * 5, 8, t * 2, '#ffd23f'); person(e.x, 300 + e.y, ENZO, { pose: e.y < 0 ? 'jump' : e.mv ? 'walk' : 'stand', ph: e.ph, dir: e.dir }); }
  ctx.restore();
}

/* ---------------- DJ booth rhythm game ---------------- */
function djLayout() {
  if (paintedL3() && IMG.console) return djLayoutPainted();
  const m = 8, ml = Math.max(m, SAFE.l / SC), mr = Math.max(m, SAFE.r / SC), bot = VH - 4 - SAFE.b / SC, top = 222, h = bot - top;
  const mw = Math.min(118, VW * .17), dw = (VW - ml - mr - mw - m * 2) / 2;
  return { L: { x: ml, y: top, w: dw, h }, M: { x: ml + dw + m, y: top, w: mw, h }, R: { x: ml + dw + m * 2 + mw, y: top, w: dw, h }, hx: Math.max(VW * .26, ml + 40) };
}
function djFill() { while (dj.marks.length < 4 || dj.marks[dj.marks.length - 1].t < audioNow() + 5) { dj.k++; dj.marks.push({ t: dj.base + dj.k * dj.step, g: dj.k % 4 === 0, st: 0 }); } }
function startDJ() {
  initAudio(); score = 0; cut = null; setScoreHud(3); startMusic('techno');
  const now = audioNow(), t0 = ac ? music.t0 + Math.ceil((now + .45 - music.t0) / BEAT) * BEAT : now + .5;
  dj = { hits: 0, step: BEAT, base: t0, k: 0, marks: [], flash: { L: 0, R: 0 }, done: false, endT: 0, side: 'R', lastGap: 4 * BEAT, hitTimes: [] };
  if (!g3) g3 = { e: { x: 1160, y: 0, vy: 0, dir: 1, ph: 0, mv: 0 }, cam: 0 };
  djFill(); setScene('dj'); say('Tap a deck when the tall green marker crosses the white line.', 4.5);
}
function djTap(side) {
  if (!dj || dj.done) return; const now = audioNow(), L = djLayout(), d = L[side], cx = d.x + d.w / 2, cy = d.y + 20;
  dj.flash[side] = 1; const win = Math.min(.13, dj.step * .75);
  const gm = dj.marks.find(m => m.g && m.st === 0 && Math.abs(m.t - now) <= win);
  if (!gm) { sfx.red(); return; }
  gm.st = 1; dj.hits++; dj.hitTimes.push(gm.t); addScore(10, cx, cy);
  if (dj.hits >= 20) { dj.done = true; dj.endT = .9; dj.marks = dj.marks.filter(m => m.t <= gm.t); return; }
  dj.lastGap = (3.5 - dj.hits / 8) * BEAT; dj.step = dj.lastGap / 4; dj.base = gm.t; dj.k = 0;
  dj.marks = dj.marks.filter(m => m.t <= gm.t + 1e-6); djFill();
}
function updateDJ(dt) {
  dj.flash.L = Math.max(0, dj.flash.L - dt * 5); dj.flash.R = Math.max(0, dj.flash.R - dt * 5);
  if (dj.done) { if (dj.endT > 0) { dj.endT -= dt; if (dj.endT <= 0) celebrate(3, score, gameComplete); } return; }
  const now = audioNow(), win = Math.min(.13, dj.step * .75);
  for (const m of dj.marks) if (m.g && m.st === 0 && now - m.t > win) { m.st = 2; floatText(djLayout().hx, 106, 'MISS', '#c9cce0'); }
  while (dj.marks.length && dj.marks[0].t < now - 1.2) dj.marks.shift();
  djFill();
}
function drawCDJ(d, side, lit) {
  const { x, y, w, h } = d, t = T, bp = beatPhase();
  ctx.fillStyle = '#0b0c12'; rr(x, y, w, h, 7); ctx.fill(); ctx.fillStyle = lit > 0 ? `rgb(${42 + lit * 60},${46 + lit * 60},${60 + lit * 50})` : '#2a2e3c'; rr(x + 1.5, y + 1.5, w - 3, h - 3, 6); ctx.fill();
  const sw = w - 16, sh = Math.min(34, h * .27); ctx.fillStyle = '#05070d'; rr(x + 8, y + 6, sw, sh, 3); ctx.fill();
  ctx.save(); rr(x + 8, y + 6, sw, sh, 3); ctx.clip();
  for (let i = 0; i < sw / 3; i++) { const n = Math.floor(i + bp * 8 + (side === 'R' ? 40 : 0)), a = (3 + rnd(n) * (sh * .42)) * (n % 8 === 0 ? 1.25 : 1); ctx.fillStyle = n % 8 === 0 ? '#ff8a3c' : (side === 'L' ? '#3ec6ff' : '#3ddc97'); ctx.fillRect(x + 8 + i * 3, y + 6 + sh * .56 - a, 2, a * 1.5); }
  ctx.fillStyle = '#fff'; ctx.fillRect(x + 8 + sw * .3, y + 6, 1.5, sh); ctx.restore();
  txt('132.0 BPM', x + w - 12, y + 12, '700 7px ' + F_U, '#ffd23f', 'right');
  txt('CDJ-3000X', x + 10, y + sh + 15, '700 9px ' + F_U, '#f4f1e6', 'left'); txt(side === 'L' ? 'DECK 1' : 'DECK 2', x + w - 26, y + sh + 15, '700 7px ' + F_U, '#9aa0b8', 'right');
  const jr = Math.min((h - sh - 30) / 2, w * .28), jx = x + w / 2, jy = y + h - jr - 6;
  ctx.fillStyle = '#0c0d12'; ctx.beginPath(); ctx.arc(jx, jy, jr, 0, TAU); ctx.fill(); ctx.fillStyle = '#3a3f50'; ctx.beginPath(); ctx.arc(jx, jy, jr - 3, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#555c72'; ctx.lineWidth = 1; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU + bp * 1.2; ctx.beginPath(); ctx.moveTo(jx + Math.cos(a) * (jr - 4), jy + Math.sin(a) * (jr - 4)); ctx.lineTo(jx + Math.cos(a) * (jr - 9), jy + Math.sin(a) * (jr - 9)); ctx.stroke(); }
  ctx.fillStyle = '#12141c'; ctx.beginPath(); ctx.arc(jx, jy, jr * .5, 0, TAU); ctx.fill(); ctx.strokeStyle = lit > 0 ? '#ffd23f' : '#3ddc97'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(jx, jy, jr * .5, bp * 1.2, bp * 1.2 + 4.6); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.save(); ctx.translate(jx, jy); ctx.rotate(bp * 1.2); ctx.fillRect(-1, -jr + 4, 2, jr * .42); ctx.restore();
  const bx = x + 10 + Math.min(12, w * .06);
  ctx.fillStyle = '#12141c'; ctx.beginPath(); ctx.arc(bx + 4, y + h - 44, 10, 0, TAU); ctx.fill(); ctx.strokeStyle = '#ff8a3c'; ctx.lineWidth = 2.2; ctx.stroke(); txt('CUE', bx + 4, y + h - 44, '700 6px ' + F_U, '#ff8a3c');
  ctx.fillStyle = '#12141c'; ctx.beginPath(); ctx.arc(bx + 4, y + h - 18, 10, 0, TAU); ctx.fill(); ctx.strokeStyle = '#3ddc97'; ctx.stroke(); ctx.fillStyle = '#3ddc97'; ctx.beginPath(); ctx.moveTo(bx + 1, y + h - 23); ctx.lineTo(bx + 9, y + h - 18); ctx.lineTo(bx + 1, y + h - 13); ctx.fill();
  const px = x + w - 20; ctx.fillStyle = '#0c0d12'; rr(px, y + sh + 24, 7, h - sh - 34, 3); ctx.fill(); ctx.fillStyle = '#d8dbe6'; rr(px - 4, y + sh + 24 + (h - sh - 46) * (.5 + Math.sin(t * .7 + (side === 'R' ? 2 : 0)) * .08), 15, 8, 2); ctx.fill(); txt('TEMPO', px + 3.5, y + sh + 19, '700 5.5px ' + F_U, '#9aa0b8');
  if (lit > 0) { ctx.strokeStyle = `rgba(255,210,63,${lit})`; ctx.lineWidth = 3; rr(x + 1.5, y + 1.5, w - 3, h - 3, 6); ctx.stroke(); }
}
function drawDJ() {
  if (paintedL3() && IMG.console) return drawDJPainted();
  const L = djLayout(), now = audioNow(), bp = beatPhase();
  drawDeck(clamp(830 - VW / 2, 0, 1400 - VW), -84, false);
  // top panel: live spectrum + timing lane
  ctx.fillStyle = '#060818'; ctx.fillRect(0, -TOP - 1, VW, TOP + 1); ctx.fillStyle = 'rgba(6,8,24,.9)'; ctx.fillRect(0, 0, VW, 102);
  const ar = app.getBoundingClientRect(), tall = OY > 70, sx0 = tall ? 12 : Math.max(150, ($('#score').getBoundingClientRect().right - ar.left) / SC + 10), sx1 = VW - (tall ? 12 : Math.max(150, (ar.right - $('.hudR').getBoundingClientRect().left) / SC + 10)), nb = 40, bw = (sx1 - sx0) / nb;
  if (analyser) analyser.getByteFrequencyData(freqData);
  for (let i = 0; i < nb; i++) { const v = analyser ? freqData[Math.floor(1 + i * 1.6)] / 255 : 0, hh = 2 + v * 40; ctx.fillStyle = `hsl(${175 - i * 3.4},85%,${45 + v * 25}%)`; ctx.fillRect(sx0 + i * bw + 1, 50 - hh, bw - 2, hh); }
  txt('LIVE SPECTRUM', (sx0 + sx1) / 2, 5.5, '700 6px ' + F_U, '#6f7694');
  ctx.fillStyle = '#0c1030'; ctx.fillRect(0, 55, VW, 44); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(0, 76.5, VW, 1);
  const hx = L.hx, pps = (VW - hx - 12) / 2.5, mw = clamp(dj.step * pps * .5, 4, 15);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 53, VW, 48); ctx.clip();
  for (const m of dj.marks) { const x = hx + (m.t - now) * pps; if (x < -20 || x > VW + 20) continue;
    if (m.g) { ctx.fillStyle = m.st === 1 ? '#ffd23f' : m.st === 2 ? '#5d6278' : '#3ddc97'; ctx.globalAlpha = m.st ? clamp(1 - (now - m.t) * 1.6, 0, 1) : 1; rr(x - mw / 2, 57, mw, 40, 2); ctx.fill(); if (m.st === 0 && x - hx > 14) txt('TAP', x, 63, '700 6.5px ' + F_U, '#06281a'); ctx.globalAlpha = 1; }
    else { ctx.fillStyle = x < hx ? 'rgba(226,60,60,.4)' : '#e23c3c'; rr(x - mw / 2, 66, mw, 22, 2); ctx.fill(); } }
  ctx.restore();
  ctx.fillStyle = '#fff'; ctx.fillRect(hx - 1.5, 52, 3, 50); ctx.beginPath(); ctx.moveTo(hx - 5, 52); ctx.lineTo(hx + 5, 52); ctx.lineTo(hx, 58); ctx.fill();
  // decks and mixer
  ctx.fillStyle = 'rgba(6,8,24,.92)'; ctx.fillRect(0, L.L.y - 6, VW, VH - L.L.y + 6);
  drawCDJ(L.L, 'L', dj.flash.L); drawCDJ(L.R, 'R', dj.flash.R);
  const M = L.M; ctx.fillStyle = '#0b0c12'; rr(M.x, M.y, M.w, M.h, 6); ctx.fill(); ctx.fillStyle = '#20232f'; rr(M.x + 1.5, M.y + 1.5, M.w - 3, M.h - 3, 5); ctx.fill();
  txt('MIXER', M.x + M.w / 2, M.y + 9, '700 7px ' + F_U, '#f4f1e6');
  for (let c = 0; c < 2; c++) { const cx = M.x + M.w * (c ? .72 : .28);
    for (let r = 0; r < 3; r++) { ctx.fillStyle = '#0c0d12'; ctx.beginPath(); ctx.arc(cx, M.y + 24 + r * 15, 5, 0, TAU); ctx.fill(); ctx.strokeStyle = ['#ff5d8f', '#ffd23f', '#3ec6ff'][r]; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, M.y + 24 + r * 15, 5, 2 + c + r, 4.5 + c + r); ctx.stroke(); }
    const fy = M.y + 66, fh = M.h - 92; ctx.fillStyle = '#0c0d12'; ctx.fillRect(cx - 2, fy, 4, fh); ctx.fillStyle = '#d8dbe6'; rr(cx - 7, fy + fh * (.2 + c * .1), 14, 7, 2); ctx.fill(); }
  for (let i = 0; i < 8; i++) { const v = analyser ? freqData[2 + (i % 2)] / 255 : 0, on = (7 - i) / 8 < v; ctx.fillStyle = on ? (i < 2 ? '#e23c3c' : i < 4 ? '#ffd23f' : '#3ddc97') : '#12141c'; ctx.fillRect(M.x + M.w / 2 - 4, M.y + 20 + i * 6, 8, 4.5); }
  ctx.fillStyle = '#0c0d12'; ctx.fillRect(M.x + 14, M.y + M.h - 15, M.w - 28, 4); ctx.fillStyle = '#d8dbe6'; rr(M.x + M.w / 2 - 6 + Math.sin(bp * .4) * 5, M.y + M.h - 20, 12, 14, 2); ctx.fill();
}
function gameComplete() { $('#finalBank').textContent = bank; $('#finalLab').textContent = practice ? 'Practice total:' : 'Enzo’s piggy bank:'; $('#finalNote').hidden = !practice; $('#finalNote').textContent = `Practice only. Your saved piggy bank still holds ${profile.coins} ${profile.coins === 1 ? 'coin' : 'coins'}.`; $('#btnAgain').textContent = practice ? 'Practice Again' : 'Play Again'; setScene('complete'); startMusic('techno'); }

/* ---------------- Celebration and piggy bank ---------------- */
function celebrate(n, pts, next) {
  if (awarded[n]) return; awarded[n] = true;
  const from = bank; bank += pts; if (!practice) { profile.coins = bank; profile.payouts.push({ level: n, coins: pts, at: Date.now() }); if (profile.payouts.length > 200) profile.payouts.shift(); saveProfile(); } stopMusic(); fx.length = 0; caption = null;
  const nb = pts ? Math.min(pts, 10) : 0, batches = []; for (let i = 0; i < nb; i++) batches.push(Math.floor(pts / nb) + (i < pts % nb ? 1 : 0));
  cel = { n, pts, from, rem: pts, shown: from, t: 0, batches, sent: 0, coins: [], bounce: 0, endT: null, next, done: false, bg: scene, st: 0, run: runId, log: [] };
  setScene('celebrate'); sfx.fanfare();
}
const celPos = () => ({ px: VW / 2 - Math.min(190, VW * .32), bx: VW / 2 + Math.min(180, VW * .31), y: 226, pw: 132, sx: VW / 2 + Math.min(180, VW * .31) - 1.3, sy: 226 - 4 - 59 + 25.3 });
function updateCel(dt) {
  const c = cel; if (!c || c.done) return; c.t += dt; c.bounce = Math.max(0, c.bounce - dt * 5);
  const P = celPos(), nb = c.batches.length, gap = nb ? 2.2 / nb : 0;
  if (c.t < 1.5 && c.t > c.st) { c.st += .22; burst(VW / 2 + (Math.random() - .5) * 90, 190 + (Math.random() - .5) * 60, 7); }
  while (c.sent < nb && c.t >= 1.3 + c.sent * gap) { c.coins.push({ v: c.batches[c.sent], k: 0 }); c.sent++; }
  for (let i = c.coins.length - 1; i >= 0; i--) { const q = c.coins[i]; q.k += dt / .55; if (q.k >= 1) { c.coins.splice(i, 1); c.rem -= q.v; c.shown += q.v; c.bounce = 1; c.log.push(c.shown); sfx.coin(); burst(P.bx, P.y - 44, 3); if (c.rem === 0 && c.sent === nb) { sfx.kaching(); c.endT = c.t + 1.5; burst(P.bx, P.y - 10, 16); } } }
  if (!nb && c.endT == null && c.t > 1.3) c.endT = c.t + 1.7;
  if (c.endT != null && c.t >= c.endT) { c.done = true; setBankHud(bank); fx.length = 0; if (c.run === runId) c.next(); }
}
function drawCel() {
  const c = cel, P = celPos(), L = LEVELS[c.n], cx = VW / 2;
  ctx.fillStyle = 'rgba(8,8,30,.8)'; ctx.fillRect(0, -TOP - 1, VW, VH + TOP + 1);
  const pop = easeOut(c.t / .35), fs = Math.min(44, VW * .075);
  ctx.save(); ctx.translate(cx, 62); ctx.scale(.6 + pop * .4, .6 + pop * .4); ctx.rotate(Math.sin(c.t * 3) * .015); txt('LEVEL PASSED!', 0, 0, fs + 'px ' + F_D, '#ffd23f', 'center', ['#d6312b', 7]); ctx.restore();
  txt('You have successfully passed the level!', cx, 98, `600 ${Math.min(14, VW * .025)}px ` + F_U, '#fff'); txt(`LEVEL ${c.n} · ${L.name.toUpperCase()}`, cx, 115, `700 ${Math.min(9, VW * .017)}px ` + F_U, '#ffd76a');
  if (IMG.fist) standee('fist', cx, 270 - Math.abs(Math.sin(c.t * 5)) * 3, 1, 1.2); else if (IMG.enzo) { const h = Math.sin(c.t * 8); enzoSprite(cx, 268 - Math.max(0, h) * 10, 1, 1, h > 0 ? 2 : 0, 1.2); } else drawRig(cx, 266, 1.15, 1, POSES.cheer(c.t), PAL_ENZO);
  ctx.fillStyle = '#12163a'; rr(P.px - 58, P.y - 46, 116, 88, 8); ctx.fill(); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 2.5; ctx.stroke();
  txt('LEVEL POINTS', P.px, P.y - 31, '700 9px ' + F_U, '#ffd23f'); txt(String(c.rem), P.px, P.y + 2, '36px ' + F_D, '#fff'); txt(c.pts ? `earned ${c.pts}` : 'no fish this time', P.px, P.y + 30, '600 9px ' + F_U, '#9aa0d0');
  const painted = !!IMG.piggy; if (painted) piggyPainted(P.bx, P.y - 4, P.pw, c.bounce); else piggy(P.bx, P.y - 4, 1.05, c.bounce);
  const fin = c.endT != null && c.pts > 0;
  txt(practice ? 'PRACTICE COINS' : 'PIGGY BANK', P.bx, P.y + 60, '700 9px ' + F_U, '#ff8fb0'); txt(c.shown + (c.shown === 1 ? ' coin' : ' coins'), P.bx, P.y + 78, (fin ? 22 : 18) + 'px ' + F_D, fin ? '#ffd23f' : '#fff', 'center', ['#3a1226', 4]);
  const tx = painted ? P.sx : P.bx + 2, ty = painted ? P.sy : P.y - 42;
  ctx.save(); if (painted) { ctx.beginPath(); ctx.rect(0, -TOP, VW, ty + TOP + 1.5); ctx.clip(); } // coins vanish as they pass the lip of the slot
  for (const q of c.coins) { const k = q.k, x = lerp(P.px + 30, tx, k), y = lerp(P.y - 4, ty + (painted ? 9 : 0), k) - Math.sin(Math.min(1, k * 1.08) * Math.PI) * 78, r = painted ? 7 - Math.max(0, k - .8) * 8 : 7; coin(x, y, r); if (q.v > 1) { coin(x - 7, y - 6, 5.5); coin(x + 7, y - 7, 5.5); if (k < .85) txt('×' + q.v, x, y - 17, '700 9px ' + F_U, '#ffd23f'); } }
  ctx.restore();
  txt(practice ? 'Practice: these coins are not saved' : c.pts ? (fin ? `New balance: ${c.shown} coins` : '1 point = 1 coin') : `Zero coins earned. Balance stays at ${c.shown}.`, cx, 336, '700 11px ' + F_U, fin ? '#ffd23f' : '#cfd3ee');
}

/* ---------------- Main loop ---------------- */
function update(dt) {
  if (caption) { caption.t -= dt; if (caption.t <= 0) caption = null; }
  const want = caption ? caption.s : (scene === 'l1' ? l1Hint() : '');
  if (want !== hintNow) { hintNow = want; const h = $('#hint'); if (want) h.textContent = want; h.hidden = !want; }
  updFx(dt);
  if (scene === 'l1') updateL1(dt); else if (scene === 'handoff') updateHandoff(dt); else if (scene === 'l2') updateL2(dt);
  else if (scene === 'board') updateBoard(dt); else if (scene === 'l3') updateL3(dt); else if (scene === 'dj') updateDJ(dt); else if (scene === 'celebrate') updateCel(dt);
  else if (scene === 'menu') camL1(1, 10 + Math.sin(T * .12) * 95);
}
function drawScene(s) {
  if (s === 'menu' || s === 'l1' || s === 'handoff') drawL1(); else if (s === 'l2') drawL2(); else if (s === 'board') drawBoard();
  else if (s === 'l3') drawDeck(g3.cam, 0, true); else if (s === 'dj') drawDJ(); else if (s === 'complete') drawDeck(clamp(830 - VW / 2, 0, 1400 - VW), 0, false);
}
function draw() {
  if (scene === 'celebrate') { drawScene(cel.bg); drawCel(); } else drawScene(scene);
  drawFx();
}
let last = 0;
function frame(ts) {
  const dt = paused ? 0 : Math.min(Math.max((ts - last) / 1000, 0), .05); last = ts; if (!paused) { T += dt; update(dt); }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#081a2e'; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.setTransform(SC * DPR, 0, 0, SC * DPR, 0, OY * DPR); ctx.save(); ctx.beginPath(); ctx.rect(0, -TOP - 1, VW, VH + TOP + 1); ctx.clip(); draw(); ctx.restore();
  requestAnimationFrame(frame);
}

/* ---------------- Controls ---------------- */
function onPress(k) {
  if (k === 'jump') {
    if (scene === 'dj') { dj.side = dj.side === 'L' ? 'R' : 'L'; djTap(dj.side); }
    else if (atBooth()) startDJ();
    else if (scene === 'l1') g1.e.buf = .13; else if (scene === 'l2') g2.buf = .13;
    else if (scene === 'l3' && g3.e.y >= 0) { g3.e.vy = -300; g3.e.y = -.01; sfx.jump(); }
  } else if (k === 'rope') { if (scene === 'l1') ropeAction(); else if (scene === 'handoff') boardNow(); else if (atBooth()) startDJ(); }
}
function press(k) { if (paused) return; if (!keys[k]) { keys[k] = 1; onPress(k); } }
/* ---- pause and exit: the whole game (movement, music clock, DJ markers, payouts) stops on one flag ---- */
let paused = false; const pauseEl = $('#pause'), CAN_PAUSE = () => ['l1', 'l2', 'l3', 'dj', 'handoff', 'board', 'celebrate'].includes(scene);
function setPaused(on, view) {
  if (on && !CAN_PAUSE()) return; paused = on; window.enzoPaused = on; clearInputs(); pauseEl.hidden = !on;
  if (on) { pauseEl.dataset.view = view || 'pause'; if (ac) ac.suspend().catch(() => {}); $('#pause .card').focus({ preventScroll: true }); } // focus the dialog, not a button, so a stray Space or Enter cannot resume or exit
  else { if (ac && !document.hidden) ac.resume().catch(() => {}); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); }
}
function togglePause() { if (!paused) setPaused(true, 'pause'); else if (pauseEl.dataset.view === 'pause') setPaused(false); }
function askExit() { if (!CAN_PAUSE()) return; if (paused && pauseEl.dataset.view === 'exit') return; setPaused(true, 'exit'); }
function exitToTitle() { paused = false; window.enzoPaused = false; pauseEl.hidden = true; if (ac && !document.hidden) ac.resume().catch(() => {}); showMenu(); }
$('#btnPause').addEventListener('click', ev => { ev.currentTarget.blur(); togglePause(); });
$('#btnExit').addEventListener('click', ev => { ev.currentTarget.blur(); askExit(); });
$('#btnResume').addEventListener('click', () => setPaused(false)); $('#btnKeep').addEventListener('click', () => setPaused(false));
$('#btnPauseExit').addEventListener('click', () => setPaused(true, 'exit')); $('#btnExitYes').addEventListener('click', exitToTitle);
/* ---- speaker: normal -> low (30%) -> mute -> normal, one step per press, remembered on this device ---- */
function renderVol() { const b = $('#btnVol'), name = ['normal', 'low', 'muted'][volIdx]; b.innerHTML = [ICO.vol2, ICO.vol1, ICO.vol0][volIdx]; b.dataset.v = volIdx; b.setAttribute('aria-label', 'Sound: ' + name); b.title = 'Sound: ' + name; }
$('#btnVol').addEventListener('click', ev => { ev.currentTarget.blur(); volIdx = (volIdx + 1) % 3; try { localStorage.setItem('enzo.vol', String(volIdx)); } catch (e) {} if (master) { try { master.gain.cancelScheduledValues(0); } catch (e) {} master.gain.value = .9 * VOLS[volIdx]; } renderVol(); });
renderVol();
const KEYMAP = { ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right', ' ': 'jump', Spacebar: 'jump', ArrowUp: 'jump', w: 'jump', W: 'jump', m: 'rope', M: 'rope' };
addEventListener('keydown', ev => {
  const tg = ev.target; if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.isContentEditable)) return; // typing a name: letters stay letters
  if (ev.key && !['Shift', 'Meta', 'Control', 'Alt', 'Unidentified'].includes(ev.key) && !app.classList.contains('kbd')) app.classList.add('kbd'); // a physical keyboard is in use: show key hints
  if (scene === 'menu' || scene === 'complete' || ev.metaKey || ev.ctrlKey || ev.altKey) return;
  const low = ev.key.toLowerCase();
  if (low === 'p') { ev.preventDefault(); if (!ev.repeat) togglePause(); return; }
  if (low === 'x') { ev.preventDefault(); if (!ev.repeat) askExit(); return; }
  if (low === 'escape' && paused) { ev.preventDefault(); if (!ev.repeat) setPaused(false); return; }
  if (paused) { if (KEYMAP[ev.key] && !(tg && tg.tagName === 'BUTTON')) ev.preventDefault(); return; }
  const k = KEYMAP[ev.key]; if (!k) return; ev.preventDefault(); if (ev.repeat) return; initAudio(); press(k); });
addEventListener('keyup', ev => { const k = KEYMAP[ev.key]; if (k) keys[k] = 0; });
document.querySelectorAll('.pad').forEach(b => {
  const k = b.dataset.k, up = () => { keys[k] = 0; b.classList.remove('on'); };
  b.addEventListener('pointerdown', ev => { ev.preventDefault(); if (paused) return; initAudio(); try { b.setPointerCapture(ev.pointerId); } catch (e) {} b.classList.add('on'); press(k); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => b.addEventListener(n, up));
  b.addEventListener('contextmenu', ev => ev.preventDefault());
});
cv.addEventListener('pointerdown', ev => { if (paused) return; initAudio(); if (scene !== 'dj') return; ev.preventDefault(); const p = toV(ev), L = djLayout(); for (const s of ['L', 'R']) { const d = L[s]; if (p.x >= d.x && p.x <= d.x + d.w && p.y >= d.y && p.y <= d.y + d.h) djTap(s); } });
btnAct.addEventListener('click', () => { btnAct.blur(); if (paused) return; if (scene === 'handoff') boardNow(); else if (atBooth()) startDJ(); });
addEventListener('blur', clearInputs); addEventListener('pagehide', clearInputs);
document.addEventListener('visibilitychange', () => { clearInputs(); if (!ac) return; if (document.hidden) ac.suspend().catch(() => {}); else if (!paused) ac.resume().catch(() => {}); });
document.addEventListener('touchmove', ev => { if (scene !== 'menu') ev.preventDefault(); }, { passive: false });
document.addEventListener('gesturestart', ev => ev.preventDefault());

/* ---------------- Full screen ---------------- */
const fsRoot = document.documentElement, reqFs = fsRoot.requestFullscreen || fsRoot.webkitRequestFullscreen;
const isStandalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
const isTouch = () => window.matchMedia && matchMedia('(pointer: coarse)').matches;
const fsNow = () => document.fullscreenElement || document.webkitFullscreenElement;
function enterFs(quiet) { if (!reqFs) { if (!quiet && !isStandalone()) toast(FS_HELP, 7000); return; } try { const p = reqFs.call(fsRoot); if (p && p.catch) p.catch(() => { if (!quiet) toast(FS_HELP, 7000); }); } catch (e) { if (!quiet) toast(FS_HELP, 7000); } }
function syncFs() { const fb = $('#btnFs'), lab = fsNow() ? 'Exit full screen' : 'Full screen'; fb.innerHTML = fsNow() ? ICO.fsExit : ICO.fs; fb.setAttribute('aria-label', lab); fb.title = lab; $('#btnFs').hidden = isStandalone(); resize(); }
$('#btnFs').addEventListener('click', ev => { ev.currentTarget.blur(); if (fsNow()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else enterFs(false); });
document.addEventListener('fullscreenchange', syncFs); document.addEventListener('webkitfullscreenchange', syncFs);

/* ---------------- Player profile: kept only in this browser's storage, never sent anywhere ---------------- */
const PKEY = /\/preview\//.test(location.pathname) ? 'enzo.preview.profile.v1' : 'enzo.profile.v1';
const NAME_A = ['Deity', 'Turbo', 'Neon', 'Captain', 'Disco', 'Rocket', 'Lucky', 'Velvet', 'Cosmic', 'Harbour', 'Salty', 'Golden', 'Pixel', 'Mighty', 'Sunny', 'Funky', 'Electric', 'Royal'];
const NAME_B = ['Slick', 'Wave', 'Luzzu', 'Falcon', 'Comet', 'Groove', 'Tide', 'Dash', 'Sardine', 'Blaze', 'Storm', 'Breeze', 'Knight', 'Echo', 'Bolt', 'Spark', 'Anchor', 'Mango'];
const pickOf = a => a[Math.floor(Math.random() * a.length)], cleanName = s => String(s || '').replace(/\s+/g, ' ').trim().slice(0, 20);
function loadProfile() {
  try { const p = JSON.parse(localStorage.getItem(PKEY)); if (p && typeof p.id === 'string' && cleanName(p.name)) return { id: p.id, name: cleanName(p.name), coins: Math.max(0, Math.floor(+p.coins || 0)), payouts: Array.isArray(p.payouts) ? p.payouts : [], started: !!p.started }; } catch (e) {}
  const id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'p-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  return { id, name: pickOf(NAME_A) + ' ' + pickOf(NAME_B), coins: 0, payouts: [], started: false };
}
function saveProfile() { try { localStorage.setItem(PKEY, JSON.stringify(profile)); return true; } catch (e) { return false; } }
const profile = loadProfile(), returning = profile.started;
function renderProfile() {
  $('#pName').textContent = profile.name; $('#btnPlay').textContent = (returning ? 'Continue as ' : 'Play as ') + profile.name;
  const b = $('#pBank'); b.hidden = !returning && !profile.coins; b.textContent = `Piggy bank: ${profile.coins} ${profile.coins === 1 ? 'coin' : 'coins'}`;
}
function editName(open) { const f = $('#pEdit'), inp = $('#pInput'); $('.pView').hidden = open; f.hidden = !open; $('#pErr').hidden = true;
  if (open) { inp.value = profile.name; inp.focus(); inp.select(); try { inp.setSelectionRange(0, inp.value.length); } catch (e) {} } else { inp.blur(); renderProfile(); } }
$('#btnRename').addEventListener('click', () => editName(true));
$('#btnCancelName').addEventListener('click', () => editName(false));
$('#pEdit').addEventListener('submit', ev => { ev.preventDefault(); const n = cleanName($('#pInput').value); if (!n) { $('#pErr').hidden = false; $('#pInput').focus(); return; } profile.name = n; saveProfile(); editName(false); });
$('#pInput').addEventListener('keydown', ev => { if (ev.key === 'Escape') editName(false); });

/* ---------------- Menus ---------------- */
function pick(c) { choice = c; document.querySelectorAll('.opt').forEach(b => b.setAttribute('aria-checked', b.dataset.c === c ? 'true' : 'false')); $('#infoA').textContent = INFO[c][0]; $('#infoB').textContent = INFO[c][1]; }
document.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => pick(b.dataset.c)));
let practice = false, lastChoice = '1';
function startGame(c, prac) {
  practice = !!prac; lastChoice = c; $('#bank .lab').textContent = practice ? 'PRACTICE' : 'BANK'; $('#bank').dataset.prac = practice ? '1' : '0'; $('#bank').title = practice ? 'Practice coins (not saved)' : 'Piggy bank total';
  initAudio(); runId++; if (!practice) { profile.started = true; saveProfile(); } bank = practice ? 0 : profile.coins; awarded = {}; cel = null; cut = null; dj = null; fx.length = 0; setBankHud(bank);
  if (c === '1') startL1(); else if (c === '2') startL2(); else if (c === '3') startL3(); else startDJ();
}
function showMenu() { runId++; stopMusic(); cel = null; cut = null; dj = null; caption = null; fx.length = 0; g1 = freshL1(); setScene('menu'); renderProfile(); }
$('#btnPlay').addEventListener('click', ev => { ev.currentTarget.blur(); if (isTouch() && !isStandalone() && innerWidth > innerHeight) enterFs(false); startGame('1', false); });
$('#btnPractice').addEventListener('click', ev => { ev.currentTarget.blur(); if (isTouch() && !isStandalone() && innerWidth > innerHeight) enterFs(false); startGame(choice, true); });
$('#btnAgain').addEventListener('click', ev => { ev.currentTarget.blur(); if (practice) startGame(lastChoice, true); else startGame('1', false); });
$('#btnChoose').addEventListener('click', ev => { ev.currentTarget.blur(); showMenu(); });
$('#btnRestart').addEventListener('click', ev => { ev.currentTarget.blur(); if (paused) return; fx.length = 0; if (scene === 'l1') startL1(); else if (scene === 'l2') startL2(); else if (scene === 'l3') startL3(); else if (scene === 'dj') startDJ(); });

/* ---------------- Boot ---------------- */
g1 = freshL1(); pick('1'); setScene('menu'); renderProfile(); resize(); syncFs();
if (!isTouch()) app.classList.add('kbd');
if (/\/preview\//.test(location.pathname)) $('.mLeft').insertAdjacentHTML('afterbegin', '<span class="badge">Graphics preview</span>');

/* ---------------- Add to Home Screen ---------------- */
const UA = navigator.userAgent, isIOS = /iPhone|iPad|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), isAndroid = /Android/.test(UA);
const inWhatsApp = /WhatsApp/i.test(UA), inAppBrowser = inWhatsApp || /FBAN|FBAV|FB_IAB|Instagram|Line\/|MicroMessenger|Snapchat/.test(UA);
const framed = (() => { try { return window.top !== window.self; } catch (e) { return true; } })();
const a2 = $('#a2hs'), a2Store = { get() { try { return localStorage.getItem('enzo.a2hs'); } catch (e) { return null; } }, set(v) { try { localStorage.setItem('enzo.a2hs', v); } catch (e) {} } };
const canOfferInstall = () => (isIOS || isAndroid || isTouch()) && !isStandalone() && !framed;
let installEvt = null;
addEventListener('beforeinstallprompt', ev => { ev.preventDefault(); installEvt = ev; });
addEventListener('appinstalled', () => { installEvt = null; a2Store.set('installed'); a2.hidden = true; $('#btnA2hs').hidden = true; });
function a2Close() { a2Store.set('dismissed'); a2.hidden = true; }
const GAME_URL = 'https://sf472.github.io/enzo-in-malta/' + (/\/preview\//.test(location.pathname) ? 'preview/' : '');
$('#a2Safari').href = 'x-safari-' + GAME_URL;
const iosOther = isIOS && (inAppBrowser || /CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|DuckDuckGo|GSA\/|YaBrowser|Brave/.test(UA)); // iPhone, but not Safari itself
function a2Say(s) { const m = $('#a2Msg'); m.textContent = s; m.hidden = !s; }
function a2Steps() {
  const warn = $('#a2Warn'), note = $('#a2Note'), list = $('#a2List'), how = $('#a2hs .how'), androidInApp = !isIOS && inAppBrowser;
  a2Say(''); $('#a2Safari').hidden = !iosOther; $('#a2Copy').hidden = !(iosOther || androidInApp); how.style.display = iosOther ? 'none' : '';
  warn.hidden = !(iosOther || androidInApp);
  if (iosOther) { $('#a2StepsTitle').textContent = 'Open this game in Safari'; warn.textContent = `On iPhone, Add to Home Screen only works from Safari. You are in ${inWhatsApp ? 'WhatsApp’s browser' : inAppBrowser ? 'an in-app browser' : 'another browser'}.`; note.hidden = true; }
  else {
    if (androidInApp) warn.textContent = `This opened inside ${inWhatsApp ? 'WhatsApp’s browser' : 'an in-app browser'}. Open the link in Chrome first, then follow these steps there.`;
    $('#a2Share').style.display = isIOS ? '' : 'none';
    const steps = isIOS ? ['Tap Share in Safari’s toolbar', 'Choose Add to Home Screen', 'Tap Add'] : ['Tap the ⋮ menu in your browser', 'Choose Install app or Add to Home screen', 'Tap Install or Add'];
    list.innerHTML = ''; steps.forEach(s => { const li = document.createElement('li'); li.textContent = s; list.appendChild(li); });
    $('#a2StepsTitle').textContent = isIOS ? 'Share → Add to Home Screen → Add' : 'Install from your browser’s menu';
    note.hidden = !isIOS; note.textContent = 'No Add to Home Screen in the list? You may be inside another app. Open the link in Safari first.';
  }
  a2.dataset.view = 'steps'; a2.hidden = false;
}
function a2Add() {
  if (installEvt && !inAppBrowser) { const ev = installEvt; installEvt = null; a2Store.set('dismissed'); a2.hidden = true; try { ev.prompt(); } catch (e) { a2Steps(); } return; }
  a2Steps();
}
$('#a2Add').addEventListener('click', a2Add);
$('#a2Play').addEventListener('click', a2Close);
$('#a2Done').addEventListener('click', a2Close);
$('#btnA2hs').addEventListener('click', a2Add);
$('#a2Copy').addEventListener('click', () => {
  const app = isIOS ? 'Safari' : 'Chrome', ok = () => a2Say(`Link copied. Open ${app} and paste the link.`), manual = () => a2Say(`Open ${app} and paste the link: ${GAME_URL}`);
  try { navigator.clipboard.writeText(GAME_URL).then(ok, manual); } catch (e) { manual(); }
});
// the link itself does the handoff on a direct tap; if we are still here shortly after, point to the fallback
$('#a2Safari').addEventListener('click', () => { setTimeout(() => { if (!document.hidden && !a2.hidden) a2Say('Safari didn’t open? Tap Copy game link, then open Safari and paste the link.'); }, 1500); });
$('#btnA2hs').hidden = !canOfferInstall();
if (canOfferInstall() && !a2Store.get()) { a2.dataset.view = 'ask'; a2.hidden = false; }
if (document.fonts && document.fonts.load) { document.fonts.load('20px Bungee'); document.fonts.load('600 12px "Chakra Petch"'); document.fonts.load('800 10px Outfit').then(() => { if (ART1) ART1.ferry = paintFerry(); }); }
requestAnimationFrame(ts => { last = ts; frame(ts); });
window.__enzoInstall = { get evt() { return installEvt; } };
window.__enzoCtl = { get paused() { return paused; }, get view() { return pauseEl.dataset.view; }, get vol() { return volIdx; }, get gain() { return master ? master.gain.value : null; }, get T() { return T; } };
window.__enzoProfile = { get p() { return profile; }, key: PKEY, get practice() { return practice; } };
window.__enzo = { get s() { return { scene, score, bank, lvl, g1, g2, g3, dj, cel, cut, VW, SC, OY, music: music.id, now: audioNow(), acState: ac && ac.state, awarded, keys }; }, djLayout, L2_FIN, W2 };
