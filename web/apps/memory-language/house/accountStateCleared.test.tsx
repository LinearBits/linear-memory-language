// @vitest-environment happy-dom
import type { ReactNode } from 'react';
import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { createTestRuntime } from '@/lib/runtime/createAppRuntime';
import { RuntimeProvider } from '@/lib/runtime/RuntimeContext';
import { announceAccountStateCleared } from '@/lib/session/accountStateCleared';
import {
  recordDrillScore,
  useDrillLog,
} from '@/surfaces/learning/learn/memory-room/study/drillScores';
import {
  recordRecallAttempt,
  useRecallLog,
} from '@/surfaces/learning/learn/memory-room/study/recallGrades';
import { rememberJump, useJumpRecents } from './jumpPaletteModel';
import { readLastDoor, writeLastDoor } from './lastDoor';
import { startSessionPlan, useSessionPlan } from './sessionPlan';
import { recordSignsMet, useSignsMetLog } from './signs/signsMet';

vi.mock('@/hooks/usePersonalizationAccess', () => ({
  usePersonalizationAccess: () => ({ canMark: false }),
}));

describe('guest memory-room study state', () => {
  it('is gone for the next account once sign-out cleanup runs', () => {
    const runtime = createTestRuntime();
    const wrapper = ({ children }: { children: ReactNode }) => (
      <RuntimeProvider runtime={runtime}>{children}</RuntimeProvider>
    );
    const view = renderHook(
      () => ({
        recall: useRecallLog(),
        drills: useDrillLog(),
        plan: useSessionPlan(),
        recents: useJumpRecents(),
        signs: useSignsMetLog(),
      }),
      { wrapper },
    );
    act(() => {
      recordRecallAttempt('two-sum', { at: 1, grades: ['got', 'got', 'got', 'got'] }, false);
      recordDrillScore('two-sum', { kind: 'dots', at: 1, score: 0.75, rounds: 4 }, false);
      startSessionPlan(['two-sum', 'three-sum'], false);
      rememberJump('two-sum', false);
      recordSignsMet(runtime, 'two-sum', ['beacon'], false);
      writeLastDoor(runtime, 'two-sum', false);
    });
    expect(Object.keys(view.result.current.recall)).toEqual(['two-sum']);
    expect(Object.keys(view.result.current.drills)).toEqual(['two-sum']);
    expect(view.result.current.plan).not.toBeNull();
    expect(view.result.current.recents).toEqual(['two-sum']);
    expect(Object.keys(view.result.current.signs)).toEqual(['beacon']);
    expect(readLastDoor(runtime, false)).toBe('two-sum');

    act(() => announceAccountStateCleared());

    expect(view.result.current.recall).toEqual({});
    expect(view.result.current.drills).toEqual({});
    expect(view.result.current.plan).toBeNull();
    expect(view.result.current.recents).toEqual([]);
    expect(view.result.current.signs).toEqual({});
    expect(readLastDoor(runtime, false)).toBeNull();
    runtime.dispose();
  });
});
