import { allSettled, fork } from 'effector';
import { describe, expect, it } from 'vitest';
import { createStepper } from '../src';

describe('createStepper', () => {
  it('starts at step 0', () => {
    const stepper = createStepper({ count: 3 });
    const scope = fork();

    expect(scope.getState(stepper.$step)).toBe(0);
    expect(scope.getState(stepper.$isFirst)).toBe(true);
    expect(scope.getState(stepper.$isLast)).toBe(false);
  });

  it('navigates with clamping at both ends', async () => {
    const stepper = createStepper({ count: 3 });
    const scope = fork();

    await allSettled(stepper.back, { scope });
    expect(scope.getState(stepper.$step)).toBe(0);

    await allSettled(stepper.next, { scope });
    await allSettled(stepper.next, { scope });
    expect(scope.getState(stepper.$step)).toBe(2);
    expect(scope.getState(stepper.$isLast)).toBe(true);

    await allSettled(stepper.next, { scope });
    expect(scope.getState(stepper.$step)).toBe(2);
  });

  it('jumps via goTo with clamping', async () => {
    const stepper = createStepper({ count: 5 });
    const scope = fork();

    await allSettled(stepper.goTo, { scope, params: 3 });
    expect(scope.getState(stepper.$step)).toBe(3);

    await allSettled(stepper.goTo, { scope, params: 42 });
    expect(scope.getState(stepper.$step)).toBe(4);
  });

  it('reports progress and resets to initial', async () => {
    const stepper = createStepper({ count: 4, initial: 1 });
    const scope = fork();

    expect(scope.getState(stepper.$progress)).toBe(0.5);

    await allSettled(stepper.next, { scope });
    expect(scope.getState(stepper.$progress)).toBe(0.75);

    await allSettled(stepper.reset, { scope });
    expect(scope.getState(stepper.$step)).toBe(1);
  });

  it('exposes @@unitShape', () => {
    const stepper = createStepper({ count: 2 });
    const shape = stepper['@@unitShape']();

    expect(shape.step).toBe(stepper.$step);
    expect(shape.progress).toBe(stepper.$progress);
    expect(shape.onNext).toBe(stepper.next);
    expect(shape.onGoTo).toBe(stepper.goTo);
  });
});
