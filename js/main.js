// Enkel hash-ruting: #/ er forsiden, #/d/<id> er editoren for et design.
// Hash-ruting fungerer på GitHub Pages uten serveroppsett.

import { $ } from './core/h.js';
import { allDesigns, byId } from './designs/index.js';
import { createCustom, deleteCustom } from './designs/custom.js';
import { createHub } from './hub.js';
import { createEditor } from './editor.js';

// Forsiden starter alltid på logoen; tilbake fra editoren hopper vi selv til hjulet.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

const hubEl = $('#hub');
const editorEl = $('#editor');
const toastEl = $('#toast');

let toastT = 0;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => { toastEl.hidden = true; }, 3200);
}

const go = (hash) => { if (location.hash !== hash) location.hash = hash; else route(); };

const hub = createHub(allDesigns, {
  onOpen: (id) => go(`#/d/${id}`),
  onCreate: () => {
    const id = createCustom();
    if (id) go(`#/d/${id}`);
    else toast('Kunne ikke lage en ny side. Nettleseren blokkerer lokal lagring, eller du har nådd 50 sider.');
  },
});
const editor = createEditor(editorEl, {
  onBack: () => go('#/'),
  toast,
  onDelete: (id) => {
    deleteCustom(id);
    if (lastDesign === id) lastDesign = null;
    go('#/');
    toast('Siden er slettet.');
  },
});

let lastDesign = null;
let firstRoute = true;

function route() {
  const m = /^#\/d\/([a-z0-9-]{1,32})$/.exec(location.hash);
  const design = m && byId(m[1]);
  if (design) {
    lastDesign = design.id;
    if (firstRoute) hub.skipIntro();
    hub.hideCursor();
    document.body.classList.remove('on-hub');
    document.body.classList.add('in-room');
    hubEl.hidden = true;
    editorEl.hidden = false;
    document.title = `${design.name} | Designhub`;
    editor.open(design);
    window.scrollTo(0, 0);
  } else {
    if (location.hash && location.hash !== '#/') history.replaceState(null, '', '#/');
    editorEl.hidden = true;
    hubEl.hidden = false;
    document.body.classList.remove('in-room');
    document.body.classList.add('on-hub');
    document.title = 'Designhub';
    hub.show(lastDesign, { toWheel: !firstRoute });
    if (firstRoute) hub.intro();
  }
}

window.addEventListener('hashchange', route);
route();
firstRoute = false;
