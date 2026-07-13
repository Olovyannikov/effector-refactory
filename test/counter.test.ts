import { allSettled, fork } from 'effector';
import { describe, expect, it } from 'vitest';
import { createCounter } from '../src';

describe('createCounter', () => {
  it('starts at 0 by default', () => {
    const counter = createCounter();
    const scope = fork();

    expect(scope.getState(counter.$count)).toBe(0);
  });

  it('increments and decrements by step', async () => {
    const counter = createCounter({ step: 5 });
    const scope = fork();

    await allSettled(counter.increment, { scope });
    expect(scope.getState(counter.$count)).toBe(5);

    await allSettled(counter.decrement, { scope });
    await allSettled(counter.decrement, { scope });
    expect(scope.getState(counter.$count)).toBe(-5);
  });

  it('clamps to bounds and reports $isMin/$isMax', async () => {
    const counter = createCounter({ initial: 1, min: 1, max: 3 });
    const scope = fork();

    expect(scope.getState(counter.$isMin)).toBe(true);

    await allSettled(counter.decrement, { scope });
    expect(scope.getState(counter.$count)).toBe(1);

    await allSettled(counter.set, { scope, params: 99 });
    expect(scope.getState(counter.$count)).toBe(3);
    expect(scope.getState(counter.$isMax)).toBe(true);
    expect(scope.getState(counter.$isMin)).toBe(false);
  });

  it('clamps initial value and resets to it', async () => {
    const counter = createCounter({ initial: 100, max: 10 });
    const scope = fork();

    expect(scope.getState(counter.$count)).toBe(10);

    await allSettled(counter.decrement, { scope });
    await allSettled(counter.reset, { scope });
    expect(scope.getState(counter.$count)).toBe(10);
  });

  it('exposes @@unitShape', () => {
    const counter = createCounter();
    const shape = counter['@@unitShape']();

    expect(shape.count).toBe(counter.$count);
    expect(shape.onIncrement).toBe(counter.increment);
    expect(shape.onReset).toBe(counter.reset);
  });
});
