// Editoren: tilpass farger, typografi, form, rekkefølge, tekst og plassering.

import { h, s, $, $$ } from './core/h.js';
import { createView, BASE_CSS } from './core/render.js';
import { load, save, clear, defaultState, TOKEN_KEYS, MAX_TEXT, MAX_TITLE, MAX_BLOCKS } from './core/store.js';
import { FONT_NAMES, FONTS, fontStack } from './core/fonts.js';
import { normalizeHex, rotateHue, invertLightness } from './core/color.js';

const TOKEN_LABELS = {
  bg: 'Bakgrunn',
  surface: 'Flater',
  text: 'Tekst',
  muted: 'Dempet tekst',
  accent: 'Aksent',
  accent2: 'Aksent 2',
};

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop', width: 1280 },
  { id: 'tablet', label: 'Nettbrett', width: 820 },
  { id: 'mobile', label: 'Mobil', width: 390 },
];

const MODES = [
  { id: 'view', label: 'Se', hint: 'Velg Flytt eller Tekst for å redigere direkte på siden.' },
  { id: 'move', label: 'Flytt', hint: 'Dra elementer dit du vil ha dem. Hold Shift for fri plassering, dobbeltklikk for å sette tilbake.' },
  { id: 'text', label: 'Tekst', hint: 'Klikk på en tekst og skriv. Enter lagrer.' },
];

const PLAINTEXT_OK = (() => {
  const el = document.createElement('div');
  el.contentEditable = 'plaintext-only';
  return el.contentEditable === 'plaintext-only';
})();

const icon = (d) => s('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, s('path', { d }));
const ICONS = {
  back: 'M15 5l-7 7 7 7',
  undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
  redo: 'M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3',
  download: 'M12 4v11M7 10l5 5 5-5M5 20h14',
  up: 'M6 15l6-6 6 6',
  down: 'M6 9l6 6 6-6',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  eyeOff: 'M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a10 10 0 0 0 5.4-1.6',
  trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
  plus: 'M12 5v14M5 12h14',
  grip: 'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01',
};

export function createEditor(root, { onBack, toast, onDelete }) {
  let design = null;
  let state = null;
  let view = null;
  let mode = 'view';
  let viewport = 'desktop';
  let scale = 1;
  let history = [];
  let hIndex = 0;
  let hueBase = null;

  // ---------- Oppbygging ----------
  const title = h('h1', { class: 'ed-title' });
  const status = h('span', { class: 'ed-status', 'aria-live': 'polite' });
  const undoBtn = h('button', { class: 'btn btn-quiet icon-btn', type: 'button', 'aria-label': 'Angre', title: 'Angre (Cmd/Ctrl+Z)' }, icon(ICONS.undo));
  const redoBtn = h('button', { class: 'btn btn-quiet icon-btn', type: 'button', 'aria-label': 'Gjør om', title: 'Gjør om (Shift+Cmd/Ctrl+Z)' }, icon(ICONS.redo));
  const exportBtn = h('button', { class: 'btn btn-primary', type: 'button' }, icon(ICONS.download), 'Last ned HTML');

  const seg = (items, current, onPick, label) => {
    const wrap = h('div', { class: 'seg', role: 'radiogroup', 'aria-label': label });
    for (const it of items) {
      const b = h('button', { type: 'button', role: 'radio', 'data-id': it.id, 'aria-checked': String(it.id === current) }, it.label);
      b.addEventListener('click', () => onPick(it.id));
      wrap.append(b);
    }
    return wrap;
  };
  const setSeg = (wrap, id) => $$('button', wrap).forEach((b) => b.setAttribute('aria-checked', String(b.dataset.id === id)));

  const vpSeg = seg(VIEWPORTS, viewport, (id) => { viewport = id; setSeg(vpSeg, id); fit(); }, 'Skjermstørrelse');
  const modeSeg = seg(MODES, mode, (id) => setMode(id), 'Verktøy');
  const modeHint = h('p', { class: 'mode-hint' });

  const backBtn = h('a', { class: 'btn btn-quiet', href: '#/' }, icon(ICONS.back), 'Alle design');

  const bar = h('header', { class: 'ed-bar glass' },
    h('div', { class: 'ed-bar-left' }, backBtn, h('div', { class: 'ed-titles' }, title, status)),
    h('div', { class: 'ed-bar-mid' }, modeSeg, vpSeg),
    h('div', { class: 'ed-bar-right' }, undoBtn, redoBtn, exportBtn));

  let host = h('div', { class: 'ed-host' });
  const frame = h('div', { class: 'ed-frame' }, host);
  const canvas = h('div', { class: 'ed-canvas' }, modeHint, frame);
  const panel = h('aside', { class: 'ed-panel glass', 'aria-label': 'Innstillinger' });

  root.replaceChildren(bar, h('div', { class: 'ed-body' }, canvas, panel));

  // ---------- Tilstand og historikk ----------
  function snapshot() { return JSON.stringify(state); }
  const pageName = () => (design.dynamic && state.title) || design.name;
  const sectionDefs = () => (design.dynamic ? design.sectionsFor(state) : design.sections);

  function commit() {
    const snap = snapshot();
    if (snap === history[hIndex]) return;
    history = history.slice(0, hIndex + 1);
    history.push(snap);
    if (history.length > 100) history.shift();
    hIndex = history.length - 1;
    persist();
    syncHistoryButtons();
  }

  function persist() {
    const ok = save(design, state);
    status.textContent = ok ? 'Lagret i nettleseren' : 'Kunne ikke lagre. Nettleseren blokkerer lokal lagring.';
  }

  function syncHistoryButtons() {
    undoBtn.disabled = hIndex <= 0;
    redoBtn.disabled = hIndex >= history.length - 1;
  }

  function restore(i) {
    hIndex = i;
    state = JSON.parse(history[i]);
    title.textContent = pageName();
    persist();
    refreshAll();
    syncHistoryButtons();
  }
  undoBtn.addEventListener('click', () => hIndex > 0 && restore(hIndex - 1));
  redoBtn.addEventListener('click', () => hIndex < history.length - 1 && restore(hIndex + 1));

  // ---------- Visning ----------
  function renderView(structure = true) {
    view.update(state, { structure });
    // Rommet rundt siden følger sidens bakgrunn.
    const rs = document.documentElement.style;
    rs.setProperty('--hub-bg', state.tokens.bg);
    rs.setProperty('--hub-ink', state.tokens.text);
    rs.setProperty('--hub-accent', state.tokens.accent);
    view.page.dataset.mode = mode;
    if (structure) applyMode();
  }

  function refreshAll() {
    renderView(true);
    buildPanel();
  }

  function fit() {
    const vp = VIEWPORTS.find((v) => v.id === viewport);
    const cs = getComputedStyle(canvas);
    const avail = canvas.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    scale = Math.min(1, avail / vp.width);
    host.style.width = `${vp.width}px`;
    host.style.transform = `scale(${scale})`;
    frame.style.width = `${Math.round(vp.width * scale)}px`;
    frame.style.height = `${Math.ceil(host.offsetHeight * scale)}px`;
    frame.dataset.vp = viewport;
  }
  const ro = new ResizeObserver(() => { if (design) fit(); });
  ro.observe(host);
  ro.observe(canvas);

  // ---------- Moduser: flytt og tekst ----------
  function setMode(id) {
    mode = id;
    setSeg(modeSeg, id);
    modeHint.textContent = MODES.find((m) => m.id === id).hint;
    if (view) { view.page.dataset.mode = mode; applyMode(); }
  }

  function applyMode() {
    for (const el of view.page.querySelectorAll('[data-t]')) {
      if (mode === 'text') {
        el.contentEditable = PLAINTEXT_OK ? 'plaintext-only' : 'true';
        el.spellcheck = false;
      } else {
        el.removeAttribute('contenteditable');
      }
    }
  }

  function bindCanvas() {
    const page = view.page;

    page.addEventListener('pointerdown', (e) => {
      if (mode !== 'move' || e.button !== 0) return;
      const el = e.target.closest('[data-key]');
      if (!el) return;
      e.preventDefault();
      const key = el.dataset.key;
      const start = state.moves[key] || [0, 0];
      const sx = e.clientX, sy = e.clientY;
      let cur = start;
      el.setPointerCapture(e.pointerId);
      el.classList.add('is-dragging');
      if (getComputedStyle(el).position === 'static') el.classList.add('lift');
      const onMove = (ev) => {
        let x = start[0] + (ev.clientX - sx) / scale;
        let y = start[1] + (ev.clientY - sy) / scale;
        if (!ev.shiftKey) { x = Math.round(x / 8) * 8; y = Math.round(y / 8) * 8; }
        cur = [Math.round(x), Math.round(y)];
        el.style.translate = `${cur[0]}px ${cur[1]}px`;
      };
      const onUp = () => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerup', onUp);
        el.removeEventListener('pointercancel', onUp);
        el.classList.remove('is-dragging', 'lift');
        if (cur[0] === 0 && cur[1] === 0) { delete state.moves[key]; el.removeAttribute('data-moved'); }
        else { state.moves[key] = cur; el.dataset.moved = ''; }
        commit();
        syncMoveCount();
      };
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerup', onUp);
      el.addEventListener('pointercancel', onUp);
    });

    page.addEventListener('dblclick', (e) => {
      if (mode !== 'move') return;
      const el = e.target.closest('[data-key]');
      if (!el || !state.moves[el.dataset.key]) return;
      delete state.moves[el.dataset.key];
      el.style.translate = '';
      el.removeAttribute('data-moved');
      commit();
      syncMoveCount();
    });

    page.addEventListener('input', (e) => {
      const el = e.target.closest('[data-t]');
      if (!el || mode !== 'text') return;
      const key = el.dataset.key;
      let txt = el.textContent;
      if (txt.length > MAX_TEXT) { txt = txt.slice(0, MAX_TEXT); el.textContent = txt; }
      if (txt === view.defaults.get(key)) delete state.texts[key];
      else state.texts[key] = txt;
      persist();
    });

    page.addEventListener('focusout', (e) => {
      if (mode === 'text' && e.target.closest && e.target.closest('[data-t]')) commit();
    });

    page.addEventListener('keydown', (e) => {
      if (mode !== 'text' || !e.target.closest('[data-t]')) return;
      if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); e.target.blur(); }
    });

    // Lim inn som ren tekst der plaintext-only ikke støttes.
    page.addEventListener('paste', (e) => {
      if (mode !== 'text' || PLAINTEXT_OK) return;
      e.preventDefault();
      const text = (e.clipboardData?.getData('text/plain') || '').replace(/\s+/g, ' ');
      const sel = view.root.getSelection ? view.root.getSelection() : document.getSelection();
      if (!sel || !sel.rangeCount) return;
      const range = sel.getRangeAt(0);
      range.deleteContents();
      range.insertNode(document.createTextNode(text));
      range.collapse(false);
      e.target.dispatchEvent(new Event('input', { bubbles: true }));
    });

    page.addEventListener('drop', (e) => e.preventDefault());
  }

  // ---------- Panel ----------
  let moveCountEl = null;
  function syncMoveCount() {
    if (!moveCountEl) return;
    const n = Object.keys(state.moves).length;
    moveCountEl.textContent = n ? `${n} ${n === 1 ? 'element er flyttet' : 'elementer er flyttet'}.` : 'Ingen elementer er flyttet ennå.';
  }

  function group(titleText, ...kids) {
    return h('section', { class: 'pg' }, h('h2', { class: 'pg-title' }, titleText), ...kids);
  }

  function colorRow(key) {
    const val = state.tokens[key];
    const picker = h('input', { type: 'color', value: val, 'aria-label': `${TOKEN_LABELS[key]}, fargevelger` });
    const hex = h('input', { type: 'text', class: 'hex', value: val, maxlength: '7', spellcheck: 'false', 'aria-label': `${TOKEN_LABELS[key]}, hex-kode` });
    const swatch = h('label', { class: 'swatch' }, picker);
    swatch.style.setProperty('--c', val);
    const set = (v, final) => {
      state.tokens[key] = v;
      swatch.style.setProperty('--c', v);
      renderView(false);
      if (final) commit();
    };
    picker.addEventListener('input', () => { hex.value = picker.value; set(picker.value, false); });
    picker.addEventListener('change', () => set(picker.value, true));
    hex.addEventListener('input', () => {
      const v = normalizeHex(hex.value);
      hex.classList.toggle('bad', !v);
      if (v) { picker.value = v; set(v, false); }
    });
    hex.addEventListener('change', () => {
      const v = normalizeHex(hex.value);
      if (v) { hex.value = v; set(v, true); } else { hex.value = state.tokens[key]; hex.classList.remove('bad'); }
    });
    return h('div', { class: 'color-row' }, swatch, h('span', { class: 'color-name' }, TOKEN_LABELS[key]), hex);
  }

  function presetButton(p) {
    const dots = h('span', { class: 'preset-dots' }, ['bg', 'surface', 'accent', 'accent2', 'text'].map((k) => {
      const d = h('i');
      d.style.background = p.tokens[k];
      return d;
    }));
    const active = TOKEN_KEYS.every((k) => p.tokens[k] === state.tokens[k]);
    const b = h('button', { type: 'button', class: 'preset', 'aria-pressed': String(active) }, dots, h('span', {}, p.name));
    b.addEventListener('click', () => {
      state.tokens = { ...p.tokens };
      renderView(false);
      commit();
      buildPanel();
    });
    return b;
  }

  function slider({ label, min, max, stepVal, value, format, onInput, onChange }) {
    const out = h('output', {}, format(value));
    const input = h('input', { type: 'range', min: String(min), max: String(max), step: String(stepVal), value: String(value), 'aria-label': label });
    input.addEventListener('input', () => { out.textContent = format(Number(input.value)); onInput(Number(input.value)); });
    input.addEventListener('change', () => onChange(Number(input.value), input, out));
    return h('div', { class: 'slider' }, h('div', { class: 'slider-head' }, h('span', {}, label), out), input);
  }

  function fontSelect(which, label) {
    const sel = h('select', { 'aria-label': label }, FONT_NAMES.map((f) => h('option', { value: f, selected: f === state.fonts[which] }, f)));
    sel.style.fontFamily = fontStack(state.fonts[which]);
    sel.addEventListener('change', () => {
      if (!FONTS[sel.value]) return;
      state.fonts[which] = sel.value;
      sel.style.fontFamily = fontStack(sel.value);
      renderView(false);
      commit();
    });
    return h('label', { class: 'field' }, h('span', {}, label), sel);
  }

  function sectionList() {
    const list = h('ol', { class: 'sections' });
    let dragId = null;
    const defs = sectionDefs();
    state.order.forEach((id, i) => {
      const sec = defs.find((x) => x.id === id);
      if (!sec) return;
      const hidden = state.hidden.includes(id);
      const move = (dir) => {
        const j = i + dir;
        if (j < 0 || j >= state.order.length) return;
        const o = [...state.order];
        [o[i], o[j]] = [o[j], o[i]];
        state.order = o;
        renderView(true); commit(); buildPanel();
        $(`[data-sec="${id}"] .sec-${dir < 0 ? 'up' : 'down'}`, panel)?.focus();
      };
      const eye = h('button', { type: 'button', class: 'mini', 'aria-label': hidden ? `Vis ${sec.name}` : `Skjul ${sec.name}`, 'aria-pressed': String(!hidden) }, icon(hidden ? ICONS.eyeOff : ICONS.eye));
      eye.addEventListener('click', () => {
        state.hidden = hidden ? state.hidden.filter((x) => x !== id) : [...state.hidden, id];
        renderView(true); commit(); buildPanel();
      });
      const up = h('button', { type: 'button', class: 'mini sec-up', 'aria-label': `Flytt ${sec.name} opp`, disabled: i === 0 }, icon(ICONS.up));
      const down = h('button', { type: 'button', class: 'mini sec-down', 'aria-label': `Flytt ${sec.name} ned`, disabled: i === state.order.length - 1 }, icon(ICONS.down));
      up.addEventListener('click', () => move(-1));
      down.addEventListener('click', () => move(1));
      let del = null;
      if (design.dynamic) {
        del = h('button', { type: 'button', class: 'mini', 'aria-label': `Fjern ${sec.name}`, title: 'Fjern seksjonen' }, icon(ICONS.trash));
        del.addEventListener('click', () => removeBlock(id));
      }
      const li = h('li', { class: `sec${hidden ? ' is-hidden' : ''}`, draggable: 'true', 'data-sec': id },
        h('span', { class: 'grip', 'aria-hidden': 'true' }, icon(ICONS.grip)),
        h('span', { class: 'sec-name' }, sec.name), up, down, eye, del);
      li.addEventListener('dragstart', (e) => { dragId = id; li.classList.add('is-drag'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', id); });
      li.addEventListener('dragend', () => { dragId = null; li.classList.remove('is-drag'); $$('.sec', list).forEach((x) => x.classList.remove('drop-before', 'drop-after')); });
      li.addEventListener('dragover', (e) => {
        if (!dragId || dragId === id) return;
        e.preventDefault();
        const r = li.getBoundingClientRect();
        const after = e.clientY > r.top + r.height / 2;
        li.classList.toggle('drop-after', after);
        li.classList.toggle('drop-before', !after);
      });
      li.addEventListener('dragleave', () => li.classList.remove('drop-before', 'drop-after'));
      li.addEventListener('drop', (e) => {
        e.preventDefault();
        if (!dragId || dragId === id) return;
        const after = li.classList.contains('drop-after');
        const o = state.order.filter((x) => x !== dragId);
        o.splice(o.indexOf(id) + (after ? 1 : 0), 0, dragId);
        state.order = o;
        renderView(true); commit(); buildPanel();
      });
      list.append(li);
    });
    return list;
  }

  // ---------- Egne sider ----------
  function addBlock(type) {
    if (Object.keys(state.blocks).length >= MAX_BLOCKS) { toast(`En side kan ha opptil ${MAX_BLOCKS} seksjoner.`); return; }
    const next = Object.keys(state.blocks).reduce((m, k) => Math.max(m, Number(k.slice(1))), 0) + 1;
    const id = `b${next}`;
    state.blocks = { ...state.blocks, [id]: type };
    state.order = [...state.order, id];
    renderView(true); commit(); buildPanel();
    requestAnimationFrame(() => {
      const el = view.page.querySelector(`[data-section="${id}"]`);
      if (el) canvas.scrollTo({ top: Math.max(0, el.offsetTop * scale - 40), behavior: 'smooth' });
    });
  }

  function removeBlock(id) {
    const { [id]: _gone, ...rest } = state.blocks;
    state.blocks = rest;
    state.order = state.order.filter((x) => x !== id);
    state.hidden = state.hidden.filter((x) => x !== id);
    const prefix = `${id}.`;
    for (const k of Object.keys(state.moves)) if (k.startsWith(prefix)) delete state.moves[k];
    for (const k of Object.keys(state.texts)) if (k.startsWith(prefix)) delete state.texts[k];
    renderView(true); commit(); buildPanel();
    toast('Seksjonen er fjernet. Angre henter den tilbake.');
  }

  function pageGroups() {
    const name = h('input', { type: 'text', value: state.title, maxlength: String(MAX_TITLE), placeholder: design.name, 'aria-label': 'Navn på siden' });
    name.addEventListener('input', () => {
      state.title = name.value.replace(/\s+/g, ' ').trimStart().slice(0, MAX_TITLE);
      title.textContent = pageName();
      persist();
    });
    name.addEventListener('change', () => { state.title = state.title.trim(); commit(); });

    const lib = h('div', { class: 'blocks' }, Object.entries(design.blockTypes).map(([type, b]) => {
      const btn = h('button', { type: 'button', class: 'block-btn' }, icon(ICONS.plus), b.name);
      btn.addEventListener('click', () => addBlock(type));
      return btn;
    }));

    let armed = false;
    const del = h('button', { type: 'button', class: 'btn wide danger' }, 'Slett siden');
    del.addEventListener('click', () => {
      if (!armed) {
        armed = true;
        del.textContent = 'Trykk igjen for å slette for godt';
        setTimeout(() => { armed = false; del.textContent = 'Slett siden'; }, 4000);
        return;
      }
      onDelete?.(design.id);
    });

    return [
      group('Siden', h('label', { class: 'field' }, h('span', {}, 'Navn'), name), del),
      group('Legg til seksjon', h('p', { class: 'pg-note' }, 'Nye seksjoner havner nederst. Flytt dem i listen under.'), lib),
    ];
  }

  function buildPanel() {
    const scrollTop = panel.scrollTop;

    const hue = slider({
      label: 'Fargetone', min: -180, max: 180, stepVal: 1, value: 0, format: (v) => `${v > 0 ? '+' : ''}${v}°`,
      onInput: (v) => {
        if (!hueBase) hueBase = { ...state.tokens };
        for (const k of TOKEN_KEYS) state.tokens[k] = rotateHue(hueBase[k], v);
        renderView(false);
      },
      onChange: () => { hueBase = null; commit(); buildPanel(); },
    });

    const invert = h('button', { type: 'button', class: 'btn wide' }, 'Bytt mellom lys og mørk');
    invert.addEventListener('click', () => {
      for (const k of TOKEN_KEYS) state.tokens[k] = invertLightness(state.tokens[k]);
      renderView(false); commit(); buildPanel();
    });

    const radius = slider({
      label: 'Hjørner', min: 0, max: 48, stepVal: 1, value: state.radius, format: (v) => `${v} px`,
      onInput: (v) => { state.radius = v; renderView(false); },
      onChange: () => commit(),
    });
    const space = slider({
      label: 'Luft mellom seksjoner', min: 0.5, max: 1.6, stepVal: 0.05, value: state.space, format: (v) => `${Math.round(v * 100)} %`,
      onInput: (v) => { state.space = v; renderView(false); },
      onChange: () => commit(),
    });

    const resetMoves = h('button', { type: 'button', class: 'btn wide' }, 'Sett alle elementer tilbake');
    resetMoves.addEventListener('click', () => { state.moves = {}; renderView(true); commit(); syncMoveCount(); });
    const resetTexts = h('button', { type: 'button', class: 'btn wide' }, 'Gjenopprett originaltekst');
    resetTexts.addEventListener('click', () => { state.texts = {}; renderView(true); commit(); });
    moveCountEl = h('p', { class: 'pg-note' });

    const copyVars = h('button', { type: 'button', class: 'btn wide' }, 'Kopier CSS-variabler');
    copyVars.addEventListener('click', copyCssVars);
    const exportJson = h('button', { type: 'button', class: 'btn wide' }, 'Last ned innstillinger (JSON)');
    exportJson.addEventListener('click', downloadJson);

    const reset = h('button', { type: 'button', class: 'btn wide danger' }, design.dynamic ? 'Tøm siden' : 'Tilbakestill hele designet');
    reset.addEventListener('click', () => {
      state = defaultState(design);
      clear(design);
      renderView(true); commit(); buildPanel();
      title.textContent = pageName();
      toast(design.dynamic ? 'Siden er tømt. Angre henter den tilbake.' : 'Designet er tilbakestilt. Angre henter endringene tilbake.');
    });

    panel.replaceChildren(
      ...(design.dynamic ? pageGroups() : []),
      group('Farger',
        h('div', { class: 'colors' }, TOKEN_KEYS.map(colorRow)),
        h('h3', { class: 'pg-sub' }, 'Ferdige paletter'),
        h('div', { class: 'presets' }, design.presets.map(presetButton)),
        hue, invert),
      group('Typografi', fontSelect('heading', 'Overskrifter'), fontSelect('body', 'Brødtekst')),
      group('Form', radius, space),
      group('Seksjoner', h('p', { class: 'pg-note' }, state.order.length ? 'Dra for å endre rekkefølge, eller bruk pilene.' : 'Ingen seksjoner ennå.'), sectionList()),
      group('Plassering og tekst', moveCountEl, resetMoves, resetTexts),
      group('Eksport', h('p', { class: 'pg-note' }, 'HTML-filen er selvstendig, med fontene bakt inn.'), copyVars, exportJson),
      h('div', { class: 'pg pg-end' }, reset));

    syncMoveCount();
    panel.scrollTop = scrollTop;
  }

  // ---------- Eksport ----------
  function cssVarsText() {
    const lines = TOKEN_KEYS.map((k) => `  --${k === 'accent2' ? 'accent-2' : k}: ${state.tokens[k]};`);
    lines.push(`  --font-heading: ${fontStack(state.fonts.heading)};`, `  --font-body: ${fontStack(state.fonts.body)};`, `  --radius: ${state.radius}px;`);
    return `:root {\n${lines.join('\n')}\n}\n`;
  }

  async function copyCssVars() {
    try {
      await navigator.clipboard.writeText(cssVarsText());
      toast('CSS-variablene er kopiert.');
    } catch {
      toast('Nettleseren tillot ikke kopiering. Prøv igjen etter å ha klikket på siden.');
    }
  }

  function download(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = h('a', { href: url, download: name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function downloadJson() {
    download(`${design.id}-innstillinger.json`, JSON.stringify({ design: design.id, ...state }, null, 2), 'application/json');
    toast('Innstillingene er lastet ned.');
  }

  async function fontFaceCss(names) {
    const rules = [];
    for (const name of new Set(names)) {
      for (const f of FONTS[name].files) {
        const res = await fetch(`assets/fonts/${f.file}`);
        if (!res.ok) throw new Error(`Fant ikke ${f.file}`);
        const buf = new Uint8Array(await res.arrayBuffer());
        let bin = '';
        for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
        rules.push(`@font-face{font-family:'${name}';font-style:${f.style || 'normal'};font-weight:${f.weight};${f.stretch ? `font-stretch:${f.stretch};` : ''}font-display:swap;src:url(data:font/woff2;base64,${btoa(bin)}) format('woff2');}`);
      }
    }
    return rules.join('\n');
  }

  const escapeHtml = (t) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  async function exportHtml() {
    exportBtn.disabled = true;
    try {
      const clone = view.page.cloneNode(true);
      clone.removeAttribute('data-mode');
      for (const el of [clone, ...clone.querySelectorAll('*')]) {
        for (const attr of ['data-m', 'data-key', 'data-t', 'data-moved', 'data-section', 'contenteditable', 'spellcheck']) el.removeAttribute(attr);
        el.classList?.remove('is-dragging', 'lift');
      }
      const fonts = await fontFaceCss([state.fonts.heading, state.fonts.body]);
      const doc = `<!DOCTYPE html>
<html lang="no">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(pageName())}</title>
<style>
${fonts}
html, body { margin: 0; }
${BASE_CSS}
${design.css}
</style>
</head>
<body>
${clone.outerHTML}
</body>
</html>
`;
      download(`${design.id}.html`, doc, 'text/html');
      toast('HTML-filen er lastet ned.');
    } catch (err) {
      toast('Eksporten feilet. Kjør siden fra en lokal server, ikke direkte fra filen.');
      console.error(err);
    } finally {
      exportBtn.disabled = false;
    }
  }
  exportBtn.addEventListener('click', exportHtml);

  // ---------- Tastatur ----------
  window.addEventListener('keydown', (e) => {
    if (root.hidden || !design) return;
    const inField = e.composedPath().some((n) => n instanceof HTMLElement && (n.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName)));
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.key.toLowerCase() === 'z' && !inField) {
      e.preventDefault();
      if (e.shiftKey) redoBtn.click(); else undoBtn.click();
    } else if (e.key === 'Escape' && !inField) {
      if (mode !== 'view') setMode('view'); else onBack();
    }
  });

  // ---------- Offentlig ----------
  return {
    open(d) {
      design = d;
      state = load(d);
      history = [snapshot()];
      hIndex = 0;
      hueBase = null;
      title.textContent = pageName();
      status.textContent = 'Endringer lagres automatisk i nettleseren';
      // Ny vert hver gang, slik at hvert design får sin egen shadow root.
      host = h('div', { class: 'ed-host' });
      frame.replaceChildren(host);
      view = createView(host, d);
      ro.disconnect();
      ro.observe(host);
      ro.observe(canvas);
      bindCanvas();
      if (window.innerWidth < 600) { viewport = 'mobile'; setSeg(vpSeg, viewport); }
      setMode('view');
      renderView(true);
      buildPanel();
      syncHistoryButtons();
      requestAnimationFrame(fit);
      canvas.scrollTop = 0;
      root.classList.remove('is-arriving');
      void root.offsetWidth;
      root.classList.add('is-arriving');
    },
  };
}
