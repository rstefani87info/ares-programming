# Documentazione @ares/programming

## Scopo

`@ares/programming` e' ora un wrapper di compatibilita'. Le sue funzionalita' sono state fuse in `@ares/scd`, nel subpath `@ares/scd/programming.js`.

Nuovo codice dovrebbe usare `@ares/scd`.

## Installazione

```bash
yarn add @ares/programming
```

In un monorepo Yarn Workspaces:

```bash
yarn workspace <app> add @ares/programming
```

## Quickstart

Compatibilita' legacy:

```js
import { Application, Flow, Class } from "@ares/programming";
```

Import consigliato:

```js
import { programming } from "@ares/scd";

const flow = new programming.Flow();
```

## API pubbliche (exports)

Il package riesporta da `@ares/scd/programming.js`.

Subpath mantenuti per compatibilita':

- `@ares/programming/flow.js`
- `@ares/programming/object-oriented.js`
- `@ares/programming/function-oriented.js`
- `@ares/programming/declaration-oriented.js`
- `@ares/programming/type.js`
- `@ares/programming/git.js`
- `@ares/programming/git-flow.js`
- `@ares/programming/drivers/ecma.js`

## Configurazione

Nessuna configurazione runtime propria. La configurazione operativa e' ora documentata in `@ares/scd`.

## Test

```bash
yarn workspace @ares/programming test
```
