# Quiz Digitale

Quiz per la verifica "Gestire dati, informazioni e contenuti digitali" (IT, EN, FR, AR, UR).

## Provarlo in locale
```
npx serve . -l 3000
```
Dal telefono (stessa rete Wi-Fi) apri l'indirizzo "Network" mostrato.

## Modificare le domande
Modifica `data/domande.it.json` (fonte unica), aggiorna le altre lingue in `data/domande.<lingua>.json`, poi:
```
node scripts/check-i18n.mjs
```
Vedi `PIANO.md` per la specifica completa.
