import { createApi, createStore, type EventCallable, type Store } from 'effector';

export interface DisclosureConfig {
  /** Initial open state. @default false */
  open?: boolean;
}

export interface Disclosure {
  $open: Store<boolean>;
  opened: EventCallable<void>;
  closed: EventCallable<void>;
  toggle: EventCallable<void>;
  set: EventCallable<boolean>;
  '@@unitShape': () => {
    isOpened: Store<boolean>;
    onOpen: EventCallable<void>;
    onClose: EventCallable<void>;
    onToggle: EventCallable<void>;
    onSet: EventCallable<boolean>;
  };
}

/**
 * Boolean open/close state for any disclosure UI: modal, popover,
 * dropdown, drawer, accordion section.
 *
 * ```ts
 * const modal = createDisclosure();
 * sample({ clock: saved, target: modal.closed });
 * ```
 */
export function createDisclosure({ open = false }: DisclosureConfig = {}): Disclosure {
  const $open = createStore(open);

  const { toggle, opened, closed, set } = createApi($open, {
    toggle: (isOpen) => !isOpen,
    set: (_isOpen, next: boolean) => next,
    opened: () => true,
    closed: () => false,
  });

  return {
    $open,
    opened,
    closed,
    toggle,
    set,

    '@@unitShape': () => ({
      isOpened: $open,
      onOpen: opened,
      onClose: closed,
      onToggle: toggle,
      onSet: set,
    }),
  };
}
