// Mirrorlight game logic: chapters, timer, hearts, hints, streak scoring,
// magnifier, keyboard ring, pause/win/lose overlays, and frozen shot poses.
import { CHAPTERS, W, H } from './scenes.js';

const $ = (id) => document.getElementById(id);
const els = {
  chapters: $('chapters'), remaining: $('remaining'), remainingLabel: $('remaining-label'),
  dots: $('dots'), chapterName: $('chapter-name'), chapterSub: $('chapter-sub'),
  clock: $('clock'), timerFill: $('timer-fill'), hearts: $('hearts'), score: $('score'),
  streak: $('streak'), hint: $('hint'), pause: $('pause'), restart: $('restart'),
  stage: $('stage'), toast: $('toast'), reticle: $('reticle'), foundNote: $('found-note'),
  overlay: $('overlay'), overlayKicker: $('overlay-kicker'), overlayTitle: $('overlay-title'),
  overlayText: $('overlay-text'), overlayStars: $('overlay-stars'),
  overlayMain: $('overlay-main'), overlayAlt: $('overlay-alt'),
};
const panels = [
  { canvas: $('canvas-a'), markers: $('markers-a'), mag: $('mag-a'), twin: false },
  { canvas: $('canvas-b'), markers: $('markers-b'), mag: $('mag-b'), twin: true },
];
for (const p of panels) { p.ctx = p.canvas.getContext('2d'); p.wrap = p.canvas.parentElement; }

const params = new URLSearchParams(location.search);
const shotMode = params.get('shot'); // frozen poses for screenshots: ?shot=play&chapter=2&found=3
const state = {
  chapter: 0, found: new Set(), hearts: 5, secondsLeft: 0, score: 0, streak: 0,
  hintsUsed: 0, wrong: 0, mode: 'playing', timer: null, lastFindAt: 0,
  completed: new Set(), reticle: { panel: 0, x: W / 2, y: H / 2, shown: false },
  hintId: null,
};

function chapter() { return CHAPTERS[state.chapter]; }
function remaining() { return chapter().diffs.length - state.found.size; }
function toast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => els.toast.classList.remove('show'), 2400);
}

function buildChapterMenu() {
  els.chapters.innerHTML = '';
  CHAPTERS.forEach((ch, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = `${i + 1}. ${ch.name}`;
    b.className = (i === state.chapter ? 'active' : '') + (state.completed.has(i) ? ' done' : '');
    b.setAttribute('aria-pressed', i === state.chapter ? 'true' : 'false');
    b.addEventListener('click', () => startChapter(i));
    els.chapters.appendChild(b);
  });
}

function paintPanels() {
  for (const p of panels) {
    p.ctx.clearRect(0, 0, W, H);
    chapter().paint(p.ctx, p.twin);
  }
}

function markerEl(diff, cls = '') {
  const m = document.createElement('div');
  m.className = 'marker ' + cls;
  const d = diff.r * 2;
  m.style.left = (diff.x / W * 100) + '%';
  m.style.top = (diff.y / H * 100) + '%';
  m.style.width = (d / W * 100) + '%';
  m.style.aspectRatio = '1';
  m.dataset.id = diff.id;
  return m;
}
function drawMarkers(missed = false) {
  for (const p of panels) {
    p.markers.innerHTML = '';
    for (const diff of chapter().diffs) {
      if (state.found.has(diff.id)) p.markers.appendChild(markerEl(diff));
      else if (missed) p.markers.appendChild(markerEl(diff, 'missed'));
      else if (state.hintId === diff.id) p.markers.appendChild(markerEl(diff, 'hinting'));
    }
  }
}

function renderHud() {
  const left = remaining();
  els.remaining.textContent = left;
  els.remainingLabel.textContent = left === 1 ? 'last one — find it!' : 'left to find';
  els.dots.innerHTML = chapter().diffs
    .map((d) => `<i class="${state.found.has(d.id) ? 'found' : ''}"></i>`).join('');
  els.chapterName.textContent = chapter().name;
  els.chapterSub.textContent = chapter().sub;
  const s = Math.max(0, Math.ceil(state.secondsLeft));
  els.clock.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const frac = Math.max(0, state.secondsLeft / chapter().seconds);
  els.timerFill.style.width = (frac * 100) + '%';
  els.timerFill.classList.toggle('low', frac < .25);
  els.hearts.innerHTML = Array.from({ length: 5 }, (_, i) =>
    i < state.hearts ? '♥' : '<span class="lost">♥</span>').join('');
  els.score.textContent = state.score.toLocaleString('en-GB');
  els.streak.textContent = state.streak > 1 ? `streak ×${state.streak} — keep it alive!` : 'streak ×1';
  els.hint.disabled = state.mode !== 'playing' || left === 0;
  els.pause.textContent = state.mode === 'paused' ? 'Resume' : 'Pause';
}

function showOverlay({ kicker, title, text, stars = '', main, alt, onMain, onAlt }) {
  els.overlayKicker.textContent = kicker;
  els.overlayTitle.textContent = title;
  els.overlayText.textContent = text;
  els.overlayStars.textContent = stars;
  els.overlayMain.textContent = main;
  els.overlayAlt.textContent = alt;
  els.overlay.hidden = false;
  els.overlayMain.onclick = onMain;
  els.overlayAlt.onclick = onAlt;
  if (!shotMode) els.overlayMain.focus();
}
function hideOverlay() { els.overlay.hidden = true; }

function startChapter(index, keepScore = true) {
  state.chapter = index;
  state.found = new Set();
  state.hearts = 5;
  state.secondsLeft = chapter().seconds;
  state.streak = 0; state.hintsUsed = 0; state.wrong = 0;
  state.mode = 'playing'; state.hintId = null;
  if (!keepScore) state.score = 0;
  hideOverlay();
  buildChapterMenu(); paintPanels(); drawMarkers(); renderHud();
  els.foundNote.textContent = `Chapter ${index + 1} of ${CHAPTERS.length}: find all ${chapter().diffs.length} differences.`;
  startTimer();
}
function startTimer() {
  clearInterval(state.timer);
  if (shotMode) return; // screenshot poses stay frozen
  let last = performance.now();
  state.timer = setInterval(() => {
    const now = performance.now();
    if (state.mode === 'playing') {
      state.secondsLeft -= (now - last) / 1000;
      if (state.secondsLeft <= 0) { state.secondsLeft = 0; renderHud(); lose('Out of time'); return; }
      renderHud();
    }
    last = now;
  }, 200);
}

function starsForWin() {
  let stars = 1;
  if (state.hearts >= 4 && state.hintsUsed === 0) stars = 3;
  else if (state.hearts >= 3 && state.hintsUsed <= 1) stars = 2;
  return stars;
}
function win() {
  state.mode = 'won';
  const bonus = Math.ceil(state.secondsLeft) * 5 + state.hearts * 40;
  state.score += bonus;
  state.completed.add(state.chapter);
  buildChapterMenu(); renderHud();
  const stars = starsForWin();
  const last = state.chapter === CHAPTERS.length - 1;
  showOverlay({
    kicker: 'Chapter complete',
    title: last ? 'Every picture solved!' : `${chapter().name} solved!`,
    text: `All ${chapter().diffs.length} differences found with ${els.clock.textContent} to spare. ` +
      `Time and heart bonus +${bonus}. Score ${state.score.toLocaleString('en-GB')}.`,
    stars: '★'.repeat(stars) + '☆'.repeat(3 - stars),
    main: last ? 'Play again from chapter 1' : 'Next chapter →',
    alt: 'Replay this chapter',
    onMain: () => startChapter(last ? 0 : state.chapter + 1, !last),
    onAlt: () => startChapter(state.chapter),
  });
}
function lose(reason) {
  if (state.mode !== 'playing') return;
  state.mode = 'lost';
  drawMarkers(true); renderHud();
  showOverlay({
    kicker: reason,
    title: 'The twin keeps its secrets…',
    text: `${remaining()} difference${remaining() === 1 ? '' : 's'} stayed hidden — the dashed gold rings ` +
      'show where they were. Study them, then try again.',
    main: 'Try this chapter again',
    alt: 'Back to chapter 1',
    onMain: () => startChapter(state.chapter),
    onAlt: () => startChapter(0),
  });
}

function guess(x, y, panel) {
  if (state.mode !== 'playing') return;
  const already = chapter().diffs.find((d) =>
    state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (already) { toast(`Already found: ${already.label}`); return; }
  const hit = chapter().diffs.find((d) =>
    !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit) {
    state.found.add(hit.id);
    state.hintId = null;
    const now = performance.now();
    state.streak = (now - state.lastFindAt < 12000 && state.lastFindAt) ? state.streak + 1 : 1;
    state.lastFindAt = now;
    const points = 100 + (state.streak - 1) * 25;
    state.score += points;
    drawMarkers(); renderHud();
    els.foundNote.textContent = `Found: ${hit.label}. +${points} points.`;
    toast(`✓ ${hit.label}  (+${points})`);
    if (remaining() === 0) setTimeout(win, 650);
    return;
  }
  // Wrong click: lose a heart, break the streak, mark the spot briefly.
  state.hearts -= 1; state.wrong += 1; state.streak = 0;
  const xEl = document.createElement('div');
  xEl.className = 'wrong-x'; xEl.textContent = '✕';
  xEl.style.left = (x / W * 100) + '%'; xEl.style.top = (y / H * 100) + '%';
  panel.markers.appendChild(xEl);
  setTimeout(() => xEl.remove(), 850);
  els.stage.classList.remove('shake'); void els.stage.offsetWidth; els.stage.classList.add('shake');
  renderHud();
  toast(state.hearts > 0 ? `Not there — ${state.hearts} heart${state.hearts === 1 ? '' : 's'} left` : 'Out of hearts!');
  if (state.hearts <= 0) setTimeout(() => lose('Out of hearts'), 500);
}

function useHint() {
  if (state.mode !== 'playing') return;
  const left = chapter().diffs.filter((d) => !state.found.has(d.id));
  if (!left.length) return;
  const pick = left[Math.floor(Math.random() * left.length)];
  state.hintId = pick.id;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 150);
  state.streak = 0;
  drawMarkers(); renderHud();
  toast('Hint: watch the blue ring (−150)');
  setTimeout(() => { if (state.hintId === pick.id) { state.hintId = null; drawMarkers(); } }, 3000);
}
function togglePause() {
  if (state.mode === 'playing') {
    state.mode = 'paused'; renderHud();
    showOverlay({
      kicker: 'Paused', title: 'Pictures covered',
      text: 'No peeking while the clock rests. Resume when you are ready.',
      main: 'Resume', alt: 'Restart chapter',
      onMain: togglePause, onAlt: () => startChapter(state.chapter),
    });
  } else if (state.mode === 'paused') {
    state.mode = 'playing'; hideOverlay(); renderHud();
  }
}

/* Pointer: click either picture; hover shows a 2x magnifier lens. */
for (const panel of panels) {
  const toScene = (ev) => {
    const r = panel.canvas.getBoundingClientRect();
    return { x: (ev.clientX - r.left) / r.width * W, y: (ev.clientY - r.top) / r.height * H, r };
  };
  panel.wrap.addEventListener('click', (ev) => {
    const { x, y } = toScene(ev);
    guess(x, y, panel);
  });
  panel.wrap.addEventListener('mousemove', (ev) => {
    if (state.mode !== 'playing') { panel.mag.style.display = 'none'; return; }
    const { x, y, r } = toScene(ev);
    const mag = panel.mag, mctx = mag.getContext('2d');
    const zoom = 2.1, view = 150 / zoom;
    mctx.clearRect(0, 0, 150, 150);
    mctx.drawImage(panel.canvas, x - view / 2, y - view / 2, view, view, 0, 0, 150, 150);
    // redraw found rings inside the lens so they stay visible while zoomed
    mctx.strokeStyle = '#ff2e63'; mctx.lineWidth = 4;
    for (const d of chapter().diffs) if (state.found.has(d.id)) {
      mctx.beginPath();
      mctx.arc((d.x - (x - view / 2)) * zoom, (d.y - (y - view / 2)) * zoom, d.r * zoom, 0, 7);
      mctx.stroke();
    }
    mag.style.display = 'block';
    mag.style.left = Math.min(r.width - 154, Math.max(2, ev.clientX - r.left - 75)) + 'px';
    mag.style.top = Math.min(r.height - 154, Math.max(2, ev.clientY - r.top - 75)) + 'px';
  });
  panel.wrap.addEventListener('mouseleave', () => { panel.mag.style.display = 'none'; });
}

/* Keyboard: arrows/WASD move a ring across both pictures, Enter guesses. */
function placeReticle() {
  const panel = panels[state.reticle.panel];
  const stageR = els.stage.getBoundingClientRect();
  const r = panel.canvas.getBoundingClientRect();
  els.reticle.style.display = state.reticle.shown ? 'block' : 'none';
  els.reticle.style.left = (r.left - stageR.left + state.reticle.x / W * r.width) + 'px';
  els.reticle.style.top = (r.top - stageR.top + state.reticle.y / H * r.height) + 'px';
}
document.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  if (k === 'h') { useHint(); return; }
  if (k === 'p' || k === 'escape') { togglePause(); return; }
  if (k >= '1' && k <= String(CHAPTERS.length)) { startChapter(Number(k) - 1); return; }
  const step = ev.shiftKey ? 42 : 16;
  const moves = { arrowleft: [-step, 0], a: [-step, 0], arrowright: [step, 0], d: [step, 0],
    arrowup: [0, -step], w: [0, -step], arrowdown: [0, step], s: [0, step] };
  if (moves[k]) {
    ev.preventDefault();
    state.reticle.shown = true;
    state.reticle.x += moves[k][0]; state.reticle.y += moves[k][1];
    if (state.reticle.x > W && state.reticle.panel === 0) { state.reticle.panel = 1; state.reticle.x = 12; }
    if (state.reticle.x < 0 && state.reticle.panel === 1) { state.reticle.panel = 0; state.reticle.x = W - 12; }
    state.reticle.x = Math.max(8, Math.min(W - 8, state.reticle.x));
    state.reticle.y = Math.max(8, Math.min(H - 8, state.reticle.y));
    placeReticle();
  } else if (k === 'enter' || k === ' ') {
    if (document.activeElement?.tagName === 'BUTTON') return;
    ev.preventDefault();
    state.reticle.shown = true; placeReticle();
    guess(state.reticle.x, state.reticle.y, panels[state.reticle.panel]);
  }
});
window.addEventListener('resize', placeReticle);

els.hint.addEventListener('click', useHint);
els.pause.addEventListener('click', togglePause);
els.restart.addEventListener('click', () => startChapter(state.chapter));

/* Boot: normal play, or a frozen mid-game pose for screenshots.
   ?shot=play&chapter=0&found=3&score=475&hearts=4&time=96 — markers on the
   first N differences, several still unfound, counter showing the rest. */
function boot() {
  const ch = Math.min(CHAPTERS.length - 1, Math.max(0, Number(params.get('chapter') || 0)));
  startChapter(ch, false);
  if (shotMode) {
    const n = Math.min(chapter().diffs.length - 2, Math.max(0, Number(params.get('found') || 3)));
    chapter().diffs.slice(0, n).forEach((d) => state.found.add(d.id));
    state.score = Number(params.get('score') || n * 125);
    state.streak = Number(params.get('streak') || 3);
    state.hearts = Number(params.get('hearts') || 4);
    state.secondsLeft = Number(params.get('time') || 96);
    els.foundNote.textContent = `Found: ${chapter().diffs[n - 1]?.label || '—'}. Keep hunting!`;
    drawMarkers(); renderHud();
  }
}
boot();
