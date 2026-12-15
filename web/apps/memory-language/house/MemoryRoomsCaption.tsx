import type { ReactNode } from 'react';
import { buildWorkspaceEntryUrl } from '@/store/navigation/shareState';
import type { MemoryRoomDoor } from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';

export type MemoryRoomsCaptionDensity = 'full' | 'chrome' | 'plaque';

/**
 * Museum label for a door. `full` is the plaque used by guest preview and
 * compare: course › topic, the problem name (studio link), launches, and one
 * line of detail. The house page splits that — `chrome` in the house strip
 * (identity only), `plaque` for the turn under the painting.
 */
export function MemoryRoomsCaption({
  door,
  detail,
  launches,
  titleClassName = '',
  headingLevel = 1,
  density = 'full',
  className = '',
  concealIdentity = false,
}: Readonly<{
  door: Pick<
    MemoryRoomDoor,
    | 'itemId'
    | 'title'
    | 'courseTitle'
    | 'topicTitle'
    | 'localPreviewOnly'
    | 'previewDomain'
    | 'previewInferenceLabel'
  >;
  detail?: ReactNode;
  launches?: ReactNode;
  titleClassName?: string;
  headingLevel?: 1 | 3;
  density?: MemoryRoomsCaptionDensity;
  className?: string;
  concealIdentity?: boolean;
}>) {
  const Title = headingLevel === 3 ? 'h3' : 'h1';
  const topicLabel = door.previewDomain ?? door.topicTitle;
  const crumb = `${door.courseTitle} › ${topicLabel}`;
  const densityClass = density === 'full' ? '' : `mroom-page__caption--${density}`;

  if (density === 'plaque') {
    return (
      <div className={`mroom-page__caption ${densityClass} ${className}`.trim()}>{detail}</div>
    );
  }

  return (
    <div
      className={`mroom-page__caption ${densityClass} ${className}`.trim()}
      data-density={density}
      data-concealed={concealIdentity ? 'true' : undefined}
    >
      <p
        className="mroom-page__breadcrumb"
        title={concealIdentity ? 'Guess the domain from the room' : crumb}
      >
        {concealIdentity ? (
          <>
            {door.previewInferenceLabel ?? 'Memory'} room <span aria-hidden="true">›</span> Guess
            the domain
          </>
        ) : (
          <>
            {door.courseTitle} <span aria-hidden="true">›</span> {topicLabel}
          </>
        )}
      </p>
      <div className="mroom-page__name">
        <Title>
          {concealIdentity ? (
            <span className={`mroom-page__problem ${titleClassName}`.trim()}>
              Which familiar task does this room solve?
            </span>
          ) : door.localPreviewOnly ? (
            <span className={`mroom-page__problem ${titleClassName}`.trim()}>{door.title}</span>
          ) : (
            <a
              className={`mroom-page__problem ${titleClassName}`.trim()}
              href={buildWorkspaceEntryUrl({ itemId: door.itemId })}
              title={
                density === 'chrome'
                  ? `Open ${door.title} in the studio · ${crumb}`
                  : `Open ${door.title} in the studio`
              }
            >
              {door.title}
            </a>
          )}
        </Title>
      </div>
      {/* Sibling so the buttons can sit beside the title, not inside the name. */}
      {launches}
      {density === 'full' ? detail : null}
    </div>
  );
}
