/** @vitest-environment happy-dom */
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { TWO_POINTER_MEMORY_BY_ID } from '@/content/twoPointerMemoryFamily';
import { TwoPointerInferenceCard } from './TwoPointerInferenceCard';

afterEach(cleanup);

describe('TwoPointerInferenceCard', () => {
  it('lets the learner step through the nil switch before checking the move', () => {
    const family = TWO_POINTER_MEMORY_BY_ID.get(
      'prep-trees-lowest-common-ancestor-of-a-binary-tree-iii',
    )!;
    render(<TwoPointerInferenceCard family={family} />);
    const trace = document.querySelector<HTMLElement>('.mroom-plate__switch-trace')!;
    expect(trace.textContent).toContain('Position 1 of 8');
    const next = screen.getByRole('button', { name: 'Next pointer position' });
    for (let step = 0; step < 3; step += 1) fireEvent.click(next);
    expect(within(trace).getByText('nil')).toBeTruthy();
    expect(trace.textContent).toContain('Predict which start the nil walker takes next');
    fireEvent.click(next);
    expect(trace.textContent).toContain('Position 5 of 8');
    expect(trace.querySelectorAll('div p span')[1]?.textContent).toBe('7');
    for (let step = 0; step < 3; step += 1) fireEvent.click(next);
    expect(trace.textContent).toContain('Both walkers now name the same node by identity');
    expect(next.hasAttribute('disabled')).toBe(true);

    // Restarting removes its own button; focus goes to the step it restarts.
    fireEvent.click(screen.getByRole('button', { name: 'Start the trace again' }));
    expect(trace.textContent).toContain('Position 1 of 8');
    expect(document.activeElement).toBe(next);
    expect(next.hasAttribute('disabled')).toBe(false);
  });

  it('asks again from the first choice, not from <body>', () => {
    const family = TWO_POINTER_MEMORY_BY_ID.get(
      'prep-trees-lowest-common-ancestor-of-a-binary-tree-iii',
    )!;
    render(<TwoPointerInferenceCard family={family} />);
    const choices = within(
      screen.getByRole('group', { name: 'Choose the next move' }),
    ).getAllByRole('button');
    fireEvent.click(choices[1]!);
    expect(screen.getByRole('status')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Ask me again' }));
    expect(screen.queryByRole('status')).toBeNull();
    expect(document.activeElement).toBe(choices[0]);
  });
});
