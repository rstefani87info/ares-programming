# Panoramica CLI @ares/programming

## Comandi espliciti

Questo modulo **non ha una CLI** propria. `package.json` non dichiara un campo `bin`, e `index.js` è un puro entrypoint di libreria (re-export ESM).

## Script npm disponibili

| Script | Comando | Scopo |
|---|---|---|
| `test` | `node --test ./test/*.test.js` | Esegue lo smoke test di compatibilità dei subpath legacy |

## Uso

Non esistono sottocomandi: il modulo va usato esclusivamente tramite import:

```js
import { Application, Flow, Class } from "@ares/programming";
```

```js
import { programming } from "@ares/scd";
const flow = new programming.Flow();
```

Nota: la build/test di un eventuale consumer RN o applicativo non passa da una CLI di questo modulo, che rimane una libreria passiva di re-export.
