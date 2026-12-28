import { h, s } from '../core/h.js';

// Høydekurver: bølgete ringer rundt noen få topper.
function contours() {
  const peaks = [[260, 260, 9, 1], [820, 180, 11, 2], [1020, 560, 7, 3], [520, 600, 6, 4]];
  const paths = [];
  for (const [cx, cy, rings, seed] of peaks) {
    for (let k = 1; k <= rings; k++) {
      let d = '';
      for (let i = 0; i <= 72; i++) {
        const t = (i / 72) * Math.PI * 2;
        const r = k * 26 * (1 + 0.14 * Math.sin(3 * t + seed + k * 0.3) + 0.07 * Math.sin(5 * t + seed * 2));
        d += `${i ? 'L' : 'M'}${(cx + Math.cos(t) * r * 1.25).toFixed(1)} ${(cy + Math.sin(t) * r).toFixed(1)}`;
      }
      paths.push(s('path', { d: `${d}Z`, class: k % 5 === 0 ? 'ct major' : 'ct' }));
    }
  }
  return paths;
}

const STOPS = [[140, 470], [300, 380], [470, 300], [640, 340], [790, 300], [930, 420], [1080, 360]];

function map() {
  const route = STOPS.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  return s('svg', { class: 'map', viewBox: '0 0 1200 760', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
    s('rect', { width: '1200', height: '760', class: 'land' }),
    s('path', { class: 'sea', d: 'M0 560 C 120 520, 220 600, 330 640 S 520 700, 600 760 L 0 760 Z' }),
    s('path', { class: 'lake', d: 'M660 520 c 30 -30 90 -20 110 10 s -20 60 -60 56 s -80 -36 -50 -66 Z' }),
    contours(),
    s('path', { class: 'route-shadow', d: route }),
    s('path', { class: 'route', d: route }),
    STOPS.map(([x, y], i) => s('g', { class: 'stop' },
      s('circle', { cx: String(x), cy: String(y), r: '15' }),
      s('text', { x: String(x), y: String(y + 5), 'text-anchor': 'middle' }, String(i + 1)))),
    s('text', { class: 'place', x: '200', y: '530' }, 'Vika'),
    s('text', { class: 'place', x: '820', y: '262' }, 'Storfjellet'),
    s('text', { class: 'place', x: '690', y: '560' }, 'Blankvatnet'),
    s('text', { class: 'place', x: '120', y: '690' }, 'Havet'));
}

const compass = () => s('svg', { class: 'compass', viewBox: '0 0 100 100', 'aria-hidden': 'true', m: 'compass' },
  s('circle', { cx: '50', cy: '50', r: '44', class: 'cr' }),
  s('path', { d: 'M50 8 L58 50 L50 46 L42 50 Z', class: 'cn' }),
  s('path', { d: 'M50 92 L42 50 L50 54 L58 50 Z', class: 'cs' }),
  s('text', { x: '50', y: '-2', 'text-anchor': 'middle', class: 'cl' }, 'N'));

const LEGS = [['Vika til Nausta', 12, 320], ['Nausta til Skaret', 15, 780], ['Skaret til Storfjellet', 9, 1140], ['Storfjellet til Myra', 14, 260], ['Myra til Blankvatnet', 11, 410], ['Blankvatnet til Bua', 13, 520], ['Bua til fyret', 8, 90]];

export default {
  id: 'atlas',
  name: 'Atlas',
  description: 'Siden er et turkart med høydekurver, rute, høydeprofil og tegnforklaring. For turlag, reiseblogger og guider.',
  tags: ['Lys', 'Kart', 'Turer og reise'],
  fonts: { heading: 'Instrument Serif', body: 'Archivo' },
  radius: 4,
  tokens: { bg: '#e6eee3', surface: '#f7faf5', text: '#1d2b27', muted: '#5f736b', accent: '#d8432c', accent2: '#3a7fb4' },
  presets: [
    { name: 'Fjellkart', tokens: { bg: '#e6eee3', surface: '#f7faf5', text: '#1d2b27', muted: '#5f736b', accent: '#d8432c', accent2: '#3a7fb4' } },
    { name: 'Sjøkart', tokens: { bg: '#f2f0e8', surface: '#ffffff', text: '#14263f', muted: '#5d6f86', accent: '#c2185b', accent2: '#79b8d9' } },
    { name: 'Nattlys', tokens: { bg: '#0f1d1d', surface: '#182b2a', text: '#e6f2ee', muted: '#86a39b', accent: '#ffcf4a', accent2: '#4fb3c9' } },
  ],
  css: `
.page { font-size: 17px; }
.wrap { width: min(1220px, 92%); margin-inline: auto; }
.cap { font-stretch: 75%; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; font-size: 13px; color: var(--muted); }
.top .wrap { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 30px; padding-block: 22px; border-bottom: 1px solid color-mix(in srgb, var(--text) 25%, transparent); }
.cartouche { padding: 8px 14px; border: 1.5px solid var(--text); outline: 1px solid var(--text); outline-offset: 3px; font-family: var(--font-head); font-size: 24px; line-height: 1; }
.top nav { display: flex; gap: 26px; justify-content: center; font-size: 16px; }
.top .scale { font-size: 14px; color: var(--muted); }
.hero { position: relative; height: 760px; overflow: hidden; border-bottom: 1px solid var(--text); }
.map { position: absolute; inset: 0; width: 100%; height: 100%; }
.land { fill: var(--bg); }
.sea { fill: color-mix(in srgb, var(--accent2) 35%, var(--bg)); }
.lake { fill: color-mix(in srgb, var(--accent2) 45%, var(--bg)); stroke: var(--accent2); stroke-width: 1.5; }
.ct { fill: none; stroke: color-mix(in srgb, var(--muted) 45%, transparent); stroke-width: 1; }
.ct.major { stroke: color-mix(in srgb, var(--muted) 80%, transparent); stroke-width: 1.8; }
.route-shadow { fill: none; stroke: var(--surface); stroke-width: 10; stroke-linejoin: round; stroke-linecap: round; }
.route { fill: none; stroke: var(--accent); stroke-width: 4; stroke-dasharray: 12 9; stroke-linejoin: round; stroke-linecap: round; animation: march 1.6s linear infinite; }
@keyframes march { to { stroke-dashoffset: -21; } }
.stop circle { fill: var(--surface); stroke: var(--accent); stroke-width: 3; }
.stop text { font: 700 14px var(--font-body); fill: var(--accent); }
.place { font-family: var(--font-head); font-style: italic; font-size: 28px; fill: var(--text); }
.hero .title { position: absolute; left: 4%; top: 50px; max-width: 640px; padding: 26px 30px; background: color-mix(in srgb, var(--surface) 88%, transparent); border: 1px solid var(--text); backdrop-filter: blur(3px); }
.hero h1 { font-family: var(--font-head); font-weight: 400; font-size: 92px; line-height: .92; letter-spacing: -0.02em; }
.hero h1 em { font-style: italic; color: var(--accent); }
.hero .title p { margin-top: 16px; max-width: 28em; }
.hero .btn { display: inline-flex; margin-top: 20px; padding: 13px 20px; background: var(--text); color: var(--surface); border-radius: var(--r); font-weight: 600; font-size: 16px; }
.compass { position: absolute; right: 4%; bottom: 120px; width: 110px; overflow: visible; }
.cr { fill: color-mix(in srgb, var(--surface) 80%, transparent); stroke: var(--text); stroke-width: 1.5; }
.cn { fill: var(--accent); } .cs { fill: var(--text); }
.cl { font: 400 22px var(--font-head); fill: var(--text); }
.bar { position: absolute; right: 4%; bottom: 50px; display: grid; gap: 6px; font-size: 13px; color: var(--text); }
.bar i { display: block; width: 200px; height: 8px; border: 1.5px solid var(--text); background: linear-gradient(90deg, var(--text) 0 25%, transparent 25% 50%, var(--text) 50% 75%, transparent 75%); }
.legs { padding-block: calc(90px * var(--s)) 0; }
.legs .head { display: flex; justify-content: space-between; align-items: end; gap: 30px; }
.legs h2, .legend h2 { font-family: var(--font-head); font-size: 64px; line-height: 1; }
.legs .head p { max-width: 24em; color: var(--muted); }
.profile { margin-top: 40px; width: 100%; height: 150px; display: block; }
.profile .fill { fill: color-mix(in srgb, var(--accent2) 18%, transparent); }
.profile .edge { fill: none; stroke: var(--text); stroke-width: 2; }
.profile line { stroke: color-mix(in srgb, var(--text) 25%, transparent); stroke-dasharray: 3 4; }
.table { margin-top: 10px; border-top: 1px solid var(--text); }
.leg { display: grid; grid-template-columns: 50px 1fr 120px 140px; gap: 20px; align-items: baseline; padding-block: 16px; border-bottom: 1px solid color-mix(in srgb, var(--text) 18%, transparent); }
.leg .n { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; border: 2px solid var(--accent); color: var(--accent); font-weight: 700; font-size: 14px; }
.leg h3 { font-family: var(--font-head); font-size: 30px; line-height: 1.1; }
.leg span { font-variant-numeric: tabular-nums; color: var(--muted); text-align: right; }
.legend { padding-block: calc(100px * var(--s)); }
.legend .wrap { display: grid; grid-template-columns: 1fr 2fr; gap: 50px; }
.keys { display: grid; grid-template-columns: repeat(2, 1fr); gap: 22px 40px; align-content: start; }
.key { display: grid; grid-template-columns: 54px 1fr; gap: 16px; align-items: center; }
.key svg { width: 54px; height: 34px; }
.key b { display: block; font-weight: 600; }
.key span { color: var(--muted); font-size: 15px; }
.k-route { stroke: var(--accent); stroke-width: 4; stroke-dasharray: 8 6; fill: none; }
.k-hut { fill: var(--text); } .k-water { fill: color-mix(in srgb, var(--accent2) 45%, var(--bg)); stroke: var(--accent2); }
.k-ct { fill: none; stroke: var(--muted); stroke-width: 1.5; } .k-view { fill: var(--accent); }
.foot .wrap { display: flex; justify-content: space-between; gap: 20px; padding-block: 26px 36px; border-top: 1px solid var(--text); font-size: 15px; }
.foot .coord { font-variant-numeric: tabular-nums; color: var(--muted); }
@container page (max-width: 900px) {
  .top .wrap { grid-template-columns: 1fr auto; } .top nav { display: none; }
  .hero { height: 620px; }
  .hero .title { left: 4%; right: 4%; top: 20px; padding: 20px; } .hero h1 { font-size: 48px; }
  .compass { width: 70px; bottom: 90px; } .bar i { width: 120px; }
  .legs .head { flex-direction: column; align-items: start; } .legs h2, .legend h2 { font-size: 42px; }
  .leg { grid-template-columns: 36px auto 1fr; row-gap: 2px; align-items: center; } .leg h3 { grid-column: 2 / -1; font-size: 24px; } .leg span:not(.n) { grid-row: 2; text-align: left; margin-right: 14px; } .leg span:nth-of-type(2) { grid-column: 2; } .leg span:nth-of-type(3) { grid-column: 3; }
  .legend .wrap, .keys { grid-template-columns: 1fr; }
}
`,
  sections: [
    {
      id: 'top', name: 'Kartramme',
      render: () => h('header', { class: 'top' }, h('div', { class: 'wrap' },
        h('div', { class: 'cartouche', m: 'logo' }, 'Kystleden'),
        h('nav', { m: 'nav' }, h('a', { href: '#' }, 'Ruta'), h('a', { href: '#' }, 'Etapper'), h('a', { href: '#' }, 'Overnatting'), h('a', { href: '#' }, 'Meld deg på')),
        h('span', { class: 'scale', m: 'scale' }, 'Målestokk 1 : 50 000'))),
    },
    {
      id: 'hero', name: 'Kartet',
      render: () => h('section', { class: 'hero' },
        map(),
        h('div', { class: 'title', m: 'title' },
          h('h1', {}, h('span', { m: 'h1' }, 'Sju dager'), h('br'), h('em', { m: 'h2' }, 'langs kysten')),
          h('p', { m: 'lead' }, 'En merket rute fra Vika til fyret, med hytter, bading og én lang dag over Storfjellet. Turlaget går den hver juli.'),
          h('a', { href: '#', class: 'btn', m: 'btn' }, 'Last ned ruta')),
        compass(),
        h('div', { class: 'bar', m: 'bar' }, h('i'), h('span', {}, '0        1        2 km'))),
    },
    {
      id: 'legs', name: 'Etapper',
      render: () => {
        const max = 1200;
        const pts = LEGS.map(([, , m], i) => [(i / (LEGS.length - 1)) * 1200, 140 - (m / max) * 120]);
        const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(0)} ${y.toFixed(0)}`).join(' ');
        return h('section', { class: 'legs' }, h('div', { class: 'wrap' },
          h('div', { class: 'head' }, h('h2', { m: 'title' }, 'Etapper'), h('p', { m: 'lead' }, 'Totalt 82 kilometer og 3 420 høydemeter. Dag tre er den tunge.')),
          s('svg', { class: 'profile', viewBox: '0 0 1200 150', preserveAspectRatio: 'none', 'aria-hidden': 'true' },
            [40, 80, 120].map((y) => s('line', { x1: '0', x2: '1200', y1: String(y), y2: String(y) })),
            s('path', { class: 'fill', d: `${line} L1200 150 L0 150 Z` }),
            s('path', { class: 'edge', d: line })),
          h('div', { class: 'table' }, LEGS.map(([name, km, m], i) => h('div', { class: 'leg', m: `l${i}` },
            h('span', { class: 'n' }, String(i + 1)), h('h3', { m: `l${i}t` }, name), h('span', { m: `l${i}k` }, `${km} km`), h('span', { m: `l${i}m` }, `${m} m høyest`))))));
      },
    },
    {
      id: 'legend', name: 'Tegnforklaring',
      render: () => {
        const key = (k, icon, t, p) => h('div', { class: 'key', m: k }, s('svg', { viewBox: '0 0 54 34', 'aria-hidden': 'true' }, icon), h('div', {}, h('b', { m: `${k}t` }, t), h('span', { m: `${k}p` }, p)));
        return h('section', { class: 'legend' }, h('div', { class: 'wrap' },
          h('h2', { m: 'title' }, 'Tegnforklaring'),
          h('div', { class: 'keys' },
            key('k0', s('path', { class: 'k-route', d: 'M2 17 H52' }), 'Ruta', 'Merket med rødt hele veien'),
            key('k1', s('path', { class: 'k-hut', d: 'M14 30 V16 L27 6 L40 16 V30 Z' }), 'Hytte', 'Ubetjent, nøkkel fra turlaget'),
            key('k2', s('ellipse', { class: 'k-water', cx: '27', cy: '17', rx: '22', ry: '11' }), 'Vann', 'Trygt å bade i juli'),
            key('k3', [s('ellipse', { class: 'k-ct', cx: '27', cy: '17', rx: '24', ry: '14' }), s('ellipse', { class: 'k-ct', cx: '27', cy: '17', rx: '13', ry: '7' })], 'Høydekurve', 'Hver 20. meter'),
            key('k4', s('path', { class: 'k-view', d: 'M27 3 L31 13 L42 13 L33 20 L37 31 L27 24 L17 31 L21 20 L12 13 L23 13 Z' }), 'Utsikt', 'Verdt en pause'),
            key('k5', s('circle', { cx: '27', cy: '17', r: '11', fill: 'none', stroke: 'currentColor', 'stroke-width': '3' }), 'Stopp', 'Nummerert i rekkefølge'))));
      },
    },
    {
      id: 'foot', name: 'Bunntekst',
      render: () => h('footer', { class: 'foot' }, h('div', { class: 'wrap' },
        h('span', { m: 'a' }, 'Kystleden turlag, siden 1974'),
        h('span', { class: 'coord', m: 'b' }, '63.4305° N, 10.3951° Ø'))),
    },
  ],
};
