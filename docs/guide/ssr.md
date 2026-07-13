# SSR & scopes

## Why factories, and why no `invoke()`

Effector serializes scope state by each unit's `sid` — a stable id the compiler plugin assigns from the unit's **source position**. A factory creates its units in one place in the source, so without help every instance would share one `sid`, and calling `createDisclosure()` twice would collide on `fork()` / hydration.

The fix is to make the plugin treat your factory calls as factories: it then stamps a **unique prefix per call site**. That is exactly what `invoke()` from `@withease/factories` does — and what the plugin's `factories` list does automatically, without you writing `invoke()`.

`effector-refactory` takes the second path (the one patronum and farfetched use): register the package once, and every `createDisclosure()` / `createCounter()` call site in your code gets unique sids.

::: code-group

```json [SWC (@effector/swc-plugin)]
{ "factories": ["effector-refactory"] }
```

```json [Babel (effector/babel-plugin)]
["effector/babel-plugin", { "factories": ["effector-refactory"] }]
```

:::

::: warning Don't hide `invoke()` inside a wrapper
A tempting shortcut — `export const createDisclosure = (cfg) => invoke(factory, cfg)` — **breaks** this. The unique-sid mechanism keys off the *call site of `invoke`*; hidden inside the library it becomes a single call site, so every instance in your whole app shares one sid and hydration goes wrong. Keep the factory a plain exported function and let the `factories` list do the wiring.
:::

## Testing with `fork`

Because sids are unique, each instance is independently forkable:

```ts twoslash
import { fork, allSettled } from 'effector';
import { createCounter } from 'effector-refactory';

const counter = createCounter({ initial: 0, max: 3 });

const scope = fork();
await allSettled(counter.increment, { scope });

scope.getState(counter.$count); // 1 — isolated to this scope
```

No global state leaks between tests or between requests on the server.
