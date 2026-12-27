import { chromeText, cn } from '@linearbits/sdk/ui';
import { Columns, Stack } from '@memory/chrome/layout';
import { Section } from '@memory/chrome/Section';

const METHOD_STEPS = [
  {
    title: 'Walk',
    body: 'Move freely with keyboard, pointer, or touch through a continuous floor plan.',
  },
  {
    title: 'Notice',
    body: 'Each glowing object performs the exact invariant that makes the idea work.',
  },
  {
    title: 'Recall',
    body: 'Answer from the room alone, reveal the memory, and mark the locus remembered.',
  },
] as const;

const CONTROLS = [
  { keys: 'W A S D · Arrows', action: 'Walk Ada (click the game first)' },
  { keys: 'Click · Tap', action: 'Walk around furniture to a spot, door, or object' },
  { keys: 'E · Enter', action: 'Use the object or enter the doorway you stand at' },
  { keys: 'Joystick · E button', action: 'Move and act on touch screens' },
  { keys: 'Esc', action: 'Close a scene' },
] as const;

/** How to play: the walk–notice–recall method beside the keyboard and touch controls. */
export function PalaceGuide() {
  return (
    <Columns>
      <Section
        title="How memory becomes a world"
        description="Every journey follows the same rhythm: arrive somewhere distinct, witness an impossible action, then retrieve the idea before the room reveals it."
        padded
      >
        <Stack as="ol" tight>
          {METHOD_STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-3">
              <span
                aria-hidden="true"
                className="grid size-7 shrink-0 place-items-center rounded-full bg-[var(--eh,var(--accent))] text-[12px] font-semibold text-[var(--eh-contrast,var(--surface))]"
              >
                {index + 1}
              </span>
              <span className="min-w-0">
                <strong className={cn(chromeText.sm, 'block text-ink')}>{step.title}</strong>
                <span className={cn(chromeText.xs, 'text-ink3')}>{step.body}</span>
              </span>
            </li>
          ))}
        </Stack>
      </Section>
      <Section title="Controls" padded>
        <dl className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2">
          {CONTROLS.map((control) => (
            <div key={control.keys} className="contents">
              <dt>
                <kbd className="rounded border border-edge bg-panel2 px-1.5 py-0.5 font-mono text-[12px] whitespace-nowrap text-ink2">
                  {control.keys}
                </kbd>
              </dt>
              <dd className={cn(chromeText.xs, 'text-ink2')}>{control.action}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </Columns>
  );
}
