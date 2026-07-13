# createPagination

Состояние постраничной навигации: списки, таблицы, результаты поиска. Страница 1-based и зажимается в `[1, $totalPages]`; пока total неизвестен (`null`), навигация вперёд остаётся доступной.

```ts twoslash
import { createPagination } from 'effector-refactory';

const search = createPagination({ pageSize: 10 });
```

## Конфиг

| Опция      | Тип      | По умолчанию | Описание                             |
| ---------- | -------- | ------------ | ------------------------------------ |
| `page`     | `number` | `1`          | Начальная страница, 1-based          |
| `pageSize` | `number` | `20`         | Элементов на страницу                |
| `total`    | `number` | —            | Общее число элементов, если известно |

## Возвращает

| Юнит          | Тип                     | Описание                                                           |
| ------------- | ----------------------- | ------------------------------------------------------------------ |
| `$page`       | `Store<number>`         | Текущая страница, зажата в `[1, $totalPages]`                      |
| `$pageSize`   | `Store<number>`         | Элементов на страницу                                              |
| `$total`      | `Store<number \| null>` | Общее число элементов; `null`, пока неизвестно                     |
| `$totalPages` | `Store<number \| null>` | Число страниц; `null`, пока `$total` неизвестен                    |
| `$canNext`    | `Store<boolean>`        | `true`, если total неизвестен или последняя страница не достигнута |
| `$canPrev`    | `Store<boolean>`        | `true`, если не на первой странице                                 |
| `next`        | `EventCallable<void>`   | Страница вперёд, с зажимом                                         |
| `prev`        | `EventCallable<void>`   | Страница назад, с зажимом                                          |
| `setPage`     | `EventCallable<number>` | Перейти на конкретную страницу, с зажимом                          |
| `setPageSize` | `EventCallable<number>` | Сменить размер страницы; текущая страница перезажимается           |
| `setTotal`    | `EventCallable<number>` | Сообщить total, когда ответил сервер                               |
| `reset`       | `EventCallable<void>`   | Вернуться на начальную страницу                                    |

Когда `$totalPages` уменьшается (изменился total или размер страницы), текущая страница перезажимается автоматически.

## Пример

```ts twoslash
import { createEvent, sample } from 'effector';
import { createPagination } from 'effector-refactory';

const resultsLoaded = createEvent<{ items: string[]; total: number }>();
const search = createPagination({ pageSize: 10 });

// сообщаем total, когда ответил сервер
sample({ clock: resultsLoaded, fn: (r) => r.total, target: search.setTotal });
```
