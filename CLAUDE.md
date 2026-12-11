# Quiz Digitale

Gioco quiz mobile-first (5 lingue: it, en, fr, ar, ur). Specifica completa: PIANO.md.

- Stack: HTML + CSS + JS puro (moduli ES), nessuna build, nessuna dipendenza. Deploy statico su Vercel.
- Struttura: index.html, css/style.css, js/{app,i18n,fx}.js, data/domande.<lang>.json, data/ui.<lang>.json, scripts/check-i18n.mjs.
- REGOLA: `data/domande.it.json` è la fonte di verità. Non modificarlo senza richiesta esplicita.
- Formato domande: `{ id, q, options:[{ t, ok, why? }] }`. "Non so" è aggiunto dall'interfaccia (chiave `dontKnow` in ui.*.json).
- Provare in locale: `npx serve . -l 3000`
- Verifica traduzioni: `node scripts/check-i18n.mjs`
- Aggiungere una lingua: creare `data/domande.<x>.json` e `data/ui.<x>.json` (stessa struttura dell'italiano, stessi id/ok), aggiungerla in `LANGS` di js/i18n.js (con `rtl` se serve), poi eseguire check-i18n.
- RTL automatico per ar e ur (`<html dir="rtl">`).
- Lo stato di gioco usa gli `id` delle domande, così il cambio lingua non perde i progressi.
- Banco di 50 domande; ogni test ne estrae 20 a caso (`TEST_SIZE` in js/app.js).
- Spiegazioni didattiche: `data/spiega.<lang>.json` (id → testo, token `[[Ctrl]]` = chip tasto) + grafica per id in `js/visuals.js`. Ogni nuova domanda richiede entrambe.
- `scripts/merge-nuove.mjs <lang>` unisce `data/nuove.<lang>.json` e `nuove-spiega.<lang>.json` nei file principali.
