export const LANGS = {
  it: { name: 'Italiano' },
  en: { name: 'English' },
  fr: { name: 'Français' },
  ar: { name: 'العربية', rtl: true },
  ur: { name: 'اردو', rtl: true },
};

const cache = {};
let ui = {};
let current = 'it';

export function detectLang() {
  const saved = localStorage.getItem('lang');
  if (saved && LANGS[saved]) return saved;
  const nav = (navigator.language || 'it').slice(0, 2).toLowerCase();
  return LANGS[nav] ? nav : 'it';
}

async function getJson(path) {
  const r = await fetch(path);
  if (!r.ok) throw new Error(path + ' ' + r.status);
  return r.json();
}

function loadFont() {
  if (document.getElementById('naskh')) return;
  const l = document.createElement('link');
  l.id = 'naskh';
  l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;700&display=swap';
  document.head.appendChild(l);
}

export async function setLang(code) {
  if (!LANGS[code]) code = 'it';
  if (!cache[code]) {
    const [domande, uiData, spiega] = await Promise.all([
      getJson(`data/domande.${code}.json`),
      getJson(`data/ui.${code}.json`),
      getJson(`data/spiega.${code}.json`),
    ]);
    cache[code] = { domande, ui: uiData, spiega };
  }
  current = code;
  ui = cache[code].ui;
  localStorage.setItem('lang', code);
  const rtl = !!LANGS[code].rtl;
  document.documentElement.lang = code;
  document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  document.documentElement.classList.toggle('naskh', rtl);
  if (rtl) loadFont();
  document.title = ui.appTitle || 'Quiz';
  return cache[code].domande;
}

export const getLang = () => current;
export const explain = (id) => cache[current].spiega[id] || '';
export const questions = () => cache[current].domande.questions;

export function t(key, vars = {}) {
  let s = ui[key] ?? key;
  for (const k in vars) s = s.replaceAll(`{${k}}`, vars[k]);
  return s;
}
