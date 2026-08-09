# Piano di completamento @ares/programming
> Aggiornato: 2026-05-15

## Stato Attuale

- package.json: wrapper di compatibilita' ESM con `exports`
- script test: smoke test Node reale
- file test: presente in `test/compat.test.js`
- docs: documenti principali IT/EN aggiornati
- scope: entrypoint legacy che riesportano l'API fusa in `@ares/scd/programming.js`

## Completato in questo passaggio

- Migrata l'implementazione utile in `@ares/scd/programming.js`.
- Sostituiti i file legacy con re-export di compatibilita'.
- Conservati i subpath legacy per flow, object-oriented, function-oriented, declaration-oriented, type, Git, GitFlow e driver ECMA.
- Rimosso codice vuoto o obsoleto.
- Aggiunto uno smoke test di compatibilita'.

## Lavoro residuo

### Alta Priorita

- Decidere policy e tempi di deprecazione formale, se il package dovra' sparire.
- Mantenere i test di compatibilita' allineati a ogni subpath pubblico che utenti esistenti potrebbero importare.

### Media Priorita

- Aggiungere release note con il percorso di migrazione verso `@ares/scd`.
- Documentare con chiarezza se nuove API verranno aggiunte solo a `@ares/scd`.

### Bassa Priorita

- Rimuovere metadata repository obsoleti solo se il package non verra' piu' pubblicato autonomamente.

## Riferimenti

- Documento principale IT: ./programming.md
- Documento principale EN: ../en/programming.md
- Ticket: ../../tickets/20260506-1052.md
