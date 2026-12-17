// @vitest-environment happy-dom
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MemorySystemStrip } from './MemorySystemStrip';

const { isCompact, navigate } = vi.hoisted(() => ({
  isCompact: vi.fn(),
  navigate: vi.fn(),
}));

vi.mock('@/lib/utils/useMediaQuery', () => ({ useMediaQuery: isCompact }));
vi.mock('@/lib/navigation/appRoute', () => ({ navigateToAppUrl: navigate }));

describe('Memory System navigation', () => {
  beforeEach(() => {
    isCompact.mockReturnValue(false);
    navigate.mockClear();
  });

  it('shows every desktop link and marks the current section on a room detail', () => {
    render(<MemorySystemStrip activeHref="/learn/memory/city/rooms/sample-room" />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getAllByRole('link')).toHaveLength(7);
    expect(screen.getByRole('link', { name: 'Field Grammar' }).getAttribute('href')).toBe(
      '/learn/memory-language',
    );
    expect(screen.getByRole('link', { name: 'Room Library' }).getAttribute('aria-current')).toBe(
      'location',
    );
  });

  it('opens the selected route in a compact disclosure and returns focus on Escape', () => {
    isCompact.mockReturnValue(true);
    render(<MemorySystemStrip activeHref="/learn/memory/palaces" />);
    const trigger = screen.getByRole('button', { name: /Palaces 2D/ });
    expect(screen.queryAllByRole('link')).toHaveLength(0);
    fireEvent.click(trigger);
    const palaces = screen.getByRole('link', { name: 'Palaces 2D' });
    expect(palaces.getAttribute('aria-current')).toBe('page');
    palaces.focus();
    fireEvent.keyDown(palaces, { key: 'Escape' });
    expect(document.activeElement).toBe(trigger);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('closes after selecting a space and keeps link URLs available', () => {
    isCompact.mockReturnValue(true);
    render(<MemorySystemStrip activeHref="/learn/memory/city" />);
    const trigger = screen.getByRole('button', { name: /Big O City 3D/ });
    fireEvent.click(trigger);
    const rooms = screen.getByRole('link', { name: 'Room Library' });
    expect(rooms.getAttribute('href')).toBe('/learn/memory/city/rooms');
    fireEvent.click(rooms);
    expect(navigate).toHaveBeenCalledWith('/learn/memory/city/rooms');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('keeps the selected route on a trailing slash and dismisses an outside tap', () => {
    isCompact.mockReturnValue(true);
    render(<MemorySystemStrip activeHref="/learn/memory/city/" />);
    const trigger = screen.getByRole('button', { name: /Big O City 3D/ });
    fireEvent.click(trigger);
    expect(screen.getByRole('link', { name: 'Big O City 3D' }).getAttribute('aria-current')).toBe(
      'page',
    );
    fireEvent.pointerDown(document.body, { pointerType: 'touch' });
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });
});
