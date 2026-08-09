# @ares/programming

## Purpose

`@ares/programming` is now a compatibility wrapper. Its useful functionality has been merged into `@ares/scd`, under `@ares/scd/programming.js`.

New code should use `@ares/scd`.

## Installation

```bash
yarn add @ares/programming
```

In a Yarn Workspaces monorepo:

```bash
yarn workspace <app> add @ares/programming
```

## Quickstart

Legacy compatibility:

```js
import { Application, Flow, Class } from "@ares/programming";
```

Recommended import:

```js
import { programming } from "@ares/scd";

const flow = new programming.Flow();
```

## Public API (exports)

The package re-exports from `@ares/scd/programming.js`.

Compatibility subpaths:

- `@ares/programming/flow.js`
- `@ares/programming/object-oriented.js`
- `@ares/programming/function-oriented.js`
- `@ares/programming/declaration-oriented.js`
- `@ares/programming/type.js`
- `@ares/programming/git.js`
- `@ares/programming/git-flow.js`
- `@ares/programming/drivers/ecma.js`

## Configuration

No dedicated runtime configuration. Operational configuration is now documented in `@ares/scd`.

## Tests

```bash
yarn workspace @ares/programming test
```
