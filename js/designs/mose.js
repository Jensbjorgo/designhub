import { h, s } from '../core/h.js';

function blob(cls, d) {
  return s('svg', { viewBox: '0 0 200 200', class: cls, 'aria-hidden': 'true' }, s('path', { d }));
}

const DAYS = ['Vår', 'Forsommer', 'Sommer', 'Sensommer', 'Høst', 'Senhøst', 'Vinter'];
const SLOTS = [
  ['Erter', ['Så', 'Vann', 'Høst', '', '', '', '']],
  ['Gulrot', ['', 'Så', 'Vann', 'Vann', 'Høst', '', '']],
  ['Gresskar', ['', '', 'Så', 'Vann', 'Vann', 'Høst', '']],
  ['Hvitløk', ['', '', '', '', 'Så', 'Vann', 'Hvil']],
];

export default {
  id: 'mose',
  name: 'Mose',
  description: 'Myke former, en sirkel som vokser og en såkalender i sentrum. For koselige spill der ingenting haster.',
  tags: ['Lys', 'Organisk', 'Koselig spill'],
  fonts: { heading: 'Fraunces', body: 'Familjen Grotesk' },
  radius: 28,
  tokens: { bg: '#e3eadd', surface: '#f5f8f1', text: '#21301e', muted: '#5c6c57', accent: '#3e5d39', accent2: '#c8b6ea' },
  presets: [
    { name: 'Mose', tokens: { bg: '#e3eadd', surface: '#f5f8f1', text: '#21301e', muted: '#5c6c57', accent: '#3e5d39', accent2: '#c8b6ea' } },
    { name: 'Lyng', tokens: { bg: '#ece5f2', surface: '#faf7fc', text: '#2b1f36', muted: '#6c5c78', accent: '#6b3f8c', accent2: '#a9d8c4' } },
    { name: 'Tidevann', tokens: { bg: '#dde9ec', surface: '#f3f8f9', text: '#16303a', muted: '#557079', accent: '#1f5c6e', accent2: '#e9c9de' } },
  ],
  css: `
.page { font-size: 18px; }
.wrap { width: min(1160px, 88%); margin-inline: auto; }
.nav .wrap { display: flex; align-items: center; justify-content: space-between; padding-block: 28px; }
.logo { font-family: var(--font-head); font-size: 34px; font-weight: 500; font-style: italic; letter-spacing: -0.03em; }
.links { display: flex; gap: 30px; color: var(--muted); }
.links a:last-child { color: var(--text); text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 6px; }
.hero { padding-block: calc(30px * var(--s)) calc(80px * var(--s)); }
.hero .wrap { position: relative; display: grid; place-items: center; min-height: 640px; }
.breath { position: absolute; width: 560px; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, var(--surface) 0 38%, color-mix(in srgb, var(--accent2) 60%, var(--surface)) 39% 55%, color-mix(in srgb, var(--accent2) 30%, transparent) 56% 70%, transparent 71%); }
.breath::before, .breath::after { position: absolute; left: 50%; translate: -50% 0; font-size: 15px; color: var(--muted); letter-spacing: .02em; }
.breath { animation: grow 7s ease-in-out infinite; }
@keyframes grow { 50% { scale: 1.06; } }
.breath::before { content: 'dag 12'; top: 18px; }
.breath::after { content: 'solskinn'; bottom: 18px; }
.hero h1 { position: relative; font-size: 112px; line-height: .9; font-weight: 300; letter-spacing: -0.045em; text-align: center; font-variation-settings: 'opsz' 144, 'SOFT' 100; }
.hero h1 + p { position: relative; margin-top: 26px; text-align: center; max-width: 22em; color: var(--muted); }
.leaf { position: absolute; width: 120px; fill: var(--accent); right: 6%; top: 8%; rotate: 20deg; }
.leaf2 { position: absolute; width: 80px; fill: var(--accent2); left: 8%; bottom: 10%; rotate: -30deg; }
.week { padding-block: calc(70px * var(--s)); }
.week .head { display: flex; justify-content: space-between; align-items: end; gap: 30px; flex-wrap: wrap; }
.week h2, .people h2 { font-size: 64px; font-weight: 300; letter-spacing: -0.04em; line-height: 1; }
.week h2 em, .people h2 em { font-style: italic; }
.week .head p { color: var(--muted); max-width: 22em; }
.grid { margin-top: 40px; display: grid; grid-template-columns: 110px repeat(7, 1fr); gap: 6px; }
.grid .d { text-align: center; font-size: 15px; color: var(--muted); padding-bottom: 6px; }
.grid .t { font-size: 15px; color: var(--muted); padding-top: 14px; font-variant-numeric: tabular-nums; }
.grid .c { min-height: 64px; border-radius: calc(var(--r) * .5); background: color-mix(in srgb, var(--surface) 55%, transparent); padding: 10px 12px; font-size: 15px; line-height: 1.2; }
.grid .c.on { background: var(--surface); }
.grid .c.yin { background: var(--accent2); color: var(--on-accent2); }
.grid .c.str { background: var(--accent); color: var(--on-accent); }
.people { padding-block: calc(70px * var(--s)); }
.ppl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; margin-top: 44px; }
.person .ph { aspect-ratio: 1; border-radius: 46% 54% 42% 58% / 52% 44% 56% 48%; background: radial-gradient(circle at 50% 40%, var(--surface) 0 22%, transparent 23%), radial-gradient(ellipse at 50% 100%, var(--accent) 0 45%, transparent 46%), color-mix(in srgb, var(--accent2) 70%, var(--surface)); }
.person:nth-child(2) .ph { border-radius: 58% 42% 55% 45% / 44% 56% 44% 56%; }
.person:nth-child(3) .ph { border-radius: 40% 60% 48% 52% / 58% 46% 54% 42%; }
.person h3 { font-size: 30px; font-weight: 400; margin-top: 18px; letter-spacing: -0.02em; }
.person p { color: var(--muted); font-size: 16px; }
.book { padding-block: calc(50px * var(--s)) calc(90px * var(--s)); }
.ticket { display: grid; grid-template-columns: 1fr auto; gap: 30px; align-items: center; padding: 56px 64px; background: var(--accent); color: var(--on-accent); border-radius: 999px; }
.ticket h2 { font-size: 52px; font-weight: 300; letter-spacing: -0.035em; line-height: 1; }
.ticket p { opacity: .85; margin-top: 8px; }
.ticket a { padding: 18px 30px; border-radius: 999px; background: var(--on-accent); color: var(--accent); font-weight: 600; }
.footer .wrap { display: flex; justify-content: space-between; padding-block: 30px; color: var(--muted); font-size: 16px; flex-wrap: wrap; gap: 12px; }
@container page (max-width: 900px) {
  .hero .wrap { min-height: 460px; }
  .breath { width: 380px; }
  .hero h1 { font-size: 56px; }
  .week h2, .people h2 { font-size: 40px; }
  .grid { grid-template-columns: 50px repeat(7, minmax(40px, 1fr)); overflow: hidden; }
  .grid .c { font-size: 0; min-height: 40px; }
  .ppl { grid-template-columns: 1fr; }
  .ticket { grid-template-columns: 1fr; border-radius: calc(var(--r) * 1.5); padding: 36px; }
  .ticket h2 { font-size: 36px; }
  .links a:not(:last-child) { display: none; }
}
`,
  sections: [
    {
      id: 'nav', name: 'Navigasjon',
      render: () => h('header', { class: 'nav' }, h('div', { class: 'wrap' },
        h('div', { class: 'logo', m: 'logo' }, 'hagelapp'),
        h('nav', { class: 'links', m: 'links' }, ['Hagen', 'Naboene', 'Årstider', 'Spill nå'].map((t, i) => h('a', { href: '#', m: `n${i}` }, t))))),
    },
    {
      id: 'hero', name: 'Hero',
      render: () => h('section', { class: 'hero' }, h('div', { class: 'wrap' },
        h('div', { class: 'breath', m: 'breath' }),
        blob('leaf', 'M20 180C20 90 80 20 180 20 180 110 120 180 20 180Z'),
        blob('leaf2', 'M20 180C20 90 80 20 180 20 180 110 120 180 20 180Z'),
        h('div', {},
          h('h1', { m: 'title' }, 'Gro litt hver dag'),
          h('p', { m: 'lead' }, 'Et rolig hagespill uten tidsfrister. Så noe om morgenen, se det vokse mens du gjør noe annet, og gi bort det du ikke spiser.')))),
    },
    {
      id: 'week', name: 'Ukeplan',
      render: () => {
        const cells = [h('span'), ...DAYS.map((d, i) => h('span', { class: 'd', m: `d${i}` }, d))];
        SLOTS.forEach(([time, row], r) => {
          cells.push(h('span', { class: 't', m: `t${r}` }, time));
          row.forEach((cls, c) => {
            const kind = cls === 'Høst' ? ' yin' : cls === 'Så' ? ' str' : cls ? ' on' : '';
            cells.push(h('div', { class: `c${kind}`, m: cls ? `c${r}${c}` : null }, cls));
          });
        });
        return h('section', { class: 'week' }, h('div', { class: 'wrap' },
          h('div', { class: 'head' }, h('h2', { m: 'title' }, 'Hva gror når'), h('p', { m: 'lead' }, 'Årstidene skifter mens du spiller. Ingenting visner hvis du tar en pause.')),
          h('div', { class: 'grid', m: 'grid' }, cells)));
      },
    },
    {
      id: 'people', name: 'Lærerne',
      render: () => {
        const ppl = [['Aud', 'Bytter frø mot syltetøy'], ['Tobias', 'Har en snegle som heter Bent'], ['Leyla', 'Vet alltid når det blir regn']];
        return h('section', { class: 'people' }, h('div', { class: 'wrap' },
          h('h2', { m: 'title' }, 'Naboene over gjerdet'),
          h('div', { class: 'ppl' }, ppl.map(([n, p], i) => h('article', { class: 'person', m: `p${i}` }, h('div', { class: 'ph' }), h('h3', { m: `p${i}n` }, n), h('p', { m: `p${i}p` }, p))))));
      },
    },
    {
      id: 'book', name: 'Bestilling',
      render: () => h('section', { class: 'book' }, h('div', { class: 'wrap' },
        h('div', { class: 'ticket', m: 'ticket' },
          h('div', {}, h('h2', { m: 'title' }, 'Hagen venter på deg'), h('p', { m: 'lead' }, 'Spill gratis i nettleseren. Hagen lagres der du slapp.')),
          h('a', { href: '#', m: 'btn' }, 'Gå ut i hagen')))),
    },
    {
      id: 'footer', name: 'Bunntekst',
      render: () => h('footer', { class: 'footer' }, h('div', { class: 'wrap' },
        h('span', { m: 'addr' }, 'Laget langsomt, med jord under neglene'),
        h('span', { m: 'copy' }, 'hagelapp 1.2'))),
    },
  ],
};
