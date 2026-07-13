# Getting started

## Install

```sh
pnpm add effector-refactory effector
```

`effector` is a peer dependency — you almost certainly have it already.

## Use a factory

Factories are plain functions. Call them at module level and wire the result with `sample`:

```ts twoslash
import { sample } from 'effector';
import { createDisclosure } from 'effector-refactory';

export const modal = createDisclosure();

// open it from anywhere
declare const editRequested: import('effector').Event<void>;
sample({ clock: editRequested, target: modal.opened });
```

## Bind to a component

Every factory exposes the `@@unitShape` protocol, so `useUnit` gives you a plain object of state and handlers:

```tsx
import { useUnit } from 'effector-react';
import { modal } from './model';

function EditButton() {
  const { isOpened, onOpen, onClose } = useUnit(modal);

  return (
    <button onClick={isOpened ? onClose : onOpen}>
      {isOpened ? 'Close' : 'Edit'}
    </button>
  );
}
```

The same instance works with `effector-solid` and `effector-vue` — `@@unitShape` is framework-agnostic.

## Enable SSR-safe sids

For SSR (and stable `sid`s in general), add `effector-refactory` to the `factories` list of the effector compiler plugin — exactly like patronum and farfetched:

::: code-group

```json [SWC (@effector/swc-plugin)]
{ "factories": ["effector-refactory"] }
```

```json [Babel (effector/babel-plugin)]
["effector/babel-plugin", { "factories": ["effector-refactory"] }]
```

:::

Client-only apps need no configuration. See [SSR & scopes](./ssr) for why this matters.
