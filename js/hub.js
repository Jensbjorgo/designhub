// Forsiden: ASCII-logo, så et rundt hus sett utenfra. Hvert design er en vegg
// kant i kant med de andre. Å åpne et design er å gå inn gjennom veggen.
// Pekeren er en såpeboble: hold inne til den sprekker for å åpne.

import { h, $ } from './core/h.js';
import { createView } from './core/render.js';
import { load, isPristine } from './core/store.js';
import { fontStack } from './core/fonts.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const ENTER_MS = 640;
const HOLD_MS = 720;
const PLUS_THEME = { bg: '#e3e6ee', text: '#161b3a', accent: '#3346d3' };

// ANSI Shadow, bokstav for bokstav.
const GLYPHS = {
  D: ['██████╗ ', '██╔══██╗', '██║  ██║', '██║  ██║', '██████╔╝', '╚═════╝ '],
  E: ['███████╗', '██╔════╝', '█████╗  ', '██╔══╝  ', '███████╗', '╚══════╝'],
  S: ['███████╗', '██╔════╝', '███████╗', '╚════██║', '███████║', '╚══════╝'],
  I: ['██╗', '██║', '██║', '██║', '██║', '╚═╝'],
  G: [' ██████╗ ', '██╔════╝ ', '██║  ███╗', '██║   ██║', '╚██████╔╝', ' ╚═════╝ '],
  N: ['███╗   ██╗', '████╗  ██║', '██╔██╗ ██║', '██║╚██╗██║', '██║ ╚████║', '╚═╝  ╚═══╝'],
  H: ['██╗  ██╗', '██║  ██║', '███████║', '██╔══██║', '██║  ██║', '╚═╝  ╚═╝'],
  U: ['██╗   ██╗', '██║   ██║', '██║   ██║', '██║   ██║', '╚██████╔╝', ' ╚═════╝ '],
  B: ['██████╗ ', '██╔══██╗', '██████╔╝', '██╔══██╗', '██████╔╝', '╚═════╝ '],
};
const SHADES = ['░', '▒', '▓'];

export function createHub(getDesigns, { onOpen, onCreate }) {
  const stage = $('#stage');
  const ring = $('#ring');
  const wheelSec = $('#wheel');

  let items = [];
  let n = 1;
  let step = 360;
  let rot = 0;
  let target = 0;
  let velocity = 0;
  let active = -1;
  let raf = 0;
  let lastT = 0;
  let geo = { w: 600, h: 500, r: 1000, P: 3000, scale: 0.5, thumb: 1280 };
  let zoomZ = 0;
  let entering = false;
  let cards = [];
  let railButtons = [];
  let signature = '';

  const nameOf = (it) => (it.plus ? 'Ny side' : (it.state.title || it.design.name));

  // ---------- Kort og løpebånd ----------
  function build() {
    const designs = getDesigns();
    signature = designs.map((d) => d.id).join(',');
    items = [...designs.map((d) => ({ design: d, state: load(d) })), { plus: true }];
    n = items.length;
    step = 360 / n;

    cards = items.map((it, i) => {
      const clip = h('div', { class: 'card-clip' });
      const shade = h('div', { class: 'card-shade' });
      const frame = h('div', { class: 'card-frame' }, clip, shade);
      const card = h('div', { class: `card${it.plus ? ' card-plus' : ''}`, 'data-index': String(i), 'aria-hidden': 'true' }, frame);
      let view = null;
      if (it.plus) {
        clip.append(h('div', { class: 'plus-face' }, h('span', { class: 'plus-mark' }, '+'), h('span', { class: 'plus-text' }, 'Tom side')));
      } else {
        const host = h('div', { class: 'card-host' });
        clip.append(host);
        view = createView(host, it.design);
      }
      return { card, view, shade, host: clip.firstChild, vis: null, dim: null, live: null };
    });
    ring.replaceChildren(...cards.map((c) => c.card));

    railButtons = [];
    const rail = $('#rail');
    rail.replaceChildren();
    for (let copy = 0; copy < 2; copy++) {
      for (const [i] of items.entries()) {
        const b = h('button', { type: 'button', 'data-index': String(i), tabindex: copy ? '-1' : null, 'aria-hidden': copy ? 'true' : null });
        b.addEventListener('click', () => goTo(i));
        railButtons.push(b);
        rail.append(b);
      }
    }
    $('#count-all').textContent = `/${String(n).padStart(2, '0')}`;
    active = -1;
  }

  function refresh() {
    for (const [i, it] of items.entries()) {
      if (it.plus) continue;
      it.state = load(it.design);
      cards[i].view.update(it.state);
    }
    for (const b of railButtons) {
      const it = items[Number(b.dataset.index)];
      b.textContent = nameOf(it);
      b.style.fontFamily = it.plus ? '' : fontStack(it.state.fonts.heading);
    }
  }

  function layout() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const mobile = vw < 700;
    // Forhåndsvisningene rendres i mobilbredde på små skjermer.
    const thumb = mobile ? 390 : 1280;
    const free = Math.max(300, vh - (mobile ? 260 : 300));
    let w, hgt;
    if (mobile) { w = Math.round(vw * 0.62); hgt = Math.round(Math.min(free * 0.84, w * 1.6)); }
    else { hgt = Math.round(Math.min(free * 0.82, 640)); w = Math.round(Math.min(vw * 0.3, hgt * 1.3)); }
    // Hvert design henger i en ramme; rammene står rundt en akse med litt luft imellom.
    const mat = mobile ? 8 : 12;
    const gap = mobile ? 14 : 26;
    const iw = w - mat * 2, ih = hgt - mat * 2;
    const r = ((w + gap) / 2) / Math.tan(Math.PI / Math.max(3, n));
    const P = Math.max(1600, r * 3.4);
    geo = { w, h: hgt, iw, ih, r, P, scale: iw / thumb, thumb };
    stage.style.setProperty('--mat', `${mat}px`);
    stage.style.setProperty('--card-w', `${w}px`);
    stage.style.setProperty('--card-h', `${hgt}px`);
    stage.style.setProperty('--persp', `${P}px`);
    for (const [i, c] of cards.entries()) {
      c.card.style.transform = `rotateY(${i * step}deg) translateZ(${r}px)`;
      if (c.view) {
        c.host.style.width = `${thumb}px`;
        c.host.style.transform = `scale(${geo.scale})`;
        c.host.style.height = `${Math.ceil(ih / geo.scale)}px`;
      }
    }
    fitName();
    fitLogo();
    paint();
  }

  const norm = (a) => ((a % 360) + 540) % 360 - 180;

  function paint() {
    ring.style.transform = `translateZ(${zoomZ - geo.r}px) rotateY(${-rot}deg)`;
    const half = window.innerWidth / 2 + 24;
    for (const [i, c] of cards.entries()) {
      const a = Math.abs(norm(i * step - rot));
      // Veggene som vender bort eller ligger utenfor skjermen, tegnes ikke;
      // de på siden får slukket lyset.
      const rad = (a * Math.PI) / 180;
      const ex = geo.r * Math.sin(rad) - (geo.w / 2) * Math.cos(rad);
      const ez = geo.r * Math.cos(rad) + (geo.w / 2) * Math.sin(rad) - geo.r + zoomZ;
      const vis = a - step / 2 < 90 && (ex <= 0 || (ex * geo.P) / Math.max(1, geo.P - ez) < half);
      if (vis !== c.vis) { c.vis = vis; c.card.classList.toggle('is-off', !vis); }
      const dim = Math.min(0.82, (a / step) * 0.42).toFixed(3);
      if (dim !== c.dim) { c.dim = dim; c.shade.style.opacity = dim; }
    }
    syncLive();
    const idx = ((Math.round(rot / step) % n) + n) % n;
    if (idx !== active) setActive(idx);
  }

  // Bare designet foran får kjøre animasjonene sine.
  let wheelVisible = false;
  function syncLive() {
    for (const [i, c] of cards.entries()) {
      if (!c.view) continue;
      const a = Math.abs(norm(i * step - rot));
      const live = wheelVisible && c.vis && a < step * 0.5;
      if (live !== c.live) { c.live = live; c.host.classList.toggle('is-paused', !live); }
    }
  }

  // Går inn i veggen foran: kameraet flytter seg frem til veggen fyller skjermen.
  function zoomTarget() {
    const S = Math.max(window.innerWidth / geo.iw, wheelSec.clientHeight / geo.ih) * 1.04;
    return geo.P * (1 - 1 / S);
  }
  function runZoom(from, to, ms, ease, done) {
    const t0 = performance.now();
    const loop = (now) => {
      const p = Math.min(1, (now - t0) / ms);
      zoomZ = from + (to - from) * ease(p);
      paint();
      if (p < 1) requestAnimationFrame(loop);
      else done?.();
    };
    requestAnimationFrame(loop);
  }
  function enterRoom(go) {
    if (entering) return;
    if (reduceMotion.matches) { go(); return; }
    entering = true;
    cancelAnimationFrame(raf); raf = 0; rot = target = snap(rot);
    wheelSec.classList.add('is-entering');
    runZoom(0, zoomTarget(), ENTER_MS, (p) => p * p * p, () => { entering = false; go(); });
  }
  function leaveRoom() {
    if (reduceMotion.matches) return;
    zoomZ = zoomTarget();
    paint();
    wheelSec.classList.add('is-entering');
    requestAnimationFrame(() => wheelSec.classList.remove('is-entering'));
    runZoom(zoomZ, 0, 760, (p) => 1 - (1 - p) ** 3);
  }

  // ---------- Tema og navn ----------
  function setActive(idx) {
    if (active >= 0 && cards[active]) cards[active].card.classList.remove('is-front');
    active = idx;
    cards[idx].card.classList.add('is-front');
    const it = items[idx];
    const theme = it.plus ? PLUS_THEME : it.state.tokens;
    const root = document.documentElement.style;
    root.setProperty('--hub-bg', theme.bg);
    root.setProperty('--hub-ink', theme.text);
    root.setProperty('--hub-accent', theme.accent);
    $('#count-cur').textContent = String(idx + 1).padStart(2, '0');
    $('#live').textContent = it.plus ? 'Ny side. Lag en tom side og bygg den opp selv.' : `${nameOf(it)}. ${it.design.description}`;
    const sw = $('#dock-swatches');
    sw.hidden = !!it.plus;
    sw.replaceChildren(...(it.plus ? [] : ['bg', 'surface', 'accent', 'accent2', 'text'].map((k) => {
      const li = h('li');
      li.style.background = it.state.tokens[k];
      return li;
    })));
    $('#dock-edited').hidden = it.plus || isPristine(it.design, it.state);
    const open = $('#open-btn');
    open.href = it.plus ? '#/' : `#/d/${it.design.id}`;
    open.textContent = it.plus ? 'Lag ny side' : 'Åpne';
    open.setAttribute('aria-label', it.plus ? 'Lag en ny, tom side' : `Åpne ${nameOf(it)}`);
    for (const b of railButtons) b.classList.toggle('is-active', Number(b.dataset.index) === idx);
    setName(nameOf(it), it.plus ? 'Unbounded' : it.state.fonts.heading);
  }

  $('#open-btn').addEventListener('click', (e) => {
    e.preventDefault();
    activate(active);
  });

  const nameEl = $('#bigname');
  function setName(name, font) {
    nameEl.style.fontFamily = fontStack(font);
    nameEl.replaceChildren(...[...name].map((ch) => h('i', {}, ch)));
    fitName();
    if (reduceMotion.matches) return;
    [...nameEl.children].forEach((el, i) => {
      el.animate(
        [{ transform: 'translateY(55%) rotate(5deg)', opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 700, delay: i * 35, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'backwards' },
      );
    });
  }

  function fitName() {
    nameEl.style.fontSize = '100px';
    const w = nameEl.scrollWidth || 1;
    const size = Math.min((window.innerWidth * 0.96 / w) * 100, window.innerHeight * 0.62);
    nameEl.style.fontSize = `${size}px`;
  }

  // ---------- ASCII-logoen ----------
  const logo = $('#logo');
  let cells = [];
  let logoCols = 1;
  let logoRows = 6;
  let logoKey = '';
  // På smale skjermer står HUB under DESIGN, så logoen kan bli større.
  function buildLogo() {
    const words = window.innerWidth < 700 ? ['DESIGN', 'HUB'] : ['DESIGNHUB'];
    if (words.join() === logoKey) return;
    logoKey = words.join();
    cells = [];
    logo.replaceChildren();
    let row = 0;
    for (const [wi, word] of words.entries()) {
      for (let r = 0; r < 6; r++) {
        const line = h('span', { class: 'logo-line' });
        let col = 0;
        for (const letter of word) {
          for (const ch of GLYPHS[letter][r]) {
            if (ch === ' ') line.append(' ');
            else if (ch === '█') {
              const el = h('b', {}, ch);
              cells.push({ el, c: col, r: row, shown: ch });
              line.append(el);
            } else line.append(h('i', {}, ch));
            col++;
          }
        }
        logo.append(line, '\n');
        row++;
      }
      if (wi < words.length - 1) { logo.append('\n'); row++; }
    }
    logo.lastChild.remove();
    logoRows = row;
    logoCols = cells.reduce((m, c) => Math.max(m, c.c), 0) + 1;
  }
  const setCell = (cell, ch) => { if (cell.shown !== ch) { cell.el.textContent = ch; cell.shown = ch; } };

  function fitLogo() {
    buildLogo();
    logo.style.fontSize = '20px';
    const w = logo.scrollWidth || 1;
    const hgt = logo.scrollHeight || 1;
    const size = Math.min((window.innerWidth * (window.innerWidth < 700 ? 0.92 : 0.86) / w) * 20, (window.innerHeight * 0.5 / hgt) * 20);
    logo.style.fontSize = `${size}px`;
  }

  // Blokkene smelter til skygger rundt pekeren.
  let logoRaf = 0, lp = null, decoding = false;
  function shadeLogo() {
    logoRaf = 0;
    if (decoding) return;
    if (!lp) { for (const cell of cells) setCell(cell, '█'); return; }
    const rect = logo.getBoundingClientRect();
    const cw = rect.width / logoCols;
    const lh = rect.height / logoRows;
    const col = (lp.x - rect.left) / cw;
    const row = (lp.y - rect.top) / lh;
    const ratio = lh / cw;
    for (const cell of cells) {
      const d = Math.hypot(cell.c + 0.5 - col, (cell.r + 0.5 - row) * ratio);
      setCell(cell, d < 2.2 ? '░' : d < 3.8 ? '▒' : d < 5.4 ? '▓' : '█');
    }
  }
  const intro = $('#intro');
  intro.addEventListener('pointermove', (e) => {
    if (reduceMotion.matches || e.pointerType !== 'mouse') return;
    lp = { x: e.clientX, y: e.clientY };
    if (!logoRaf) logoRaf = requestAnimationFrame(shadeLogo);
  });
  intro.addEventListener('pointerleave', () => { lp = null; if (!logoRaf) logoRaf = requestAnimationFrame(shadeLogo); });

  // Avkoding: en bølge som går fra venstre, med tilfeldige skygger foran seg.
  function decodeLogo() {
    if (reduceMotion.matches) return;
    decoding = true;
    const t0 = performance.now();
    const dur = 1100;
    const loop = (now) => {
      const front = ((now - t0) / dur) * (logoCols + 12);
      for (const cell of cells) {
        const d = front - cell.c - cell.r * 0.8;
        if (d > 8) setCell(cell, '█');
        else if (d > 0) setCell(cell, SHADES[Math.floor(Math.random() * 3)]);
        else setCell(cell, ' ');
      }
      logo.classList.add('is-live');
      if (front < logoCols + 14) requestAnimationFrame(loop);
      else { decoding = false; shadeLogo(); }
    };
    for (const cell of cells) setCell(cell, ' ');
    requestAnimationFrame(loop);
  }

  // ---------- Rulling mellom logo og hjul ----------
  const scrollBehavior = () => (reduceMotion.matches ? 'auto' : 'smooth');
  $('#scroll-cue').addEventListener('click', () => wheelSec.scrollIntoView({ behavior: scrollBehavior() }));

  let spinPending = false, warming = false;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      wheelVisible = e.isIntersecting;
      if (cards.length) syncLive();
      if (e.intersectionRatio >= 0.45 && spinPending && !warming) {
        spinPending = false;
        if (reduceMotion.matches) return;
        introSpin();
      }
    }
  }, { threshold: [0, 0.45] });
  io.observe(wheelSec);

  // Første gang hjulet kommer til syne, glir det rolig inn de siste par stegene.
  function introSpin() {
    if (drag || entering) return;
    cancelAnimationFrame(raf); raf = 0; lastT = 0;
    const end = target, from = end - step * 1.6;
    const t0 = performance.now(), ms = 1500;
    const ease = (p) => 1 - (1 - p) ** 4;
    rot = from; paint();
    const loop = (now) => {
      if (drag) return;
      if (target !== end) { raf = 0; animate(); return; }
      const p = Math.min(1, (now - t0) / ms);
      rot = from + (end - from) * ease(p);
      paint();
      if (p < 1) raf = requestAnimationFrame(loop);
      else raf = 0;
    };
    raf = requestAnimationFrame(loop);
  }

  // ---------- Animasjon ----------
  function tick(now) {
    const dt = Math.min(0.05, (now - (lastT || now)) / 1000);
    lastT = now;
    const diff = target - rot;
    if (Math.abs(diff) < 0.02) { rot = target; paint(); raf = 0; lastT = 0; return; }
    rot += diff * (1 - Math.exp(-dt * 8));
    paint();
    raf = requestAnimationFrame(tick);
  }
  function animate() {
    if (reduceMotion.matches) { rot = target; paint(); return; }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  const snap = (a) => Math.round(a / step) * step;
  function go(delta) { target = snap(target) + delta * step; animate(); }
  function goTo(i) { const c = snap(target); target = c + norm(i * step - c); animate(); }

  function activate(i) {
    enterRoom(() => {
      if (items[i].plus) onCreate();
      else onOpen(items[i].design.id);
    });
  }

  // ---------- Boblepekeren ----------
  const cursor = $('#cursor');
  const bubble = $('#bubble');
  const cursorLabel = $('#cursor-label');
  let cx = -200, cy = -200, tx = -200, ty = -200, cursorRaf = 0;
  let holding = null;
  let drag = null;
  let grow = 1;
  let nudgeUntil = 0;

  function moveCursor() {
    cx += (tx - cx) * 0.28;
    cy += (ty - cy) * 0.28;
    cursor.style.translate = `${cx}px ${cy}px`;
    cursorRaf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.3 ? requestAnimationFrame(moveCursor) : 0;
  }
  // null: skjult. '': liten boble. 'link': mellomstor. Annen tekst: stor boble med tekst.
  function setCursor(label) {
    cursor.classList.toggle('is-on', label !== null);
    cursor.classList.toggle('is-big', !!label && label !== 'link');
    cursor.classList.toggle('is-link', label === 'link');
    if (label && label !== 'link') cursorLabel.textContent = label;
  }
  function cursorFor(el) {
    if (drag?.moved) return 'Dra';
    if (holding) return 'Hold';
    const cardEl = el.closest?.('.card');
    if (cardEl && Number(cardEl.dataset.index) === active && performance.now() < nudgeUntil) return 'Hold inne';
    if (cardEl) return Number(cardEl.dataset.index) === active ? (items[active].plus ? 'Lag' : 'Hold') : 'Vis';
    if (el.closest?.('.rail button')) return 'Vis';
    if (el.closest?.('.stage')) return 'Dra';
    if (el.closest?.('a, button')) return 'link';
    if (el.closest?.('#hub')) return '';
    return null;
  }
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || $('#hub').hidden) return;
    tx = e.clientX; ty = e.clientY;
    if (cx < -100) { cx = tx; cy = ty; }
    if (!cursor.classList.contains('is-popped')) setCursor(cursorFor(e.target));
    if (!cursorRaf) cursorRaf = requestAnimationFrame(moveCursor);
  });
  document.documentElement.addEventListener('pointerleave', () => setCursor(null));
  window.addEventListener('scroll', () => {
    if (holding) cancelHold();
  }, { passive: true });

  function setGrow(g) {
    grow = g;
    bubble.style.scale = String(g);
  }

  function startHold() {
    const start = performance.now();
    holding = { raf: 0 };
    setCursor(items[active].plus ? 'Lag' : 'Hold');
    cursor.classList.add('is-holding');
    const loop = (now) => {
      if (!holding) return;
      const p = Math.min(1, (now - start) / HOLD_MS);
      // Rask start, så langsommere mot slutten, som en boble som blåses opp.
      setGrow(1 + 0.75 * (1 - (1 - p) ** 2.2));
      if (p >= 1) { pop(); return; }
      holding.raf = requestAnimationFrame(loop);
    };
    holding.raf = requestAnimationFrame(loop);
  }

  function cancelHold() {
    if (!holding) return;
    cancelAnimationFrame(holding.raf);
    holding = null;
    cursor.classList.remove('is-holding');
    const from = grow;
    setGrow(1);
    if (from > 1.01 && !reduceMotion.matches) {
      bubble.animate([{ scale: String(from) }, { scale: '0.92' }, { scale: '1' }], { duration: 380, easing: 'cubic-bezier(.3, 1.4, .5, 1)' });
    }
  }

  function pop() {
    const idx = active;
    cancelAnimationFrame(holding.raf);
    holding = null;
    drag = null;
    cursor.classList.remove('is-holding');
    if (!reduceMotion.matches) spray(cx, cy, 48 * grow);
    cursor.classList.add('is-popped');
    setGrow(1);
    setTimeout(() => {
      cursor.classList.remove('is-popped');
      setCursor(null);
      activate(idx);
    }, reduceMotion.matches ? 0 : 90);
  }

  // Dråper og et lysglimt der boblen var.
  function spray(x, y, radius) {
    const flash = h('span', { class: 'pop-flash' });
    flash.style.left = `${x}px`;
    flash.style.top = `${y}px`;
    flash.style.width = flash.style.height = `${radius * 2}px`;
    document.body.append(flash);
    flash.animate([{ scale: '1', opacity: 0.9 }, { scale: '1.35', opacity: 0 }], { duration: 300, easing: 'cubic-bezier(.2, .8, .2, 1)' }).onfinish = () => flash.remove();

    const count = 16;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const size = 4 + Math.random() * 7;
      const dist = radius * (0.35 + Math.random() * 0.75);
      const sx = Math.cos(a) * radius * 0.9;
      const sy = Math.sin(a) * radius * 0.9;
      const ex = sx + Math.cos(a) * dist;
      const ey = sy + Math.sin(a) * dist;
      const drop = h('span', { class: 'drop' });
      drop.style.left = `${x}px`;
      drop.style.top = `${y}px`;
      drop.style.width = drop.style.height = `${size}px`;
      document.body.append(drop);
      drop.animate([
        { transform: `translate(${sx}px, ${sy}px) scale(1)`, opacity: 1 },
        { transform: `translate(${ex}px, ${ey}px) scale(.8)`, opacity: 0.9, offset: 0.55 },
        { transform: `translate(${ex}px, ${ey + 26 + Math.random() * 20}px) scale(.2)`, opacity: 0 },
      ], { duration: 520 + Math.random() * 200, easing: 'cubic-bezier(.15, .7, .3, 1)' }).onfinish = () => drop.remove();
    }
  }

  // ---------- Dra ----------
  stage.addEventListener('contextmenu', (e) => e.preventDefault());
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const cardEl = e.target.closest('.card');
    const idx = cardEl ? Number(cardEl.dataset.index) : -1;
    drag = { x: e.clientX, startRot: rot, moved: false, lastX: e.clientX, lastT: performance.now(), card: idx, id: e.pointerId, type: e.pointerType };
    velocity = 0;
    cancelAnimationFrame(raf); raf = 0; lastT = 0;
    if (idx === active && e.pointerType === 'mouse') startHold();
  });

  window.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) {
      drag.moved = true;
      cancelHold();
      stage.setPointerCapture?.(e.pointerId);
    }
    if (!drag.moved) return;
    const degPerPx = (360 / (2 * Math.PI * geo.r)) * 1.1;
    rot = drag.startRot - dx * degPerPx;
    target = rot;
    const now = performance.now();
    velocity = (-(e.clientX - drag.lastX) * degPerPx) / Math.max(1, now - drag.lastT) * 16;
    drag.lastX = e.clientX; drag.lastT = now;
    paint();
  });

  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    const wasHolding = !!holding;
    cancelHold();
    if (d.moved) {
      // Slipp lander på nærmeste design; et kast flytter høyst ett ekstra.
      const fling = Math.max(-step * 0.55, Math.min(step * 0.55, velocity * 6));
      target = snap(rot + fling); animate(); return;
    }
    if (d.card < 0) return;
    if (d.card !== active) { goTo(d.card); return; }
    if (d.type !== 'mouse') { activate(active); return; }
    if (wasHolding) {
      cursor.classList.remove('nudge');
      void cursor.offsetWidth;
      cursor.classList.add('nudge');
      cursorLabel.textContent = 'Hold inne';
      nudgeUntil = performance.now() + 1400;
    }
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  // ---------- Hjul og tastatur ----------
  // Loddrett rulling flytter siden; sidelengs (eller Shift) snurrer sylinderen.
  // Én sveip er ett steg: etter et steg ignoreres resten av sveipen (også
  // styrefeltets etterslep) til hjulet har vært i ro en liten stund.
  let wheelAcc = 0, wheelSpent = false, wheelIdle = 0, wheelLast = 0;
  stage.addEventListener('wheel', (e) => {
    const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    const delta = horizontal ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (!delta) return;
    e.preventDefault();
    const now = performance.now();
    clearTimeout(wheelIdle);
    wheelIdle = setTimeout(() => { wheelSpent = false; wheelAcc = 0; }, 160);
    if (wheelSpent) {
      // En tydelig ny sveip midt i etterslepet teller likevel, men aldri tettere enn 450 ms.
      if (Math.abs(delta) > 60 && now - wheelLast > 450) wheelSpent = false;
      else return;
    }
    wheelAcc += delta;
    if (Math.abs(wheelAcc) > 30) { go(Math.sign(wheelAcc)); wheelAcc = 0; wheelSpent = true; wheelLast = now; }
  }, { passive: false });

  window.addEventListener('keydown', (e) => {
    if ($('#hub').hidden) return;
    if (e.target.closest?.('input, textarea, select')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    else if ((e.key === 'Enter' || e.key === ' ') && e.target === stage) { e.preventDefault(); activate(active); }
  });

  let resizeT = 0;
  window.addEventListener('resize', () => { clearTimeout(resizeT); resizeT = setTimeout(layout, 80); });

  // ---------- Laster ----------
  // Mens lasteskjermen dekker alt, vises hjulet et øyeblikk under den, slik at
  // nettleseren har tegnet veggene før du ruller ned til dem.
  const frames = (k) => new Promise((res) => { const f = () => (--k ? requestAnimationFrame(f) : res()); requestAnimationFrame(f); });
  async function prewarm() {
    warming = true;
    const y = window.scrollY;
    const root = document.documentElement;
    root.style.scrollSnapType = 'none';
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, wheelSec.offsetTop);
    await frames(3);
    window.scrollTo(0, y);
    root.style.scrollSnapType = '';
    root.style.scrollBehavior = '';
    await frames(2);
    warming = false;
  }

  async function runIntro() {
    const loader = $('#loader');
    if (!loader) return;
    if (reduceMotion.matches) { loader.remove(); return; }
    const num = $('#loader-num');
    const t0 = performance.now();
    let ready = false;
    document.fonts.ready.then(() => { ready = true; });
    let shown = 0;
    await new Promise((resolve) => {
      const loop = (now) => {
        const goal = ready ? 100 : Math.min(88, ((now - t0) / 900) * 88);
        shown = Math.min(100, shown + (goal - shown) * 0.16 + (ready ? 0.8 : 0));
        num.textContent = String(Math.floor(shown)).padStart(3, '0');
        if (shown >= 100 && now - t0 > 750) resolve();
        else requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    });
    fitName();
    fitLogo();
    await prewarm();
    loader.classList.add('is-done');
    setTimeout(decodeLogo, 250);
    setTimeout(() => loader.remove(), 1000);
  }

  build();
  refresh();
  layout();

  return {
    intro() {
      spinPending = true;
      runIntro();
    },
    skipIntro() { $('#loader')?.remove(); },
    hideCursor() { cancelHold(); setCursor(null); },
    show(focusId, { toWheel = false } = {}) {
      if (getDesigns().map((d) => d.id).join(',') !== signature) build();
      refresh();
      if (focusId) {
        const i = items.findIndex((it) => !it.plus && it.design.id === focusId);
        if (i >= 0) { target = snap(target) + norm(i * step - snap(target)); rot = target; }
      }
      layout();
      active = -1;
      paint();
      if (toWheel) {
        spinPending = false;
        wheelSec.scrollIntoView({ behavior: 'auto' });
        leaveRoom();
      }
    },
  };
}
