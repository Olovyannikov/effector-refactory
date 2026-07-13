import { allSettled, createEvent, createStore, fork, sample } from 'effector';
import { describe, expect, it } from 'vitest';
import { createHistory } from '../src';

function setup(limit?: number) {
  const setText = createEvent<string>();
  const $text = createStore('one');
  sample({ clock: setText, target: $text });
  const history = createHistory({ source: $text, limit });
  return { setText, $text, history };
}

describe('createHistory', () => {
  it('starts with empty stacks', () => {
    const { history } = setup();
    const scope = fork();

    expect(scope.getState(history.$canUndo)).toBe(false);
    expect(scope.getState(history.$canRedo)).toBe(false);
  });

  it('undoes and redoes external updates', async () => {
    const { setText, $text, history } = setup();
    const scope = fork();

    await allSettled(setText, { scope, params: 'two' });
    await allSettled(setText, { scope, params: 'three' });
    expect(scope.getState(history.$canUndo)).toBe(true);

    await allSettled(history.undo, { scope });
    expect(scope.getState($text)).toBe('two');
    expect(scope.getState(history.$canRedo)).toBe(true);

    await allSettled(history.undo, { scope });
    expect(scope.getState($text)).toBe('one');
    expect(scope.getState(history.$canUndo)).toBe(false);

    await allSettled(history.redo, { scope });
    expect(scope.getState($text)).toBe('two');

    await allSettled(history.redo, { scope });
    expect(scope.getState($text)).toBe('three');
    expect(scope.getState(history.$canRedo)).toBe(false);
  });

  it('does not pollute history with its own undo/redo writes', async () => {
    const { setText, $text, history } = setup();
    const scope = fork();

    await allSettled(setText, { scope, params: 'two' });
    await allSettled(history.undo, { scope });
    await allSettled(history.redo, { scope });

    // one real change -> exactly one undo step, no echo entries
    await allSettled(history.undo, { scope });
    expect(scope.getState($text)).toBe('one');
    expect(scope.getState(history.$canUndo)).toBe(false);
  });

  it('clears the redo stack on a new external update', async () => {
    const { setText, history } = setup();
    const scope = fork();

    await allSettled(setText, { scope, params: 'two' });
    await allSettled(history.undo, { scope });
    expect(scope.getState(history.$canRedo)).toBe(true);

    await allSettled(setText, { scope, params: 'fork' });
    expect(scope.getState(history.$canRedo)).toBe(false);
  });

  it('respects the depth limit', async () => {
    const { setText, $text, history } = setup(2);
    const scope = fork();

    for (const value of ['two', 'three', 'four']) {
      await allSettled(setText, { scope, params: value });
    }

    await allSettled(history.undo, { scope });
    await allSettled(history.undo, { scope });
    expect(scope.getState($text)).toBe('two');
    // 'one' was dropped by the limit
    expect(scope.getState(history.$canUndo)).toBe(false);
  });

  it('clear drops both stacks and keeps the value', async () => {
    const { setText, $text, history } = setup();
    const scope = fork();

    await allSettled(setText, { scope, params: 'two' });
    await allSettled(history.clear, { scope });

    expect(scope.getState($text)).toBe('two');
    expect(scope.getState(history.$canUndo)).toBe(false);
    expect(scope.getState(history.$canRedo)).toBe(false);
  });

  it('exposes @@unitShape', () => {
    const { history } = setup();
    const shape = history['@@unitShape']();

    expect(shape.canUndo).toBe(history.$canUndo);
    expect(shape.onUndo).toBe(history.undo);
    expect(shape.onRedo).toBe(history.redo);
    expect(shape.onClear).toBe(history.clear);
  });
});
