# createStepper

Шаги визарда / онбординга: 0-based курсор по фиксированному числу шагов с зажатой навигацией и долей прохождения для прогресс-баров.

```ts twoslash
import { createStepper } from 'effector-refactory';

const onboarding = createStepper({ count: 4 });
```

## Конфиг

| Опция     | Тип      | По умолчанию | Описание                              |
| --------- | -------- | ------------ | ------------------------------------- |
| `count`   | `number` | —            | Всего шагов, минимум 1 (обязательный) |
| `initial` | `number` | `0`          | Начальный шаг, 0-based                |

## Возвращает

| Юнит        | Тип                     | Описание                                          |
| ----------- | ----------------------- | ------------------------------------------------- |
| `$step`     | `Store<number>`         | Текущий шаг, 0-based, зажат в `[0, count - 1]`    |
| `$isFirst`  | `Store<boolean>`        | `true` на первом шаге                             |
| `$isLast`   | `Store<boolean>`        | `true` на последнем шаге                          |
| `$progress` | `Store<number>`         | Доля прохождения в `(0, 1]`: `(step + 1) / count` |
| `next`      | `EventCallable<void>`   | Шаг вперёд, с зажимом                             |
| `back`      | `EventCallable<void>`   | Шаг назад, с зажимом                              |
| `goTo`      | `EventCallable<number>` | Перейти на конкретный шаг, с зажимом              |
| `reset`     | `EventCallable<void>`   | Вернуться на начальный шаг                        |

## Пример

```ts twoslash
import { createEvent, sample } from 'effector';
import { createStepper } from 'effector-refactory';

const formSubmitted = createEvent();
const onboarding = createStepper({ count: 4 });

sample({ clock: formSubmitted, target: onboarding.next });
```
