/** @vitest-environment happy-dom */
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import type { MemoryRoomView } from './useMemoryRoomView';

vi.mock('./RoomStage', () => ({ RoomStage: () => <div data-testid="room-stage" /> }));
vi.mock('../rooms/house', () => ({
  MemoryRoomSceneProvider: ({ children }: { children: unknown }) => children,
}));

import { RoomCompare } from './RoomCompare';

afterEach(cleanup);

function view(itemId: string, overrides: Partial<MemoryRoomView> = {}): MemoryRoomView {
  return {
    door: {
      itemId,
      pluginId: undefined,
      title: `Room ${itemId}`,
      difficulty: undefined,
      courseId: 'practice',
      courseTitle: 'Practice rooms',
      topicId: 'local-depth-preview',
      topicTitle: 'Practice',
      ordinal: 1,
      roomKey: itemId,
      previewImageUrl: `/local/${itemId}.webp`,
    },
    rooms: [],
    room: null,
    roomIndex: 0,
    scene: { turn: 'turn', encoding: 'encoding' } as MemoryRoomView['scene'],
    payload: null,
    payloadLoading: false,
    payloadError: null,
    ...overrides,
  };
}

it('shows local preview plates side by side instead of loading forever', () => {
  render(<RoomCompare left={view('a')} right={view('b')} onSwap={() => {}} onClear={() => {}} />);
  expect(screen.queryByText(/Loading both authored rooms/)).toBeNull();
  expect(screen.getAllByTestId('room-stage')).toHaveLength(2);
  expect(screen.getByText('No authored spec to compare')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Close comparison' })).toBeTruthy();
});

it('still waits while an authored room is loading', () => {
  render(
    <RoomCompare
      left={view('a', { payloadLoading: true })}
      right={view('b')}
      onSwap={() => {}}
      onClear={() => {}}
    />,
  );
  expect(screen.getByRole('status').textContent).toBe('Loading both authored rooms…');
});
