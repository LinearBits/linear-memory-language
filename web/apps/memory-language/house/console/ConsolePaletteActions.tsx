import { useEffect, useMemo, useRef } from 'react';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import { useMemoryRoomStudy } from '../../rooms/house';
import { useMemoryRoomScene } from '../../rooms/houseConsole';
import { registerPaletteActions, type JumpPaletteAction } from '../hud/paletteActions';
import type { HouseDrawerPanel } from '../MemoryRoomsHouseDrawer';
import { useRoomConsole, type ConsoleFace } from './consoleContext';
import { FACE_KEY } from './consoleControls';

/**
 * What the room console offers the palette's `>` list while it is mounted:
 * the house panels, its faces, and its two ways into practice. Withdrawn on
 * unmount, so a comparison (which has no console) lists none of them.
 *
 * Handlers ride a ref and the list re-registers only when an entry's label or
 * enabled state changes — this leaf re-renders on every hover with the scene.
 */
export function ConsolePaletteActions({
  onOpenHousePanel,
}: Readonly<{ onOpenHousePanel: (panel: HouseDrawerPanel) => void }>) {
  const runtime = useAppRuntime();
  const { mode } = useMemoryRoomScene();
  const { setHelpOpen } = useMemoryRoomStudy();
  const { setFace, openPairs, trainSign } = useRoomConsole();
  const handlers = useRef({ onOpenHousePanel, setHelpOpen, setFace, openPairs, trainSign });
  handlers.current = { onOpenHousePanel, setHelpOpen, setFace, openPairs, trainSign };
  const recalling = mode === 'recall';
  const canTrain = trainSign !== null;

  const actions = useMemo<readonly JumpPaletteAction[]>(() => {
    const reveal = { reveal: true } as const;
    const showFace = (face: ConsoleFace, label: string): JumpPaletteAction => {
      const keys = FACE_KEY[face];
      return {
        id: `console-face-${face}`,
        label,
        group: 'Room',
        ...(keys ? { keys } : {}),
        run: () => handlers.current.setFace(face, reveal),
      };
    };
    return [
      {
        id: 'console-house-map',
        label: 'Open the house map',
        group: 'House',
        run: () => handlers.current.onOpenHousePanel('map'),
      },
      {
        id: 'console-house-plan',
        label: "Plan tonight's walk",
        group: 'House',
        run: () => handlers.current.onOpenHousePanel('plan'),
      },
      {
        id: 'console-house-record',
        label: 'Your record',
        group: 'House',
        run: () => handlers.current.onOpenHousePanel('record'),
      },
      showFace('depth', 'Show the room in depth'),
      showFace('spatial', 'Show Spatial'),
      showFace('code', 'Show code'),
      showFace('similar', 'Show similar rooms'),
      {
        id: 'console-drill-pairs',
        label: 'Drill confusable pairs',
        group: 'Practice',
        // Both panes of a pair show their paintings, and one is this room's.
        disabled: recalling,
        run: () => {
          handlers.current.setFace('similar', reveal);
          handlers.current.openPairs();
        },
      },
      ...(canTrain
        ? [
            {
              id: 'console-train-signs',
              label: "Train this room's signs",
              group: 'Practice' as const,
              // Every sign is an answer while the plate is covered.
              disabled: recalling,
              run: () => handlers.current.trainSign?.(null),
            },
          ]
        : []),
      {
        id: 'console-shortcuts',
        label: 'Keyboard shortcuts',
        group: 'Room',
        keys: '?',
        run: () => handlers.current.setHelpOpen(true),
      },
    ];
  }, [canTrain, recalling]);

  useEffect(() => registerPaletteActions(runtime, 'console', actions), [actions, runtime]);

  return null;
}
