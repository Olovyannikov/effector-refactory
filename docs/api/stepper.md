# createStepper

Wizard / onboarding steps: a 0-based cursor over a fixed number of steps with clamped navigation and a completion ratio for progress bars.

```ts twoslash
import { createStepper } from 'effector-refactory';

const onboarding = createStepper({ count: 4 });
```

## Config

| Option    | Type     | Default | Description                                  |
| --------- | -------- | ------- | -------------------------------------------- |
| `count`   | `number` | —       | Total number of steps, at least 1 (required) |
| `initial` | `number` | `0`     | Initial step, 0-based                        |

## Returns

| Unit        | Type                    | Description                                        |
| ----------- | ----------------------- | -------------------------------------------------- |
| `$step`     | `Store<number>`         | Current step, 0-based, clamped to `[0, count - 1]` |
| `$isFirst`  | `Store<boolean>`        | `true` on the first step                           |
| `$isLast`   | `Store<boolean>`        | `true` on the last step                            |
| `$progress` | `Store<number>`         | Completion ratio in `(0, 1]`: `(step + 1) / count` |
| `next`      | `EventCallable<void>`   | One step forward, clamped                          |
| `back`      | `EventCallable<void>`   | One step back, clamped                             |
| `goTo`      | `EventCallable<number>` | Jump to an explicit step, clamped                  |
| `reset`     | `EventCallable<void>`   | Back to the initial step                           |

## Example

```ts twoslash
import { createEvent, sample } from 'effector';
import { createStepper } from 'effector-refactory';

const formSubmitted = createEvent();
const onboarding = createStepper({ count: 4 });

sample({ clock: formSubmitted, target: onboarding.next });
```
