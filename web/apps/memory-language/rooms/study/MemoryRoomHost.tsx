import type { ReactNode } from 'react';
import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';
import { MemoryRoomFocusTargetsProvider } from '../decoder/MemoryRoomFocusTargets';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import {
  MemoryRoomStudyProvider,
  type MemoryRoomSolutionPolicy,
  type MemoryRoomStudyControl,
  type MemoryRoomStudySubject,
} from './MemoryRoomStudyProvider';
import { MemoryRoomStudyRailProvider } from './MemoryRoomStudyRail';
import type { MemoryRoomStudyRailTab } from './MemoryRoomStudyRailContext';

/**
 * One compose for every full study surface: the page workspace, and any later
 * host that wants the same provider stack. The problem dialog keeps its own
 * compact chrome and does not go through here.
 *
 * Children sit inside both providers so chrome (pager, caption, house drawer)
 * can read study and rail state without re-wiring the nest.
 */
export function MemoryRoomHost({
  subject,
  rooms,
  room,
  roomIndex,
  scene,
  onStepRoom = null,
  withSolution = 'eager',
  pageHref = null,
  active = true,
  controls,
  defaultCodeOpen = false,
  onFocusSolution = null,
  leadingTabs,
  omitTabIds,
  tab,
  onTabChange,
  annotationsOnOpen = 'hidden',
  children,
}: Readonly<{
  subject: MemoryRoomStudySubject;
  rooms: readonly ProblemMemoryRoom[];
  room: ProblemMemoryRoom | null;
  roomIndex: number;
  scene: MemoryRoomSceneSpec;
  onStepRoom?: ((delta: number) => void) | null;
  withSolution?: MemoryRoomSolutionPolicy;
  pageHref?: string | null;
  active?: boolean;
  controls?: readonly MemoryRoomStudyControl[];
  defaultCodeOpen?: boolean;
  onFocusSolution?: (() => void) | null;
  leadingTabs?: readonly MemoryRoomStudyRailTab[];
  omitTabIds?: readonly string[];
  tab?: string;
  onTabChange?: (id: string) => void;
  /**
   * Each door opens on a clean painting by default (`hidden`); a view that
   * offers no annotations control of its own (a comparison) passes
   * `remembered` so its plates still carry their dots.
   */
  annotationsOnOpen?: 'remembered' | 'hidden';
  children: ReactNode;
}>) {
  return (
    <MemoryRoomStudyProvider
      subject={subject}
      rooms={rooms}
      room={room}
      roomIndex={roomIndex}
      scene={scene}
      onStepRoom={onStepRoom}
      withSolution={withSolution}
      pageHref={pageHref}
      active={active}
      {...(controls ? { controls } : {})}
      defaultCodeOpen={defaultCodeOpen}
      onFocusSolution={onFocusSolution}
      annotationsOnOpen={annotationsOnOpen}
    >
      <MemoryRoomStudyRailProvider
        {...(leadingTabs ? { leadingTabs } : {})}
        {...(omitTabIds ? { omitTabIds } : {})}
        {...(tab !== undefined ? { tab } : {})}
        {...(onTabChange ? { onTabChange } : {})}
      >
        <MemoryRoomFocusTargetsProvider>{children}</MemoryRoomFocusTargetsProvider>
      </MemoryRoomStudyRailProvider>
    </MemoryRoomStudyProvider>
  );
}
