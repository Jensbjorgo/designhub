import { h } from '../core/h.js';

export default {
  id: 'raster',
  name: 'Raster',
  description: 'Sveitsisk typografi med strengt grid, stor kontrast og én signalfarge. For logikkspill og daglige gåter.',
  tags: ['Lys', 'Sveitsisk', 'Logikkspill'],
  fonts: { heading: 'Archivo', body: 'Hanken Grotesk' },
  radius: 0,
  tokens: { bg: '#ffffff', surface: '#efefef', text: '#000000', muted: '#6b6b6b', accent: '#e4002b', accent2: '#000000' },
  presets: [
    { name: 'Signal', tokens: { bg: '#ffffff', surface: '#efefef', text: '#000000', muted: '#6b6b6b', accent: '#e4002b', accent2: '#000000' } },
    { name: 'Kobolt', tokens: { bg: '#ffffff', surface: '#eef1f7', text: '#0a0f24', muted: '#5f6786', accent: '#0047bb', accent2: '#0a0f24' } },
    { name: 'Negativ', tokens: { bg: '#000000', surface: '#161616', text: '#ffffff', muted: '#9a9a9a', accent: '#e4002b', accent2: '#ffffff' } },
  ],
  css: `
.page { font-size: 17px; }
.grid { width: min(1240px, 92%); margin-inline: auto; display: grid; grid-template-columns: repeat(12, 1fr); column-gap: 24px; }
.hd { padding-block: 26px; font-size: 15px; line-height: 1.4; }
.hd .name { grid-column: 1 / 4; font-weight: 700; }
.hd .addr { grid-column: 4 / 7; color: var(--muted); }
.hd nav { grid-column: 7 / 13; display: flex; justify-content: flex-end; gap: 28px; }
.hero { padding-block: calc(60px * var(--s)) calc(100px * var(--s)); border-bottom: 1px solid var(--text); }
.hero h1 { grid-column: 1 / 10; font-weight: 800; font-stretch: 62%; font-size: 260px; line-height: .8; letter-spacing: -0.035em; }
.hero .dot { grid-column: 10 / 13; align-self: start; justify-self: end; width: 190px; height: 190px; border-radius: 50%; background: var(--accent); }
.hero p { grid-column: 7 / 12; margin-top: 50px; font-size: 24px; line-height: 1.35; font-weight: 500; }
.hero .meta { grid-column: 1 / 5; margin-top: 50px; color: var(--muted); font-size: 15px; align-self: end; }
.work { padding-block: calc(70px * var(--s)); }
.work h2 { grid-column: 1 / 4; font-size: 15px; font-weight: 700; font-family: var(--font-body); }
.rows { grid-column: 4 / 13; }
.row { display: grid; grid-template-columns: 60px 1fr 1fr 120px; gap: 24px; padding-block: 22px; border-top: 1px solid var(--text); align-items: baseline; }
.row:last-child { border-bottom: 1px solid var(--text); }
.row .n { color: var(--accent); font-weight: 700; font-size: 15px; }
.row .t { font-family: var(--font-head); font-stretch: 75%; font-weight: 700; font-size: 38px; line-height: 1; letter-spacing: -0.02em; }
.row .p { color: var(--muted); font-size: 16px; }
.row .y { text-align: right; font-size: 16px; }
.about { padding-block: calc(90px * var(--s)); background: var(--surface); }
.about .q { grid-column: 1 / 8; font-family: var(--font-head); font-stretch: 75%; font-weight: 700; font-size: 64px; line-height: .98; letter-spacing: -0.025em; }
.about .txt { grid-column: 9 / 13; display: grid; gap: 18px; align-content: end; font-size: 17px; }
.about .bar { grid-column: 1 / 13; height: 14px; background: var(--accent2); margin-top: 60px; border-radius: var(--r); }
.board { padding-block: calc(80px * var(--s)); border-bottom: 1px solid var(--text); }
.board h2 { grid-column: 1 / 4; font-size: 15px; font-weight: 700; font-family: var(--font-body); }
.cells { grid-column: 4 / 9; display: grid; grid-template-columns: repeat(6, 1fr); border-top: 2px solid var(--text); border-left: 2px solid var(--text); }
.cells span { aspect-ratio: 1; border-right: 2px solid var(--text); border-bottom: 2px solid var(--text); display: grid; place-items: center; font-family: var(--font-head); font-weight: 700; font-size: 28px; }
.cells .p::after { content: ''; width: 58%; aspect-ratio: 1; border-radius: 50%; background: var(--accent); }
.cells .x { color: var(--muted); font-size: 22px; font-weight: 400; }
.cells .new::after { animation: pop 2.4s cubic-bezier(.3, 1.6, .5, 1) infinite; }
@keyframes pop { 0%, 30% { scale: 0; } 45%, 100% { scale: 1; } }
.board .rules { grid-column: 10 / 13; display: grid; gap: 14px; align-content: start; font-size: 17px; }
.board .rules b { display: block; font-size: 15px; color: var(--accent); }
.contact { padding-block: calc(90px * var(--s)) 40px; }
.contact .mail { grid-column: 1 / 13; font-family: var(--font-head); font-weight: 800; font-stretch: 62%; font-size: 150px; line-height: .9; letter-spacing: -0.03em; color: var(--accent); }
.contact .c1, .contact .c2, .contact .c3 { margin-top: 50px; font-size: 15px; color: var(--muted); }
.contact .c1 { grid-column: 1 / 4; } .contact .c2 { grid-column: 4 / 7; } .contact .c3 { grid-column: 10 / 13; text-align: right; }
@container page (max-width: 900px) {
  .grid > * { grid-column: 1 / -1 !important; }
  .hd nav { justify-content: flex-start; margin-top: 10px; }
  .hero h1 { font-size: 110px; }
  .hero .dot { width: 90px; height: 90px; justify-self: start; margin-top: 20px; order: -1; }
  .row { grid-template-columns: 36px 1fr; }
  .row .p, .row .y { display: none; }
  .row .t { font-size: 28px; }
  .about .q { font-size: 38px; }
  .about .txt { margin-top: 24px; }
  .contact .mail { font-size: 52px; }
  .board .rules { margin-top: 30px; }
  .contact .c3 { text-align: left; }
}
`,
  sections: [
    {
      id: 'header', name: 'Topp',
      render: () => h('header', { class: 'hd' }, h('div', { class: 'grid' },
        h('div', { class: 'name', m: 'name' }, 'Punkt'),
        h('div', { class: 'addr', m: 'addr' }, 'Et nytt brett hver dag klokka 06'),
        h('nav', { m: 'nav' }, ['Dagens brett', 'Arkiv', 'Regler'].map((t, i) => h('a', { href: '#', m: `n${i}` }, t))))),
    },
    {
      id: 'hero', name: 'Tittel',
      render: () => h('section', { class: 'hero' }, h('div', { class: 'grid' },
        h('h1', { m: 'title' }, 'Punkt'),
        h('div', { class: 'dot', m: 'dot' }),
        h('div', { class: 'meta', m: 'meta' }, 'Brett nummer 214. Snittid i dag: 4 minutter og 10 sekunder.'),
        h('p', { m: 'lead' }, 'Et logikkspill med seks ruter, seks punkter og tre regler. Ingen gjetting, ingen hint, bare deg og rutenettet.'))),
    },
    {
      id: 'board', name: 'Brettet',
      render: () => {
        const map = ['.p....', '...x.p', 'x.....', '....p.', '.x.n..', 'p...x.'];
        return h('section', { class: 'board' }, h('div', { class: 'grid' },
          h('h2', { m: 'title' }, 'Dagens brett'),
          h('div', { class: 'cells', m: 'cells' }, map.join('').split('').map((c) => h('span', { class: c === 'p' ? 'p' : c === 'n' ? 'p new' : c === 'x' ? 'x' : null }, c === 'x' ? '×' : ''))),
          h('div', { class: 'rules', m: 'rules' },
            h('p', { m: 'r1' }, h('b', {}, '1'), 'Ett punkt i hver rad.'),
            h('p', { m: 'r2' }, h('b', {}, '2'), 'Ett punkt i hver kolonne.'),
            h('p', { m: 'r3' }, h('b', {}, '3'), 'To punkter kan aldri røre hverandre, heller ikke på skrå.'))));
      },
    },
    {
      id: 'work', name: 'Pakker',
      render: () => {
        const rows = [['Grunnkurs', '20 brett, 4 × 4', 'Lett'], ['Hverdag', '60 brett, 6 × 6', 'Middels'], ['Søndag', '30 brett, 8 × 8', 'Tungt'], ['Uten nåde', '12 brett, 10 × 10', 'Umulig']];
        return h('section', { class: 'work' }, h('div', { class: 'grid' },
          h('h2', { m: 'title' }, 'Brettpakker'),
          h('div', { class: 'rows' }, rows.map(([t, p, y], i) =>
            h('div', { class: 'row', m: `r${i}` },
              h('span', { class: 'n' }, String(i + 1).padStart(2, '0')),
              h('span', { class: 't', m: `r${i}t` }, t), h('span', { class: 'p', m: `r${i}p` }, p), h('span', { class: 'y', m: `r${i}y` }, y))))));
      },
    },
    {
      id: 'about', name: 'Om spillet',
      render: () => h('section', { class: 'about' }, h('div', { class: 'grid' },
        h('div', { class: 'q', m: 'quote' }, 'Hvert brett har nøyaktig én løsning.'),
        h('div', { class: 'txt' },
          h('p', { m: 'p1' }, 'Brettene lages av et lite program og løses av et menneske før de slippes. Er det to løsninger, kastes brettet.'),
          h('p', { m: 'p2' }, 'Tiden din lagres bare i nettleseren. Det finnes ingen toppliste, med vilje.')),
        h('div', { class: 'bar' }))),
    },
    {
      id: 'contact', name: 'Spill',
      render: () => h('section', { class: 'contact' }, h('div', { class: 'grid' },
        h('a', { href: '#', class: 'mail', m: 'mail' }, 'Spill dagens brett'),
        h('span', { class: 'c1', m: 'c1' }, 'Fungerer uten nett'),
        h('span', { class: 'c2', m: 'c2' }, 'Tastatur, mus eller finger'),
        h('span', { class: 'c3', m: 'c3' }, 'Punkt, 2026'))),
    },
  ],
};
