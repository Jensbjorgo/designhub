import { h, s } from '../core/h.js';

function star() {
  return s('svg', { viewBox: '0 0 100 100', class: 'star', 'aria-hidden': 'true' },
    s('path', { d: 'M50 0 61 32 95 25 70 50 95 75 61 68 50 100 39 68 5 75 30 50 5 25 39 32Z' }));
}

export default {
  id: 'betong',
  name: 'Betong',
  description: 'Nybrutalisme med tykke streker, harde skygger og klistremerker. For partyspill og spill man spiller sammen.',
  tags: ['Lys', 'Nybrutalisme', 'Partyspill'],
  fonts: { heading: 'Archivo', body: 'Archivo' },
  radius: 0,
  tokens: { bg: '#ffe94e', surface: '#ffffff', text: '#000000', muted: '#2b2b2b', accent: '#ff5ca8', accent2: '#4d7cff' },
  presets: [
    { name: 'Sitron', tokens: { bg: '#ffe94e', surface: '#ffffff', text: '#000000', muted: '#2b2b2b', accent: '#ff5ca8', accent2: '#4d7cff' } },
    { name: 'Mynte', tokens: { bg: '#9ff0cf', surface: '#ffffff', text: '#000000', muted: '#233', accent: '#ff4d4d', accent2: '#b28cff' } },
    { name: 'Kull', tokens: { bg: '#1a1a1a', surface: '#2a2a2a', text: '#f5f5f5', muted: '#cfcfcf', accent: '#c6ff3d', accent2: '#ff5ca8' } },
  ],
  css: `
.page { --line: 3px solid var(--text); --shadow: 6px 6px 0 var(--text); font-stretch: 100%; }
.wrap { width: min(1200px, 90%); margin-inline: auto; }
.box { border: var(--line); box-shadow: var(--shadow); background: var(--surface); border-radius: var(--r); }
.nav .wrap { display: flex; align-items: center; justify-content: space-between; padding-block: 26px; gap: 20px; }
.logo { font-family: var(--font-head); font-weight: 900; font-stretch: 125%; font-size: 24px; padding: 8px 14px; background: var(--text); color: var(--bg); border-radius: var(--r); }
.links { display: flex; gap: 10px; }
.links a { padding: 10px 18px; border: var(--line); border-radius: var(--r); background: var(--surface); font-weight: 700; font-size: 16px; }
.btn { display: inline-block; padding: 16px 28px; border: var(--line); box-shadow: var(--shadow); font-weight: 800; font-size: 18px; border-radius: var(--r); background: var(--accent); color: var(--on-accent); }
.btn.alt { background: var(--surface); color: var(--text); }
.hero { padding-block: calc(70px * var(--s)) calc(90px * var(--s)); position: relative; }
.hero h1 { font-size: 132px; line-height: .86; font-weight: 900; font-stretch: 125%; letter-spacing: -0.04em; text-transform: uppercase; }
.hero h1 .hl { background: var(--accent2); color: var(--on-accent2); padding-inline: 12px; display: inline-block; transform: rotate(-2deg); border: var(--line); }
.hero .row { display: flex; gap: 40px; align-items: flex-end; justify-content: space-between; margin-top: 46px; flex-wrap: wrap; }
.hero p { font-size: 22px; max-width: 26em; font-weight: 500; }
.sticker { position: absolute; right: 6%; top: 40px; width: 210px; height: 210px; display: grid; place-items: center; }
.sticker .star { position: absolute; inset: 0; width: 100%; height: 100%; fill: var(--accent); stroke: var(--text); stroke-width: 3; }
.sticker span { position: relative; width: 34%; font-weight: 900; font-size: 16px; text-align: center; line-height: 1.05; transform: rotate(12deg); color: var(--on-accent); }
.marquee { border-block: var(--line); background: var(--text); color: var(--bg); overflow: hidden; padding-block: 18px; transform: rotate(-1.2deg); margin-block: 20px; }
.marquee div { white-space: nowrap; font-weight: 900; font-stretch: 125%; font-size: 34px; text-transform: uppercase; width: max-content; animation: slide 22s linear infinite; }
@keyframes slide { to { transform: translateX(-50%); } }
.sticker { animation: wiggle 2.4s ease-in-out infinite; }
@keyframes wiggle { 0%, 100% { rotate: -4deg; } 50% { rotate: 5deg; } }
.code { display: inline-flex; gap: 8px; margin-top: 14px; }
.code span { width: 54px; height: 64px; display: grid; place-items: center; border: var(--line); box-shadow: 4px 4px 0 var(--text); background: var(--surface); font-weight: 900; font-size: 32px; border-radius: var(--r); }
.services { padding-block: calc(100px * var(--s)); }
.services h2, .pricing h2 { font-size: 64px; font-weight: 900; font-stretch: 112%; letter-spacing: -0.03em; line-height: 1; }
.board { position: relative; height: 400px; margin-top: 50px; }
.svc { position: absolute; width: 300px; padding: 26px 26px 30px; display: grid; gap: 40px; }
.svc::before { content: ''; position: absolute; top: -14px; left: 50%; width: 110px; height: 28px; translate: -50% 0; rotate: 3deg; background: color-mix(in srgb, var(--surface) 70%, transparent); border: 2px solid var(--text); }
.svc:nth-child(1) { left: 0; top: 30px; rotate: -4deg; }
.svc:nth-child(2) { left: 24%; top: 160px; rotate: 3deg; background: var(--accent); color: var(--on-accent); z-index: 2; }
.svc:nth-child(3) { left: 50%; top: 10px; rotate: -2deg; background: var(--accent2); color: var(--on-accent2); }
.svc:nth-child(4) { right: 0; top: 150px; rotate: 5deg; }
.svc h3 { font-size: 34px; font-weight: 900; font-stretch: 112%; line-height: 1; }
.svc p { font-size: 17px; font-weight: 500; }
.svc .no { font-size: 15px; font-weight: 800; }
.pricing { padding-block: calc(30px * var(--s)) calc(110px * var(--s)); }
.tiers { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 50px; align-items: start; }
.tier { padding: 32px; }
.tier.pop { background: var(--text); color: var(--bg); transform: translateY(-14px); }
.tier h3 { font-size: 24px; font-weight: 800; }
.tier .price { font-size: 56px; font-weight: 900; font-stretch: 120%; margin-top: 12px; letter-spacing: -0.03em; }
.tier ul { margin-top: 18px; display: grid; gap: 8px; font-weight: 500; }
.tier li::before { content: '■ '; color: var(--accent); }
.footer { background: var(--text); color: var(--bg); padding-block: calc(70px * var(--s)) 40px; }
.footer .big { font-size: 110px; font-weight: 900; font-stretch: 125%; line-height: .9; letter-spacing: -0.04em; text-transform: uppercase; }
.footer .row { display: flex; justify-content: space-between; margin-top: 50px; font-weight: 600; flex-wrap: wrap; gap: 16px; }
@container page (max-width: 900px) {
  .hero h1 { font-size: 64px; }
  .sticker { width: 110px; height: 110px; top: 10px; }
  .sticker span { font-size: 14px; }
  .board { height: auto; display: grid; gap: 30px; } .svc { position: relative; inset: auto !important; width: auto; }
  .tiers { grid-template-columns: 1fr; }
  .tier.pop { transform: none; }
  .links { display: none; }
  .services h2, .pricing h2 { font-size: 40px; }
  .footer .big { font-size: 52px; }
  .marquee div { font-size: 22px; }
}
`,
  sections: [
    {
      id: 'nav', name: 'Navigasjon',
      render: () => h('header', { class: 'nav' }, h('div', { class: 'wrap' },
        h('div', { class: 'logo', m: 'logo' }, 'KAOSKVELD'),
        h('nav', { class: 'links', m: 'links' }, h('a', { href: '#', m: 'l1' }, 'Moduser'), h('a', { href: '#', m: 'l2' }, 'Slik spiller dere'), h('a', { href: '#', m: 'l3' }, 'Pakker')),
        h('a', { href: '#', class: 'btn', m: 'cta' }, 'Lag et rom'))),
    },
    {
      id: 'hero', name: 'Tittel',
      render: () => h('section', { class: 'hero' }, h('div', { class: 'wrap' },
        h('h1', {}, h('span', { m: 'l1' }, 'Si det før'), h('br'), h('span', { m: 'l2' }, 'de '), h('span', { class: 'hl', m: 'l3' }, 'andre')),
        h('div', { class: 'row' },
          h('div', { m: 'join' },
            h('p', { m: 'lead' }, 'Et partyspill der skjermen er brettet og telefonene er kontrollerne. 3 til 10 spillere, ingen app.'),
            h('div', { class: 'code', m: 'code' }, ['K', 'A', 'O', 'S'].map((c) => h('span', {}, c)))),
          h('div', { m: 'actions' }, h('a', { href: '#', class: 'btn', m: 'b1' }, 'Bli med i et rom'))),
        h('div', { class: 'sticker', m: 'sticker' }, star(), h('span', { m: 'stxt' }, 'Ny pakke ute nå')))),
    },
    {
      id: 'marquee', name: 'Løpebånd',
      render: () => h('div', { class: 'marquee' }, h('div', { m: 'text' }, 'Rop ✦ Tegn ✦ Juks ✦ Gjett ✦ Stem ut ✦ Rop ✦ Tegn ✦ Juks ✦ Gjett ✦ Stem ut ✦ Rop ✦ Tegn ✦ Juks ✦ Gjett ✦ Stem ut ✦ Rop ✦ Tegn ✦ Juks ✦ Gjett ✦ Stem ut ✦ ')),
    },
    {
      id: 'modes', name: 'Moduser',
      render: () => {
        const items = [
          ['Tegnekrig', 'Alle tegner det samme ordet. Én av dere vet ikke hva det er.'],
          ['Rask tunge', 'Si et ord i kategorien før tiden går ut. Ingen gjentakelser.'],
          ['Løgnhals', 'Finn på et svar som er så troverdig at de andre velger det.'],
          ['Stem ut', 'Hvem i rommet ville mest sannsynlig ... ? Ingen vennskap overlever.'],
        ];
        return h('section', { class: 'services' }, h('div', { class: 'wrap' },
          h('h2', { m: 'title' }, 'Fire måter å krangle på'),
          h('div', { class: 'board' }, items.map(([t, p], i) =>
            h('article', { class: 'svc box', m: `s${i}` }, h('h3', { m: `s${i}t` }, t), h('p', { m: `s${i}p` }, p))))));
      },
    },
    {
      id: 'packs', name: 'Pakker',
      render: () => {
        const tiers = [
          ['Gratis', '0 kr', ['To moduser', 'Opptil 6 spillere', 'Ingen konto'], false],
          ['Hele gjengen', '79 kr', ['Alle fire moduser', 'Opptil 10 spillere', 'Egne ordlister'], true],
          ['Klasserommet', '249 kr', ['Opptil 30 spillere', 'Snill modus', 'Lærerskjerm'], false],
        ];
        return h('section', { class: 'pricing' }, h('div', { class: 'wrap' },
          h('h2', { m: 'title' }, 'Velg pakke'),
          h('div', { class: 'tiers' }, tiers.map(([n, p, list, pop], i) =>
            h('article', { class: `tier box${pop ? ' pop' : ''}`, m: `t${i}` },
              h('h3', { m: `t${i}n` }, n), h('div', { class: 'price', m: `t${i}p` }, p),
              h('ul', {}, list.map((li, j) => h('li', { m: `t${i}l${j}` }, li))))))));
      },
    },
    {
      id: 'footer', name: 'Bunntekst',
      render: () => h('footer', { class: 'footer' }, h('div', { class: 'wrap' },
        h('div', { class: 'big', m: 'big' }, 'Én runde til'),
        h('div', { class: 'row' }, h('span', { m: 'a' }, 'Fungerer på alle telefoner med nettleser'), h('span', { m: 'b' }, 'Laget for fredagskvelder'), h('span', { m: 'c' }, '© 2026 Kaoskveld')))),
    },
  ],
};
