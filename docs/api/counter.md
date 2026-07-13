# createCounter

Bounded counter: quantity pickers, carousels, retry attempts. Values are clamped to `[min, max]`; `$isMin` / `$isMax` drive disabled states.

```ts twoslash
import { createCounter } from 'effector-refactory';

const quantity = createCounter({ initial: 1, min: 1, max: 10 });
```

## Config

| Option    | Type     | Default | Description                                    |
| --------- | -------- | ------- | ---------------------------------------------- |
| `initial` | `number` | `0`     | Initial value (clamped to bounds)              |
| `min`     | `number` | —       | Lower bound, inclusive. Unbounded when omitted |
| `max`     | `number` | —       | Upper bound, inclusive. Unbounded when omitted |
| `step`    | `number` | `1`     | Increment / decrement step                     |

## Returns

| Unit        | Type                    | Description                                            |
| ----------- | ----------------------- | ------------------------------------------------------ |
| `$count`    | `Store<number>`         | Current value                                          |
| `$isMin`    | `Store<boolean>`        | `true` when at `min` (always `false` if `min` omitted) |
| `$isMax`    | `Store<boolean>`        | `true` when at `max` (always `false` if `max` omitted) |
| `increment` | `EventCallable<void>`   | Add `step`, clamped                                    |
| `decrement` | `EventCallable<void>`   | Subtract `step`, clamped                               |
| `set`       | `EventCallable<number>` | Set an explicit value, clamped                         |
| `reset`     | `EventCallable<void>`   | Back to `initial`                                      |

## `@@unitShape`

`useUnit(quantity)` yields:

```ts
{
  count: number;
  isMin: boolean;
  isMax: boolean;
  onIncrement: () => void;
  onDecrement: () => void;
  onSet: (value: number) => void;
  onReset: () => void;
}
```

## Example

```tsx
import { useUnit } from 'effector-react';
import { quantity } from './model';

function QuantityPicker() {
  const { count, isMin, isMax, onIncrement, onDecrement } = useUnit(quantity);

  return (
    <div>
      <button onClick={onDecrement} disabled={isMin}>
        −
      </button>
      <span>{count}</span>
      <button onClick={onIncrement} disabled={isMax}>
        +
      </button>
    </div>
  );
}
```
