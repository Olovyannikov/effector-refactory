# Roadmap

## Factories

### Shipped

- [x] `createDisclosure` — boolean open/close state
- [x] `createCounter` — bounded counter
- [x] `createRefStore` — DOM element in a store
- [x] `createPagination` — page cursor with clamping and late-known total
- [x] `createStepper` — wizard steps with progress
- [x] `createHistory` — undo/redo over any store

### Collections

- [ ] `createSetStore` — add/remove/toggle/clear over a `Set`
- [ ] `createListStore` — append/prepend/removeAt/move
- [ ] `createSelection` — single/multi selection: `$selected`, `select`, `deselect`, `toggle`

### UI patterns

- [ ] `createMultiDisclosure` — a keyed group of disclosures (accordion, sidebar sections)
- [ ] `createField` — `$value`, `$error`, `$touched`, `change`, `blur`, `validate`

### Timing (on top of patronum)

- [ ] `createCountdown` — `start`, `stop`, `$remaining`, `done`
- [ ] `createCooldown` — "no more often than once per N ms" ("resend in 30 s" buttons)

## Infrastructure

- [x] VitePress docs (en + ru)
- [x] docs deploy (gh-pages)
- [x] CI (typecheck + format:check + tests + build)
- [ ] PR docs previews
- [ ] changesets + automated releases
- [ ] size-limit
- [ ] eslint + eslint-plugin-effector
- [ ] lefthook + commitlint
