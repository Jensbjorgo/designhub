// Tegner et design inn i en shadow root, slik at hvert design har sin egen
// CSS uten å lekke ut i hub-en. Stilark lages som constructable stylesheets,
// så siden klarer seg med en streng CSP uten 'unsafe-inline'.

import { fontStack } from './fonts.js';
import { bestOn } from './color.js';

export const BASE_CSS = `
*, *::before, *::after { box-sizing: border-box; }
.page {
  container: page / inline-size;
  position: relative;
  min-height: 100%;
  overflow: hidden;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 17px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
:where(.page) :where(h1, h2, h3, h4) { font-family: var(--font-head); margin: 0; font-weight: inherit; }
:where(.page) :where(p, figure, blockquote) { margin: 0; }
:where(.page) :where(ul, ol) { margin: 0; padding: 0; list-style: none; }
:where(.page) a { color: inherit; text-decoration: none; }
:where(.page) button { font: inherit; color: inherit; cursor: pointer; border: 0; background: none; }
:where(.page) input { font: inherit; color: inherit; }
:where(.page) svg { display: block; }
`;

const HOST_CSS = `
:host { display: block; }
:host(.is-paused) *, :host(.is-paused) *::before, :host(.is-paused) *::after { animation-play-state: paused !important; }
.page[data-mode="move"] [data-key] { cursor: grab; outline: 2px dashed transparent; outline-offset: 4px; touch-action: none; }
.page[data-mode="move"] [data-key]:hover { outline-color: rgba(76, 111, 255, .75); }
.page[data-mode="move"] [data-key].is-dragging { cursor: grabbing; outline: 2px solid #4c6fff; z-index: 50; }
.page[data-mode="move"] [data-key].is-dragging.lift { position: relative; }
.page[data-mode="move"] [data-key][data-moved] { outline-color: rgba(76, 111, 255, .35); }
.page[data-mode="text"] [data-t] { cursor: text; outline: 2px dashed rgba(76, 111, 255, .35); outline-offset: 3px; }
.page[data-mode="text"] [data-t]:hover { outline-color: rgba(76, 111, 255, .8); }
.page[data-mode="text"] [data-t]:focus { outline: 2px solid #4c6fff; }
.page[data-mode="move"] a, .page[data-mode="text"] a { pointer-events: auto; }
`;

const baseSheet = new CSSStyleSheet();
baseSheet.replaceSync(BASE_CSS + HOST_CSS);
const designSheets = new Map();

function sheetFor(design) {
  if (!designSheets.has(design.id)) {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(design.css);
    designSheets.set(design.id, sheet);
  }
  return designSheets.get(design.id);
}

export function cssVars(state) {
  const t = state.tokens;
  return {
    '--bg': t.bg,
    '--surface': t.surface,
    '--text': t.text,
    '--muted': t.muted,
    '--accent': t.accent,
    '--accent2': t.accent2,
    '--on-accent': bestOn(t.accent, [t.bg, t.text, '#ffffff', '#000000']),
    '--on-accent2': bestOn(t.accent2, [t.bg, t.text, '#ffffff', '#000000']),
    '--font-head': fontStack(state.fonts.heading),
    '--font-body': fontStack(state.fonts.body),
    '--r': `${state.radius}px`,
    '--s': String(state.space),
  };
}

function isTextLeaf(el) {
  return el.children.length === 0 && el.textContent.trim().length > 0;
}

export function createView(host, design) {
  const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
  root.adoptedStyleSheets = [baseSheet, sheetFor(design)];
  const page = document.createElement('div');
  page.className = 'page';
  root.replaceChildren(page);
  const staticSections = design.dynamic ? null : new Map(design.sections.map((s) => [s.id, s]));
  const defaults = new Map();

  // Lenker og knapper i designene er bare pynt; de skal aldri navigere bort.
  root.addEventListener('click', (e) => {
    if (e.target.closest && e.target.closest('a, button')) e.preventDefault();
  });

  function applyVars(state) {
    for (const [k, v] of Object.entries(cssVars(state))) page.style.setProperty(k, v);
  }

  function renderSections(state) {
    defaults.clear();
    const nodes = [];
    const sections = staticSections || new Map(design.sectionsFor(state).map((s) => [s.id, s]));
    for (const id of state.order) {
      if (state.hidden.includes(id)) continue;
      const section = sections.get(id);
      if (!section) continue;
      const el = section.render();
      el.dataset.section = id;
      for (const node of el.querySelectorAll('[data-m]')) {
        const key = `${id}.${node.dataset.m}`;
        node.dataset.key = key;
        if (isTextLeaf(node)) {
          node.dataset.t = '';
          defaults.set(key, node.textContent);
          if (key in state.texts) node.textContent = state.texts[key];
        }
        const mv = state.moves[key];
        if (mv) { node.style.translate = `${mv[0]}px ${mv[1]}px`; node.dataset.moved = ''; }
      }
      nodes.push(el);
    }
    if (!nodes.length && design.emptyHint) nodes.push(design.emptyHint());
    page.replaceChildren(...nodes);
  }

  return {
    root,
    page,
    defaults,
    update(state, { structure = true } = {}) {
      applyVars(state);
      if (structure) renderSections(state);
    },
  };
}
