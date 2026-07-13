# createHistory

Undo/redo over any writable store. Every external update pushes the previous value onto the undo stack and clears the redo stack; `undo` / `redo` write back into the source without polluting the history.

```ts twoslash
import { createStore } from 'effector';
import { createHistory } from 'effector-refactory';

const $text = createStore('');
const history = createHistory({ source: $text, limit: 50 });
```

## Config

| Option   | Type               | Default | Description                               |
| -------- | ------------------ | ------- | ----------------------------------------- |
| `source` | `StoreWritable<T>` | —       | Store to track and restore (required)     |
| `limit`  | `number`           | `100`   | Max undo depth; older entries are dropped |

## Returns

| Unit       | Type                  | Description                                    |
| ---------- | --------------------- | ---------------------------------------------- |
| `$canUndo` | `Store<boolean>`      | `true` when the undo stack is not empty        |
| `$canRedo` | `Store<boolean>`      | `true` when the redo stack is not empty        |
| `undo`     | `EventCallable<void>` | Restore the previous value                     |
| `redo`     | `EventCallable<void>` | Re-apply the undone value                      |
| `clear`    | `EventCallable<void>` | Drop both stacks; the source value stays as is |

The history stacks are excluded from serialization (`serialize: 'ignore'`) — they never leak into SSR state.

::: tip Value identity
Own undo/redo writes are told apart from external updates by `Object.is` on the store value. Update the source immutably (a new reference per change) — standard effector practice — and the history stays accurate.
:::

## Example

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
