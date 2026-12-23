import { CheckIcon, EyeOffIcon } from 'lucide-react';
import { memoryRoomPlateSrcAttrs } from '@/lib/memory/memoryRoomPlate';
import { memoryRoomChoiceLabel } from './memoryRoomSolutionLabels';
import { useMemoryRoomSceneMeta } from './decoder/MemoryRoomSceneProvider';
import { useMemoryRoomStudy } from './study';

/**
 * Every painting this problem can be remembered by, as a column of
 * thumbnails — the rail's way to jump straight to one, where the arrows on
 * the plate step through them in order. Choosing one only looks at it; the
 * plate's "Set as my room" is what keeps it.
 */
export function MemoryRoomPager({ className = '' }: Readonly<{ className?: string }>) {
  const { subject, rooms, roomIndex, onStepRoom, immersive } = useMemoryRoomStudy();
  const { mode } = useMemoryRoomSceneMeta();
  if (immersive || rooms.length < 2 || !onStepRoom || roomIndex < 0) return null;
  // While recall covers the plate, the thumbnails and the method names would
  // hand back what the learner is rebuilding: numbers only until they reveal.
  const concealed = mode === 'recall';

  return (
    <nav className={`mroom-paintings ${className}`.trim()} aria-label="Choose memory room solution">
      <ol className="mroom-paintings__list">
        {rooms.map((option, index) => {
          const current = index === roomIndex;
          const label = concealed
            ? `Painting ${index + 1}`
            : memoryRoomChoiceLabel(subject.itemId, option);
          return (
            <li key={option.id}>
              <button
                tabIndex={0}
                type="button"
                className="mroom-paintings__item"
                aria-current={current ? 'true' : undefined}
                aria-label={`${index + 1}. ${label}`}
                title={label}
                onClick={() => {
                  if (!current) onStepRoom(index - roomIndex);
                }}
              >
                <span
                  className="mroom-paintings__thumb"
                  data-concealed={concealed ? 'true' : undefined}
                  aria-hidden="true"
                >
                  {concealed ? (
                    <EyeOffIcon className="mroom-paintings__cover" />
                  ) : (
                    <img
                      src={option.imageUrl}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      {...(memoryRoomPlateSrcAttrs(option.imageUrl, '7rem') ?? {})}
                    />
                  )}
                  <span className="mroom-paintings__index">{index + 1}</span>
                </span>
                <span className="mroom-paintings__name" aria-hidden="true">
                  {label}
                </span>
                {current ? (
                  <CheckIcon className="mroom-paintings__check" aria-hidden="true" />
                ) : null}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
