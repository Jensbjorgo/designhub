import { h, s } from '../core/h.js';

// Pikselgrafikk tegnes som SVG med skarpe kanter. Hver bokstav i kartet er en
// fargeklasse, og like piksler på rad slås sammen til ett rektangel.
const INK = { k: 'px-k', t: 'px-t', a: 'px-a', b: 'px-b', s: 'px-s', m: 'px-m', r: 'px-r', w: 'px-w' };

function sprite(map, cls) {
  const rects = [];
  map.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = row[x];
      let len = 1;
      while (row[x + len] === c) len++;
      if (INK[c]) rects.push(s('rect', { x: String(x), y: String(y), width: String(len), height: '1', class: INK[c] }));
      x += len;
    }
  });
  return s('svg', { class: `sprite ${cls}`, viewBox: `0 0 ${map[0].length} ${map.length}`, 'shape-rendering': 'crispEdges', 'aria-hidden': 'true' }, rects);
}

const HERO = [
  '....kkkk....',
  '...kbbbbk...',
  '..kbbbbbbk..',
  '.kkkkkkkkkk.',
  '.kttttttttk.',
  '.ktkkttkktk.',
  '.ktwkttwktk.',
  '.kttttttttk.',
  '.kttrrrrttk.',
  '..kttttttk..',
  '.kaakaakaak.',
  '.kaakaakaak.',
  '..kttkkttk..',
  '..kkk..kkk..',
];
const COIN = ['..kkk..', '.kaaak.', 'kaawaak', 'kaawaak', 'kaawaak', '.kaaak.', '..kkk..'];
const HEART = ['.kk.kk.', 'krrkrrk', 'krwrrrk', 'krrrrrk', '.krrrk.', '..krk..', '...k...'];
const STAR = ['...k...', '..kak..', 'kkkakkk', 'kaaaaak', '.kaaak.', 'kak.kak', 'k.....k'];
const CLOUD = ['....wwww......', '..wwwwwwww.ww.', '.wwwwwwwwwwwww', 'wwwwwwwwwwwwww', '.mmmmmmmmmmmm.'];
const SLIME = ['...kkkk...', '..kbbbbk..', '.kbbbbbbk.', 'kbwkbbwkbk', 'kbbbbbbbbk', 'kbbbkkbbbk', '.kkkkkkkk.'];

// Et lite landskap: stjerner, måne, to fjellrygger og gress.
function landscape() {
  const W = 200, H = 84;
  const ridge = (base, amp, seed, cls) => {
    let d = '';
    for (let x = 0; x < W; x++) {
      const y = Math.round(base - amp * (Math.sin((x + seed) / 13) * 0.6 + Math.sin((x + seed * 2) / 5.3) * 0.25 + Math.sin((x + seed) / 29) * 0.5));
      d += `M${x} ${y}h1v${H - y}h-1z`;
    }
    return s('path', { d, class: cls });
  };
  const stars = [];
  for (let i = 0; i < 46; i++) {
    const x = (i * 53) % W, y = 18 + ((i * 29) % 30);
    stars.push(s('rect', { x: String(x), y: String(y), width: '1', height: '1', class: i % 5 ? 'px-m' : 'px-w twinkle' }));
  }
  let grass = '';
  for (let x = 0; x < W; x += 2) grass += `M${x} ${70 + ((x * 7) % 3 === 0 ? -1 : 0)}h2v2h-2z`;
  return s('svg', { class: 'land', viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'xMidYMax slice', 'shape-rendering': 'crispEdges', 'aria-hidden': 'true' },
    s('rect', { width: String(W), height: '20', class: 'sky0' }),
    s('rect', { y: '20', width: String(W), height: '14', class: 'sky1' }),
    s('rect', { y: '34', width: String(W), height: '12', class: 'sky2' }),
    s('rect', { y: '46', width: String(W), height: '38', class: 'sky3' }),
    stars,
    s('path', { d: 'M150 24h6v1h2v2h1v6h-1v2h-2v1h-6v-1h-2v-2h-1v-6h1v-2h2z', class: 'px-w' }),
    ridge(48, 9, 3, 'far'),
    ridge(60, 6, 41, 'near'),
    s('rect', { y: '70', width: String(W), height: '14', class: 'dirt' }),
    s('path', { d: grass, class: 'px-b' }),
    s('path', { d: `M0 72h${W}v1h-${W}z`, class: 'px-k' }));
}

export default {
  id: 'piksel',
  name: 'Piksel',
  description: 'Pikselgrafikk, hjerter og mynter. For små plattformspill og alt som skal føles som en gammel konsoll.',
  tags: ['Mørk', 'Pikselgrafikk', 'Spill'],
  fonts: { heading: 'Pixelify Sans', body: 'Pixelify Sans' },
  radius: 0,
  tokens: { bg: '#0e2a33', surface: '#1b4752', text: '#eefaf5', muted: '#8dbab2', accent: '#ffc93c', accent2: '#7ee36a' },
  presets: [
    { name: 'Fjellnatt', tokens: { bg: '#0e2a33', surface: '#1b4752', text: '#eefaf5', muted: '#8dbab2', accent: '#ffc93c', accent2: '#7ee36a' } },
    { name: 'Lommespill', tokens: { bg: '#0f380f', surface: '#306230', text: '#e0f8d0', muted: '#8bac0f', accent: '#9bbc0f', accent2: '#8bac0f' } },
    { name: 'Lava', tokens: { bg: '#1c0b10', surface: '#3a1520', text: '#fff1e8', muted: '#c08a8f', accent: '#ff7a1a', accent2: '#ff3e6c' } },
    { name: 'Dagslys', tokens: { bg: '#8fd3ff', surface: '#5fa8e8', text: '#14123a', muted: '#2f4f8a', accent: '#ffd23f', accent2: '#3cb043' } },
  ],
  css: `
.page { font-size: 19px; line-height: 1.5; -webkit-font-smoothing: none; }
.wrap { width: min(1160px, 90%); margin-inline: auto; }
.sprite { display: block; height: auto; }
.px-k { fill: color-mix(in srgb, var(--bg) 40%, #000); } .px-t { fill: var(--text); } .px-a { fill: var(--accent); } .px-b { fill: var(--accent2); }
.px-s { fill: var(--surface); } .px-m { fill: var(--muted); } .px-r { fill: #ff4d6d; } .px-w { fill: #ffffff; }
/* Pikselkant: hakkete hjørner med fire skygger i stedet for border-radius. */
.pxbox { background: var(--surface); box-shadow: 0 -4px 0 0 var(--text), 0 4px 0 0 var(--text), -4px 0 0 0 var(--text), 4px 0 0 0 var(--text), 8px 8px 0 0 color-mix(in srgb, var(--bg) 40%, #000); }
.btn { display: inline-flex; align-items: center; gap: 12px; padding: 14px 22px; font-weight: 700; font-size: 20px; background: var(--accent); color: var(--on-accent); box-shadow: 0 -4px 0 0 var(--text), 0 4px 0 0 var(--text), -4px 0 0 0 var(--text), 4px 0 0 0 var(--text), inset -4px -4px 0 0 color-mix(in srgb, var(--accent) 60%, #000); }
.btn.alt { background: var(--surface); color: var(--text); box-shadow: 0 -4px 0 0 var(--text), 0 4px 0 0 var(--text), -4px 0 0 0 var(--text), 4px 0 0 0 var(--text), inset -4px -4px 0 0 color-mix(in srgb, var(--surface) 60%, #000); }
.hud .wrap { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding-block: 24px; }
.hud .lives { display: flex; gap: 6px; } .hud .lives .sprite { width: 28px; }
.hud .coins { display: flex; align-items: center; gap: 10px; font-size: 22px; } .hud .coins .sprite { width: 24px; animation: spin 1s steps(2) infinite; }
.hud .world { font-size: 22px; color: var(--muted); }
.hud nav { display: flex; gap: 26px; font-size: 20px; }
.hud nav a:hover { color: var(--accent); }
@keyframes spin { 50% { transform: scaleX(.4); } }
.title { position: relative; text-align: center; padding-top: calc(40px * var(--s)); }
.title h1 { font-weight: 700; font-size: 168px; line-height: .9; letter-spacing: .02em; text-transform: uppercase; color: var(--text); text-shadow: 6px 0 0 var(--accent), 0 6px 0 var(--accent), 6px 6px 0 var(--accent), 12px 12px 0 color-mix(in srgb, var(--bg) 40%, #000); }
.title p { margin: 26px auto 0; max-width: 30em; font-size: 22px; color: var(--muted); }
.title .actions { display: flex; justify-content: center; gap: 24px; margin-top: 34px; }
.press { margin-top: 30px; font-size: 22px; color: var(--accent); animation: blink 1.1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
.scene { position: relative; margin-top: calc(40px * var(--s)); }
.land { display: block; width: 100%; height: 420px; }
.sky0 { fill: var(--bg); } .sky1 { fill: color-mix(in srgb, var(--bg) 75%, var(--surface)); } .sky2 { fill: color-mix(in srgb, var(--bg) 45%, var(--surface)); } .sky3 { fill: var(--surface); }
.far { fill: color-mix(in srgb, var(--surface) 55%, var(--muted)); } .near { fill: color-mix(in srgb, var(--bg) 70%, #000); } .dirt { fill: color-mix(in srgb, var(--bg) 55%, #000); }
.twinkle { animation: blink 1.6s steps(1) infinite; }
.scene .hero-sprite { position: absolute; left: 22%; bottom: 25%; width: 84px; animation: bob .8s steps(2) infinite; }
.scene .slime { position: absolute; right: 26%; bottom: 25%; width: 62px; animation: bob 1.2s steps(2) infinite reverse; }
.scene .coin { position: absolute; width: 30px; animation: float 1.4s steps(3) infinite; }
.scene .c1 { left: 34%; bottom: 46%; } .scene .c2 { left: 39%; bottom: 52%; animation-delay: .2s; } .scene .c3 { left: 44%; bottom: 46%; animation-delay: .4s; }
.scene .cloud { position: absolute; width: 130px; aspect-ratio: 14 / 5; top: 30%; animation: drift 40s steps(80) infinite; opacity: .9; }
@keyframes bob { 50% { translate: 0 -6px; } }
@keyframes float { 50% { translate: 0 -8px; } }
@keyframes drift { from { left: -12%; } to { left: 100%; } }
.sec { padding-block: calc(90px * var(--s)) 0; }
.sec h2 { font-size: 56px; font-weight: 700; text-transform: uppercase; line-height: 1; }
.sec h2 + p { margin-top: 12px; color: var(--muted); font-size: 21px; max-width: 34em; }
.map { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 40px; margin-top: 56px; }
.map::before { content: ''; position: absolute; left: 6%; right: 6%; top: 74px; height: 8px; background: repeating-linear-gradient(90deg, var(--muted) 0 16px, transparent 16px 28px); }
.lvl { position: relative; padding: 24px 22px 26px; display: grid; gap: 10px; justify-items: start; }
.lvl .no { display: grid; place-items: center; width: 56px; height: 56px; background: var(--accent); color: var(--on-accent); font-size: 28px; font-weight: 700; box-shadow: 0 -4px 0 0 var(--text), 0 4px 0 0 var(--text), -4px 0 0 0 var(--text), 4px 0 0 0 var(--text); }
.lvl.locked .no { background: var(--bg); color: var(--muted); }
.lvl h3 { font-size: 28px; font-weight: 700; margin-top: 8px; }
.lvl p { color: var(--muted); font-size: 18px; }
.lvl .stars { display: flex; gap: 4px; } .lvl .stars .sprite { width: 22px; } .lvl .stars .dim { opacity: .25; }
.keys { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; margin-top: 50px; }
.key { display: grid; gap: 16px; padding: 28px; }
.cap { display: flex; gap: 10px; }
.cap span { min-width: 64px; height: 64px; padding-inline: 14px; display: grid; place-items: center; font-size: 28px; font-weight: 700; background: var(--text); color: var(--bg); box-shadow: inset -4px -6px 0 0 color-mix(in srgb, var(--text) 55%, var(--bg)); }
.key h3 { font-size: 30px; font-weight: 700; }
.key p { color: var(--muted); font-size: 18px; }
.scores { margin-top: 50px; padding: 30px 36px; }
.scores table { width: 100%; border-collapse: collapse; font-size: 24px; }
.scores th { text-align: left; color: var(--muted); font-weight: 400; font-size: 18px; padding-bottom: 14px; }
.scores td { padding: 10px 0; border-top: 4px dotted color-mix(in srgb, var(--text) 20%, transparent); }
.scores td:last-child, .scores th:last-child { text-align: right; }
.scores tr.top td { color: var(--accent); animation: flash 1.4s steps(1) infinite; }
@keyframes flash { 50% { color: var(--text); } }
.end { margin-top: calc(110px * var(--s)); text-align: center; padding-bottom: 50px; }
.end h2 { font-size: 72px; font-weight: 700; text-transform: uppercase; }
.end p { margin-top: 14px; color: var(--muted); font-size: 20px; }
.end .row { display: flex; justify-content: center; gap: 30px; margin-top: 40px; color: var(--muted); font-size: 18px; }
.grass { height: 24px; margin-top: 50px; background: linear-gradient(var(--accent2) 0 8px, color-mix(in srgb, var(--bg) 55%, #000) 8px); -webkit-mask: linear-gradient(90deg, #000 50%, transparent 50%) 0 0 / 16px 8px repeat-x, linear-gradient(#000, #000) 0 8px / 100% 100% no-repeat; mask: linear-gradient(90deg, #000 50%, transparent 50%) 0 0 / 16px 8px repeat-x, linear-gradient(#000, #000) 0 8px / 100% 100% no-repeat; }
@container page (max-width: 900px) {
  .hud nav, .hud .world { display: none; }
  .title h1 { font-size: 64px; text-shadow: 4px 4px 0 var(--accent), 8px 8px 0 color-mix(in srgb, var(--bg) 40%, #000); }
  .title .actions { flex-direction: column; align-items: center; }
  .land { height: 260px; }
  .scene .hero-sprite { width: 56px; } .scene .slime { width: 42px; } .scene .cloud { width: 80px; }
  .map, .keys { grid-template-columns: 1fr; } .map::before { display: none; }
  .sec h2 { font-size: 38px; } .end h2 { font-size: 44px; }
  .scores { padding: 22px; } .scores table { font-size: 19px; }
  .end .row { flex-direction: column; gap: 8px; }
}
`,
  sections: [
    {
      id: 'hud', name: 'Meny',
      render: () => h('header', { class: 'hud' }, h('div', { class: 'wrap' },
        h('div', { class: 'lives', m: 'lives' }, sprite(HEART, ''), sprite(HEART, ''), sprite(HEART, '')),
        h('div', { class: 'coins', m: 'coins' }, sprite(COIN, ''), h('span', {}, '× 042')),
        h('div', { class: 'world', m: 'world' }, 'VERDEN 1-1'),
        h('nav', { m: 'nav' }, h('a', { href: '#' }, 'Spill'), h('a', { href: '#' }, 'Verdener'), h('a', { href: '#' }, 'Rekorder')))),
    },
    {
      id: 'title', name: 'Tittelskjerm',
      render: () => h('section', { class: 'title' },
        h('div', { class: 'wrap' },
          h('h1', { m: 'title' }, 'Fjellfolk'),
          h('p', { m: 'lead' }, 'Et lite plattformspill om å komme seg hjem over fjellet før mørket tar deg. Fire verdener, ett hopp for mye.'),
          h('div', { class: 'actions', m: 'actions' }, h('a', { href: '#', class: 'btn', m: 'b1' }, '▶ Spill i nettleseren'), h('a', { href: '#', class: 'btn alt', m: 'b2' }, 'Last ned')),
          h('p', { class: 'press', m: 'press' }, 'TRYKK START')),
        h('div', { class: 'scene', m: 'scene' },
          landscape(),
          sprite(CLOUD, 'cloud'),
          sprite(COIN, 'coin c1'), sprite(COIN, 'coin c2'), sprite(COIN, 'coin c3'),
          sprite(HERO, 'hero-sprite'),
          sprite(SLIME, 'slime'))),
    },
    {
      id: 'worlds', name: 'Verdener',
      render: () => {
        const lv = [['Lia', 'Myke bakker og de første myntene.', 3, false], ['Juvet', 'Smale kanter og vind fra siden.', 2, false], ['Isbreen', 'Alt glir. Også du.', 0, true], ['Toppen', 'Ingen har sett den ennå.', 0, true]];
        return h('section', { class: 'sec' }, h('div', { class: 'wrap' },
          h('h2', { m: 'title' }, 'Velg verden'),
          h('p', { m: 'lead' }, 'Lås opp neste verden ved å samle stjerner. Du trenger ikke alle.'),
          h('div', { class: 'map' }, lv.map(([n, p, stars, locked], i) => h('article', { class: `lvl pxbox${locked ? ' locked' : ''}`, m: `l${i}` },
            h('span', { class: 'no' }, String(i + 1)),
            h('h3', { m: `l${i}n` }, n),
            h('p', { m: `l${i}p` }, p),
            h('div', { class: 'stars' }, [0, 1, 2].map((k) => sprite(STAR, k < stars ? '' : 'dim'))))))));
      },
    },
    {
      id: 'controls', name: 'Kontroller',
      render: () => {
        const keys = [[['←', '→'], 'Gå', 'Piltaster eller A og D.'], [['MELLOMROM'], 'Hopp', 'Hold inne for å hoppe høyere.'], [['Z'], 'Spurt', 'Et kort byks fremover, også i lufta.']];
        return h('section', { class: 'sec' }, h('div', { class: 'wrap' },
          h('h2', { m: 'title' }, 'Slik spiller du'),
          h('div', { class: 'keys' }, keys.map(([caps, t, p], i) => h('article', { class: 'key pxbox', m: `k${i}` },
            h('div', { class: 'cap' }, caps.map((c) => h('span', {}, c))),
            h('h3', { m: `k${i}t` }, t), h('p', { m: `k${i}p` }, p))))));
      },
    },
    {
      id: 'scores', name: 'Rekorder',
      render: () => {
        const rows = [['1', 'MOA', '03:12', '99'], ['2', 'TOR', '03:40', '87'], ['3', 'IDA', '04:05', '91'], ['4', 'KAI', '04:58', '64'], ['5', 'DEG', '--:--', '00']];
        return h('section', { class: 'sec' }, h('div', { class: 'wrap' },
          h('h2', { m: 'title' }, 'Rekorder'),
          h('div', { class: 'scores pxbox', m: 'table' }, h('table', {},
            h('thead', {}, h('tr', {}, ['Plass', 'Navn', 'Tid', 'Mynter'].map((t) => h('th', {}, t)))),
            h('tbody', {}, rows.map((r, i) => h('tr', { class: i === 0 ? 'top' : null }, r.map((c) => h('td', {}, c)))))))));
      },
    },
    {
      id: 'end', name: 'Slutt',
      render: () => h('footer', { class: 'end' },
        h('div', { class: 'wrap' },
          h('h2', { m: 'title' }, 'Takk for at du spilte'),
          h('p', { m: 'text' }, 'Laget på 48 timer til en game jam. Kode, piksler og lyd av én person og en katt.'),
          h('div', { class: 'row', m: 'row' }, h('span', {}, 'Lagret i nettleseren'), h('span', {}, 'Ingen konto'), h('span', {}, 'Versjon 1.0'))),
        h('div', { class: 'grass' })),
    },
  ],
};
