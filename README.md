# ares-programming

`@ares/programming` is now a compatibility wrapper around `@ares/scd/programming.js`.

New code should import from `@ares/scd`:

```js
import { programming } from "@ares/scd";
```

Legacy imports continue to work:

```js
import { Flow, Class } from "@ares/programming";
```
