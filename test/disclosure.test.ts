import { allSettled, fork } from 'effector';
import { describe, expect, it } from 'vitest';
import { createDisclosure } from '../src';

describe('createDisclosure', () => {
  it('starts closed by default', () => {
    const disclosure = createDisclosure();
    const scope = fork();

    expect(scope.getState(disclosure.$open)).toBe(false);
  });

  it('respects initial open state', () => {
    const disclosure = createDisclosure({ open: true });
    const scope = fork();

    expect(scope.getState(disclosure.$open)).toBe(true);
  });

  it('opens, closes, toggles and sets', async () => {
    const disclosure = createDisclosure();
    const scope = fork();

    await allSettled(disclosure.opened, { scope });
    expect(scope.getState(disclosure.$open)).toBe(true);

    await allSettled(disclosure.closed, { scope });
    expect(scope.getState(disclosure.$open)).toBe(false);

    await allSettled(disclosure.toggle, { scope });
    expect(scope.getState(disclosure.$open)).toBe(true);

    await allSettled(disclosure.set, { scope, params: false });
    expect(scope.getState(disclosure.$open)).toBe(false);
  });

  it('exposes @@unitShape', () => {
    const disclosure = createDisclosure();
    const shape = disclosure['@@unitShape']();

    expect(shape.isOpened).toBe(disclosure.$open);
    expect(shape.onOpen).toBe(disclosure.opened);
    expect(shape.onClose).toBe(disclosure.closed);
    expect(shape.onToggle).toBe(disclosure.toggle);
    expect(shape.onSet).toBe(disclosure.set);
  });
});
