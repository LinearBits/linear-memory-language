import { describe, expect, it } from 'vitest';
import {
  getRoomTransitionDuration,
  parseCompletedSceneIds,
  ROOM_TRANSITION_DURATION,
} from './roomState';

describe('room state', () => {
  it('keeps saved progress backward compatible and filters unknown scene ids', () => {
    expect(
      parseCompletedSceneIds('["two-sum","removed-scene",42,"two-sum"]', [
        'two-sum',
        'binary-search',
      ]),
    ).toEqual(new Set(['two-sum']));
  });

  it('recovers from malformed saved progress', () => {
    expect(parseCompletedSceneIds('{not-json', ['two-sum'])).toEqual(new Set());
    expect(parseCompletedSceneIds('{"two-sum":true}', ['two-sum'])).toEqual(new Set());
  });

  it('removes the illustrated delay when reduced motion is requested', () => {
    expect(getRoomTransitionDuration(false)).toBe(ROOM_TRANSITION_DURATION);
    expect(getRoomTransitionDuration(true)).toBe(0);
  });
});
