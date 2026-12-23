import { useEffect, useRef } from 'react';
import { isEditableTarget } from '@/lib/utils/keyboard';
import type { MemoryRoomSceneFocus } from '../decoder/MemoryRoomSceneProvider';
import { memoryRoomDotsDrillReady } from './DotsDrill';
import type { MemoryRoomStudyControl } from './MemoryRoomStudyContext';

export type StudyKeySnapshot = {
  activeFocus: MemoryRoomSceneFocus | null;
  pinnedFocus: MemoryRoomSceneFocus | null;
  annotations: boolean;
  codeOpen: boolean;
  immersive: boolean;
  markersVisible: boolean;
  mode: 'study' | 'recall';
  hasDots: boolean;
  isVerified: boolean;
  controls: readonly MemoryRoomStudyControl[];
  hotspots: readonly {
    id: string;
    characterId?: string | undefined;
    factId?: string | undefined;
  }[];
  walkIndex: number | null;
  walkDone: boolean;
  walkLength: number;
  narrating: boolean;
  dotsDrill: boolean;
  scene: Parameters<typeof memoryRoomDotsDrillReady>[0];
};

export function useMemoryRoomStudyKeys({
  active,
  snapshot,
  walkApi,
  clearFocus,
  focusSolution,
  hasFocusSolution,
  pinFocus,
  setAnnotations,
  setCodeOpen,
  setDotsDrill,
  setHelpOpen,
  setMode,
  setNarrating,
  toggleImmersive,
}: Readonly<{
  active: boolean;
  snapshot: StudyKeySnapshot;
  walkApi: React.RefObject<{
    startWalk: (index?: number) => void;
    stepWalk: (delta: number) => void;
    stopWalk: () => void;
  }>;
  clearFocus: () => void;
  focusSolution: () => void;
  hasFocusSolution: boolean;
  pinFocus: (focus: MemoryRoomSceneFocus) => void;
  setAnnotations: (on: boolean) => void;
  setCodeOpen: (on: boolean) => void;
  setDotsDrill: (on: boolean) => void;
  setHelpOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setMode: (mode: 'study' | 'recall') => void;
  setNarrating: (on: boolean) => void;
  toggleImmersive: (next: boolean) => void;
}>) {
  const latest = useRef(snapshot);
  latest.current = snapshot;

  // Registered once per host activation, in the CAPTURE phase, reading the
  // latest state through a ref: the workspace binds plain `f` / `c` too and
  // yields to `defaultPrevented`, which only works if this runs first.
  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      // Auto-repeat rapid-toggles a mode; only the walk's page-turns repeat.
      if (event.repeat && event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (isEditableTarget(event.target) || event.isComposing) return;
      const foreignModal = [...document.querySelectorAll('[aria-modal="true"]')].some(
        (modal) =>
          !modal.matches('[data-memory-room-study]') &&
          !modal.querySelector('[data-memory-room-study]') &&
          !modal.closest('[data-memory-room-study]'),
      );
      if (foreignModal) return;
      const focusedModal =
        document.activeElement instanceof Element
          ? document.activeElement.closest<HTMLElement>('[aria-modal="true"]')
          : null;
      if (
        focusedModal &&
        !focusedModal.matches('[data-memory-room-study]') &&
        !focusedModal.querySelector('[data-memory-room-study]')
      ) {
        return;
      }
      const now = latest.current;
      const offers = (control: MemoryRoomStudyControl) => now.controls.includes(control);
      if (event.key === '?') {
        event.preventDefault();
        setHelpOpen((open) => !open);
        return;
      }
      if (event.shiftKey) return;
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      switch (key) {
        case 'a':
          if (!now.hasDots || !offers('annotations')) return;
          if (now.dotsDrill) return;
          event.preventDefault();
          setAnnotations(!now.annotations);
          return;
        case 'r':
          if (now.immersive) return;
          if (!now.isVerified || !offers('recall')) return;
          event.preventDefault();
          setMode(now.mode === 'recall' ? 'study' : 'recall');
          return;
        case 'f':
          if (!now.immersive && !offers('immersive')) return;
          event.preventDefault();
          toggleImmersive(!now.immersive);
          return;
        case 'c':
          if (!now.immersive && !offers('code')) return;
          event.preventDefault();
          if (hasFocusSolution) {
            focusSolution();
            setCodeOpen(true);
          } else {
            setCodeOpen(!now.codeOpen);
          }
          return;
        case 'w':
          if (now.walkIndex === null && now.dotsDrill) return;
          if (
            now.walkIndex === null &&
            (now.mode !== 'study' || !now.isVerified || !offers('walk'))
          )
            return;
          event.preventDefault();
          if (now.walkIndex === null) walkApi.current.startWalk();
          else walkApi.current.stopWalk();
          return;
        case 'n':
          if (now.mode !== 'study' || !now.isVerified || !offers('narrate')) return;
          if (!now.narrating && now.dotsDrill) return;
          event.preventDefault();
          setNarrating(!now.narrating);
          if (!now.narrating && now.walkIndex === null) {
            walkApi.current.startWalk();
          }
          return;
        case 'd':
          if (
            !now.dotsDrill &&
            (now.mode !== 'study' ||
              !now.isVerified ||
              !offers('dots-drill') ||
              !memoryRoomDotsDrillReady(now.scene))
          )
            return;
          event.preventDefault();
          if (!now.dotsDrill && now.walkIndex !== null) walkApi.current.stopWalk();
          setDotsDrill(!now.dotsDrill);
          return;
        case 'ArrowLeft':
        case 'ArrowRight': {
          const inComposite =
            event.target instanceof Element &&
            (Boolean(
              event.target.closest(
                '[role="tablist"], [role="slider"], [role="radiogroup"], [role="listbox"], [role="menu"], [role="spinbutton"]',
              ),
            ) ||
              event.target.matches('[data-mroom-scroller]'));
          if (now.dotsDrill) {
            if (!inComposite) event.preventDefault();
            return;
          }
          if (now.walkIndex === null) {
            if (now.walkDone && !inComposite) {
              event.preventDefault();
              event.stopPropagation();
            }
            return;
          }
          if (inComposite) return;
          event.preventDefault();
          event.stopPropagation();
          if (event.repeat && key === 'ArrowRight' && now.walkIndex === now.walkLength - 1) return;
          walkApi.current.stepWalk(key === 'ArrowRight' ? 1 : -1);
          return;
        }
        case 'Escape':
          if (now.immersive) return;
          if (now.dotsDrill) {
            event.preventDefault();
            event.stopPropagation();
            setDotsDrill(false);
            return;
          }
          if (now.walkIndex !== null || now.walkDone) {
            event.preventDefault();
            event.stopPropagation();
            walkApi.current.stopWalk();
            return;
          }
          if (now.pinnedFocus) {
            event.preventDefault();
            event.stopPropagation();
            clearFocus();
            return;
          }
          if (now.activeFocus) clearFocus();
          return;
        default: {
          const canPin =
            now.markersVisible || (now.hasDots && now.mode === 'study' && !now.dotsDrill);
          if (!/^[1-9]$/.test(key) || !canPin) return;
          const hotspot = now.hotspots[Number(key) - 1];
          if (!hotspot) return;
          event.preventDefault();
          if (now.walkIndex !== null) walkApi.current.stopWalk();
          pinFocus({
            hotspotId: hotspot.id,
            ...(hotspot.characterId ? { characterId: hotspot.characterId } : {}),
            ...(hotspot.factId ? { factId: hotspot.factId } : {}),
          });
          return;
        }
      }
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [
    active,
    clearFocus,
    focusSolution,
    hasFocusSolution,
    pinFocus,
    setAnnotations,
    setCodeOpen,
    setDotsDrill,
    setHelpOpen,
    setMode,
    setNarrating,
    toggleImmersive,
    walkApi,
  ]);
}
