# Введение

`effector-refactory` — набор **переиспользуемых фабрик [Effector](https://effector.dev)**: тех самых небольших headless-паттернов состояния, которые приходится переписывать в каждом проекте — disclosure (открыто/закрыто), ограниченный счётчик, DOM-реф в сторе и не только.

По духу — как [reactuse.org](https://reactuse.org/), но не привязано к фреймворку и сделано из обычных effector-юнитов. Никакого UI, никакой завязки на хуки — только сторы и события, которые вы связываете через `sample`.

## Зачем

В каждом проекте заводят свой `createDisclosure` и копируют его между фичами. Этот пакет — тот самый общий ящик, сделанный один раз и по-человечески:

- **Headless** — чистые effector-юниты, годятся для React, Vue, Solid или вовсе без фреймворка.
- **Никакой церемонии** — фабрики это обычные функции: `createDisclosure()`. `invoke()` руками звать не нужно.
- **`@@unitShape`** — каждая фабрика напрямую подключается к `useUnit(instance)`.
- **SSR-safe** — стабильные уникальные `sid` при `fork()` и гидрации, через compiler-плагин effector.
- **Одна peer-зависимость** — `effector`. Больше ничего в рантайме.

## Границы

Библиотека сознательно остаётся в нише «headless-паттерны состояния» и **не** дублирует экосистему:

| Задача                                        | Инструмент                                                                                                   |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| операторы (debounce, interval, condition)     | [patronum](https://patronum.effector.dev)                                                                    |
| браузерные API (сеть, видимость, media query) | [@withease/web-api](https://withease.effector.dev/web-api/)                                                  |
| персистентность                               | [effector-storage](https://github.com/yumauri/effector-storage)                                              |
| загрузка данных                               | [effector-refetch](https://github.com/Olovyannikov/effector-refetch) / [farfetched](https://ff.effector.dev) |

Готовы? Переходите к [Быстрому старту](./getting-started).
