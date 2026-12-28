import { h } from '../core/h.js';

const toy = (kind, cls = '', m = null) => h('span', { class: `toy ${kind} ${cls}`, 'aria-hidden': 'true', m });

export default {
  id: 'plast',
  name: 'Plast',
  description: 'Blanke 3D-leker i sterke farger, titler stablet ord for ord og mye sprett. For fysikkspill, sandkasser og leketøy.',
  tags: ['Lys', 'Leketøy', 'Fysikkspill'],
  fonts: { heading: 'Unbounded', body: 'Bricolage Grotesque' },
  radius: 32,
  tokens: { bg: '#c9f45f', surface: '#ecfcc0', text: '#15131f', muted: '#4b5323', accent: '#7a4dff', accent2: '#ff6fcf' },
  presets: [
    { name: 'Lime', tokens: { bg: '#c9f45f', surface: '#ecfcc0', text: '#15131f', muted: '#4b5323', accent: '#7a4dff', accent2: '#ff6fcf' } },
    { name: 'Bobletyggis', tokens: { bg: '#ffc6e6', surface: '#ffe6f4', text: '#2a0f22', muted: '#7d4b68', accent: '#2f6bff', accent2: '#ffd23d' } },
    { name: 'Natt', tokens: { bg: '#121029', surface: '#1f1b45', text: '#f4f2ff', muted: '#a5a0d9', accent: '#ff5a8a', accent2: '#3ee0ff' } },
    { name: 'Is', tokens: { bg: '#d8f1ff', surface: '#f0faff', text: '#0e1a2b', muted: '#4c6680', accent: '#ff5a3c', accent2: '#5b4bff' } },
  ],
  css: `
.page { font-size: 18px; }
.wrap { width: min(1240px, 92%); margin-inline: auto; }
/* Blanke former: lys oppe til venstre, mørk kant nede til høyre. */
.toy { display: block; position: absolute; }
.ball { border-radius: 50%; background: radial-gradient(circle at 32% 26%, #fff 0 5%, color-mix(in srgb, var(--c) 35%, #fff) 13%, var(--c) 46%, color-mix(in srgb, var(--c) 55%, #000) 100%); box-shadow: 0 40px 50px -34px rgba(0, 0, 0, .45); }
.ring { border-radius: 50%; background: radial-gradient(circle, transparent 0 27%, color-mix(in srgb, var(--c) 50%, #000) 28%, var(--c) 38%, color-mix(in srgb, var(--c) 30%, #fff) 45%, var(--c) 52%, color-mix(in srgb, var(--c) 50%, #000) 69%, transparent 70%); filter: drop-shadow(0 30px 24px rgba(0, 0, 0, .3)); }
.pill { border-radius: 999px; background: linear-gradient(180deg, color-mix(in srgb, var(--c) 30%, #fff) 0%, var(--c) 30%, var(--c) 62%, color-mix(in srgb, var(--c) 55%, #000) 100%); box-shadow: inset 0 6px 10px rgba(255, 255, 255, .5), 0 30px 40px -28px rgba(0, 0, 0, .45); }
.squircle { border-radius: 38%; background: radial-gradient(120% 120% at 25% 20%, color-mix(in srgb, var(--c) 30%, #fff), var(--c) 45%, color-mix(in srgb, var(--c) 55%, #000)); box-shadow: inset -10px -14px 24px color-mix(in srgb, var(--c) 50%, #000), 0 36px 40px -30px rgba(0, 0, 0, .45); }
.c1 { --c: var(--accent); } .c2 { --c: var(--accent2); } .c3 { --c: var(--text); }
.bounce { animation: bounce 2.2s cubic-bezier(.45, 0, .55, 1) infinite; transform-origin: 50% 100%; }
@keyframes bounce { 0%, 100% { translate: 0 0; scale: 1.1 .9; } 15% { scale: .95 1.06; } 50% { translate: 0 -70px; scale: 1 1; } 85% { scale: .97 1.03; } }
.spin { animation: turn 9s linear infinite; }
@keyframes turn { to { rotate: 1turn; } }
.top .wrap { display: flex; justify-content: space-between; align-items: center; padding-block: 26px; }
.logo { display: flex; gap: .18em; font-family: var(--font-head); font-weight: 800; font-size: 22px; }
.switch { display: flex; gap: 4px; padding: 5px; border-radius: 999px; background: var(--text); color: var(--bg); font-size: 15px; font-weight: 600; }
.switch span { padding: 9px 16px; border-radius: 999px; }
.switch span:first-child { background: var(--bg); color: var(--text); }
.cta { display: inline-flex; align-items: center; gap: 10px; padding: 16px 26px; border-radius: var(--r); background: var(--accent); color: var(--on-accent); font-weight: 700; font-size: 17px; box-shadow: inset 0 -5px 0 color-mix(in srgb, var(--accent) 60%, #000); }
.hero { position: relative; min-height: 760px; padding-top: calc(30px * var(--s)); }
.hero h1 { position: relative; z-index: 2; font-weight: 900; font-size: 148px; line-height: .86; letter-spacing: -0.045em; text-transform: lowercase; }
.hero h1 span { display: block; }
.hero h1 span:nth-child(2) { padding-left: 2.2em; }
.hero h1 span:nth-child(3) { padding-left: .9em; color: var(--accent); }
.hero .side { position: absolute; z-index: 2; right: 4%; bottom: 70px; width: 330px; display: grid; gap: 20px; }
.hero .side p { font-size: 19px; line-height: 1.5; }
.hero .t1 { width: 260px; height: 260px; right: 14%; top: 40px; }
.hero .t2 { width: 300px; height: 300px; right: 34%; top: 300px; }
.hero .t3 { width: 200px; height: 80px; left: 6%; bottom: 40px; rotate: -14deg; }
.hero .t4 { width: 120px; height: 120px; left: 46%; top: 60px; }
.toys { padding-block: calc(110px * var(--s)) 0; }
.toys .head { display: flex; justify-content: space-between; align-items: end; gap: 30px; }
.toys h2 { font-family: var(--font-head); font-weight: 800; font-size: 64px; line-height: .95; letter-spacing: -0.03em; }
.toys .head p { max-width: 26em; color: var(--muted); }
.shelf { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; margin-top: 44px; }
.item { position: relative; height: 380px; border-radius: var(--r); background: var(--surface); overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; padding: 24px; }
.item .toy { left: 50%; top: 42%; translate: -50% -50%; }
.item .ball, .item .squircle { width: 150px; height: 150px; } .item .ring { width: 180px; height: 180px; } .item .pill { width: 190px; height: 76px; rotate: 20deg; }
.item h3 { font-family: var(--font-head); font-weight: 800; font-size: 26px; line-height: 1; }
.item h3 span { display: block; }
.item p { margin-top: 8px; color: var(--muted); font-size: 15px; }
.big { padding-block: calc(140px * var(--s)); text-align: center; position: relative; }
.big p { font-family: var(--font-head); font-weight: 800; font-size: 96px; line-height: .95; letter-spacing: -0.04em; max-width: 12em; margin-inline: auto; }
.big p em { font-style: normal; color: var(--accent2); -webkit-text-stroke: 2px var(--text); }
.big .row { display: flex; justify-content: center; gap: 12px; margin-top: 44px; }
.big .ghost { display: inline-flex; padding: 16px 26px; border-radius: var(--r); border: 2px solid var(--text); font-weight: 700; font-size: 17px; }
.foot .wrap { display: flex; justify-content: space-between; gap: 20px; padding-block: 28px 40px; border-top: 2px solid var(--text); font-size: 15px; font-weight: 600; }
@container page (max-width: 900px) {
  .switch { display: none; }
  .hero { min-height: 640px; }
  .hero h1 { font-size: 50px; }
  .hero h1 span:nth-child(2) { padding-left: 1.2em; } .hero h1 span:nth-child(3) { padding-left: .3em; }
  .item { padding: 18px; } .item h3 { font-size: 19px; }
  .hero .side { position: relative; right: auto; bottom: auto; width: auto; margin-top: 260px; }
  .hero .t1 { width: 130px; height: 130px; top: 230px; right: 8%; } .hero .t2 { width: 150px; height: 150px; right: 46%; top: 280px; } .hero .t3 { display: none; } .hero .t4 { width: 70px; height: 70px; top: 10px; left: auto; right: 6%; }
  .toys .head { flex-direction: column; align-items: start; }
  .toys h2 { font-size: 40px; }
  .shelf { grid-template-columns: 1fr 1fr; } .item { height: 260px; }
  .item .ball, .item .squircle { width: 90px; height: 90px; } .item .ring { width: 110px; height: 110px; } .item .pill { width: 120px; height: 50px; }
  .big p { font-size: 44px; }
  .big .row { flex-direction: column; align-items: center; }
}
`,
  sections: [
    {
      id: 'top', name: 'Meny',
      render: () => h('header', { class: 'top' }, h('div', { class: 'wrap' },
        h('div', { class: 'logo', m: 'logo' }, [...'KLUMP'].map((c) => h('span', {}, c))),
        h('div', { class: 'switch', m: 'switch' }, h('span', {}, 'Lek'), h('span', {}, 'Bygg'), h('span', {}, 'Del')),
        h('a', { href: '#', class: 'cta', m: 'cta' }, 'Spill nå'))),
    },
    {
      id: 'hero', name: 'Tittel',
      render: () => h('section', { class: 'hero' }, h('div', { class: 'wrap' },
        h('h1', {}, h('span', { m: 'w1' }, 'Stable'), h('span', { m: 'w2' }, 'alt som'), h('span', { m: 'w3' }, 'spretter')),
        h('div', { class: 'side', m: 'side' },
          h('p', { m: 'lead' }, 'En sandkasse med myke, blanke klumper. Stable dem, kast dem, se dem velte. Det finnes ikke noe mål.'),
          h('a', { href: '#', class: 'cta', m: 'b1' }, 'Slipp den første')),
        toy('ball', 'c1 t1 bounce', 't1'),
        toy('ring', 'c2 t2 spin', 't2'),
        toy('pill', 'c3 t3', 't3'),
        toy('squircle', 'c2 t4 bounce', 't4'))),
    },
    {
      id: 'toys', name: 'Klumpene',
      render: () => {
        const items = [['ball', 'c1', ['Sprett'], 'Gummi, lett, umulig å stoppe'], ['ring', 'c2', ['Smultring'], 'Ruller, triller, setter seg fast'], ['pill', 'c3', ['Pølse'], 'Tung, stabil, litt kjedelig'], ['squircle', 'c1', ['Gelé'], 'Vugger i et halvt minutt']];
        return h('section', { class: 'toys' }, h('div', { class: 'wrap' },
          h('div', { class: 'head' }, h('h2', { m: 'title' }, 'Fire klumper å begynne med'), h('p', { m: 'lead' }, 'Hver klump har sin egen vekt og sprett. Flere låses opp når du har stablet høyt nok.')),
          h('div', { class: 'shelf' }, items.map(([k, c, name, tags], i) => h('article', { class: 'item', m: `i${i}` },
            toy(k, c), h('h3', { m: `i${i}t` }, name), h('p', { m: `i${i}p` }, tags))))));
      },
    },
    {
      id: 'big', name: 'Oppfordring',
      render: () => h('section', { class: 'big' }, h('div', { class: 'wrap' },
        h('p', { m: 'text' }, 'Rekorden er 41 klumper. ', h('em', {}, 'Din tur.')),
        h('div', { class: 'row', m: 'row' }, h('a', { href: '#', class: 'cta' }, 'Spill i nettleseren'), h('a', { href: '#', class: 'ghost' }, 'Se høyeste tårn')))),
    },
    {
      id: 'foot', name: 'Bunntekst',
      render: () => h('footer', { class: 'foot' }, h('div', { class: 'wrap' }, h('span', { m: 'a' }, 'klump'), h('span', { m: 'b' }, 'Fysikk i nettleseren, uten nedlasting'))),
    },
  ],
};
