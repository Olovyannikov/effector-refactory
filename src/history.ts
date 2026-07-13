import {
  createEvent,
  createStore,
  sample,
  type EventCallable,
  type Store,
  type StoreWritable,
} from 'effector';

export interface HistoryConfig<T> {
  /** Store to track and restore. */
  source: StoreWritable<T>;
  /** Max undo depth; older entries are dropped. @default 100 */
  limit?: number;
}

export interface History {
  $canUndo: Store<boolean>;
  $canRedo: Store<boolean>;
  undo: EventCallable<void>;
  redo: EventCallable<void>;
  /** Drop both stacks; the source value stays as is. */
  clear: EventCallable<void>;
  '@@unitShape': () => {
    canUndo: Store<boolean>;
    canRedo: Store<boolean>;
    onUndo: EventCallable<void>;
    onRedo: EventCallable<void>;
    onClear: EventCallable<void>;
  };
}

interface Stacks<T> {
  past: T[];
  future: T[];
}

/**
 * Undo/redo over any writable store. Every external update pushes the
 * previous value onto the undo stack and clears the redo stack; `undo`/`redo`
 * write back into the source without polluting the history.
 *
 * Own writes are told apart from external ones via a shadow store: it is
 * updated *before* the source on undo/redo, so by the time `source.updates`
 * fires the values already match and the tracking sample filters the echo out.
 *
 * ```ts
 * const history = createHistory({ source: $text, limit: 50 });
 * sample({ clock: ctrlZPressed, target: history.undo });
 * ```
 */
export function createHistory<T>({ source, limit = 100 }: HistoryConfig<T>): History {
  const undo = createEvent();
  const redo = createEvent();
  const clear = createEvent();

  const $shadow = createStore<T>(source.defaultState, { serialize: 'ignore' });
  const $stacks = createStore<Stacks<T>>({ past: [], future: [] }, { serialize: 'ignore' });

  // external update: the echo of our own undo/redo write is filtered out
  // because $shadow has already been set to the same value
  const tracked = sample({
    clock: source.updates,
    source: $shadow,
    filter: (prev, next) => !Object.is(prev, next),
    fn: (prev, next) => ({ prev, next }),
  });
  sample({
    clock: tracked,
    source: $stacks,
    fn: (stacks, { prev }) => ({
      past: [...stacks.past.slice(-(limit - 1)), prev],
      future: [],
    }),
    target: $stacks,
  });
  sample({ clock: tracked, fn: ({ next }) => next, target: $shadow });

  const undone = sample({
    clock: undo,
    source: { stacks: $stacks, current: $shadow },
    filter: ({ stacks }) => stacks.past.length > 0,
    fn: ({ stacks, current }) => ({
      value: stacks.past[stacks.past.length - 1] as T,
      stacks: { past: stacks.past.slice(0, -1), future: [current, ...stacks.future] },
    }),
  });
  const redone = sample({
    clock: redo,
    source: { stacks: $stacks, current: $shadow },
    filter: ({ stacks }) => stacks.future.length > 0,
    fn: ({ stacks, current }) => ({
      value: stacks.future[0] as T,
      stacks: { past: [...stacks.past, current], future: stacks.future.slice(1) },
    }),
  });

  for (const applied of [undone, redone]) {
    sample({ clock: applied, fn: ({ stacks }) => stacks, target: $stacks });
    // shadow first, source second — the order silences the echo above
    sample({ clock: applied, fn: ({ value }) => value, target: $shadow });
    sample({ clock: applied, fn: ({ value }) => value, target: source });
  }

  sample({ clock: clear, fn: (): Stacks<T> => ({ past: [], future: [] }), target: $stacks });

  const $canUndo = $stacks.map((stacks) => stacks.past.length > 0);
  const $canRedo = $stacks.map((stacks) => stacks.future.length > 0);

  return {
    $canUndo,
    $canRedo,
    undo,
    redo,
    clear,

    '@@unitShape': () => ({
      canUndo: $canUndo,
      canRedo: $canRedo,
      onUndo: undo,
      onRedo: redo,
      onClear: clear,
    }),
  };
}
