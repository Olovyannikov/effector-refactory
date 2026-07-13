# Быстрый старт

## Установка

```sh
pnpm add effector-refactory effector
```

`effector` — peer-зависимость, скорее всего она у вас уже есть.

## Используем фабрику

Фабрики — обычные функции. Вызывайте их на уровне модуля и связывайте результат через `sample`:

```ts twoslash
import { sample } from 'effector';
import { createDisclosure } from 'effector-refactory';

export const modal = createDisclosure();

// открыть откуда угодно
declare const editRequested: import('effector').Event<void>;
sample({ clock: editRequested, target: modal.opened });
```

## Привязка к компоненту

Каждая фабрика реализует протокол `@@unitShape`, поэтому `useUnit` отдаёт обычный объект со стейтом и хендлерами:

```tsx
import { useUnit } from 'effector-react';
import { modal } from './model';

function EditButton() {
  const { isOpened, onOpen, onClose } = useUnit(modal);

  return (
    <button onClick={isOpened ? onClose : onOpen}>
      {isOpened ? 'Закрыть' : 'Изменить'}
    </button>
  );
}
```

Тот же инстанс работает с `effector-solid` и `effector-vue` — `@@unitShape` не привязан к фреймворку.

## Включаем SSR-safe sid

Для SSR (и стабильных `sid` в целом) добавьте `effector-refactory` в список `factories` compiler-плагина effector — ровно как patronum и farfetched:

::: code-group

```json [SWC (@effector/swc-plugin)]
{ "factories": ["effector-refactory"] }
```

```json [Babel (effector/babel-plugin)]
["effector/babel-plugin", { "factories": ["effector-refactory"] }]
```

:::

Клиентским приложениям настройка не нужна. Почему это важно — в разделе [SSR и скоупы](./ssr).
