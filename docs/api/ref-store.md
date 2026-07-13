# createRefStore

A store holding a DOM element (or any mutable ref target), so effector code can react to mount / unmount and reach the node from `sample` and effects.

The store is created with `serialize: 'ignore'` — DOM nodes must never leak into SSR state.

```ts twoslash
import { createRefStore } from 'effector-refactory';

const anchor = createRefStore<HTMLButtonElement>();
```

## Type parameter

| Param | Default   | Description                             |
| ----- | --------- | --------------------------------------- |
| `T`   | `Element` | Type of the stored element / ref target |

## Returns

| Unit     | Type                       | Description                                           |
| -------- | -------------------------- | ----------------------------------------------------- |
| `$ref`   | `Store<T \| null>`         | Current element, `null` until mounted / after unmount |
| `setRef` | `EventCallable<T \| null>` | Set (or clear) the element                            |

## `@@unitShape`

`useUnit(anchor)` yields:

```ts
{
  ref: T | null;
  onSetRef: (el: T | null) => void;
}
```

## Example

Pass `onSetRef` straight as a React callback ref, then reach the node from effector:

```tsx
import { useUnit } from 'effector-react';
import { anchor } from './model';

function AnchorButton() {
  const { onSetRef } = useUnit(anchor);
  return <button ref={onSetRef}>Menu</button>;
}
```

```ts twoslash
import { createEvent, createEffect, sample } from 'effector';
import { createRefStore } from 'effector-refactory';

const scrollRequested = createEvent();
const anchor = createRefStore<HTMLButtonElement>();
const scrollToFx = createEffect((el: HTMLButtonElement) => el.scrollIntoView());

sample({
  clock: scrollRequested,
  source: anchor.$ref,
  filter: Boolean,
  target: scrollToFx,
});
```
