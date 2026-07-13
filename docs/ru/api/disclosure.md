# createDisclosure

Булево состояние открыто/закрыто для любого disclosure-UI: модалка, попап, дропдаун, шторка, секция аккордеона.

```ts twoslash
import { createDisclosure } from 'effector-refactory';

const modal = createDisclosure({ open: false });
```

## Конфиг

| Опция  | Тип       | По умолчанию | Описание            |
| ------ | --------- | ------------ | ------------------- |
| `open` | `boolean` | `false`      | Начальное состояние |

## Возвращает

| Юнит     | Тип                      | Описание              |
| -------- | ------------------------ | --------------------- |
| `$open`  | `Store<boolean>`         | Текущее состояние     |
| `opened` | `EventCallable<void>`    | Принудительно открыть |
| `closed` | `EventCallable<void>`    | Принудительно закрыть |
| `toggle` | `EventCallable<void>`    | Переключить           |
| `set`    | `EventCallable<boolean>` | Задать явное значение |

## `@@unitShape`

`useUnit(modal)` отдаёт:

```ts
{
  isOpened: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
  onSet: (value: boolean) => void;
}
```

## Пример

```ts twoslash
import { createEvent, sample } from 'effector';
import { createDisclosure } from 'effector-refactory';

const formSaved = createEvent();
const filters = createDisclosure();

// закрыть шторку после сохранения формы
sample({ clock: formSaved, target: filters.closed });
```
