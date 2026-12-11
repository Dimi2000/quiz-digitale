import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'data');
const langs = ['en', 'fr', 'ar', 'ur'];
const load = (f) => JSON.parse(readFileSync(join(dir, f), 'utf8'));
const errors = [];
const err = (m) => errors.push(m);

function checkStrings(v, path, tag) {
  if (typeof v === 'string' && !v.trim()) err(`${tag}: valore vuoto in ${path}`);
  else if (v && typeof v === 'object') for (const k in v) checkStrings(v[k], `${path}.${k}`, tag);
}

const itQ = load('domande.it.json');
const itU = load('ui.it.json');
const itS = load('spiega.it.json');
const tok = (s) => (String(s).match(/\[\[.+?\]\]/g) || []).sort().join();

for (const l of langs) {
  const qf = `domande.${l}.json`, uf = `ui.${l}.json`;
  if (!existsSync(join(dir, qf)) || !existsSync(join(dir, uf))) { err(`${l}: file mancanti`); continue; }
  let Q, U;
  try { Q = load(qf); U = load(uf); } catch (e) { err(`${l}: JSON non valido (${e.message})`); continue; }

  checkStrings(Q, 'q', qf); checkStrings(U, 'ui', uf);

  if (JSON.stringify(Object.keys(Q.meta)) !== JSON.stringify(Object.keys(itQ.meta))) err(`${qf}: chiavi meta diverse`);
  if (Q.meta?.sogliaSuperamento !== itQ.meta.sogliaSuperamento) err(`${qf}: sogliaSuperamento diversa`);
  if (Q.questions?.length !== itQ.questions.length) err(`${qf}: numero domande diverso`);
  itQ.questions.forEach((q, i) => {
    const x = Q.questions?.[i];
    if (!x) return;
    if (x.id !== q.id) err(`${qf}: id diverso alla posizione ${i}`);
    if (x.options?.length !== q.options.length) { err(`${qf}: domanda ${q.id} numero opzioni diverso`); return; }
    q.options.forEach((o, j) => {
      const y = x.options[j];
      if (y.ok !== o.ok) err(`${qf}: domanda ${q.id} opzione ${j} ok diverso`);
      if (!!y.why !== !!o.why) err(`${qf}: domanda ${q.id} opzione ${j} why diverso`);
    });
  });

  try {
    const Sp = load(`spiega.${l}.json`);
    checkStrings(Sp, 'spiega', `spiega.${l}.json`);
    for (const id in itS) {
      if (!Sp[id]) err(`spiega.${l}.json: manca id ${id}`);
      else if (tok(Sp[id]) !== tok(itS[id])) err(`spiega.${l}.json: token [[..]] diversi in id ${id}`);
    }
    Object.keys(Sp).filter((k) => !(k in itS)).forEach((k) => err(`spiega.${l}.json: id in più ${k}`));
  } catch (e) { err(`spiega.${l}.json: ${e.message}`); }

  const ik = Object.keys(itU), lk = Object.keys(U);
  ik.filter((k) => !lk.includes(k)).forEach((k) => err(`${uf}: chiave mancante ${k}`));
  lk.filter((k) => !ik.includes(k)).forEach((k) => err(`${uf}: chiave in più ${k}`));
  for (const k of ik) {
    const ph = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join();
    if (U[k] && ph(U[k]) !== ph(itU[k])) err(`${uf}: segnaposto diversi in ${k}`);
  }
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('check-i18n OK:', langs.join(', '));
