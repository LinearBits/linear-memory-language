// @vitest-environment happy-dom
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { RoomPainting } from './RoomPainting';

afterEach(cleanup);

describe('RoomPainting', () => {
  it('steps to the next painting, then to a blank plate, when a catalog object is missing', () => {
    const { container } = render(
      <RoomPainting keys={['memory-scenes/a.111.webp', 'memory-scenes/b.222.webp']} alt="Room" />,
    );
    const img = () => container.querySelector('img');

    expect(img()?.getAttribute('src')).toMatch(/\/catalog\/memory-scenes\/a\.111\.webp$/);
    fireEvent.error(img()!);
    expect(img()?.getAttribute('src')).toMatch(/\/catalog\/memory-scenes\/b\.222\.webp$/);
    fireEvent.error(img()!);
    expect(img()).toBeNull();
    const blank = container.querySelector('[data-painting="missing"]');
    expect(blank?.getAttribute('aria-label')).toBe('Room');
  });

  it('starts a different room at the first painting after a failed image', () => {
    const { container, rerender } = render(<RoomPainting keys={['a.webp']} alt="A" />);
    fireEvent.error(container.querySelector('img')!);
    rerender(<RoomPainting keys={['b.webp', 'c.webp']} alt="B" />);
    expect(container.querySelector('img')?.getAttribute('src')).toMatch(/\/catalog\/b\.webp$/);
  });

  it('shows the blank plate for a room with no painting', () => {
    const { container } = render(<RoomPainting keys={[]} alt="" />);
    expect(container.querySelector('[data-painting="missing"]')?.getAttribute('role')).toBeNull();
  });
});
