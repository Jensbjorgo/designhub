// Liten DOM-hjelper. Bygger elementer med createElement og textContent,
// aldri med innerHTML, slik at tekst aldri tolkes som markup.

const SVG_NS = 'http://www.w3.org/2000/svg';

function applyProps(el, props) {
  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') el.setAttribute('class', value);
    else if (key === 'm') el.dataset.m = value;
    else if (key === 'vars') {
      for (const [name, v] of Object.entries(value)) el.style.setProperty(name, String(v));
    } else if (key.startsWith('on') && typeof value === 'function') {
      el.addEventListener(key.slice(2).toLowerCase(), value);
    } else {
      el.setAttribute(key, value === true ? '' : String(value));
    }
  }
}

function appendKids(el, kids) {
  for (const kid of kids.flat(Infinity)) {
    if (kid === null || kid === undefined || kid === false) continue;
    el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
}

function isProps(x) {
  return x && typeof x === 'object' && !(x instanceof Node) && !Array.isArray(x);
}

export function h(tag, props, ...kids) {
  if (!isProps(props)) { if (props !== undefined) kids.unshift(props); props = {}; }
  const el = document.createElement(tag);
  applyProps(el, props);
  appendKids(el, kids);
  return el;
}

export function s(tag, props, ...kids) {
  if (!isProps(props)) { if (props !== undefined) kids.unshift(props); props = {}; }
  const el = document.createElementNS(SVG_NS, tag);
  applyProps(el, props);
  appendKids(el, kids);
  return el;
}

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
