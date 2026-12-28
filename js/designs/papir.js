import { h, s } from '../core/h.js';

function stamp(text) {
  return s('svg', { viewBox: '0 0 200 200', class: 'stamp', 'aria-hidden': 'true', m: 'stamp' },
    s('defs', {}, s('path', { id: 'pp-circle', d: 'M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0' })),
    s('circle', { cx: '100', cy: '100', r: '96', class: 'ring1' }),
    s('circle', { cx: '100', cy: '100', r: '54', class: 'ring2' }),
    s('text', { class: 'stxt' }, s('textPath', { href: '#pp-circle', startOffset: '0' }, text)),
    s('path', { d: 'M78 102 l14 14 l30 -32', class: 'tick' }));
}

const arrow = () => s('svg', { viewBox: '0 0 220 120', class: 'arrow', 'aria-hidden': 'true' },
  s('path', { d: 'M10 20 C 60 10, 120 30, 150 70 S 190 100, 200 96', class: 'ln' }),
  s('path', { d: 'M180 82 L202 97 L178 108', class: 'ln' }));

const scribble = () => s('svg', { viewBox: '0 0 600 40', preserveAspectRatio: 'none', class: 'scrib', 'aria-hidden': 'true' },
  s('path', { d: 'M5 25 C 120 8, 240 34, 360 18 S 540 12, 595 22 M40 33 C 180 22, 320 36, 560 26', class: 'ln' }));

// Små origamifigurer: flater i designets farger og stiplede brettelinjer.
const SHAPES = {
  bird: [['f-acc', '40,150 120,60 200,150'], ['f-acc2', '120,60 150,120 200,150'], ['f-ink', '40,150 70,170 120,150']],
  boat: [['f-acc2', '30,120 210,120 170,175 70,175'], ['f-acc', '120,30 120,120 60,120'], ['f-mut', '120,40 120,120 170,120']],
  fox: [['f-acc', '50,50 120,110 190,50 160,170 80,170'], ['f-surf', '80,170 120,110 160,170 120,200'], ['f-ink', '112,150 128,150 120,162']],
  house: [['f-acc2', '50,110 120,50 190,110'], ['f-acc', '60,110 180,110 180,190 60,190'], ['f-surf', '105,140 135,140 135,190 105,190']],
};
function shot(kind) {
  const parts = SHAPES[kind] || SHAPES.bird;
  return s('svg', { viewBox: '0 0 240 220', class: 'shot', 'aria-hidden': 'true' },
    s('rect', { x: '0', y: '0', width: '240', height: '220', class: 'f-bg' }),
    parts.map(([cls, pts]) => s('polygon', { points: pts, class: cls })),
    s('path', { d: 'M20 200 L220 20 M20 20 L220 200', class: 'fold' }));
}

export default {
  id: 'papir',
  name: 'Papir',
  description: 'Kollasj på ruteark: skrå lapper, tape, stempel og en skinne du drar i. For puslespill og alt som skal føles håndlaget.',
  tags: ['Lys', 'Kollasj', 'Puslespill'],
  fonts: { heading: 'Bricolage Grotesque', body: 'Bricolage Grotesque' },
  radius: 4,
  tokens: { bg: '#e9eef6', surface: '#ffffff', text: '#16181f', muted: '#5d6476', accent: '#3d5afe', accent2: '#ff6b9a' },
  presets: [
    { name: 'Ruteark', tokens: { bg: '#e9eef6', surface: '#ffffff', text: '#16181f', muted: '#5d6476', accent: '#3d5afe', accent2: '#ff6b9a' } },
    { name: 'Tavle', tokens: { bg: '#1c2a24', surface: '#f4f7f2', text: '#eef4ee', muted: '#9fb3a7', accent: '#ffd23f', accent2: '#7ce0ff' } },
    { name: 'Lilla blokk', tokens: { bg: '#ebe6f7', surface: '#ffffff', text: '#1e1733', muted: '#6a6084', accent: '#7c3aed', accent2: '#2fd39a' } },
  ],
  css: `
.f-bg { fill: color-mix(in srgb, var(--accent) 10%, var(--surface)); } .fold { fill: none; stroke: var(--text); stroke-opacity: .25; stroke-width: 1.5; stroke-dasharray: 6 6; }
.paper { transition: rotate .4s ease; }
.p1 { animation: flutter 5s ease-in-out infinite; } .p3 { animation: flutter 6s ease-in-out -2s infinite; }
@keyframes flutter { 50% { translate: 0 -6px; } }
.page {
  background-color: var(--bg);
  background-image: linear-gradient(color-mix(in srgb, var(--accent) 12%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--accent) 12%, transparent) 1px, transparent 1px);
  background-size: 32px 32px;
}
.wrap { width: min(1200px, 90%); margin-inline: auto; }
.ln { fill: none; stroke: var(--text); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.f-surf { fill: var(--surface); } .f-ink { fill: var(--text); } .f-mut { fill: color-mix(in srgb, var(--text) 30%, transparent); } .f-acc { fill: var(--accent); } .f-acc2 { fill: var(--accent2); }
.nav .wrap { display: flex; justify-content: space-between; align-items: baseline; padding-block: 28px; }
.nav .me { font-weight: 800; font-size: 22px; letter-spacing: -0.03em; }
.nav nav { display: flex; gap: 26px; font-size: 16px; }
.nav nav a { border-bottom: 2px solid transparent; }
.nav nav a:first-child { border-color: var(--accent2); }
.desk { position: relative; height: 760px; }
.desk h1 { position: absolute; left: 5%; top: 60px; z-index: 2; font-size: 120px; line-height: .86; font-weight: 800; letter-spacing: -0.055em; max-width: 7.5em; font-variation-settings: 'opsz' 96; }
.desk h1 span { display: block; }
.desk h1 .hi { color: var(--accent); }
.arrow { position: absolute; width: 200px; left: 46%; top: 360px; z-index: 3; rotate: 8deg; }
.note { position: absolute; left: 5%; top: 470px; width: 340px; z-index: 3; font-size: 19px; line-height: 1.45; rotate: -2deg; }
.paper { position: absolute; background: var(--surface); padding: 14px 14px 18px; border-radius: var(--r); box-shadow: 0 18px 30px -18px rgba(0,0,0,.35), 0 1px 0 rgba(0,0,0,.05); }
.paper .shot { width: 100%; display: block; background: color-mix(in srgb, var(--accent) 10%, var(--surface)); border-radius: calc(var(--r) * .6); }
.paper figcaption { margin-top: 10px; font-size: 15px; font-weight: 600; }
.paper::before { content: ''; position: absolute; width: 90px; height: 26px; top: -12px; left: 50%; translate: -50% 0; rotate: -4deg; background: color-mix(in srgb, var(--accent2) 45%, transparent); }
.p1 { width: 300px; right: 24%; top: 70px; rotate: 6deg; }
.p2 { width: 260px; right: 4%; top: 230px; rotate: -7deg; z-index: 1; }
.p3 { width: 240px; right: 30%; top: 420px; rotate: -3deg; }
.stamp { position: absolute; width: 190px; right: 8%; top: 560px; rotate: -14deg; z-index: 4; }
.stamp .ring1 { fill: var(--accent2); }
.stamp .ring2 { fill: none; stroke: var(--on-accent2); stroke-width: 3; stroke-dasharray: 4 6; }
.stamp .stxt { fill: var(--on-accent2); font-family: var(--font-head); font-weight: 800; font-size: 19px; letter-spacing: 3px; }
.stamp .tick { fill: none; stroke: var(--on-accent2); stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; }
.rail { padding-block: calc(70px * var(--s)); }
.rail .head { display: flex; justify-content: space-between; align-items: baseline; gap: 20px; }
.rail h2, .hello h2 { font-size: 56px; font-weight: 800; letter-spacing: -0.045em; line-height: 1; }
.rail .hint { font-size: 16px; color: var(--muted); }
.track { display: flex; gap: 22px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 40px 5% 30px; margin-top: 10px; scrollbar-width: none; }
.track article { flex: 0 0 380px; scroll-snap-align: start; background: var(--surface); padding: 16px 16px 22px; border-radius: var(--r); box-shadow: 0 18px 30px -20px rgba(0,0,0,.35); }
.track article:nth-child(odd) { rotate: -1.5deg; } .track article:nth-child(even) { rotate: 1.2deg; translate: 0 16px; }
.track .shot { width: 100%; background: color-mix(in srgb, var(--accent2) 18%, var(--surface)); border-radius: calc(var(--r) * .6); }
.track h3 { font-size: 24px; font-weight: 700; margin-top: 14px; letter-spacing: -0.02em; }
.track p { color: var(--muted); font-size: 16px; }
.hello { padding-block: calc(60px * var(--s)) calc(100px * var(--s)); text-align: center; }
.hello .mail { display: inline-block; margin-top: 18px; font-size: 96px; font-weight: 800; letter-spacing: -0.05em; line-height: 1; color: var(--accent); }
.scrib { display: block; width: min(720px, 80%); height: 34px; margin: 6px auto 0; }
.scrib .ln { stroke: var(--accent2); stroke-width: 4; }
.hello p { margin-top: 26px; color: var(--muted); }
@container page (max-width: 900px) {
  .desk { height: auto; padding-block: 30px 60px; display: grid; gap: 30px; }
  .desk > * { position: relative !important; inset: auto !important; }
  .desk h1 { font-size: 60px; padding-inline: 5%; }
  .arrow, .p3 { display: none; }
  .note { width: auto; margin-inline: 5%; }
  .paper { width: 70% !important; margin-inline: auto; }
  .stamp { width: 140px; justify-self: end; margin-right: 8%; }
  .rail h2, .hello h2 { font-size: 36px; }
  .track article { flex-basis: 280px; }
  .hello .mail { font-size: 34px; }
  .nav nav { display: none; }
}
`,
  sections: [
    {
      id: 'nav', name: 'Navigasjon',
      render: () => h('header', { class: 'nav' }, h('div', { class: 'wrap' },
        h('div', { class: 'me', m: 'me' }, 'brett ut'),
        h('nav', { m: 'nav' }, ['Spill', 'Nivåer', 'Lag ditt eget'].map((t, i) => h('a', { href: '#', m: `n${i}` }, t))))),
    },
    {
      id: 'desk', name: 'Kollasj',
      render: () => h('section', { class: 'desk' },
        h('h1', { m: 'title' }, h('span', { m: 't1' }, 'Brett det.'), h('span', { class: 'hi', m: 't2' }, 'Klipp det.'), h('span', { m: 't3' }, 'Brett det ut.')),
        arrow(),
        h('p', { class: 'note', m: 'note' }, 'Et puslespill med ett ark papir. Brett, klipp et hakk, og se hva som dukker opp når du bretter ut igjen.'),
        h('figure', { class: 'paper p1', m: 'p1' }, shot('bird'), h('figcaption', { m: 'p1c' }, 'Nivå 4: Fuglen')),
        h('figure', { class: 'paper p2', m: 'p2' }, shot('fox'), h('figcaption', { m: 'p2c' }, 'Nivå 11: Reven')),
        h('figure', { class: 'paper p3', m: 'p3' }, shot('boat'), h('figcaption', { m: 'p3c' }, 'Nivå 2: Båten')),
        stamp('GRATIS PÅ NETT · GRATIS PÅ NETT · ')),
    },
    {
      id: 'rail', name: 'Nivåer',
      render: () => {
        const items = [['Båten', 'To bretter, ett klipp', 'boat'], ['Fuglen', 'Tre bretter og en skrå kant', 'bird'], ['Huset', 'Pass på pipa', 'house'], ['Reven', 'Den alle gir opp på', 'fox']];
        return h('section', { class: 'rail' },
          h('div', { class: 'wrap head' }, h('h2', { m: 'title' }, 'Fra lett til lumsk'), h('span', { class: 'hint', m: 'hint' }, 'Dra sidelengs')),
          h('div', { class: 'track' }, items.map(([t, p, k], i) => h('article', { m: `a${i}` }, shot(k), h('h3', { m: `a${i}t` }, t), h('p', { m: `a${i}p` }, p)))));
      },
    },
    {
      id: 'hello', name: 'Lag ditt eget',
      render: () => h('section', { class: 'hello' }, h('div', { class: 'wrap' },
        h('h2', { m: 'title' }, 'Lag et nivå og send det til noen'),
        h('a', { href: '#', class: 'mail', m: 'mail' }, 'Åpne verkstedet'),
        scribble(),
        h('p', { m: 'lead' }, 'Nivåene lagres i lenken, så du trenger ingen konto.'))),
    },
  ],
};
