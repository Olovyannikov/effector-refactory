import { allSettled, fork } from 'effector';
import { describe, expect, it } from 'vitest';
import { createRefStore } from '../src';

describe('createRefStore', () => {
  it('starts with null', () => {
    const ref = createRefStore();
    const scope = fork();

    expect(scope.getState(ref.$ref)).toBe(null);
  });

  it('stores the element and resets to null on unmount', async () => {
    const ref = createRefStore();
    const scope = fork();
    const element = { tagName: 'DIV' } as unknown as Element;

    await allSettled(ref.setRef, { scope, params: element });
    expect(scope.getState(ref.$ref)).toBe(element);

    await allSettled(ref.setRef, { scope, params: null });
    expect(scope.getState(ref.$ref)).toBe(null);
  });

  it('exposes @@unitShape', () => {
    const ref = createRefStore();
    const shape = ref['@@unitShape']();

    expect(shape.ref).toBe(ref.$ref);
    expect(shape.onSetRef).toBe(ref.setRef);
  });
});
