# createDisclosure

Boolean open/close state for any disclosure UI: modal, popover, dropdown, drawer, accordion section.

```ts twoslash
import { createDisclosure } from 'effector-refactory';

const modal = createDisclosure({ open: false });
```

## Config

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Initial open state |

## Returns

| Unit | Type | Description |
| --- | --- | --- |
| `$open` | `Store<boolean>` | Current open state |
| `opened` | `EventCallable<void>` | Force open |
| `closed` | `EventCallable<void>` | Force close |
| `toggle` | `EventCallable<void>` | Flip the current state |
| `set` | `EventCallable<boolean>` | Set an explicit value |

## `@@unitShape`

`useUnit(modal)` yields:

```ts
{
  isOpened: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
  onSet: (value: boolean) => void;
}
```

## Example

```ts twoslash
import { sample } from 'effector';
import { createDisclosure } from 'effector-refactory';

const filters = createDisclosure();

// close the drawer once the form is saved
declare const formSaved: import('effector').Event<void>;
sample({ clock: formSaved, target: filters.closed });
```
