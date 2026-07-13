# createRefStore

Стор, хранящий DOM-элемент (или любой мутабельный ref-таргет), чтобы effector-код мог реагировать на mount / unmount и доставать ноду из `sample` и эффектов.

Стор создаётся с `serialize: 'ignore'` — DOM-ноды не должны утекать в SSR-состояние.

```ts twoslash
import { createRefStore } from 'effector-refactory';

const anchor = createRefStore<HTMLButtonElement>();
```

## Параметр типа

| Параметр | По умолчанию | Описание                             |
| -------- | ------------ | ------------------------------------ |
| `T`      | `Element`    | Тип хранимого элемента / ref-таргета |

## Возвращает

| Юнит     | Тип                        | Описание                                         |
| -------- | -------------------------- | ------------------------------------------------ |
| `$ref`   | `Store<T \| null>`         | Текущий элемент, `null` до mount / после unmount |
| `setRef` | `EventCallable<T \| null>` | Задать (или сбросить) элемент                    |

## `@@unitShape`

`useUnit(anchor)` отдаёт:

```ts
{
  ref: T | null;
  onSetRef: (el: T | null) => void;
}
```

## Пример

Передайте `onSetRef` напрямую как React callback ref, а затем доставайте ноду из effector:

```tsx
import { useUnit } from 'effector-react';
import { anchor } from './model';

function AnchorButton() {
  const { onSetRef } = useUnit(anchor);
  return <button ref={onSetRef}>Меню</button>;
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
