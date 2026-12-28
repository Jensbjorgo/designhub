// Lagrer endringer per design i localStorage. Alt som leses tilbake
// valideres mot designets egen definisjon før det brukes, så en endret
// eller ødelagt verdi i nettleseren aldri kan injisere noe i siden.

import { FONT_NAMES } from './fonts.js';
import { normalizeHex } from './color.js';

const PREFIX = 'designhub:v1:';
const KEY_RE = /^[a-z0-9-]{1,32}\.[a-zA-Z0-9.-]{1,64}$/;
const MAX_TEXT = 600;
const MAX_ENTRIES = 300;
const BLOCK_RE = /^b\d{1,4}$/;
const MAX_BLOCKS = 40;
const MAX_TITLE = 40;

export const TOKEN_KEYS = ['bg', 'surface', 'text', 'muted', 'accent', 'accent2'];

export function defaultState(design) {
  const st = {
    tokens: { ...design.tokens },
    fonts: { ...design.fonts },
    radius: design.radius,
    space: 1,
    order: design.sections.map((s) => s.id),
    hidden: [],
    moves: {},
    texts: {},
  };
  // Egne sider har i tillegg sine egne blokker og et navn.
  if (design.dynamic) { st.blocks = {}; st.title = ''; }
  return st;
}

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);

export function sanitize(design, raw) {
  const st = defaultState(design);
  if (!isObj(raw)) return st;
  if (design.dynamic) {
    if (isObj(raw.blocks)) {
      for (const [k, type] of Object.entries(raw.blocks).slice(0, MAX_BLOCKS)) {
        if (BLOCK_RE.test(k) && typeof type === 'string' && Object.hasOwn(design.blockTypes, type)) st.blocks[k] = type;
      }
    }
    st.order = Object.keys(st.blocks);
    if (typeof raw.title === 'string') st.title = raw.title.replace(/\s+/g, ' ').trim().slice(0, MAX_TITLE);
  }
  const ids = new Set(design.dynamic ? st.order : design.sections.map((s) => s.id));

  if (isObj(raw.tokens)) {
    for (const k of TOKEN_KEYS) {
      const v = normalizeHex(raw.tokens[k]);
      if (v) st.tokens[k] = v;
    }
  }
  if (isObj(raw.fonts)) {
    for (const k of ['heading', 'body']) {
      if (FONT_NAMES.includes(raw.fonts[k])) st.fonts[k] = raw.fonts[k];
    }
  }
  if (Number.isFinite(raw.radius)) st.radius = clamp(Math.round(raw.radius), 0, 48);
  if (Number.isFinite(raw.space)) st.space = clamp(Math.round(raw.space * 100) / 100, 0.5, 1.6);

  if (Array.isArray(raw.order)) {
    const seen = new Set();
    const order = raw.order.filter((id) => typeof id === 'string' && ids.has(id) && !seen.has(id) && seen.add(id));
    for (const id of st.order) if (!seen.has(id)) order.push(id);
    st.order = order;
  }
  if (Array.isArray(raw.hidden)) {
    st.hidden = [...new Set(raw.hidden.filter((id) => typeof id === 'string' && ids.has(id)))];
  }
  if (isObj(raw.moves)) {
    for (const [k, v] of Object.entries(raw.moves).slice(0, MAX_ENTRIES)) {
      if (!KEY_RE.test(k) || !Array.isArray(v) || v.length !== 2) continue;
      const [x, y] = v.map(Number);
      if (Number.isFinite(x) && Number.isFinite(y)) st.moves[k] = [clamp(Math.round(x), -3000, 3000), clamp(Math.round(y), -3000, 3000)];
    }
  }
  if (isObj(raw.texts)) {
    for (const [k, v] of Object.entries(raw.texts).slice(0, MAX_ENTRIES)) {
      if (KEY_RE.test(k) && typeof v === 'string') st.texts[k] = v.slice(0, MAX_TEXT);
    }
  }
  return st;
}

export function load(design) {
  try {
    const raw = localStorage.getItem(PREFIX + design.id);
    return raw ? sanitize(design, JSON.parse(raw)) : defaultState(design);
  } catch {
    return defaultState(design);
  }
}

export function save(design, state) {
  try {
    if (isPristine(design, state)) localStorage.removeItem(PREFIX + design.id);
    else localStorage.setItem(PREFIX + design.id, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clear(design) {
  try { localStorage.removeItem(PREFIX + design.id); } catch { /* privat modus */ }
}

export function isPristine(design, state) {
  return JSON.stringify(state) === JSON.stringify(defaultState(design));
}

export { MAX_TEXT, MAX_TITLE, MAX_BLOCKS };
