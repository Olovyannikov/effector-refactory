# SSR и скоупы

## Почему фабрики и почему без `invoke()`

Effector сериализует состояние скоупа по `sid` каждого юнита — стабильному идентификатору, который compiler-плагин проставляет по **позиции юнита в исходнике**. Фабрика создаёт свои юниты в одном месте кода, поэтому без помощи все инстансы получили бы один `sid`, и два вызова `createDisclosure()` схлопнулись бы при `fork()` / гидрации.

Решение — заставить плагин относиться к вызовам фабрики как к фабрикам: тогда он проставляет **уникальный префикс на каждый call site**. Ровно это делает `invoke()` из `@withease/factories` — и ровно это делает список `factories` в плагине, только автоматически, без написания `invoke()`.

`effector-refactory` идёт вторым путём (тем же, что patronum и farfetched): зарегистрируйте пакет один раз — и каждый call site `createDisclosure()` / `createCounter()` в вашем коде получит уникальные sid.

::: code-group

```json [SWC (@effector/swc-plugin)]
{ "factories": ["effector-refactory"] }
```

```json [Babel (effector/babel-plugin)]
["effector/babel-plugin", { "factories": ["effector-refactory"] }]
```

:::

::: warning Не прячьте `invoke()` в обёртку
Напрашивающийся шорткат — `export const createDisclosure = (cfg) => invoke(factory, cfg)` — **ломает** механизм. Уникальность sid завязана на _call site самого `invoke`_; спрятанный внутрь библиотеки, он превращается в единственный call site, поэтому все инстансы во всём приложении делят один sid, и гидрация ломается. Оставляйте фабрику обычной экспортируемой функцией и доверяйте связывание списку `factories`.
:::

## Тестирование через `fork`

Поскольку sid уникальны, каждый инстанс форкается независимо:

```ts twoslash
import { fork, allSettled } from 'effector';
import { createCounter } from 'effector-refactory';

const counter = createCounter({ initial: 0, max: 3 });

const scope = fork();
await allSettled(counter.increment, { scope });

scope.getState(counter.$count); // 1 — изолировано в этом скоупе
```

Глобальное состояние не протекает между тестами и между запросами на сервере.
