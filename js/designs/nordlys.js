import { h, s } from '../core/h.js';

// Et nattlandskap med nordlys, tegnet i SVG og farget med designets tokens.
function nightscape() {
  return s('svg', { viewBox: '0 0 1200 520', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
    s('defs', {},
      s('linearGradient', { id: 'nl-sky', x1: '0', y1: '0', x2: '0', y2: '1' },
        s('stop', { offset: '0', class: 'st-bg' }), s('stop', { offset: '1', class: 'st-surface' })),
      s('linearGradient', { id: 'nl-band', x1: '0', y1: '0', x2: '0', y2: '1' },
        s('stop', { offset: '0', class: 'st-a2', 'stop-opacity': '0' }), s('stop', { offset: '.55', class: 'st-a' }), s('stop', { offset: '1', class: 'st-a', 'stop-opacity': '0' }))),
    s('rect', { width: '1200', height: '520', fill: 'url(#nl-sky)' }),
    s('path', { class: 'band b1', d: 'M-50 230 C 200 80, 420 260, 650 140 S 1050 60, 1260 170 L 1260 250 C 1040 160, 860 300, 640 230 S 220 190, -50 300 Z', fill: 'url(#nl-band)' }),
    s('path', { class: 'band b2', d: 'M-50 160 C 260 40, 520 200, 760 90 S 1100 40, 1260 110 L 1260 150 C 1080 110, 900 210, 700 160 S 240 120, -50 220 Z', fill: 'url(#nl-band)' }),
    s('path', { class: 'r1', d: 'M0 400 L120 330 L210 370 L330 280 L450 360 L560 300 L690 380 L820 290 L960 370 L1080 320 L1200 360 L1200 520 L0 520 Z' }),
    s('path', { class: 'r2', d: 'M0 450 L160 410 L300 440 L470 400 L640 450 L800 420 L980 455 L1200 425 L1200 520 L0 520 Z' }),
    s('circle', { class: 'walker', cx: '604', cy: '436', r: '4' }));
}

export default {
  id: 'nordlys',
  name: 'Nordlys',
  description: 'Stille, mørk og filmatisk, med store titler og nordlys som beveger seg. For utforskningsspill og fortellinger.',
  tags: ['Mørk', 'Filmatisk', 'Utforskning'],
  fonts: { heading: 'Sora', body: 'Sora' },
  radius: 40,
  tokens: { bg: '#060b1d', surface: '#111a3a', text: '#eef1ff', muted: '#8a95c2', accent: '#6ef0c8', accent2: '#a08bff' },
  presets: [
    { name: 'Polarnatt', tokens: { bg: '#060b1d', surface: '#111a3a', text: '#eef1ff', muted: '#8a95c2', accent: '#6ef0c8', accent2: '#a08bff' } },
    { name: 'Dyphav', tokens: { bg: '#03141a', surface: '#0a2a33', text: '#e4fbff', muted: '#7fa9b4', accent: '#4fd8ff', accent2: '#58ffa8' } },
    { name: 'Rosa daggry', tokens: { bg: '#170a1f', surface: '#2c1336', text: '#fff0f7', muted: '#b28aa6', accent: '#ff8ac6', accent2: '#8ab4ff' } },
  ],
  css: `
.page { font-size: 17px; font-weight: 300; letter-spacing: .005em; }
.wrap { width: min(1240px, 90%); margin-inline: auto; }
.st-bg { stop-color: var(--bg); } .st-surface { stop-color: var(--surface); } .st-a { stop-color: var(--accent); } .st-a2 { stop-color: var(--accent2); }
.nav .wrap { display: flex; justify-content: space-between; align-items: center; padding-block: 30px; }
.brand { font-weight: 600; font-size: 18px; letter-spacing: .02em; display: flex; align-items: center; gap: 10px; }
.brand::before { content: ''; width: 10px; height: 10px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 14px var(--accent); }
.nav nav { display: flex; gap: 34px; font-size: 15px; color: var(--muted); }
.ghost { display: inline-flex; padding: 14px 24px; border-radius: var(--r); border: 1px solid color-mix(in srgb, var(--text) 30%, transparent); font-size: 15px; font-weight: 500; }
.hero { position: relative; padding-top: calc(60px * var(--s)); }
.hero .stack { font-weight: 200; font-size: 190px; line-height: .86; letter-spacing: -0.055em; }
.hero .stack span { display: block; }
.hero .stack span:nth-child(2) { padding-left: 1.1em; }
.hero .stack span:nth-child(3) { padding-left: .45em; color: var(--accent); font-weight: 300; }
.hero .side { position: absolute; right: 5%; top: calc(400px + 60px * var(--s)); width: 320px; display: grid; gap: 22px; }
.hero .side p { color: var(--muted); font-size: 17px; line-height: 1.6; }
.btn { display: inline-flex; align-items: center; gap: 12px; padding: 16px 26px; border-radius: var(--r); background: var(--text); color: var(--bg); font-weight: 500; font-size: 16px; width: fit-content; }
.btn::after { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--accent); }
.vista { position: relative; margin-top: calc(70px * var(--s)); height: 560px; }
.vista svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.band { mix-blend-mode: screen; opacity: .7; }
.b1 { animation: sway 14s ease-in-out infinite alternate; }
.b2 { animation: sway 19s ease-in-out infinite alternate-reverse; opacity: .45; }
@keyframes sway { from { transform: translateX(-3%) skewX(-4deg); } to { transform: translateX(3%) skewX(5deg); } }
.r1 { fill: color-mix(in srgb, var(--bg) 70%, var(--surface)); } .r2 { fill: var(--bg); }
.walker { fill: var(--accent); filter: drop-shadow(0 0 6px var(--accent)); animation: walk 30s linear infinite alternate; }
@keyframes walk { from { transform: translateX(-200px); } to { transform: translateX(200px); } }
.vista .trailer { position: absolute; left: 50%; top: 42%; translate: -50% -50%; display: grid; place-items: center; width: 110px; height: 110px; border-radius: 50%; border: 1px solid color-mix(in srgb, var(--text) 45%, transparent); backdrop-filter: blur(6px); background: color-mix(in srgb, var(--bg) 25%, transparent); font-size: 14px; }
.vista .cap { position: absolute; left: 5%; bottom: 34px; font-size: 14px; color: var(--muted); }
.chapters { padding-block: calc(120px * var(--s)) 0; }
.chapters h2, .play h2 { font-size: 15px; font-weight: 500; color: var(--muted); }
.rows { margin-top: 30px; }
.row { display: grid; grid-template-columns: 120px 1fr 1fr 120px; align-items: baseline; gap: 24px; padding-block: 26px; border-top: 1px solid color-mix(in srgb, var(--text) 14%, transparent); }
.row:last-child { border-bottom: 1px solid color-mix(in srgb, var(--text) 14%, transparent); }
.row .n { color: var(--accent); font-size: 15px; }
.row h3 { font-size: 54px; font-weight: 200; letter-spacing: -0.04em; line-height: 1; }
.row p { color: var(--muted); font-size: 16px; }
.row .t { text-align: right; font-size: 15px; color: var(--muted); }
.feel { padding-block: calc(130px * var(--s)) 0; }
.feel .wrap { display: grid; grid-template-columns: repeat(3, 1fr); gap: 50px; }
.feel h3 { font-size: 30px; font-weight: 300; letter-spacing: -0.02em; }
.feel p { margin-top: 12px; color: var(--muted); }
.feel .line { width: 44px; height: 1px; background: var(--accent); margin-bottom: 24px; }
.play { padding-block: calc(130px * var(--s)); text-align: center; }
.play .big { margin-top: 18px; font-size: 120px; font-weight: 200; letter-spacing: -0.05em; line-height: .95; }
.play .actions { display: flex; justify-content: center; gap: 14px; margin-top: 44px; }
.play small { display: block; margin-top: 22px; color: var(--muted); font-size: 14px; }
.foot .wrap { display: flex; justify-content: space-between; padding-block: 30px 40px; border-top: 1px solid color-mix(in srgb, var(--text) 14%, transparent); color: var(--muted); font-size: 14px; }
@container page (max-width: 900px) {
  .nav nav { display: none; }
  .hero .stack { font-size: 76px; }
  .hero .side { position: static; width: auto; margin-top: 30px; }
  .vista { height: 340px; }
  .row { grid-template-columns: 50px 1fr; } .row p, .row .t { grid-column: 2; text-align: left; } .row h3 { font-size: 36px; }
  .feel .wrap { grid-template-columns: 1fr; gap: 36px; }
  .play .big { font-size: 54px; }
  .play .actions { flex-direction: column; align-items: center; }
}
`,
  sections: [
    {
      id: 'nav', name: 'Navigasjon',
      render: () => h('header', { class: 'nav' }, h('div', { class: 'wrap' },
        h('div', { class: 'brand', m: 'brand' }, 'polarnatt'),
        h('nav', { m: 'links' }, h('a', { href: '#' }, 'Om spillet'), h('a', { href: '#' }, 'Kapitler'), h('a', { href: '#' }, 'Lydspor')),
        h('a', { href: '#', class: 'ghost', m: 'cta' }, 'Spill nå'))),
    },
    {
      id: 'hero', name: 'Tittel',
      render: () => h('section', { class: 'hero' },
        h('div', { class: 'wrap' },
          h('h1', { class: 'stack' }, h('span', { m: 'w1' }, 'Lyset'), h('span', { m: 'w2' }, 'går ikke'), h('span', { m: 'w3' }, 'ned')),
          h('div', { class: 'side', m: 'side' },
            h('p', { m: 'lead' }, 'Et stille utforskningsspill om en natt som varer i tre måneder. Du bærer et lys over vidda og ser hva det vekker.'),
            h('a', { href: '#', class: 'btn', m: 'b1' }, 'Start reisen'))),
        h('div', { class: 'vista', m: 'vista' }, nightscape(), h('a', { href: '#', class: 'trailer', m: 'play' }, 'Trailer'), h('span', { class: 'cap', m: 'cap' }, 'Opptak fra kapittel to. Best med lyd.'))),
    },
    {
      id: 'chapters', name: 'Kapitler',
      render: () => {
        const ch = [['I', 'Kysten', 'Båten går. Du blir igjen.', '8 min'], ['II', 'Vidda', 'Et lys i det fjerne svarer deg.', '12 min'], ['III', 'Isen', 'Alt er stille, unntatt deg.', '10 min'], ['IV', 'Hjem', 'Det har vært lyst hele tiden.', '9 min']];
        return h('section', { class: 'chapters' }, h('div', { class: 'wrap' },
          h('h2', { m: 'title' }, 'Fire kapitler, omtrent førti minutter'),
          h('div', { class: 'rows' }, ch.map(([n, t, p, d], i) => h('div', { class: 'row', m: `r${i}` },
            h('span', { class: 'n', m: `r${i}n` }, n), h('h3', { m: `r${i}t` }, t), h('p', { m: `r${i}p` }, p), h('span', { class: 't', m: `r${i}d` }, d))))));
      },
    },
    {
      id: 'feel', name: 'Slik føles det',
      render: () => h('section', { class: 'feel' }, h('div', { class: 'wrap' },
        [['Gå', 'Ingen kart, ingen markører. Følg lyset, eller la være.'], ['Lytt', 'Lyden forteller hvor du er. Spill med hodetelefoner.'], ['Del lyset', 'Det du lyser opp, blir værende for neste spiller.']].map(([t, p], i) =>
          h('div', { m: `f${i}` }, h('div', { class: 'line' }), h('h3', { m: `f${i}t` }, t), h('p', { m: `f${i}p` }, p))))),
    },
    {
      id: 'play', name: 'Spill',
      render: () => h('section', { class: 'play' }, h('div', { class: 'wrap' },
        h('h2', { m: 'kicker' }, 'Gratis i nettleseren'),
        h('p', { class: 'big', m: 'big' }, 'Ta med deg lyset.'),
        h('div', { class: 'actions', m: 'actions' }, h('a', { href: '#', class: 'btn', m: 'b1' }, 'Spill nå'), h('a', { href: '#', class: 'ghost', m: 'b2' }, 'Last ned for Mac')),
        h('small', { m: 'note' }, 'Ingen konto. Lagres i nettleseren.'))),
    },
    {
      id: 'foot', name: 'Bunntekst',
      render: () => h('footer', { class: 'foot' }, h('div', { class: 'wrap' }, h('span', { m: 'a' }, 'polarnatt'), h('span', { m: 'b' }, 'Musikk og kode laget i Tromsø'))),
    },
  ],
};
