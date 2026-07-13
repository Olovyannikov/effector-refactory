import { combine, createEvent, createStore, sample, type EventCallable, type Store } from 'effector';

export interface PaginationConfig {
  /** Initial page, 1-based. @default 1 */
  page?: number;
  /** Items per page. @default 20 */
  pageSize?: number;
  /** Total item count, when known upfront. `null` = unknown. @default null */
  total?: number;
}

export interface Pagination {
  /** Current page, 1-based, clamped to `[1, $totalPages]`. */
  $page: Store<number>;
  $pageSize: Store<number>;
  /** Total item count; `null` while unknown. */
  $total: Store<number | null>;
  /** Derived page count; `null` while `$total` is unknown. */
  $totalPages: Store<number | null>;
  /** `true` when `$total` is unknown or the last page is not reached. */
  $canNext: Store<boolean>;
  $canPrev: Store<boolean>;
  next: EventCallable<void>;
  prev: EventCallable<void>;
  setPage: EventCallable<number>;
  setPageSize: EventCallable<number>;
  setTotal: EventCallable<number>;
  reset: EventCallable<void>;
  '@@unitShape': () => {
    page: Store<number>;
    pageSize: Store<number>;
    total: Store<number | null>;
    totalPages: Store<number | null>;
    canNext: Store<boolean>;
    canPrev: Store<boolean>;
    onNext: EventCallable<void>;
    onPrev: EventCallable<void>;
    onSetPage: EventCallable<number>;
    onSetPageSize: EventCallable<number>;
    onSetTotal: EventCallable<number>;
    onReset: EventCallable<void>;
  };
}

/**
 * Page navigation state: lists, tables, search results.
 * The page is clamped to `[1, $totalPages]`; while the total is unknown
 * (`null`) forward navigation stays enabled.
 *
 * ```ts
 * const search = createPagination({ pageSize: 10 });
 * sample({ clock: resultsLoaded, fn: (r) => r.total, target: search.setTotal });
 * ```
 */
export function createPagination({ page = 1, pageSize = 20, total }: PaginationConfig = {}): Pagination {
  const clampPage = (value: number, totalPages: number | null) =>
    totalPages === null ? Math.max(1, value) : Math.min(totalPages, Math.max(1, value));

  const next = createEvent();
  const prev = createEvent();
  const setPage = createEvent<number>();
  const setPageSize = createEvent<number>();
  const setTotal = createEvent<number>();
  const reset = createEvent();

  const $pageSize = createStore(Math.max(1, pageSize));
  const $total = createStore<number | null>(total ?? null);
  const $totalPages = combine($total, $pageSize, (totalItems, size) =>
    totalItems === null ? null : Math.max(1, Math.ceil(totalItems / size)),
  );
  const $page = createStore(Math.max(1, page));

  sample({ clock: setPageSize, fn: (size) => Math.max(1, size), target: $pageSize });
  sample({ clock: setTotal, fn: (totalItems) => Math.max(0, totalItems), target: $total });

  sample({
    clock: next,
    source: { current: $page, totalPages: $totalPages },
    fn: ({ current, totalPages }) => clampPage(current + 1, totalPages),
    target: $page,
  });
  sample({
    clock: prev,
    source: $page,
    fn: (current) => Math.max(1, current - 1),
    target: $page,
  });
  sample({
    clock: setPage,
    source: $totalPages,
    fn: (totalPages, value) => clampPage(value, totalPages),
    target: $page,
  });
  // keep the page valid when the page count shrinks (total/pageSize changed)
  sample({
    clock: $totalPages,
    source: $page,
    fn: (current, totalPages) => clampPage(current, totalPages),
    target: $page,
  });
  sample({ clock: reset, fn: () => Math.max(1, page), target: $page });

  const $canPrev = $page.map((current) => current > 1);
  const $canNext = combine($page, $totalPages, (current, totalPages) =>
    totalPages === null ? true : current < totalPages,
  );

  return {
    $page,
    $pageSize,
    $total,
    $totalPages,
    $canNext,
    $canPrev,
    next,
    prev,
    setPage,
    setPageSize,
    setTotal,
    reset,

    '@@unitShape': () => ({
      page: $page,
      pageSize: $pageSize,
      total: $total,
      totalPages: $totalPages,
      canNext: $canNext,
      canPrev: $canPrev,
      onNext: next,
      onPrev: prev,
      onSetPage: setPage,
      onSetPageSize: setPageSize,
      onSetTotal: setTotal,
      onReset: reset,
    }),
  };
}
