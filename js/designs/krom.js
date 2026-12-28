import { h, s } from '../core/h.js';

function sparkle(cls) {
  return s('svg', { viewBox: '0 0 40 40', class: `spark ${cls}`, 'aria-hidden': 'true' },
    s('path', { d: 'M20 0C21 13 27 19 40 20 27 21 21 27 20 40 19 27 13 21 0 20 13 19 19 13 20 0Z' }));
}

export default {
  id: 'krom',
  name: 'Krom',
  description: 'Y2K-krom, en equalizer som spiller og vanskelighetsgrader som billettstubber. For rytmespill og alt med musikk.',
  tags: ['Lys', 'Y2K', 'Rytmespill'],
  fonts: { heading: 'Unbounded', body: 'Unbounded' },
  radius: 40,
  tokens: { bg: '#e8e5ff', surface: '#ffffff', text: '#1b1640', muted: '#625c9c', accent: '#ff4fd8', accent2: '#4fd6ff' },
  presets: [
    { name: 'Perlemor', tokens: { bg: '#e8e5ff', surface: '#ffffff', text: '#1b1640', muted: '#625c9c', accent: '#ff4fd8', accent2: '#4fd6ff' } },
    { name: 'Kybernatt', tokens: { bg: '#120c2e', surface: '#221a4d', text: '#f1eeff', muted: '#aaa1e0', accent: '#ff4fd8', accent2: '#7dffea' } },
    { name: 'Lime-is', tokens: { bg: '#e7fbe9', surface: '#ffffff', text: '#0f2a1b', muted: '#4d7560', accent: '#7c5cff', accent2: '#b8ff3d' } },
  ],
  css: `
.page { font-size: 16px; background: radial-gradient(120% 80% at 80% 0%, color-mix(in srgb, var(--accent2) 30%, transparent), transparent 60%), radial-gradient(100% 70% at 0% 30%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 60%), var(--bg); }
.wrap { width: min(1180px, 90%); margin-inline: auto; }
.spark { fill: var(--text); position: absolute; }
.nav .wrap { display: flex; justify-content: space-between; align-items: center; padding-block: 26px; }
.pill { display: flex; gap: 6px; padding: 6px; border-radius: 999px; background: color-mix(in srgb, var(--surface) 70%, transparent); border: 1px solid color-mix(in srgb, var(--text) 12%, transparent); backdrop-filter: blur(12px); }
.pill a { padding: 10px 18px; border-radius: 999px; font-size: 14px; }
.pill a:first-child { background: var(--text); color: var(--bg); }
.logo { font-family: var(--font-head); font-weight: 800; font-size: 20px; letter-spacing: -0.02em; }
.btn { display: inline-flex; padding: 16px 28px; border-radius: 999px; font-weight: 600; font-size: 15px; background: linear-gradient(135deg, var(--accent), var(--accent2)); color: var(--on-accent); box-shadow: 0 10px 30px -10px var(--accent); }
.btn.line { background: transparent; color: var(--text); border: 1.5px solid var(--text); box-shadow: none; }
.hero { position: relative; padding-block: calc(60px * var(--s)) calc(100px * var(--s)); text-align: center; }
.chrome { font-family: var(--font-head); font-weight: 900; font-size: 150px; line-height: .95; letter-spacing: -0.05em; background: linear-gradient(180deg, #ffffff 0%, color-mix(in srgb, var(--text) 40%, #c9c9d8) 45%, var(--text) 52%, color-mix(in srgb, var(--accent2) 60%, #fff) 70%, #ffffff 100%); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-stroke: 1.5px color-mix(in srgb, var(--text) 50%, transparent); }
.hero .date { display: inline-block; margin-top: 30px; padding: 12px 24px; border-radius: 999px; background: var(--text); color: var(--bg); font-size: 16px; }
.hero p { margin: 26px auto 0; max-width: 34em; color: var(--muted); font-size: 17px; line-height: 1.7; }
.hero .actions { display: flex; gap: 12px; justify-content: center; margin-top: 36px; }
.hero .s1 { width: 54px; left: 10%; top: 30px; } .hero .s2 { width: 30px; right: 14%; top: 140px; fill: var(--accent); } .hero .s3 { width: 40px; left: 18%; bottom: 60px; fill: var(--accent2); }
.eq { display: flex; justify-content: center; align-items: flex-end; gap: 10px; height: 220px; margin: 56px auto 0; max-width: 760px; }
.eq i { flex: 1; height: 100%; border-radius: 999px; background: linear-gradient(180deg, #ffffff, var(--accent2) 30%, var(--accent) 75%, color-mix(in srgb, var(--text) 60%, var(--accent))); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--text) 30%, transparent), 0 14px 30px -14px var(--accent); transform-origin: bottom; animation: eq 1.2s ease-in-out infinite alternate; }
.eq i:nth-child(3n) { animation-duration: .8s; } .eq i:nth-child(4n+1) { animation-duration: 1.5s; } .eq i:nth-child(5n+2) { animation-delay: -.6s; } .eq i:nth-child(2n) { animation-delay: -.3s; }
@keyframes eq { from { transform: scaleY(.18); } to { transform: scaleY(1); } }
.lane { display: flex; justify-content: center; gap: 12px; margin-top: 22px; }
.lane span { width: 64px; height: 64px; border-radius: 50%; display: grid; place-items: center; font-weight: 800; font-size: 20px; border: 2px solid var(--text); background: var(--surface); box-shadow: 0 6px 0 var(--text); }
.lane span:nth-child(2) { background: var(--accent); color: var(--on-accent); translate: 0 4px; box-shadow: 0 2px 0 var(--text); }
.lineup { padding-block: calc(90px * var(--s)); text-align: center; }
.lineup h2, .tickets h2 { font-size: 18px; font-weight: 500; color: var(--muted); text-align: center; }
.poster { margin-top: 34px; display: grid; gap: 18px; font-family: var(--font-head); letter-spacing: -0.03em; }
.poster .row { display: flex; justify-content: center; align-items: baseline; flex-wrap: wrap; column-gap: 26px; row-gap: 4px; line-height: 1; }
.poster .r1 { font-size: 92px; font-weight: 900; }
.poster .r1 span:nth-child(2) { color: transparent; -webkit-text-stroke: 2px var(--text); }
.poster .r2 { font-size: 44px; font-weight: 700; }
.poster .r3 { font-size: 22px; font-weight: 500; color: var(--muted); }
.poster .bpm { font-size: .32em; font-weight: 500; color: var(--muted); -webkit-text-stroke: 0; margin-left: 10px; vertical-align: super; letter-spacing: 0; }
.poster .row span + span::before { content: '✦'; font-size: .4em; vertical-align: middle; margin-right: 26px; color: var(--accent); -webkit-text-stroke: 0; }
.poster .days { display: flex; justify-content: center; gap: 12px; margin-top: 18px; }
.poster .days span { padding: 8px 16px; border: 1.5px solid var(--text); border-radius: 999px; font-size: 14px; font-family: var(--font-body); letter-spacing: 0; }
.tickets { padding-block: calc(40px * var(--s)) calc(110px * var(--s)); }
.stubs { display: grid; gap: 22px; margin-top: 36px; max-width: 900px; margin-inline: auto; }
.stub { --notch: radial-gradient(circle at 0 50%, transparent 16px, #000 17px) left / 51% 100% no-repeat, radial-gradient(circle at 100% 50%, transparent 16px, #000 17px) right / 51% 100% no-repeat;
  display: grid; grid-template-columns: 1fr 2px 220px; align-items: stretch; background: var(--surface); border-radius: calc(var(--r) * .5); -webkit-mask: var(--notch); mask: var(--notch); }
.stub.hot { background: linear-gradient(110deg, color-mix(in srgb, var(--accent) 85%, #fff), color-mix(in srgb, var(--accent2) 85%, #fff)); color: var(--on-accent); }
.stub .main { padding: 30px 40px; display: grid; gap: 6px; }
.stub .main small { font-size: 13px; opacity: .7; }
.stub h3 { font-size: 30px; font-weight: 800; letter-spacing: -0.02em; }
.stub p { font-size: 14px; line-height: 1.6; opacity: .85; }
.stub .perf { background: repeating-linear-gradient(transparent 0 6px, currentColor 6px 12px); opacity: .35; margin-block: 18px; }
.stub .side { padding: 26px 28px; display: grid; align-content: space-between; gap: 10px; }
.stub .price { font-family: var(--font-head); font-size: 40px; font-weight: 900; letter-spacing: -0.04em; line-height: 1; }
.stub .code { height: 44px; background: repeating-linear-gradient(90deg, currentColor 0 2px, transparent 2px 4px, currentColor 4px 7px, transparent 7px 9px, currentColor 9px 10px, transparent 10px 14px); opacity: .85; }
.footer { padding-block: 40px; }
.footer .wrap { display: flex; justify-content: space-between; align-items: center; font-size: 14px; color: var(--muted); flex-wrap: wrap; gap: 14px; }
@container page (max-width: 900px) {
  .chrome { font-size: 62px; }
  .poster .r1 { font-size: 40px; } .poster .r2 { font-size: 24px; } .poster .r3 { font-size: 16px; }
  .stub { grid-template-columns: 1fr; } .stub .perf { display: none; } .stub .main { padding: 26px 30px 0; }
  .pill { display: none; }
  .eq { height: 130px; gap: 5px; }
  .lane span { width: 48px; height: 48px; font-size: 16px; }
}
`,
  sections: [
    {
      id: 'nav', name: 'Navigasjon',
      render: () => h('header', { class: 'nav' }, h('div', { class: 'wrap' },
        h('div', { class: 'logo', m: 'logo' }, 'taktløs'),
        h('nav', { class: 'pill', m: 'pill' }, ['Spill', 'Låter', 'Nivåer', 'Rekorder'].map((t, i) => h('a', { href: '#', m: `n${i}` }, t))),
        h('a', { href: '#', class: 'btn', m: 'cta' }, 'Spill nå'))),
    },
    {
      id: 'hero', name: 'Tittel',
      render: () => h('section', { class: 'hero' },
        sparkle('s1'), sparkle('s2'), sparkle('s3'),
        h('div', { class: 'wrap' },
          h('h1', { class: 'chrome', m: 'title' }, 'Taktløs'),
          h('div', { class: 'date', m: 'date' }, 'Et rytmespill for tastaturet'),
          h('p', { m: 'lead' }, 'Trykk D, F, J og K når tonene treffer linja. Tolv låter, tre nivåer og en modus der låtene spiller baklengs.'),
          h('div', { class: 'actions', m: 'actions' }, h('a', { href: '#', class: 'btn', m: 'b1' }, 'Start første låt'), h('a', { href: '#', class: 'btn line', m: 'b2' }, 'Hør låtene')),
          h('div', { class: 'eq', m: 'eq' }, Array.from({ length: 18 }, () => h('i'))),
          h('div', { class: 'lane', m: 'lane' }, ['D', 'F', 'J', 'K'].map((k) => h('span', {}, k))))),
    },
    {
      id: 'tracks', name: 'Låter',
      render: () => {
        const row = (cls, names, k) => h('div', { class: `row ${cls}` }, names.map(([n, bpm], i) => h('span', { m: `${k}${i}` }, n, bpm ? h('span', { class: 'bpm' }, bpm) : null)));
        return h('section', { class: 'lineup' }, h('div', { class: 'wrap' },
          h('h2', { m: 'title' }, 'Låtlista'),
          h('div', { class: 'poster', m: 'poster' },
            row('r1', [['Glasshjerte', '174'], ['Neonfisk', '128']], 'a'),
            row('r2', [['Krom'], ['Sukkerspinn'], ['Fosfor'], ['Hopp Hopp']], 'b'),
            row('r3', [['Bonus 1'], ['Bonus 2'], ['Baklengs'], ['Stille Natt (remix)'], ['Siste sjanse'], ['?????']], 'c'),
            h('div', { class: 'days' }, ['Lett', 'Vanskelig', 'Umulig'].map((d, i) => h('span', { m: `d${i}` }, d))))));
      },
    },
    {
      id: 'levels', name: 'Nivåer',
      render: () => {
        const stub = (k, hot, label, name, desc, price) => h('article', { class: `stub${hot ? ' hot' : ''}`, m: k },
          h('div', { class: 'main' }, h('small', { m: `${k}l` }, label), h('h3', { m: `${k}n` }, name), h('p', { m: `${k}d` }, desc)),
          h('div', { class: 'perf' }),
          h('div', { class: 'side' }, h('div', { class: 'price', m: `${k}p` }, price), h('div', { class: 'code' })));
        return h('section', { class: 'tickets' }, h('div', { class: 'wrap' },
          h('h2', { m: 'title' }, 'Velg nivå'),
          h('div', { class: 'stubs' },
            stub('t0', false, 'To taster', 'Lett', 'Bare F og J. Perfekt for å lære låtene.', '1×'),
            stub('t1', true, 'Fire taster', 'Vanskelig', 'Alle fire taster, og tonene kommer i klaser.', '3×'),
            stub('t2', false, 'Fire taster og ingen nåde', 'Umulig', 'Én bom, og låta starter på nytt.', '9×'))));
      },
    },
    {
      id: 'footer', name: 'Bunntekst',
      render: () => h('footer', { class: 'footer' }, h('div', { class: 'wrap' },
        h('span', { class: 'logo', m: 'logo' }, 'taktløs'),
        h('span', { m: 'copy' }, 'Spill med hodetelefoner. Fungerer best i Chrome og Firefox.'))),
    },
  ],
};
