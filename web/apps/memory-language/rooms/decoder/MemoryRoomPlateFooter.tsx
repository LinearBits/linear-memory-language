import './memory-room-plate-footer.css';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import {
  memoryRoomCharacter,
  memoryRoomCharacterId,
} from '@/lib/memory/memoryRoomCharacterRegistry';
import type { MemoryRoomSpecSummary } from '@/lib/memory/roomSpec';
import { isEditableTarget } from '@/lib/utils/keyboard';
import {
  BIGO_CITY_CAST_SUMMARY_BY_ID,
  isBigOCityGuideId,
  type BigOCityGuideId,
} from '@/shell/memoryLanguageAccessSeam';
import { loadMemoryRoomPublicCast } from '@/shell/memoryLanguageContentSeam';
import { MemoryRoomCastCard, type MemoryRoomPlateFooterPerson } from './MemoryRoomCastCard';
import type { MemoryRoomCharacterRole, MemoryRoomSceneSpec } from '@/shell/memoryLanguageRoomSeam';

/** Professor Quest is the city guide `quest`. */
const CITY_GUIDE_ID: Readonly<Record<string, BigOCityGuideId>> = {
  'prof-quest': 'quest',
};

const CAST_CARD_DELAY_MS = 140;

const WITNESS_ACTION = 'The face carries the room — a retrieval aid, not a technique.';

const ROLE_LABEL: Readonly<Record<MemoryRoomCharacterRole, string | null>> = {
  anchor: 'Anchor',
  'co-anchor': 'Co-anchor',
  support: 'Support',
  witness: 'Witness',
  // Lights the room from outside the frame — not someone a learner can find in it.
  'off-frame-light': null,
};

function cityGuide(id: string) {
  const cityId = isBigOCityGuideId(id) ? id : CITY_GUIDE_ID[id];
  return cityId ? BIGO_CITY_CAST_SUMMARY_BY_ID[cityId] : undefined;
}

/** Drop a blank, a placeholder, or a line already said by the bio. */
function distinct(
  value: string | null | undefined,
  ...others: readonly (string | null | undefined)[]
): string {
  const trimmed = value?.trim() ?? '';
  if (!trimmed || /^in frame\.?$/i.test(trimmed)) return '';
  const key = trimmed.toLowerCase();
  if (others.some((other) => (other?.trim().toLowerCase() ?? '') === key)) return '';
  return trimmed;
}

/**
 * Escape typed into a field (the notes box reverts on it) or inside a dialog
 * opened above the plate (the jump palette) is theirs, not the cast card's:
 * swallowing it left the palette open and the edit unreverted.
 */
function escapeBelongsElsewhere(
  target: EventTarget | null,
  footer: HTMLElement | null,
  card: HTMLElement | null,
): boolean {
  if (!(target instanceof Element)) return false;
  if (footer?.contains(target) || card?.contains(target)) return false;
  if (isEditableTarget(target)) return true;
  const dialog = target.closest(
    '[role="dialog"], [role="alertdialog"], [aria-modal="true"], dialog',
  );
  return Boolean(dialog && !(footer && dialog.contains(footer)));
}

function prefersReducedMotion(): boolean {
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Who is painted into this plate, in the scene's own order, once each. */
export function memoryRoomPlatePeople(
  scene: Pick<MemoryRoomSceneSpec, 'characters'>,
): readonly MemoryRoomPlateFooterPerson[] {
  const seen = new Set<string>();
  const people: MemoryRoomPlateFooterPerson[] = [];
  for (const character of scene.characters) {
    const role = ROLE_LABEL[character.role];
    if (!role || character.role === 'off-frame-light' || seen.has(character.id)) continue;
    seen.add(character.id);
    const profile = memoryRoomCharacter(character.id);
    if (!profile) continue;
    const portrait = profile.portrait;
    const guide = cityGuide(profile.id);
    const witness = character.role === 'witness';
    const bio = guide?.description ?? profile.recognize;
    const action = distinct(character.action, bio) || (witness ? WITNESS_ACTION : '');
    const meaning = witness ? '' : distinct(character.beaconMeaning, action, bio);
    const beacon = witness ? null : distinct(character.beaconName) || null;
    const owns = witness ? null : profile.owns;
    const title = guide?.title ?? (witness ? 'Retrieval aid' : profile.owns);
    people.push({
      id: profile.id,
      name: profile.name,
      role,
      roleId: character.role,
      title,
      bio,
      action,
      beacon,
      meaning: meaning || null,
      technique: guide && owns && owns !== title ? owns : null,
      avatar:
        portrait.status === 'available'
          ? portrait.card
            ? { src: portrait.card.src, srcSet: portrait.card.srcSet, sizes: '24px' }
            : { src: portrait.url }
          : null,
    });
  }
  return people;
}

/**
 * The public cast index records for a problem's own painting —
 * public, static, and there before (or without) the authored decode loads.
 */
export function memoryRoomSummaryCharacters(
  summary: Pick<MemoryRoomSpecSummary, 'owner' | 'performers' | 'cast' | 'witness'>,
): MemoryRoomSceneSpec['characters'] {
  const ordered: Array<[string | null, MemoryRoomCharacterRole]> = [
    [summary.owner, 'anchor'],
    ...summary.performers.map((name): [string, MemoryRoomCharacterRole] => [name, 'anchor']),
    ...summary.cast
      .filter((name) => name !== summary.witness)
      .map((name): [string, MemoryRoomCharacterRole] => [name, 'support']),
    [summary.witness, 'witness'],
  ];
  return ordered.flatMap(([alias, role]) => {
    const id = alias ? memoryRoomCharacterId(alias) : null;
    return id ? [{ id, role, mode: '', action: '' }] : [];
  });
}

/**
 * Falls back to public character credits while the authored scene has no cast.
 * Loaded on demand so the dialog chunk does not carry all 381 casts.
 */
const EMPTY_CHARACTERS: MemoryRoomSceneSpec['characters'] = [];

function useSummaryCharacters(
  problemId: string | null | undefined,
  pluginId: string | null | undefined,
  wanted: boolean,
): MemoryRoomSceneSpec['characters'] {
  const runtime = useAppRuntime();
  const castQuery = useQuery(
    {
      queryKey: ['memory-language', 'public-cast'],
      queryFn: () => loadMemoryRoomPublicCast(),
      enabled: wanted && Boolean(problemId),
      staleTime: Infinity,
      retry: false,
    },
    runtime.queryClient,
  );
  return useMemo(() => {
    if (!wanted || !problemId || !castQuery.data) return EMPTY_CHARACTERS;
    const { MEMORY_ROOM_PUBLIC_CAST, MEMORY_ROOM_PUBLIC_CAST_ALIASES } = castQuery.data;
    const resolve = (id: string | null | undefined) => {
      const key = id?.trim();
      if (!key) return undefined;
      const canonical = Object.prototype.hasOwnProperty.call(MEMORY_ROOM_PUBLIC_CAST, key)
        ? key
        : Object.prototype.hasOwnProperty.call(MEMORY_ROOM_PUBLIC_CAST_ALIASES, key)
          ? MEMORY_ROOM_PUBLIC_CAST_ALIASES[key]
          : undefined;
      return canonical ? MEMORY_ROOM_PUBLIC_CAST[canonical] : undefined;
    };
    const cast = resolve(problemId) ?? resolve(pluginId);
    return cast ? memoryRoomSummaryCharacters(cast) : EMPTY_CHARACTERS;
  }, [castQuery.data, pluginId, problemId, wanted]);
}

/**
 * Who is in the room, as small face-and-name chips floating in the plate's
 * lower-left corner — no room label, nothing that covers the painting.
 * Rendered inside the photo stage so it rides on the image, and steps aside
 * while the plate is covered for recall ("Who was there?" is a prompt).
 *
 * The chips take the pointer. The empty space around them does not, so a dot
 * in that corner still receives the hover. The card is portaled: the plate
 * clips overflow.
 */
export function MemoryRoomPlateFooter({
  scene,
  problemId,
  pluginId,
  ownPainting = false,
  concealed = false,
  className = '',
}: Readonly<{
  scene: Pick<MemoryRoomSceneSpec, 'characters'>;
  /** The problem the plate belongs to; only read when it is that problem's own painting. */
  problemId?: string | null | undefined;
  pluginId?: string | null | undefined;
  /** Another problem's or a technique room's plate must not borrow this problem's cast. */
  ownPainting?: boolean;
  concealed?: boolean;
  className?: string;
}>) {
  const authored = memoryRoomPlatePeople(scene);
  const fallback = useSummaryCharacters(problemId, pluginId, ownPainting && !authored.length);
  const people = authored.length ? authored : memoryRoomPlatePeople({ characters: fallback });
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const rootRef = useRef<HTMLUListElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const anchors = useRef(new Map<string, HTMLButtonElement>());
  const hoverTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);
  const cardId = useId();
  const shownId = hoveredId ?? pinnedId;
  const shown = people.find((person) => person.id === shownId) ?? null;

  useEffect(
    () => () => {
      if (hoverTimer.current != null) window.clearTimeout(hoverTimer.current);
      if (closeTimer.current != null) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (!concealed) return;
    if (hoverTimer.current != null) window.clearTimeout(hoverTimer.current);
    if (closeTimer.current != null) window.clearTimeout(closeTimer.current);
    hoverTimer.current = null;
    closeTimer.current = null;
    setHoveredId(null);
    setPinnedId(null);
  }, [concealed]);

  useEffect(() => {
    setHoveredId((current) =>
      current && people.some((person) => person.id === current) ? current : null,
    );
    setPinnedId((current) =>
      current && people.some((person) => person.id === current) ? current : null,
    );
  }, [people]);

  useEffect(() => {
    if (!shownId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (escapeBelongsElsewhere(event.target, rootRef.current, cardRef.current)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      setPinnedId(null);
      setHoveredId(null);
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [shownId]);

  useEffect(() => {
    if (!pinnedId) return;
    const onDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (rootRef.current?.contains(target) || cardRef.current?.contains(target)) return;
      if (hoverTimer.current != null) window.clearTimeout(hoverTimer.current);
      if (closeTimer.current != null) window.clearTimeout(closeTimer.current);
      hoverTimer.current = null;
      closeTimer.current = null;
      setPinnedId(null);
      setHoveredId(null);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [pinnedId]);

  if (concealed || !people.length) return null;

  const clearTimer = (timer: { current: number | null }) => {
    if (timer.current == null) return;
    window.clearTimeout(timer.current);
    timer.current = null;
  };

  const reveal = (id: string, immediate = false) => {
    clearTimer(hoverTimer);
    clearTimer(closeTimer);
    if (immediate || prefersReducedMotion()) {
      setHoveredId(id);
      return;
    }
    hoverTimer.current = window.setTimeout(() => {
      hoverTimer.current = null;
      setHoveredId(id);
    }, CAST_CARD_DELAY_MS);
  };

  // The card sits just above the chip. A short grace lets the pointer cross
  // that gap without the card vanishing on the way.
  const conceal = (id: string) => {
    clearTimer(hoverTimer);
    clearTimer(closeTimer);
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null;
      setHoveredId((current) => (current === id ? null : current));
    }, CAST_CARD_DELAY_MS);
  };

  return (
    <>
      <ul
        ref={rootRef}
        className={`mroom-plate-footer ${className}`.trim()}
        aria-label="Characters in this painting"
        data-memory-room-plate-footer
      >
        {people.map((person) => {
          const open = shownId === person.id;
          return (
            <li key={person.id} data-character={person.id}>
              <button
                tabIndex={0}
                type="button"
                className="mroom-plate-footer__person"
                data-role={person.roleId}
                data-open={open ? 'true' : 'false'}
                data-pinned={pinnedId === person.id ? 'true' : 'false'}
                aria-expanded={open}
                aria-label={`${person.name}, ${person.role}`}
                aria-describedby={open ? cardId : undefined}
                ref={(node) => {
                  if (node) anchors.current.set(person.id, node);
                  else anchors.current.delete(person.id);
                }}
                onPointerEnter={() => reveal(person.id)}
                onPointerLeave={() => conceal(person.id)}
                onFocus={() => reveal(person.id, true)}
                onBlur={() => conceal(person.id)}
                onClick={() => {
                  const closing = pinnedId === person.id;
                  setPinnedId(closing ? null : person.id);
                  if (closing) setHoveredId(null);
                }}
              >
                <span className="mroom-plate-footer__avatar" aria-hidden="true">
                  {person.avatar ? (
                    <img
                      src={person.avatar.src}
                      srcSet={person.avatar.srcSet}
                      sizes={person.avatar.sizes}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span>{person.name.slice(0, 1)}</span>
                  )}
                </span>
                <span className="mroom-plate-footer__name">{person.name}</span>
                <span className="sr-only">, {person.role}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {shown ? (
        <MemoryRoomCastCard
          person={shown}
          pinned={pinnedId === shown.id}
          cardId={cardId}
          anchor={anchors.current.get(shown.id) ?? null}
          cardRef={cardRef}
          onPointerEnter={() => reveal(shown.id, true)}
          onPointerLeave={() => {
            if (pinnedId !== shown.id) conceal(shown.id);
          }}
        />
      ) : null}
    </>
  );
}
