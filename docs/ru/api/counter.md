# createCounter

Ограниченный счётчик: выбор количества, карусели, счётчик ретраев. Значения зажимаются в `[min, max]`; `$isMin` / `$isMax` управляют состоянием disabled.

```ts twoslash
import { createCounter } from 'effector-refactory';

const quantity = createCounter({ initial: 1, min: 1, max: 10 });
```

## Конфиг

| Опция     | Тип      | По умолчанию | Описание                                                      |
| --------- | -------- | ------------ | ------------------------------------------------------------- |
| `initial` | `number` | `0`          | Начальное значение (зажимается в границы)                     |
| `min`     | `number` | —            | Нижняя граница, включительно. Без неё — не ограничено снизу   |
| `max`     | `number` | —            | Верхняя граница, включительно. Без неё — не ограничено сверху |
| `step`    | `number` | `1`          | Шаг инкремента / декремента                                   |

## Возвращает

| Юнит        | Тип                     | Описание                                                            |
| ----------- | ----------------------- | ------------------------------------------------------------------- |
| `$count`    | `Store<number>`         | Текущее значение                                                    |
| `$isMin`    | `Store<boolean>`        | `true`, когда достигнут `min` (всегда `false`, если `min` не задан) |
| `$isMax`    | `Store<boolean>`        | `true`, когда достигнут `max` (всегда `false`, если `max` не задан) |
| `increment` | `EventCallable<void>`   | Прибавить `step`, с зажимом                                         |
| `decrement` | `EventCallable<void>`   | Отнять `step`, с зажимом                                            |
| `set`       | `EventCallable<number>` | Задать явное значение, с зажимом                                    |
| `reset`     | `EventCallable<void>`   | Вернуть к `initial`                                                 |

## `@@unitShape`

`useUnit(quantity)` отдаёт:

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

## Пример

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
