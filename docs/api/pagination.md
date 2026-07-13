# createPagination

Page navigation state: lists, tables, search results. The page is 1-based and clamped to `[1, $totalPages]`; while the total is unknown (`null`) forward navigation stays enabled.

```ts twoslash
import { createPagination } from 'effector-refactory';

const search = createPagination({ pageSize: 10 });
```

## Config

| Option     | Type     | Default | Description                          |
| ---------- | -------- | ------- | ------------------------------------ |
| `page`     | `number` | `1`     | Initial page, 1-based                |
| `pageSize` | `number` | `20`    | Items per page                       |
| `total`    | `number` | —       | Total item count, when known upfront |

## Returns

| Unit          | Type                    | Description                                              |
| ------------- | ----------------------- | -------------------------------------------------------- |
| `$page`       | `Store<number>`         | Current page, clamped to `[1, $totalPages]`              |
| `$pageSize`   | `Store<number>`         | Items per page                                           |
| `$total`      | `Store<number \| null>` | Total item count; `null` while unknown                   |
| `$totalPages` | `Store<number \| null>` | Derived page count; `null` while `$total` is unknown     |
| `$canNext`    | `Store<boolean>`        | `true` when total is unknown or last page is not reached |
| `$canPrev`    | `Store<boolean>`        | `true` when not on the first page                        |
| `next`        | `EventCallable<void>`   | Go one page forward, clamped                             |
| `prev`        | `EventCallable<void>`   | Go one page back, clamped                                |
| `setPage`     | `EventCallable<number>` | Jump to an explicit page, clamped                        |
| `setPageSize` | `EventCallable<number>` | Change page size; the page is re-clamped                 |
| `setTotal`    | `EventCallable<number>` | Report the total once the server responds                |
| `reset`       | `EventCallable<void>`   | Back to the initial page                                 |

When `$totalPages` shrinks (total or page size changed) the current page is re-clamped automatically.

## Example

```ts twoslash
import { createEvent, sample } from 'effector';
import { createPagination } from 'effector-refactory';

const resultsLoaded = createEvent<{ items: string[]; total: number }>();
const search = createPagination({ pageSize: 10 });

// report the total once the server responds
sample({ clock: resultsLoaded, fn: (r) => r.total, target: search.setTotal });
```
