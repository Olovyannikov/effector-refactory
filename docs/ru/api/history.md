# createHistory

Undo/redo поверх любого записываемого стора. Каждое внешнее обновление кладёт предыдущее значение в стек отмены и очищает стек повтора; `undo` / `redo` пишут обратно в source, не засоряя историю.

```ts twoslash
import { createStore } from 'effector';
import { createHistory } from 'effector-refactory';

const $text = createStore('');
const history = createHistory({ source: $text, limit: 50 });
```

## Конфиг

| Опция    | Тип                | По умолчанию | Описание                                          |
| -------- | ------------------ | ------------ | ------------------------------------------------- |
| `source` | `StoreWritable<T>` | —            | Отслеживаемый стор (обязательный)                 |
| `limit`  | `number`           | `100`        | Максимальная глубина отмены; старое отбрасывается |

## Возвращает

| Юнит       | Тип                   | Описание                                        |
| ---------- | --------------------- | ----------------------------------------------- |
| `$canUndo` | `Store<boolean>`      | `true`, когда стек отмены не пуст               |
| `$canRedo` | `Store<boolean>`      | `true`, когда стек повтора не пуст              |
| `undo`     | `EventCallable<void>` | Восстановить предыдущее значение                |
| `redo`     | `EventCallable<void>` | Вернуть отменённое значение                     |
| `clear`    | `EventCallable<void>` | Сбросить оба стека; значение source не меняется |

Стеки истории исключены из сериализации (`serialize: 'ignore'`) — они не утекают в SSR-состояние.

::: tip Идентичность значений
Собственные записи undo/redo отличаются от внешних обновлений через `Object.is` по значению стора. Обновляйте source иммутабельно (новая ссылка на каждое изменение) — стандартная практика effector — и история останется точной.
:::

## Пример

```ts twoslash
import { createEvent, createStore, sample } from 'effector';
import { createHistory } from 'effector-refactory';

const changed = createEvent<string>();
const ctrlZPressed = createEvent();

const $draft = createStore('');
sample({ clock: changed, target: $draft });

const history = createHistory({ source: $draft });
sample({ clock: ctrlZPressed, target: history.undo });
```
