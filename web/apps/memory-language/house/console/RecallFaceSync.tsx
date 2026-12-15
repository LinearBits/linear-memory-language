import { useEffect, useLayoutEffect, useRef } from 'react';
import { useMemoryRoomScene } from '../../rooms/houseConsole';
import { consolePanelId, useRoomConsole, type ConsoleFace } from './consoleContext';

/**
 * Recall's prompts live in the Dossier, so covering the plate turns the
 * console to it, and uncovering turns it back to whatever face was up before.
 *
 * Only a face this leaf moved is restored: a learner who walked to another
 * face mid-recall has chosen it. Focus stranded by either turn is the
 * console's to place, with one exception: the rail lifts focus to the first
 * prompt as recall starts, and when this leaf is what turned to the Dossier it
 * was still inert then, so the lift is made again once it is live.
 *
 * Covering the plate also shuts the pairs drill: both its panes show a
 * painting, and one of them is this room's.
 */
export function RecallFaceSync(): null {
  const { mode } = useMemoryRoomScene();
  const { face, setFace, pairsOpen, closePairs } = useRoomConsole();
  const faceRef = useRef(face);
  faceRef.current = face;
  const restoreRef = useRef<ConsoleFace | null>(null);
  const liftRef = useRef(false);

  useEffect(() => {
    if (mode === 'recall') {
      if (faceRef.current === 'dossier') return;
      restoreRef.current = faceRef.current;
      liftRef.current = true;
      setFace('dossier', { reveal: true });
      return;
    }
    liftRef.current = false;
    const restore = restoreRef.current;
    restoreRef.current = null;
    if (restore && faceRef.current === 'dossier') setFace(restore);
  }, [mode, setFace]);

  useEffect(() => {
    if (!liftRef.current || mode !== 'recall' || face !== 'dossier') return;
    liftRef.current = false;
    const active = document.activeElement;
    if (active && active !== document.body && !active.closest('[inert]')) return;
    const questions = document
      .getElementById(consolePanelId('dossier'))
      ?.querySelector<HTMLElement>('.mroom-rail__questions');
    // The questions transition every property, so they fade in the
    // visibility the Dossier has just gained, and cannot take focus until
    // that settles.
    for (const animation of questions?.getAnimations({ subtree: true }) ?? []) animation.finish();
    questions?.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus();
  }, [face, mode]);

  useLayoutEffect(() => {
    if (mode === 'recall' && pairsOpen) closePairs();
  }, [closePairs, mode, pairsOpen]);

  return null;
}
