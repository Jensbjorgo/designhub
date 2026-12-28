import { h, s } from '../core/h.js';

const GAMES = [
  ['Fjellfolk', 'Plattform', '15 min', '2026', 'a'],
  ['Hulen', 'Tekst', '30 min', '2026', 'b'],
  ['Punkt', 'Logikk', '5 min', '2025', 'a'],
  ['Taktløs', 'Rytme', '3 min', '2025', 'b'],
  ['Klump', 'Sandkasse', 'Så lenge du vil', '2024', 'a'],
  ['Brett ut', 'Puslespill', '20 min', '2024', 'b'],
  ['Polarnatt', 'Utforskning', '40 min', '2023', 'a'],
];

// En liten abstrakt flis per spill, bare former i designets farger.
function tile(kind) {
  return s('svg', { viewBox: '0 0 120 90', class: 'tile', 'aria-hidden': 'true' },
    s('rect', { width: '120', height: '90', class: kind === 'a' ? 'fa' : 'fb' }),
    kind === 'a'
      ? s('circle', { cx: '78', cy: '40', r: '22', class: 'fc' })
      : s('path', { d: 'M0 90 L44 34 L70 62 L88 46 L120 90 Z', class: 'fc' }));
}

export default {
  id: 'samling',
  name: 'Samling',
  description: 'Et rolig typografisk register over alle spillene dine, med navnet ditt i stort. For en samleside eller en portefølje.',
  tags: ['Lys', 'Typografisk', 'Samleside'],
  fonts: { heading: 'Instrument Serif', body: 'Schibsted Grotesk' },
  radius: 2,
  tokens: { bg: '#ffffff', surface: '#efefef', text: '#000000', muted: '#7d7d7d', accent: '#2b4dff', accent2: '#ffd84d' },
  presets: [
    { name: 'Hvitt', tokens: { bg: '#ffffff', surface: '#efefef', text: '#000000', muted: '#7d7d7d', accent: '#2b4dff', accent2: '#ffd84d' } },
    { name: 'Blekk', tokens: { bg: '#0a0a12', surface: '#1a1a26', text: '#f2f2f7', muted: '#8a8aa0', accent: '#b5ff5a', accent2: '#8a7dff' } },
    { name: 'Salvie', tokens: { bg: '#dfe6dc', surface: '#cdd8c9', text: '#13201a', muted: '#5f6f66', accent: '#d6336c', accent2: '#244f3c' } },
  ],
  css: `
.page { font-size: 16px; }
.pad { padding-inline: 4%; }
.fa { fill: var(--accent); } .fb { fill: var(--accent2); } .fc { fill: var(--bg); }
.top { display: flex; justify-content: space-between; align-items: baseline; padding-block: 26px; font-size: 15px; }
.top b { font-weight: 600; }
.top nav { display: flex; gap: 28px; color: var(--muted); }
.top nav a:first-child { color: var(--text); }
.name { padding-block: calc(40px * var(--s)) calc(20px * var(--s)); overflow: hidden; }
.track { display: flex; width: max-content; animation: roll 38s linear infinite; }
.track span { font-family: var(--font-head); font-size: 230px; line-height: .9; letter-spacing: -0.03em; padding-right: .35em; white-space: nowrap; }
.track span:nth-child(even) { font-style: italic; color: var(--muted); }
@keyframes roll { to { transform: translateX(-50%); } }
.intro { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; padding-block: calc(40px * var(--s)) calc(80px * var(--s)); }
.intro p { font-family: var(--font-head); font-size: 40px; line-height: 1.1; max-width: 16em; }
.intro .facts { align-self: end; justify-self: end; display: grid; gap: 4px; text-align: right; color: var(--muted); font-size: 15px; }
.list { border-top: 1px solid var(--text); }
.game { position: relative; display: grid; grid-template-columns: 1.6fr 1fr 1fr 80px 90px; align-items: baseline; gap: 20px; padding: 18px 0; border-bottom: 1px solid color-mix(in srgb, var(--text) 18%, transparent); transition: padding .3s ease, color .3s ease; }
.game h3 { font-family: var(--font-head); font-size: 58px; line-height: 1; letter-spacing: -0.02em; }
.game span { color: var(--muted); font-size: 15px; }
.game .go { justify-self: end; font-weight: 600; color: var(--text); border-bottom: 1px solid currentColor; }
.game .tile { position: absolute; right: 26%; top: 50%; width: 180px; translate: 0 -50%; rotate: -3deg; opacity: 0; scale: .85; transition: opacity .25s ease, scale .35s cubic-bezier(.3, 1.4, .5, 1); pointer-events: none; border-radius: var(--r); }
.game:hover { padding-left: 24px; }
.game:hover h3 { font-style: italic; }
.game:hover .tile { opacity: 1; scale: 1; }
.feature { display: grid; grid-template-columns: 1.3fr 1fr; gap: 50px; align-items: end; padding-block: calc(110px * var(--s)); }
.feature .tile { width: 100%; height: auto; border-radius: var(--r); }
.feature small { color: var(--muted); font-size: 14px; }
.feature h2 { font-family: var(--font-head); font-size: 88px; line-height: .95; letter-spacing: -0.03em; margin-top: 10px; }
.feature p { margin-top: 18px; max-width: 30em; font-size: 17px; }
.feature a { display: inline-block; margin-top: 24px; padding: 14px 22px; background: var(--text); color: var(--bg); border-radius: var(--r); font-weight: 600; }
.foot { display: flex; justify-content: space-between; gap: 20px; padding-block: 26px 36px; border-top: 1px solid var(--text); font-size: 15px; }
.foot .mail { font-family: var(--font-head); font-size: 44px; line-height: 1; }
.foot .meta { display: grid; gap: 4px; text-align: right; color: var(--muted); align-self: end; }
@container page (max-width: 900px) {
  .top nav { gap: 16px; }
  .track span { font-size: 96px; }
  .intro { grid-template-columns: 1fr; } .intro p { font-size: 28px; } .intro .facts { justify-self: start; text-align: left; }
  .game { grid-template-columns: 1fr auto; } .game span:not(.go) { display: none; } .game h3 { font-size: 34px; } .game .tile { display: none; }
  .feature { grid-template-columns: 1fr; gap: 26px; } .feature h2 { font-size: 52px; }
  .foot { flex-direction: column; } .foot .meta { text-align: left; } .foot .mail { font-size: 30px; }
}
`,
  sections: [
    {
      id: 'top', name: 'Topp',
      render: () => h('header', { class: 'top pad' },
        h('b', { m: 'me' }, 'Navnet ditt'),
        h('nav', { m: 'nav' }, h('a', { href: '#' }, 'Spill'), h('a', { href: '#' }, 'Info'), h('a', { href: '#' }, 'GitHub'))),
    },
    {
      id: 'name', name: 'Navnet',
      render: () => h('section', { class: 'name' }, h('div', { class: 'track', m: 'track', 'aria-label': 'Små spill' },
        Array.from({ length: 6 }, () => h('span', { 'aria-hidden': 'true' }, 'Små spill')))),
    },
    {
      id: 'intro', name: 'Intro',
      render: () => h('section', { class: 'intro pad' },
        h('p', { m: 'text' }, 'Sju små spill laget på kvelder og i helger. De fleste er ferdige på under en halvtime.'),
        h('div', { class: 'facts', m: 'facts' }, h('span', {}, 'Alle kjører i nettleseren'), h('span', {}, 'Ingen konto, ingen reklame'), h('span', {}, 'Sist oppdatert desember 2026'))),
    },
    {
      id: 'list', name: 'Spilliste',
      render: () => h('section', { class: 'pad' }, h('div', { class: 'list' },
        GAMES.map(([t, g, d, y, k], i) => h('article', { class: 'game', m: `g${i}` },
          h('h3', { m: `g${i}t` }, t), h('span', { m: `g${i}g` }, g), h('span', { m: `g${i}d` }, d), h('span', { m: `g${i}y` }, y),
          h('a', { href: '#', class: 'go', m: `g${i}a` }, 'Spill'), tile(k))))),
    },
    {
      id: 'feature', name: 'Siste spill',
      render: () => h('section', { class: 'feature pad' },
        h('div', { m: 'pic' }, tile('b')),
        h('div', { m: 'copy' },
          h('small', { m: 'k' }, 'Nyeste'),
          h('h2', { m: 'title' }, 'Fjellfolk'),
          h('p', { m: 'text' }, 'Et lite plattformspill laget på 48 timer. Fire verdener, ett hopp for mye, og en slutt jeg fortsatt er fornøyd med.'),
          h('a', { href: '#', m: 'btn' }, 'Spill Fjellfolk'))),
    },
    {
      id: 'foot', name: 'Bunntekst',
      render: () => h('footer', { class: 'foot pad' },
        h('a', { href: '#', class: 'mail', m: 'mail' }, 'hei@eksempel.no'),
        h('div', { class: 'meta', m: 'meta' }, h('span', {}, 'Kildekoden ligger på GitHub'), h('span', {}, 'Laget med vanlig HTML, CSS og JavaScript'))),
    },
  ],
};
