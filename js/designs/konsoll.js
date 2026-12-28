import { h } from '../core/h.js';

const ART = [
  '██╗  ██╗██╗   ██╗██╗     ███████╗███╗   ██╗',
  '██║  ██║██║   ██║██║     ██╔════╝████╗  ██║',
  '███████║██║   ██║██║     █████╗  ██╔██╗ ██║',
  '██╔══██║██║   ██║██║     ██╔══╝  ██║╚██╗██║',
  '██║  ██║╚██████╔╝███████╗███████╗██║ ╚████║',
  '╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚══════╝╚═╝  ╚═══╝',
].join('\n');

const tok = (cls, text) => h('span', { class: cls }, text);
const sec = (id, name, title, ...body) => ({
  id, name,
  render: () => h('section', { class: 'sec' }, h('h2', { m: 'h' }, title), h('div', { class: 'ind' }, ...body)),
});

export default {
  id: 'konsoll',
  name: 'Konsoll',
  description: 'Hele siden er en manualside fra terminalen. For tekstspill, terminalspill og alt med en blinkende markør.',
  tags: ['Mørk', 'Terminal', 'Tekstspill'],
  fonts: { heading: 'JetBrains Mono', body: 'JetBrains Mono' },
  radius: 0,
  tokens: { bg: '#081a29', surface: '#0f2a40', text: '#d6f3ef', muted: '#7ea2b4', accent: '#5eead4', accent2: '#f7d154' },
  presets: [
    { name: 'Fosfor', tokens: { bg: '#081a29', surface: '#0f2a40', text: '#d6f3ef', muted: '#7ea2b4', accent: '#5eead4', accent2: '#f7d154' } },
    { name: 'Papir', tokens: { bg: '#f4f6f8', surface: '#e6eaee', text: '#14202b', muted: '#5d6c7a', accent: '#0b7a6e', accent2: '#6a4cff' } },
    { name: 'Lilla skall', tokens: { bg: '#15102a', surface: '#221a40', text: '#ebe6ff', muted: '#9f96c8', accent: '#c4a1ff', accent2: '#7dffb3' } },
  ],
  css: `
.page { font-size: 16px; line-height: 1.7; padding-inline: max(5%, calc((100% - 1100px) / 2)); }
.bar { display: flex; justify-content: space-between; padding-block: 22px; color: var(--muted); font-size: 15px; border-bottom: 1px solid color-mix(in srgb, var(--text) 15%, transparent); }
.bar b { color: var(--text); font-weight: 700; }
.top { padding-block: calc(60px * var(--s)) calc(30px * var(--s)); }
.art { margin: 0; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 22px; line-height: 1.05; color: var(--accent); text-shadow: 0 0 24px color-mix(in srgb, var(--accent) 45%, transparent); white-space: pre; overflow: hidden; }
.tag { margin-top: 30px; font-size: 22px; max-width: 34em; }
.tag em { font-style: normal; color: var(--accent2); }
.install { display: inline-flex; gap: 14px; margin-top: 30px; padding: 14px 20px; background: var(--surface); border-radius: var(--r); font-size: 17px; }
.install span:first-child { color: var(--muted); user-select: none; }
.caret { display: inline-block; width: .6em; height: 1.1em; vertical-align: text-bottom; background: var(--accent); animation: caret 1s steps(1) infinite; }
@keyframes caret { 50% { opacity: 0; } }
.art { animation: flicker 6s steps(1) infinite; }
@keyframes flicker { 0%, 96%, 100% { opacity: 1; } 97% { opacity: .55; } 98% { opacity: .9; } }
.page::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(transparent 0 3px, color-mix(in srgb, var(--bg) 35%, transparent) 3px 4px); }
.sec { padding-block: calc(26px * var(--s)); }
.sec h2 { font-size: 17px; font-weight: 800; letter-spacing: .04em; }
.ind { padding-left: 8ch; margin-top: 10px; display: grid; gap: 14px; max-width: 80ch; }
.ind p { color: color-mix(in srgb, var(--text) 85%, var(--muted)); }
.cmd b { color: var(--accent); font-weight: 700; }
.cmd i { font-style: normal; text-decoration: underline; text-underline-offset: 4px; color: var(--accent2); }
.opts { display: grid; grid-template-columns: 22ch 1fr; gap: 10px 24px; }
.opts dt { color: var(--accent); font-weight: 700; }
.opts dd { margin: 0; }
.session { margin: 0; padding: 22px 24px; background: var(--surface); border-radius: var(--r); white-space: pre; font: inherit; font-size: 15px; line-height: 1.7; overflow: hidden; }
.p { color: var(--accent); } .ok { color: var(--accent); } .w { color: var(--accent2); } .d { color: var(--muted); }
.tbl { border-collapse: collapse; width: 100%; max-width: 70ch; }
.tbl td, .tbl th { text-align: left; padding: 8px 16px 8px 0; border-bottom: 1px dashed color-mix(in srgb, var(--text) 20%, transparent); font-weight: 400; }
.tbl th { color: var(--muted); }
.tbl td:last-child, .tbl th:last-child { text-align: right; }
.foot { display: flex; justify-content: space-between; padding-block: 30px 40px; margin-top: 30px; border-top: 1px solid color-mix(in srgb, var(--text) 15%, transparent); color: var(--muted); font-size: 15px; }
@container page (max-width: 900px) {
  .art { font-size: 8px; }
  .ind { padding-left: 2ch; }
  .opts { grid-template-columns: 1fr; gap: 2px; } .opts dd { margin-bottom: 12px; }
  .bar span:nth-child(2) { display: none; }
  .session { font-size: 12px; }
  .tag { font-size: 18px; }
}
`,
  sections: [
    {
      id: 'bar', name: 'Topplinje',
      render: () => h('header', { class: 'bar' }, h('b', { m: 'a' }, 'HULEN(6)'), h('span', { m: 'b' }, 'Spill'), h('b', { m: 'c' }, 'HULEN(6)')),
    },
    {
      id: 'top', name: 'Logo',
      render: () => h('section', { class: 'top' },
        h('pre', { class: 'art', 'aria-label': 'hulen', m: 'art' }, ART),
        h('p', { class: 'tag', m: 'tag' }, 'Et tekstspill for terminalen og nettleseren. Du har en lykt, tre fyrstikker og ikke noe kart.'),
        h('div', { class: 'install', m: 'install' }, h('span', {}, '$'), h('span', { m: 'cmd' }, 'npx hulen'))),
    },
    sec('name', 'Navn', 'NAVN', h('p', { m: 'p' }, 'hulen: finn veien ut før lykta går tom')),
    sec('synopsis', 'Synopsis', 'SYNOPSIS', h('p', { class: 'cmd', m: 'p' }, h('b', {}, 'hulen'), ' [--modig] [--uten-lykt] [', h('i', {}, 'lagring'), ']')),
    sec('desc', 'Beskrivelse', 'BESKRIVELSE',
      h('p', { m: 'p1' }, 'Du våkner i mørket med vann til anklene. Skriv hva du vil gjøre, og hulen svarer. Det finnes ingen poeng, bare steder du har vært og ting du har med deg.'),
      h('p', { m: 'p2' }, 'Spillet tar omtrent en halvtime. Hulen husker hvor du var, så du kan lukke vinduet og fortsette senere.')),
    sec('commands', 'Kommandoer', 'KOMMANDOER', h('dl', { class: 'opts' },
      h('dt', { m: 'o1' }, 'gå nord|sør|øst|vest'), h('dd', { m: 'o1d' }, 'Gå i en retning. Bare første bokstav holder.'),
      h('dt', { m: 'o2' }, 'se'), h('dd', { m: 'o2d' }, 'Beskriv rommet på nytt. Gratis, og ofte lurt.'),
      h('dt', { m: 'o3' }, 'ta ting'), h('dd', { m: 'o3d' }, 'Plukk opp noe. Du kan bære fire ting.'),
      h('dt', { m: 'o4' }, 'tenn fyrstikk'), h('dd', { m: 'o4d' }, 'Lyser opp i tre trekk. Du har bare tre.'))),
    sec('example', 'Eksempel', 'EKSEMPEL', h('pre', { class: 'session', m: 'pre' },
      tok('d', 'Det drypper fra taket. En smal gang går mot nord.\n\n'),
      tok('p', '> '), 'gå nord\n',
      tok('d', 'Gangen svinger. Noe glinser i sanden.\n\n'),
      tok('p', '> '), 'ta glinsende ting\n',
      tok('ok', '  + '), 'en rusten nøkkel\n\n',
      tok('p', '> '), 'tenn fyrstikk\n',
      tok('w', '  ! '), 'to fyrstikker igjen\n',
      tok('d', 'Veggen er full av pilspisser. Alle peker mot øst.\n\n'),
      tok('p', '> '), h('span', { class: 'caret' }))),
    sec('endings', 'Slutter', 'SLUTTER', h('table', { class: 'tbl', m: 'tbl' },
      h('tr', {}, h('th', {}, 'Slutt'), h('th', {}, 'Trekk'), h('th', {}, 'Funnet av')),
      h('tr', {}, h('td', { m: 'a1' }, 'Ute i dagslys'), h('td', { m: 'a2' }, '40 til 90'), h('td', { m: 'a3' }, '61 %')),
      h('tr', {}, h('td', { m: 'b1' }, 'Lykta slukket'), h('td', { m: 'b2' }, 'varierer'), h('td', { m: 'b3' }, '34 %')),
      h('tr', {}, h('td', { m: 'c1' }, 'Den andre utgangen'), h('td', { m: 'c2' }, '???'), h('td', { m: 'c3' }, '5 %')))),
    sec('bugs', 'Feil', 'FEIL', h('p', { m: 'p' }, 'Går du vest tre ganger på rad, havner du der du startet. Det er med vilje.')),
    {
      id: 'foot', name: 'Bunnlinje',
      render: () => h('footer', { class: 'foot' }, h('span', { m: 'a' }, 'hulen 0.9'), h('span', { m: 'b' }, 'desember 2026'), h('span', { m: 'c' }, 'HULEN(6)')),
    },
  ],
};
