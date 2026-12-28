// Egne sider: starter tomme, og bygges opp av seksjoner fra et lite bibliotek.
// Listen over egne sider ligger i localStorage og valideres når den leses.

import { h, s } from '../core/h.js';

const LIST_KEY = 'designhub:v1:__custom';
const ID_RE = /^egen-(\d{1,4})$/;
const MAX_PAGES = 50;

const shape = () => s('svg', { class: 'shape', viewBox: '0 0 400 260', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
  s('rect', { class: 'sh-bg', width: '400', height: '260' }),
  s('circle', { class: 'sh-a', cx: '290', cy: '96', r: '58' }),
  s('path', { class: 'sh-b', d: 'M0 260 L120 128 L210 210 L270 160 L400 260 Z' }));

export const BLOCKS = {
  nav: {
    name: 'Meny',
    render: () => h('header', { class: 'c-nav wrap' },
      h('a', { class: 'brand', href: '#', m: 'brand' }, 'Navnet ditt'),
      h('nav', { m: 'links' }, h('a', { href: '#' }, 'Om'), h('a', { href: '#' }, 'Tjenester'), h('a', { href: '#' }, 'Kontakt')),
      h('a', { class: 'btn', href: '#', m: 'cta' }, 'Ta kontakt')),
  },
  hero: {
    name: 'Toppseksjon',
    render: () => h('section', { class: 'c-hero wrap' },
      h('h1', { m: 'title' }, 'Skriv hva du gjør, kort og tydelig.'),
      h('p', { m: 'lead' }, 'En setning eller to om hvem det er for, og hva de får ut av det.'),
      h('div', { class: 'row', m: 'actions' }, h('a', { class: 'btn', href: '#' }, 'Kom i gang'), h('a', { class: 'btn ghost', href: '#' }, 'Les mer'))),
  },
  heading: {
    name: 'Overskrift',
    render: () => h('section', { class: 'c-heading wrap' },
      h('h2', { m: 'title' }, 'En ny del av siden'),
      h('p', { m: 'text' }, 'Bruk dette til å dele opp siden og fortelle hva som kommer.')),
  },
  text: {
    name: 'Tekst',
    render: () => h('section', { class: 'c-text wrap' },
      h('p', { m: 'a' }, 'Her kan du skrive en lengre tekst. Fortell historien bak, hvordan dere jobber, eller hva som gjør dere annerledes. Hold avsnittene korte, så er de lettere å lese.'),
      h('p', { m: 'b' }, 'Et nytt avsnitt gir pusterom. Skriv slik du ville forklart det til en venn, og stryk alt som ikke trengs.')),
  },
  image: {
    name: 'Bilde',
    render: () => h('section', { class: 'c-image wrap' },
      h('figure', { m: 'figure' }, shape(), h('figcaption', { m: 'caption' }, 'Bildetekst som forklarer hva man ser.'))),
  },
  split: {
    name: 'Bilde og tekst',
    render: () => h('section', { class: 'c-split wrap' },
      h('div', { class: 'pic', m: 'pic' }, shape()),
      h('div', { class: 'copy' },
        h('h2', { m: 'title' }, 'Vis og fortell på én gang'),
        h('p', { m: 'text' }, 'Et bilde på den ene siden og en kort forklaring på den andre. Fungerer godt for produkter, prosjekter og folk.'),
        h('a', { class: 'link', href: '#', m: 'link' }, 'Se eksempel'))),
  },
  cards: {
    name: 'Tre kort',
    render: () => h('section', { class: 'c-cards wrap' },
      ['Rask', 'Enkel', 'Trygg'].map((t, i) => h('article', { m: `card${i}` },
        h('span', { class: 'dot', 'aria-hidden': 'true' }),
        h('h3', { m: `t${i}` }, t),
        h('p', { m: `p${i}` }, 'En kort forklaring på hvorfor dette betyr noe for den som leser.')))),
  },
  quote: {
    name: 'Sitat',
    render: () => h('section', { class: 'c-quote wrap' },
      h('blockquote', { m: 'quote' }, '«Det beste vi har gjort i år. Alt bare fungerte fra første dag.»'),
      h('p', { class: 'who', m: 'who' }, 'Navn Navnesen, daglig leder')),
  },
  cta: {
    name: 'Oppfordring',
    render: () => h('section', { class: 'c-cta wrap' },
      h('div', { class: 'band', m: 'band' },
        h('h2', { m: 'title' }, 'Klar til å starte?'),
        h('a', { class: 'btn', href: '#', m: 'btn' }, 'Send en melding'))),
  },
  footer: {
    name: 'Bunntekst',
    render: () => h('footer', { class: 'c-foot wrap' },
      h('span', { class: 'brand', m: 'brand' }, 'Navnet ditt'),
      h('span', { m: 'mail' }, 'hei@eksempel.no'),
      h('span', { class: 'muted', m: 'copy' }, '© 2026')),
  },
};

const CSS = `
.page { font-size: 18px; }
.wrap { width: min(1100px, 88%); margin-inline: auto; }
.page > * + * { margin-top: calc(90px * var(--s)); }
.page > :last-child { padding-bottom: calc(60px * var(--s)); }
.btn { display: inline-flex; align-items: center; min-height: 48px; padding: 0 24px; border-radius: var(--r); background: var(--accent); color: var(--on-accent); font-weight: 600; }
.btn.ghost { background: var(--accent2); color: var(--on-accent2); }
.c-nav { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding-top: 28px; }
.c-nav .brand { font-family: var(--font-head); font-weight: 700; font-size: 24px; }
.c-nav nav { display: flex; gap: 32px; color: var(--muted); }
.c-hero { padding-top: calc(60px * var(--s)); }
.c-hero h1 { font-weight: 700; font-size: 92px; line-height: .98; letter-spacing: -0.035em; max-width: 13ch; }
.c-hero p { margin-top: 28px; max-width: 34em; font-size: 22px; color: var(--muted); }
.c-hero .row { display: flex; gap: 12px; margin-top: 40px; }
.c-heading h2 { font-weight: 700; font-size: 56px; line-height: 1.02; letter-spacing: -0.025em; max-width: 16ch; }
.c-heading p { margin-top: 18px; color: var(--muted); max-width: 36em; }
.c-text { columns: 2; column-gap: 56px; }
.c-text p + p { margin-top: 1em; }
.c-image figure { display: grid; gap: 14px; }
.shape { width: 100%; height: auto; border-radius: var(--r); }
.c-image .shape { aspect-ratio: 21 / 9; }
.c-image figcaption { color: var(--muted); font-size: 16px; }
.sh-bg { fill: var(--surface); }
.sh-a { fill: var(--accent); }
.sh-b { fill: var(--accent2); }
.c-split { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; }
.c-split .shape { aspect-ratio: 4 / 3; }
.c-split h2 { font-weight: 700; font-size: 44px; line-height: 1.05; letter-spacing: -0.02em; }
.c-split p { margin-top: 18px; color: var(--muted); }
.c-split .link { display: inline-block; margin-top: 22px; font-weight: 600; color: var(--accent); border-bottom: 2px solid currentColor; }
.c-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.c-cards article { padding: 30px; background: var(--surface); border-radius: var(--r); }
.c-cards .dot { display: block; width: 28px; height: 28px; border-radius: 50%; background: var(--accent); margin-bottom: 40px; }
.c-cards h3 { font-weight: 700; font-size: 26px; }
.c-cards p { margin-top: 8px; color: var(--muted); font-size: 16px; }
.c-quote blockquote { font-family: var(--font-head); font-size: 48px; line-height: 1.12; letter-spacing: -0.02em; max-width: 22ch; }
.c-quote .who { margin-top: 24px; color: var(--muted); }
.c-cta .band { display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 56px; border-radius: var(--r); background: var(--text); color: var(--bg); }
.c-cta h2 { font-weight: 700; font-size: 48px; letter-spacing: -0.02em; }
.c-foot { display: flex; gap: 32px; align-items: baseline; padding-top: 28px; border-top: 1px solid color-mix(in srgb, var(--text) 15%, transparent); font-size: 16px; }
.c-foot .brand { font-family: var(--font-head); font-weight: 700; font-size: 20px; margin-right: auto; }
.muted { color: var(--muted); }
.empty { min-height: 760px; display: grid; place-content: center; justify-items: center; gap: 18px; text-align: center; color: var(--muted); }
.empty .plus { width: 120px; height: 120px; border-radius: 50%; border: 2px dashed color-mix(in srgb, var(--text) 30%, transparent); display: grid; place-items: center; font-size: 64px; font-weight: 300; line-height: 1; color: var(--text); }
.empty p { font-size: 22px; max-width: 20em; }
@container page (max-width: 900px) {
  .c-nav nav { display: none; }
  .c-hero h1 { font-size: 52px; }
  .c-heading h2, .c-cta h2 { font-size: 36px; }
  .c-quote blockquote { font-size: 32px; }
  .c-text { columns: 1; }
  .c-split, .c-cards { grid-template-columns: 1fr; gap: 28px; }
  .c-cta .band { flex-direction: column; align-items: flex-start; padding: 36px; }
  .c-foot { flex-wrap: wrap; gap: 12px 24px; }
}
`;

const TOKENS = { bg: '#ffffff', surface: '#f1f2f6', text: '#12141c', muted: '#646a7d', accent: '#3346d3', accent2: '#e6e9ff' };

export function makeCustomDesign(id) {
  const n = Number(ID_RE.exec(id)[1]);
  return {
    id,
    name: `Egen side ${n}`,
    description: 'En tom side du bygger selv av ferdige seksjoner.',
    tags: ['Egen'],
    custom: true,
    dynamic: true,
    fonts: { heading: 'Bricolage Grotesque', body: 'Hanken Grotesk' },
    radius: 12,
    tokens: { ...TOKENS },
    presets: [
      { name: 'Hvit', tokens: { ...TOKENS } },
      { name: 'Kveld', tokens: { bg: '#10121a', surface: '#1b1e2b', text: '#f2f3f8', muted: '#9aa0b5', accent: '#8ea2ff', accent2: '#2a2f48' } },
      { name: 'Skog', tokens: { bg: '#eef3ee', surface: '#dfe8df', text: '#14231a', muted: '#58695d', accent: '#1f6b45', accent2: '#c9e6d2' } },
      { name: 'Rosa', tokens: { bg: '#fff5f8', surface: '#fde4ec', text: '#2a1020', muted: '#82596b', accent: '#d1336d', accent2: '#ffd1df' } },
    ],
    css: CSS,
    sections: [],
    blockTypes: BLOCKS,
    sectionsFor(state) {
      return Object.entries(state.blocks).map(([bid, type]) => ({ id: bid, name: BLOCKS[type].name, render: BLOCKS[type].render }));
    },
    emptyHint: () => h('div', { class: 'empty' },
      h('span', { class: 'plus', 'aria-hidden': 'true' }, '+'),
      h('p', {}, 'Siden er tom. Legg til seksjoner fra panelet, så bygger du den opp bit for bit.')),
  };
}

export function listCustom() {
  try {
    const raw = JSON.parse(localStorage.getItem(LIST_KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    return [...new Set(raw.filter((x) => typeof x === 'string' && ID_RE.test(x)))].slice(0, MAX_PAGES);
  } catch {
    return [];
  }
}

function saveList(list) {
  try { localStorage.setItem(LIST_KEY, JSON.stringify(list)); return true; } catch { return false; }
}

export function isCustomId(id) {
  return ID_RE.test(id) && listCustom().includes(id);
}

export function createCustom() {
  const list = listCustom();
  if (list.length >= MAX_PAGES) return null;
  const next = list.reduce((m, id) => Math.max(m, Number(ID_RE.exec(id)[1])), 0) + 1;
  const id = `egen-${next}`;
  return saveList([...list, id]) ? id : null;
}

export function deleteCustom(id) {
  saveList(listCustom().filter((x) => x !== id));
  try { localStorage.removeItem(`designhub:v1:${id}`); } catch { /* privat modus */ }
}
