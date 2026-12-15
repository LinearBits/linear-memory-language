/** @vitest-environment happy-dom */
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';
import { MemoryRoomPick } from './MemoryRoomPick';

const access = vi.hoisted(() => ({
  canMark: false,
  needsSignIn: false,
  planUnresolved: false,
  requireAccount: vi.fn(() => false),
}));
vi.mock('@/hooks/usePersonalizationAccess', () => ({
  usePersonalizationAccess: () => access,
}));

function room(id: string, isDefault = false): ProblemMemoryRoom {
  return {
    id,
    isDefault,
    kind: 'problem',
    sceneId: 'problem',
    name: `Room ${id}`,
    variant: null,
    blurb: '',
    imageLogicalPath: '',
    imageAssetKey: '',
    imageWidth: null,
    imageHeight: null,
    imageUrl: '',
    gifUrl: null,
    videoUrl: null,
  };
}

const rooms = [room('a', true), room('b')];

function renderPick() {
  return render(<MemoryRoomPick itemId="two-sum" title="Two Sum" room={rooms[1]!} rooms={rooms} />);
}

describe('MemoryRoomPick', () => {
  beforeEach(() => {
    access.canMark = false;
    access.needsSignIn = false;
    access.planUnresolved = false;
  });

  it('keeps the pin under the small Pro lock once the plan answers without it', () => {
    renderPick();
    const pick = screen.getByRole('button', { name: /as my memory room for Two Sum \(locked\)$/ });
    expect(pick.textContent).toBe('Get Pro to set my room');
    expect(pick.querySelector('.lucide-pin')).toBeTruthy();
    expect(pick.querySelector('[data-pro-lock]')).toBeTruthy();
  });

  it('asks a guest to sign in under the same lock', () => {
    access.needsSignIn = true;
    renderPick();
    const pick = screen.getByRole('button', { name: /\(locked\)$/ });
    expect(pick.textContent).toBe('Sign in to set my room');
    expect(pick.querySelector('[data-pro-lock]')).toBeTruthy();
  });

  it('shows the plain wording and no lock while the plan is unresolved', () => {
    access.planUnresolved = true;
    renderPick();
    const pick = screen.getByRole('button', { name: /as my memory room for Two Sum$/ });
    expect(pick.textContent).toBe('Set as my room');
    expect(pick.querySelector('[data-pro-lock]')).toBeNull();
  });

  it('shows no lock for a viewer who keeps their pick', () => {
    access.canMark = true;
    renderPick();
    const pick = screen.getByRole('button', { name: /as my memory room for Two Sum$/ });
    expect(pick.textContent).toBe('Set as my room');
    expect(pick.querySelector('[data-pro-lock]')).toBeNull();
  });
});
