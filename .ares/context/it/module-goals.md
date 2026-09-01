# Obiettivi del modulo @ares/programming

## Introduzione

`@ares/programming` è un **wrapper di compatibilità** (ESM) che riesporta le utilità di programmazione un tempo presenti nel modulo e oggi fuse nel package `@ares/scd`, nel subpath `@ares/scd/programming.js`.

Il package mantiene i vecchi entrypoint e subpath per non rompere gli import esistenti, ma il nuovo codice dovrebbe puntare direttamente a `@ares/scd`.

## Obiettivi

- Garantire la **retrocompatibilità** degli import legacy verso le API di programmazione.
- Riesportare il contenuto di `@ares/scd/programming.js` con la stessa superficie pubblica precedente.
- Mantenere funzionanti i smoke test di compatibilità.
- Agevolare la migrazione graduale verso `@ares/scd`.

## Responsabilità

- Re-export dei simboli di programmazione (`Application`, `ApplicationMember`, `Comment`, `SourceFile`, `Flow`, `Class`, ecc.) dal core `@ares/scd`.
- Esposizione dei subpath storici: `flow`, `object-oriented`, `function-oriented`, `declaration-oriented`, `type`, `git`, `git-flow`, `drivers/ecma`.
- Compatibilità con runtime Node ESM (`type: module`, mappa `exports` completa).

## Cosa il modulo NON fa

- Non contiene (più) implementazioni proprie: il codice utile è migrato in `@ares/scd`.
- Non aggiunge nuove API: le nuove funzionalità vengono sviluppate solo in `@ares/scd`.
- Non gestisce configurazione runtime propria né comandi CLI.
