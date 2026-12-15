/** @vitest-environment happy-dom */
import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MemoryRoomExpandedKey } from '@/surfaces/learning/learn/memory-room/MemoryRoomExpandedKey';

const reportCrash = vi.hoisted(() => vi.fn());
vi.mock('@/lib/telemetry/crashReporter', () => ({ reportCrash }));
vi.mock('@/lib/runtime/staleChunkRecovery', () => ({
  reloadOnceForStaleChunk: () => false,
  isStaleChunkError: () => false,
}));
// The key's chunk, failing to load the way it does offline or on a dropped connection.
vi.mock('./MemoryRoomExpandedKeyExplorer', () => {
  throw new Error('network down');
});

afterEach(() => vi.restoreAllMocks());

describe('MemoryRoomExpandedKey', () => {
  it('leaves the key empty when its chunk fails, keeping the page around the dialog', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    render(
      <section aria-label="Memory room details">
        <p>Recall line</p>
        <MemoryRoomExpandedKey
          spec={{
            key: 'arrays:sweep',
            title: 'Sweep',
            roomName: 'Pantry',
            kindLabel: 'Mind-map branch',
            encoding: 'Carry the running state.',
          }}
        />
      </section>,
    );

    await vi.waitFor(() =>
      expect(reportCrash).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ tags: { label: 'memory-room-key' } }),
      ),
    );
    await act(async () => {});
    const region = screen.getByRole('region', { name: 'Memory room details' });
    expect(region.textContent).toContain('Recall line');
    expect(region.textContent).toContain('The decoder key could not load.');
    expect(screen.getByRole('button', { name: 'Retry' })).toBeTruthy();
  });
});
