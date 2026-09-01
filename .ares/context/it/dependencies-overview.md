# Dipendenze @ares/programming

## Dipendenze aReS (@ares/*)

### `@ares/scd` (workspace:^)

Unica dipendenza di runtime. Tutte le API del modulo sono **ri-esportate** da `@ares/scd/programming.js`:
- `index.js` riesporta `Application`, `ApplicationMember`, `Comment`, `SourceFile` e il resto (`export *`, `export default`).
- `drivers/ecma.js` riesporta `EcmaScriptDriver` e i writer da `@ares/scd/programming.js`.

Il legame è quindi di **delega upstream**: `@ares/programming` è solo una facciata di compatibilità verso il core unificato `@ares/scd`.

## Chi dipende da questo modulo

Dall'analisi delle `package.json` del workspace, **nessun altro modulo `@ares/*` dichiara oggi una dipendenza** da `@ares/programming`: il package è destinato a essere sostituito da `@ares/scd` e non risulta importato da altri moduli interni.

Nessuna dipendenza esterna non-aReS (a parte le runtime di Node).
