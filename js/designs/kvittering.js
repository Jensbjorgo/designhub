import { h } from '../core/h.js';

// Hele siden er én lang kassalapp. Hver seksjon er en bit av samme papir, og
// den første og siste biten får takkete kanter uansett rekkefølge.
const line = (k, name, val, sub) => h('div', { class: 'ln', m: k },
  h('span', { class: 'nm', m: `${k}n` }, name), h('span', { class: 'dots' }), h('span', { class: 'vl', m: `${k}v` }, val),
  sub ? h('span', { class: 'sub', m: `${k}s` }, sub) : null);

export default {
  id: 'kvittering',
  name: 'Kvittering',
  description: 'Hele siden er en kassalapp: erfaring som varelinjer, en sum og et stempel. For CV-er, personlige sider og menyer.',
  tags: ['Lys', 'Papir', 'Personlig side'],
  fonts: { heading: 'JetBrains Mono', body: 'JetBrains Mono' },
  radius: 0,
  tokens: { bg: '#c9d3df', surface: '#ffffff', text: '#1e1f24', muted: '#6c7079', accent: '#e0245e', accent2: '#2f6df6' },
  presets: [
    { name: 'Butikk', tokens: { bg: '#c9d3df', surface: '#ffffff', text: '#1e1f24', muted: '#6c7079', accent: '#e0245e', accent2: '#2f6df6' } },
    { name: 'Grønn disk', tokens: { bg: '#2f5d4a', surface: '#f4f7f2', text: '#18231d', muted: '#66736b', accent: '#2f5d4a', accent2: '#d9482b' } },
    { name: 'Nattkiosk', tokens: { bg: '#12131a', surface: '#f2f2f4', text: '#15151c', muted: '#71717d', accent: '#7a3cff', accent2: '#00a37a' } },
  ],
  css: `
.page { font-size: 16px; line-height: 1.6; padding-block: 90px 110px; background: radial-gradient(120% 60% at 50% 0%, color-mix(in srgb, var(--surface) 25%, transparent), transparent 70%), var(--bg); }
.slip { position: relative; width: min(600px, 90%); margin-inline: auto; padding: calc(26px * var(--s)) 48px; background: var(--surface); color: var(--text); box-shadow: 18px 0 40px -30px rgba(0, 0, 0, .45), -18px 0 40px -30px rgba(0, 0, 0, .45); }
.slip + .slip { border-top: 2px dashed color-mix(in srgb, var(--text) 22%, transparent); }
/* Takkete kanter øverst og nederst på papiret */
.page > .slip:first-child::before, .page > .slip:last-child::after { content: ''; position: absolute; left: 0; right: 0; height: 12px; background-size: 12px 12px; background-repeat: repeat-x; }
.page > .slip:first-child::before { top: -12px; background-image: linear-gradient(-45deg, var(--surface) 6px, transparent 0), linear-gradient(45deg, var(--surface) 6px, transparent 0); background-position: left bottom; }
.page > .slip:last-child::after { bottom: -12px; background-image: linear-gradient(-135deg, var(--surface) 6px, transparent 0), linear-gradient(135deg, var(--surface) 6px, transparent 0); background-position: left top; }
.head { text-align: center; }
.head .logo { display: inline-grid; place-items: center; width: 64px; height: 64px; border: 3px solid var(--text); border-radius: 50%; font-weight: 800; font-size: 22px; margin-bottom: 16px; }
.head h1 { font-weight: 800; font-size: 46px; line-height: 1; letter-spacing: -0.03em; }
.head p { color: var(--muted); }
.head .meta { display: flex; justify-content: space-between; margin-top: 22px; font-size: 14px; color: var(--muted); }
.slip h2 { font-weight: 700; font-size: 16px; margin-bottom: 12px; display: flex; justify-content: space-between; }
.slip h2 span { color: var(--muted); font-weight: 400; }
.ln { display: grid; grid-template-columns: auto 1fr auto; align-items: baseline; column-gap: 8px; padding-block: 5px; }
.ln .dots { border-bottom: 2px dotted color-mix(in srgb, var(--text) 35%, transparent); translate: 0 -5px; }
.ln .vl { font-weight: 700; }
.ln .sub { grid-column: 1 / -1; color: var(--muted); font-size: 14px; padding-left: 2ch; }
.qty { display: grid; grid-template-columns: 5ch 1fr auto; gap: 4px 10px; }
.qty span:nth-child(3n+1) { color: var(--muted); }
.qty span:nth-child(3n) { text-align: right; }
.sum { position: relative; padding-top: calc(26px * var(--s) + 78px); }
.sum .ln { font-size: 15px; }
.sum .total { display: flex; justify-content: space-between; align-items: baseline; margin-top: 14px; padding-top: 14px; border-top: 3px double var(--text); font-weight: 800; font-size: 30px; letter-spacing: -0.02em; }
.stamp { position: absolute; right: 48px; top: 22px; padding: 10px 16px; border: 4px solid var(--accent); color: var(--accent); border-radius: 10px; font-weight: 800; font-size: 22px; line-height: 1.05; text-align: center; rotate: -8deg; opacity: .85; mix-blend-mode: multiply; }
.foot { text-align: center; }
.code { height: 70px; margin: 10px auto 8px; width: 80%; background: repeating-linear-gradient(90deg, var(--text) 0 2px, transparent 2px 4px, var(--text) 4px 7px, transparent 7px 8px, var(--text) 8px 9px, transparent 9px 13px, var(--text) 13px 16px, transparent 16px 17px); }
.foot .num { letter-spacing: .4em; font-size: 13px; color: var(--muted); }
.foot .thanks { margin-top: 22px; font-weight: 800; font-size: 20px; }
.foot a { display: inline-block; margin-top: 10px; padding: 10px 16px; background: var(--text); color: var(--surface); font-weight: 700; }
.foot .small { margin-top: 18px; color: var(--muted); font-size: 13px; }
@container page (max-width: 900px) {
  .slip { padding-inline: 22px; width: 94%; }
  .head h1 { font-size: 30px; }
  .sum .total { font-size: 22px; }
  .stamp { right: 22px; top: 18px; font-size: 16px; }
  .ln .nm { font-size: 14px; }
}
`,
  sections: [
    {
      id: 'head', name: 'Butikkhode',
      render: () => h('header', { class: 'slip head' },
        h('div', { class: 'logo', m: 'logo' }, 'IR'),
        h('h1', { m: 'name' }, 'IDA RASK'),
        h('p', { m: 'role' }, 'Designer og utvikler, Trondheim'),
        h('div', { class: 'meta', m: 'meta' }, h('span', {}, 'Kvittering nr. 1987'), h('span', {}, '27.12.2026 14:32'))),
    },
    {
      id: 'work', name: 'Erfaring',
      render: () => h('section', { class: 'slip' },
        h('h2', { m: 'title' }, 'Erfaring', h('span', {}, 'År')),
        line('l0', 'Produktdesign, Banken', '4', 'Fra skisse til app med 300 000 brukere'),
        line('l1', 'Frilans, små bedrifter', '3', 'Nettsider for bakeri, frisør og fotballag'),
        line('l2', 'Game jams', '11 stk', 'Tre av dem endte opp som ferdige spill'),
        line('l3', 'Kaffe', 'mye', null)),
    },
    {
      id: 'skills', name: 'Ferdigheter',
      render: () => h('section', { class: 'slip' },
        h('h2', { m: 'title' }, 'Ferdigheter', h('span', {}, 'Nivå')),
        h('div', { class: 'qty', m: 'list' },
          ['1 ×', 'Interaksjonsdesign', '★★★★★', '1 ×', 'HTML og CSS', '★★★★★', '1 ×', 'JavaScript', '★★★★☆', '2 ×', 'Workshops i uka', '★★★★☆', '1 ×', 'Illustrasjon', '★★★☆☆'].map((t) => h('span', {}, t)))),
    },
    {
      id: 'sum', name: 'Sum',
      render: () => h('section', { class: 'slip sum' },
        h('div', { class: 'stamp', m: 'stamp' }, 'LEDIG', h('br'), 'FRA MARS'),
        line('s0', 'Delsum erfaring', '8 år', null),
        line('s1', 'Rabatt for gode ideer', '0 kr', null),
        h('div', { class: 'total', m: 'total' }, h('span', {}, 'TOTALT'), h('span', {}, '1 designer'))),
    },
    {
      id: 'foot', name: 'Bunn',
      render: () => h('footer', { class: 'slip foot' },
        h('div', { class: 'code', m: 'code' }),
        h('p', { class: 'num' }, '7 041987 202612'),
        h('p', { class: 'thanks', m: 'thanks' }, 'TAKK FOR BESØKET'),
        h('a', { href: '#', m: 'mail' }, 'hei@idarask.no'),
        h('p', { class: 'small', m: 'small' }, 'Ta vare på kvitteringen. Åpent kjøp i 30 dager.')),
    },
  ],
};
