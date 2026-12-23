import { memoryRoomCharacter } from '@/surfaces/learning/learn/memory-room/decoder/characterRegistry';
import { useMemoryRoomFocusTarget } from './MemoryRoomFocusTargets';
import { useMemoryRoomScene } from './MemoryRoomSceneProvider';
import { focusFor, focusMatches, relatedHotspot } from '../study/studyFocus';
import type { MemoryRoomSceneCharacter } from '@/surfaces/learning/learn/memory-room/decoder/types';

export type MemoryRoomCharacterCardClasses = Readonly<{
  root: string;
  portrait: string;
  copy: string;
  head: string;
  row: string;
  meta: string;
  portraitNote?: string;
}>;

/**
 * One person in frame: portrait, role, what they are doing here and what that
 * means. Pointing at the card lights their dot; clicking pins it. The rail
 * and the scene explorer dress it differently, so the class names are theirs.
 */
export function MemoryRoomCharacterCard({
  character,
  classes,
  showMode = false,
  showPortraitNote = false,
  linkHotspot = true,
  onPin,
}: Readonly<{
  character: MemoryRoomSceneCharacter;
  classes: MemoryRoomCharacterCardClasses;
  showMode?: boolean;
  showPortraitNote?: boolean;
  /** False keeps the card from naming a dot that is not on the plate right now. */
  linkHotspot?: boolean;
  /** Runs before the pin — the rail ends a walk here. */
  onPin?: () => void;
}>) {
  const { spec, activeFocus, pinnedFocus, previewFocus, pinFocus, domId } = useMemoryRoomScene();
  const targetId = useMemoryRoomFocusTarget(domId('character', character.id));
  if (!spec) return null;
  const profile = memoryRoomCharacter(character.id);
  const technique = character.role === 'witness' ? null : (character.beaconName ?? profile.owns);
  const meta = [technique, character.face].filter(Boolean).join(' · ');
  const hotspot = relatedHotspot(spec, { characterId: character.id });
  const focus = focusFor(hotspot, { characterId: character.id });
  const active = focusMatches(activeFocus, focus);
  const pinned = focusMatches(pinnedFocus, focus);

  return (
    <button
      tabIndex={0}
      type="button"
      className={classes.root}
      id={targetId}
      data-role={character.role}
      data-active={active ? 'true' : 'false'}
      aria-pressed={pinned}
      aria-controls={hotspot && linkHotspot ? domId('hotspot', hotspot.id) : undefined}
      onPointerEnter={() => previewFocus(focus)}
      onPointerLeave={() => previewFocus(null)}
      onFocus={() => previewFocus(focus)}
      onBlur={() => previewFocus(null)}
      onClick={() => {
        onPin?.();
        pinFocus(focus);
      }}
    >
      <span className={classes.portrait} aria-hidden="true">
        {profile.portrait.status === 'available' ? (
          <img
            src={profile.portrait.card?.src ?? profile.portrait.url}
            srcSet={profile.portrait.card?.srcSet}
            sizes={profile.portrait.card?.sizes}
            alt=""
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span>{profile.name.slice(0, 1)}</span>
        )}
      </span>
      <span className={classes.copy}>
        <span className={classes.head}>
          <strong>{profile.name}</strong>
          <small data-role={character.role}>{character.role}</small>
        </span>
        <span className={classes.row}>
          <small>Here</small> {character.action}
        </span>
        {showMode ? (
          <span className={classes.row}>
            <small>Mode</small> {character.mode}
          </span>
        ) : null}
        {/* Grammar v2.0: the technique belongs to the beacon the person performs,
            never to the person. A spec that names one answers "what does this
            mean"; the registry's own line is the older, human-centric claim.
            A witness performs no beacon — their face is the cue, and the
            cast member's own technique must not leak in. */}
        {character.role === 'witness' ? (
          <span className={classes.row}>
            <small>Reacts</small> A retrieval aid. The face carries the room, not a technique.
          </span>
        ) : character.beaconMeaning ? (
          <span className={classes.row}>
            <small>Means</small> {character.beaconMeaning}
          </span>
        ) : (
          <span className={classes.row}>
            <small>Recognize</small> {profile.recognize}
          </span>
        )}
        {meta ? <span className={classes.meta}>{meta}</span> : null}
        {showPortraitNote && profile.portrait.status === 'pending' ? (
          <span className={classes.portraitNote}>Portrait pending · {profile.portrait.reason}</span>
        ) : null}
      </span>
    </button>
  );
}
