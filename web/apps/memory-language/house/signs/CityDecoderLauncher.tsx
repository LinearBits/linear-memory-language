import { lazy, Suspense, useCallback, useMemo } from 'react';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import { loadMemoryLanguageQuizDialog } from '@/lib/memory/memoryLanguageQuizHost';
import { hideMemoryLanguageQuizToday } from '@/lib/memory/memoryLanguageQuizPrompt';
import { quizQuestionIdFor } from '@/lib/memory/memoryLanguageSigns';
import { useMemoryRoomStudy } from '../../rooms/house';
import { useRoomSigns } from './roomSigns';
import { refreshSignMastery, useSignMastery } from './signMastery';

/**
 * The City Decoder, opened on this room. A sign's "Train" lands on the spread
 * holding that sign's question; "Train these signs" lands on the room's first
 * sign the passport has not stamped yet, or resumes the book when every one
 * is. Closing re-reads the passport so the room's trained pips catch up.
 */
export function CityDecoderLauncher({
  request,
  onClose,
}: Readonly<{ request: Readonly<{ artKey: string | null }> | null; onClose: () => void }>) {
  const runtime = useAppRuntime();
  const MemoryLanguageQuizDialog = useMemo(
    () => lazy(() => loadMemoryLanguageQuizDialog(runtime)),
    [runtime],
  );
  const signs = useRoomSigns();
  const { mastered } = useSignMastery();
  const { subject } = useMemoryRoomStudy();

  const close = useCallback(() => {
    refreshSignMastery(runtime);
    onClose();
  }, [onClose, runtime]);
  const hideToday = useCallback(() => {
    hideMemoryLanguageQuizToday();
    close();
  }, [close]);

  if (!request) return null;
  const initialQuestionId =
    (request.artKey
      ? quizQuestionIdFor(request.artKey)
      : signs.find((sign) => sign.questionId && !mastered.has(sign.questionId))?.questionId) ??
    undefined;

  return (
    <Suspense
      fallback={
        <span className="sr-only" role="status">
          Loading City Decoder…
        </span>
      }
    >
      <MemoryLanguageQuizDialog
        onClose={close}
        onHideToday={hideToday}
        initialQuestionId={initialQuestionId}
        finale={{ label: `Back to ${subject.title}`, onAction: close }}
      />
    </Suspense>
  );
}
