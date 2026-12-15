// @vitest-environment happy-dom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { PalaceProgressBar } from './PalaceProgressBar';

afterEach(cleanup);

function fill(bar: HTMLElement): string {
  return (bar.firstElementChild as HTMLElement).style.width;
}

describe('PalaceProgressBar', () => {
  it('reports the scenes remembered out of the route', () => {
    render(<PalaceProgressBar done={3} total={12} label="Library: scenes remembered" />);
    const bar = screen.getByRole('progressbar', { name: 'Library: scenes remembered' });
    expect(bar.getAttribute('aria-valuenow')).toBe('3');
    expect(bar.getAttribute('aria-valuemax')).toBe('12');
    expect(fill(bar)).toBe('25%');
  });

  it('keeps the value inside the range when stored progress outgrows the route', () => {
    render(<PalaceProgressBar done={14} total={10} label="Over" />);
    const bar = screen.getByRole('progressbar', { name: 'Over' });
    expect(bar.getAttribute('aria-valuenow')).toBe('10');
    expect(fill(bar)).toBe('100%');
  });

  it('shows an empty bar for a palace without scenes', () => {
    render(<PalaceProgressBar done={2} total={0} label="Empty" />);
    const bar = screen.getByRole('progressbar', { name: 'Empty' });
    expect(bar.getAttribute('aria-valuenow')).toBe('0');
    expect(fill(bar)).toBe('0%');
  });
});
