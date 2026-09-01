# Allineamento @ares/programming

`@ares/programming` oggi è un wrapper di compatibilità verso `@ares/scd/programming.js`.

## Decisione consigliata

- Tenere `@ares/programming` **minimale**: solo re-export e note di migrazione.
- Spostare roadmap e sviluppo vero su `@ares/scd` (modulo proprietario del metamodel e del toolchain).

## Task

- [ ] 1. Dichiarare chiaramente lo stato “compat wrapper” anche nelle docs (it/en) e nel changelog (se presente).
- [ ] 2. Documentare le differenze tra vecchie API e nuove entrypoint (mapping).
- [ ] 3. Valutare se `@ares/programming` debba continuare ad avere test propri o se bastino test in `@ares/scd`.

