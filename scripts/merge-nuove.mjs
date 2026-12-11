// Unisce data/nuove.<l>.json e data/nuove-spiega.<l>.json in domande.<l>.json e spiega.<l>.json (poi li elimina).
import { readFileSync, writeFileSync, existsSync, unlinkSync } from 'node:fs';
const l = process.argv[2];
const r = (f) => JSON.parse(readFileSync(`data/${f}`, 'utf8'));
const D = r(`domande.${l}.json`), S = r(`spiega.${l}.json`);
const N = r(`nuove.${l}.json`), NS = r(`nuove-spiega.${l}.json`);
const have = new Set(D.questions.map((q) => q.id));
D.questions.push(...N.filter((q) => !have.has(q.id)));
Object.assign(S, NS);
writeFileSync(`data/domande.${l}.json`, JSON.stringify(D, null, 2) + '\n');
writeFileSync(`data/spiega.${l}.json`, JSON.stringify(S, null, 2) + '\n');
for (const f of [`nuove.${l}.json`, `nuove-spiega.${l}.json`]) if (existsSync(`data/${f}`)) unlinkSync(`data/${f}`);
console.log('merged', l, D.questions.length);
