import { createEvent, createStore, sample, type EventCallable, type Store } from 'effector';

export interface RefStore<T> {
  /** Current element, `null` until mounted / after unmount. */
  $ref: Store<T | null>;
  /** Pass as a React callback ref: `<div ref={useUnit(setRef)} />`. */
  setRef: EventCallable<T | null>;
  '@@unitShape': () => {
    ref: Store<T | null>;
    onSetRef: EventCallable<T | null>;
  };
}

/**
 * Store holding a DOM element (or any mutable ref target) so effector code
 * can react to mount/unmount and reach the node from samples and effects.
 *
 * The store is excluded from serialization: DOM nodes must never leak
 * into SSR state.
 *
 * ```ts
 * const anchor = createRefStore<HTMLButtonElement>();
 * sample({ clock: scrollRequested, source: anchor.$ref, filter: Boolean, target: scrollToFx });
 * ```
 */
export function createRefStore<T = Element>(): RefStore<T> {
  const setRef = createEvent<T | null>();
  const $ref = createStore<T | null>(null, { serialize: 'ignore' });

  sample({ clock: setRef, target: $ref });

  return {
    $ref,
    setRef,

    '@@unitShape': () => ({
      ref: $ref,
      onSetRef: setRef,
    }),
  };
}
