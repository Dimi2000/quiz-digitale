# Quiz Digitale – Piano di sviluppo per Claude Code (modalità orchestratore)

Gioco web per allenarsi alla verifica **"Gestire dati, informazioni e contenuti digitali"**
(corso Addetti esperti nei servizi di ristorazione – 2023_GOL3A.347).
Pensato per il telefono, da pubblicare su GitHub + Vercel. 5 lingue: IT, EN, AR, UR, FR.

> Questo file è la **specifica**: Claude Code la legge e la segue. I prompt da incollare sono nella sezione 6.

---

## 1. Regole del gioco (specifica funzionale)

**Flusso a schermate (una alla volta, a tutto schermo sul telefono):**

1. **Home** – titolo, mascotte emoji 🤖, menu a tendina lingua, pulsante "Inizia".
2. **Domanda** – barra di avanzamento (es. 7/20), XP e streak 🔥 in alto. Domanda grande, 4 risposte come pulsanti grandi + pulsante "Non so" più discreto. **Ordine delle risposte mescolato** ogni volta (così non memorizzano la posizione).
   - **Risposta giusta** → pulsante verde, animazione (pop + stelline), vibrazione breve, messaggio "Giusto!", compare "Avanti →".
   - **Risposta sbagliata** → pulsante rosso + scossa (shake), compare la **spiegazione** (`why`) di quella risposta, la risposta sbagliata resta disattivata e lo studente **riprova** finché non trova quella giusta.
   - **"Non so"** → conta come errore, mostra "Nessun problema! Ti tolgo una risposta sbagliata" e disattiva una risposta errata come aiuto.
   - Una domanda conta come **"giusta"** solo se indovinata **al primo tentativo**.
3. **Risultati** – punteggio X/20, giuste al primo colpo, sbagliate, XP totali, badge (vedi sotto), messaggio:
   - < 12: "Non ancora superato – allenati!"
   - 12–19: "Superato! Ma l'obiettivo è il test perfetto."
   - 20/20: "TEST PERFETTO! 🏆" + coriandoli.
   Pulsanti: **"Allenati sugli errori"** (solo se ci sono errori) e **"Rifai il test"**.
4. **Allenamento errori** – ripropone solo le domande sbagliate, in ordine casuale. Se una viene sbagliata di nuovo, torna in coda. Finisce quando tutte sono state fatte giuste al primo tentativo → schermata "Pronto per il test!" con pulsante "Rifai il test".
5. **Obiettivo finale**: passare il test **20/20 senza errori**. Contatore "Tentativi" visibile nei risultati.

**Gamification (leggera):** XP (+10 giusta al primo colpo, +3 dopo errori), streak di risposte consecutive giuste, badge a fine test (🥉 ≥12, 🥈 ≥16, 🥇 20/20), suoni brevi generati con WebAudio (con pulsante muto 🔇), `navigator.vibrate` dove supportato. Miglior punteggio salvato in `localStorage`.

**Lingue:** menu a tendina sempre visibile in alto. Cambio lingua in qualsiasi momento senza perdere i progressi (lo stato usa gli `id` delle domande). Per arabo e urdu: `<html dir="rtl">` e font Noto Naskh Arabic. Lingua scelta salvata in `localStorage`; default = lingua del browser se supportata, altrimenti italiano.

**Accessibilità minima:** pulsanti ≥ 48px, contrasto buono, `aria-live` sul feedback, rispetto di `prefers-reduced-motion`.

---

## 2. Stack (scelto per consumare pochi token)

- **HTML + CSS + JavaScript puro (moduli ES)**, nessun framework, nessuna build, nessuna dipendenza npm.
- Vercel lo pubblica come sito statico senza configurazione.
- Test in locale: `npx serve .` oppure estensione Live Server di VS Code.

## 3. Struttura del progetto

```
quiz-digitale/
├── index.html
├── css/style.css
├── js/
│   ├── app.js        # stato, schermate, logica di gioco
│   ├── i18n.js       # caricamento lingue, RTL
│   └── fx.js         # suoni, vibrazione, coriandoli
├── data/
│   ├── domande.it.json   # FORNITO (fonte unica di verità)
│   ├── domande.{en,fr,ar,ur}.json   # generati dai sub-agenti
│   └── ui.{it,en,fr,ar,ur}.json     # testi interfaccia
├── scripts/check-i18n.mjs   # verifica che tutte le lingue abbiano stessa struttura
├── CLAUDE.md
└── PIANO.md
```

**Formato domande** (`domande.it.json`): `{ id, q, options:[{ t, ok, why? }] }`. La risposta corretta ha `ok:true` e nessun `why`. "Non so" **non** è nei dati: lo aggiunge l'interfaccia (testo in `ui.*.json`).

## 4. Preparazione (manuale, 2 minuti)

1. Crea la cartella `quiz-digitale`, mettici dentro `PIANO.md` e `data/domande.it.json`.
2. Aprila in VS Code, apri il terminale e avvia Claude Code: `claude`
3. Consigliato: modello Sonnet (`/model sonnet`) e modifiche automatiche accettate (Shift+Tab finché vedi "accept edits").

## 5. Strategia orchestratore (risparmio token)

- L'agente principale costruisce l'app.
- **In parallelo**, 4 sub-agenti con **modello Haiku** (economico) traducono domande + interfaccia, una lingua ciascuno.
- Le traduzioni **non** si scrivono a mano nel contesto principale: ogni sub-agente scrive direttamente il suo file e restituisce solo "OK" o l'errore.
- Un piccolo script Node verifica la coerenza delle lingue al posto di una revisione manuale.
- Niente screenshot o browser automatici salvo necessità.

---

## 6. Prompt da incollare in Claude Code

### PROMPT 1 – Costruzione completa (orchestratore)

```
Leggi PIANO.md: è la specifica completa. data/domande.it.json è la fonte delle domande e NON va modificato.

Lavora in autonomia senza chiedermi conferme. Sii economico con i token: niente spiegazioni lunghe, niente rilettura di file già scritti.

1. Crea CLAUDE.md (max 15 righe) con: stack, struttura, regola "domande.it.json è la fonte di verità", come aggiungere una lingua.
2. Crea data/ui.it.json con TUTTI i testi dell'interfaccia (chiavi brevi, es. start, next, dontKnow, correct, wrong, results, trainErrors, retryTest, perfect, passed, notPassed, dontKnowHint, attempts, best, mute...).
3. Lancia IN PARALLELO 4 sub-agenti con il Task tool, model "haiku", uno per lingua: en, fr, ar, ur. Istruzioni per ciascuno:
   "Traduci data/domande.it.json e data/ui.it.json nella lingua <X> e scrivi data/domande.<x>.json e data/ui.<x>.json.
   Mantieni identici struttura, chiavi, id e valori ok. Traduci solo i valori testuali (meta, q, t, why, testi UI).
   Linguaggio semplice (livello A2), tono amichevole, mantieni le battute. Non tradurre nomi propri: Google, ChatGPT, Google Drive, Google Documenti → usa il nome ufficiale del prodotto nella lingua (es. Google Docs), Chrome, Word, Spotify, Windows, USB, PDF, Wi-Fi, BroccoloSoft.
   Urdu in alfabeto urdu (non romanizzato). Rispondi solo 'OK <lingua>' o l'errore."
4. Mentre i sub-agenti lavorano, costruisci index.html, css/style.css, js/app.js, js/i18n.js, js/fx.js seguendo la sezione 1 di PIANO.md:
   - mobile-first, ogni schermata a 100dvh, design colorato stile gioco (gradiente vivace, card arrotondate, pulsanti grandi), verde #22c55e giusto / rosso #ef4444 sbagliato;
   - animazioni solo CSS (pop, shake, coriandoli con elementi div), rispetto di prefers-reduced-motion;
   - suoni WebAudio sintetizzati (nessun file audio), pulsante muto;
   - RTL automatico per ar e ur, font Noto Naskh Arabic da Google Fonts solo per quelle lingue;
   - stato in localStorage (lingua, miglior punteggio, tentativi).
5. Crea scripts/check-i18n.mjs che confronta ogni domande.<x>.json e ui.<x>.json con la versione italiana (stesse chiavi, stessi id, stessi ok, nessun valore vuoto). Eseguilo con node e correggi eventuali errori.
6. Verifica: avvia `npx serve . -l 3000` in background, controlla con curl che index.html e tutti i JSON rispondano 200, poi ferma il server.
7. Crea .gitignore, README.md breve (come provarlo in locale, come modificare le domande) e fai `git init` + primo commit.
Alla fine rispondimi con massimo 5 righe: cosa è pronto e il comando per provarlo.
```

### PROMPT 2 – Rifinitura dopo la prova sul telefono (facoltativo)

Prova il sito dal telefono (stessa rete Wi-Fi: `npx serve .` e apri l'indirizzo "Network" mostrato), poi incolla:

```
Ho provato il quiz sul telefono. Correggi solo questi punti, senza riscrivere i file interi (usa modifiche mirate):
- <elenca qui i problemi, es. "in urdu il testo esce dal pulsante", "animazione troppo lenta">
Poi esegui node scripts/check-i18n.mjs e fai commit.
```

### PROMPT 3 – Pubblicazione su GitHub e Vercel

Prerequisiti (una volta sola): GitHub CLI collegato (`gh auth login`) e account Vercel.

```
Pubblica il progetto:
1. Crea il repository GitHub pubblico "quiz-digitale" con `gh repo create quiz-digitale --public --source=. --push`.
2. Se la CLI di Vercel è disponibile (npx vercel), esegui `npx vercel --prod --yes` (sito statico, nessuna build, output = root). Se serve il login, fermati e dimmi esattamente cosa fare.
3. Rispondimi solo con l'URL del repository e l'URL pubblico Vercel.
```

In alternativa al punto 2: su vercel.com → *Add New → Project* → importa il repo `quiz-digitale` → Framework *Other* → *Deploy*. Ogni `git push` successivo aggiorna il sito da solo.

### PROMPT 4 – Manutenzione (quando cambi o aggiungi domande)

```
Ho modificato data/domande.it.json (<descrivi: aggiunta domanda 21 / corretta domanda 7>).
Aggiorna solo le voci cambiate nei file domande.{en,fr,ar,ur}.json con un sub-agente haiku, esegui node scripts/check-i18n.mjs, fai commit e push.
```

---

## 7. Note per il docente

- Le risposte corrette e le spiegazioni sono in `data/domande.it.json`: **controllale prima di lanciare il Prompt 1**, sono la base di tutte le traduzioni.
- Domanda 20: la risposta corretta del modulo dice "Uscire da un account **o spegnere il computer**". Il logout però non spegne il computer: valuta se correggere il testo sia nel modulo sia nel JSON (es. "Uscire dal proprio account").
- Le traduzioni AI vanno bene per esercitarsi; per arabo e urdu, se possibile, falle dare un'occhiata a uno studente madrelingua.
