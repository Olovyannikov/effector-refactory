import { createApi, createStore, type EventCallable, type Store } from 'effector';

export interface CounterConfig {
  /** Initial value. @default 0 */
  initial?: number;
  /** Lower bound (inclusive). Unbounded when omitted. */
  min?: number;
  /** Upper bound (inclusive). Unbounded when omitted. */
  max?: number;
  /** Increment/decrement step. @default 1 */
  step?: number;
}

export interface Counter {
  $count: Store<number>;
  $isMin: Store<boolean>;
  $isMax: Store<boolean>;
  increment: EventCallable<void>;
  decrement: EventCallable<void>;
  set: EventCallable<number>;
  reset: EventCallable<void>;
  '@@unitShape': () => {
    count: Store<number>;
    isMin: Store<boolean>;
    isMax: Store<boolean>;
    onIncrement: EventCallable<void>;
    onDecrement: EventCallable<void>;
    onSet: EventCallable<number>;
    onReset: EventCallable<void>;
  };
}

/**
 * Bounded counter: quantity pickers, carousels, retry attempts.
 * Values are clamped to `[min, max]`; `$isMin`/`$isMax` drive disabled states.
 *
 * ```ts
 * const quantity = createCounter({ initial: 1, min: 1, max: 10 });
 * ```
 */
export function createCounter({ initial = 0, min, max, step = 1 }: CounterConfig = {}): Counter {
  const clamp = (value: number) =>
    Math.min(max ?? Number.POSITIVE_INFINITY, Math.max(min ?? Number.NEGATIVE_INFINITY, value));

  const $count = createStore(clamp(initial));

  const { increment, decrement, set, reset } = createApi($count, {
    increment: (count) => clamp(count + step),
    decrement: (count) => clamp(count - step),
    set: (_count, next: number) => clamp(next),
    reset: () => clamp(initial),
  });

  const $isMin = $count.map((count) => min !== undefined && count <= min);
  const $isMax = $count.map((count) => max !== undefined && count >= max);

  return {
    $count,
    $isMin,
    $isMax,
    increment,
    decrement,
    set,
    reset,

    '@@unitShape': () => ({
      count: $count,
      isMin: $isMin,
      isMax: $isMax,
      onIncrement: increment,
      onDecrement: decrement,
      onSet: set,
      onReset: reset,
    }),
  };
}
