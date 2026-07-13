import { createEvent, createStore, sample, type EventCallable, type Store } from 'effector';

export interface StepperConfig {
  /** Total number of steps, at least 1. */
  count: number;
  /** Initial step, 0-based. @default 0 */
  initial?: number;
}

export interface Stepper {
  /** Current step, 0-based, clamped to `[0, count - 1]`. */
  $step: Store<number>;
  $isFirst: Store<boolean>;
  $isLast: Store<boolean>;
  /** Completion ratio in `(0, 1]`: `(step + 1) / count`. */
  $progress: Store<number>;
  next: EventCallable<void>;
  back: EventCallable<void>;
  goTo: EventCallable<number>;
  reset: EventCallable<void>;
  '@@unitShape': () => {
    step: Store<number>;
    isFirst: Store<boolean>;
    isLast: Store<boolean>;
    progress: Store<number>;
    onNext: EventCallable<void>;
    onBack: EventCallable<void>;
    onGoTo: EventCallable<number>;
    onReset: EventCallable<void>;
  };
}

/**
 * Wizard / onboarding steps: a 0-based cursor over a fixed number of steps
 * with clamped navigation and a completion ratio for progress bars.
 *
 * ```ts
 * const onboarding = createStepper({ count: 4 });
 * sample({ clock: formSubmitted, target: onboarding.next });
 * ```
 */
export function createStepper({ count, initial = 0 }: StepperConfig): Stepper {
  const lastStep = Math.max(0, count - 1);
  const clamp = (value: number) => Math.min(lastStep, Math.max(0, value));

  const next = createEvent();
  const back = createEvent();
  const goTo = createEvent<number>();
  const reset = createEvent();

  const $step = createStore(clamp(initial));

  sample({ clock: next, source: $step, fn: (step) => clamp(step + 1), target: $step });
  sample({ clock: back, source: $step, fn: (step) => clamp(step - 1), target: $step });
  sample({ clock: goTo, fn: clamp, target: $step });
  sample({ clock: reset, fn: () => clamp(initial), target: $step });

  const $isFirst = $step.map((step) => step === 0);
  const $isLast = $step.map((step) => step === lastStep);
  const $progress = $step.map((step) => (step + 1) / Math.max(1, count));

  return {
    $step,
    $isFirst,
    $isLast,
    $progress,
    next,
    back,
    goTo,
    reset,

    '@@unitShape': () => ({
      step: $step,
      isFirst: $isFirst,
      isLast: $isLast,
      progress: $progress,
      onNext: next,
      onBack: back,
      onGoTo: goTo,
      onReset: reset,
    }),
  };
}
