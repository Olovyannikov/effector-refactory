# effector-refactory

Reusable [Effector](https://effector.dev) factories — headless state patterns you re-create in every app: disclosure, counter, ref store and more. Think [reactuse.org](https://reactuse.org/), but framework-agnostic and made of effector units.

- **Headless** — pure effector units, no UI, no framework lock-in.
- **Zero ceremony** — factories are plain functions: `createDisclosure()`, no wrappers.
- **`@@unitShape`** — every factory works with `useUnit(instance)` in React / Vue / Solid out of the box.
- **Zero runtime dependencies** — `effector` is the only peer.

## Install

```sh
pnpm add effector-refactory effector
```

## Usage

```ts
import { createDisclosure, createCounter, createRefStore } from 'effector-refactory';

export const modal = createDisclosure();
export const quantity = createCounter({ initial: 1, min: 1, max: 10 });
export const anchor = createRefStore<HTMLButtonElement>();
```

```tsx
import { useUnit } from 'effector-react';

function QuantityPicker() {
  const { count, isMax, onIncrement, onDecrement } = useUnit(quantity);

  return (
    <div>
      <button onClick={onDecrement}>−</button>
      {count}
      <button onClick={onIncrement} disabled={isMax}>
        +
      </button>
    </div>
  );
}
```

## Factories

| Factory            | What it models                                                                 |
| ------------------ | ------------------------------------------------------------------------------ |
| `createDisclosure` | Boolean open/close state: modals, popovers, drawers, accordion sections        |
| `createCounter`    | Bounded counter with `min`/`max`/`step` and `$isMin`/`$isMax`                  |
| `createRefStore`   | DOM element in a store (`null` outside mount), excluded from SSR serialization |
| `createPagination` | 1-based page cursor with clamping, `$canNext`/`$canPrev`, late-known total     |
| `createStepper`    | Wizard steps: clamped 0-based cursor, `$isFirst`/`$isLast`/`$progress`         |
| `createHistory`    | Undo/redo over any writable store with a depth limit                           |

More on the way — see [ROADMAP.md](./ROADMAP.md).

## SSR

For SSR (and stable unit sids in general) add `effector-refactory` to the `factories` list of the effector compiler plugin — same as farfetched and patronum:

```json
// babel
["effector/babel-plugin", { "factories": ["effector-refactory"] }]
```

```json
// SWC (@effector/swc-plugin)
{ "factories": ["effector-refactory"] }
```

Client-only apps need no configuration at all.

## Scope of the library

`effector-refactory` deliberately stays in the "headless state patterns" niche and does **not** duplicate the ecosystem:

- operators (debounce, interval, condition) → [patronum](https://patronum.effector.dev)
- browser APIs (network status, page visibility, media query) → [@withease/web-api](https://withease.effector.dev/web-api/)
- persistence → [effector-storage](https://github.com/yumauri/effector-storage)
- data fetching → [effector-refetch](https://github.com/Olovyannikov/effector-refetch) / [farfetched](https://ff.effector.dev)

## Conventions

- Factories are plain functions named `create<Thing>`; call them at module level (or inside your own factories).
- `null`, never `undefined`, marks the absence of a value in stores.
- Every factory exposes the [`@@unitShape` protocol](https://effector.dev/en/api/effector-react/useunit/).

## License

[MIT](./LICENSE)
