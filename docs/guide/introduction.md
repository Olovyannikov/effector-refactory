# Introduction

`effector-refactory` is a collection of **reusable [Effector](https://effector.dev) factories** — the small, headless state patterns you end up rewriting in every app: a disclosure (open/close) state, a bounded counter, a DOM ref in a store, and more.

Think [reactuse.org](https://reactuse.org/), but framework-agnostic and made of plain effector units. No UI, no hooks lock-in — just stores and events you wire with `sample`.

## Why

Every project grows its own `createDisclosure` and copies it between features. This package is that shared drawer, done once and done properly:

- **Headless** — pure effector units, usable from React, Vue, Solid, or no framework at all.
- **Zero ceremony** — factories are plain functions: `createDisclosure()`. No `invoke()` to call by hand.
- **`@@unitShape`** — every factory plugs straight into `useUnit(instance)`.
- **SSR-safe** — stable, unique `sid`s across `fork()` and hydration, via the effector compiler plugin.
- **One peer dependency** — `effector`. Nothing else at runtime.

## Scope

The library deliberately stays in the "headless state patterns" niche and does **not** duplicate the ecosystem:

| Need                                            | Use                                                                                                          |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| operators (debounce, interval, condition)       | [patronum](https://patronum.effector.dev)                                                                    |
| browser APIs (network, visibility, media query) | [@withease/web-api](https://withease.effector.dev/web-api/)                                                  |
| persistence                                     | [effector-storage](https://github.com/yumauri/effector-storage)                                              |
| data fetching                                   | [effector-refetch](https://github.com/Olovyannikov/effector-refetch) / [farfetched](https://ff.effector.dev) |

Ready? Head to [Getting started](./getting-started).
