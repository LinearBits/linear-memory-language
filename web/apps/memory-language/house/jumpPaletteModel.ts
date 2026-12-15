/**
 * What a typed jump means: which doors it names, and whether it names a slice
 * of the house worth walking.
 *
 * The house is a walk, not a list (grammar §5b), and that is the right default
 * — but a learner who already knows the room they want should not have to page
 * past forty doors to reach it. Searching is the escape hatch, not the way in,
 * so this ranks over the doors the walk already knows rather than over a second
 * index of its own.
 *
 * The scorer is the app's, deliberately: a room's title IS its problem's title,
 * and a learner who types "two sum" here should get the same ordering they get
 * in global search. Imported from `@/lib/search/score` rather than the barrel,
 * which would drag the client search index (and the catalog it builds over)
 * onto this page's graph for two functions.
 */
import { useSyncExternalStore } from 'react';
import { usePersonalizationAccess } from '@/hooks/usePersonalizationAccess';
import type { WalkScope } from '@/lib/navigation/memoryRoomsRoute';
import { compactSearchText, parseSearchTerms, scoreDocument } from '@/lib/search/score';
import type { SearchDocument } from '@/lib/search/types';
import { onAccountStateCleared } from '@/lib/session/accountStateCleared';
import { STORAGE_KEYS } from '@/store/storageKeys';
import { canonicalItemId } from '@/lib/content/itemAliases';
import type { JumpPaletteAction } from './hud/paletteActions';
import type {
  MemoryRoomDoor,
  MemoryRoomWalk,
} from '@/surfaces/learning/learn/memory-rooms/useMemoryRoomWalk';
import { doorInScope, walkScopeLabel } from './walkScope';
// Storage goes through `@/store/persistence/storage`, not bare `localStorage`:
// a blocked or full write was swallowed here, so the learner's work silently
// failed to persist with nothing to say so. These helpers record the failure
// for `StorageWriteFailureNotice`. Keys and JSON format are unchanged.
import { readStorageText, removeStorageValue, writeStorageText } from '@/store/persistence/storage';

/**
 * The house's own words for its places: a course is a wing, a topic is a floor.
 * The facet tokens use those words because the page does, and a filter that
 * spoke the catalog's language ("course:") would be a second vocabulary for a
 * thing the learner already has a name for.
 */
export type JumpFacets = Readonly<{
  /** Course, matched loosely against title and id. */
  wing?: string | undefined;
  /** Topic, matched loosely against title and id. */
  floor?: string | undefined;
  /** Exact difficulty, lowercased. */
  difficulty?: string | undefined;
}>;

export type ParsedJumpQuery = Readonly<{
  /** What is left to rank on once the filters are taken out. */
  terms: string;
  facets: JumpFacets;
}>;

/** Rows a single query may return. Long enough to scroll, short enough to scan. */
const JUMP_RESULT_LIMIT = 40;

const DIFFICULTY_TOKENS = new Set(['easy', 'medium', 'hard']);

/**
 * Filters are read off the FRONT of the query only.
 *
 * Anywhere-parsing would be friendlier right up to the first learner searching
 * for a problem with "hard" in its title and getting a difficulty filter they
 * never asked for. Leading tokens are unambiguous: nothing else can be there
 * yet. A facet value is one token — `floor:graphs`, not `floor:graph theory` —
 * because matching is substring anyway, so the first word is enough.
 */
export function parseJumpQuery(raw: string): ParsedJumpQuery {
  const tokens = raw.trim().split(/\s+/).filter(Boolean);
  const facets: { wing?: string; floor?: string; difficulty?: string } = {};
  let index = 0;
  for (; index < tokens.length; index += 1) {
    const token = tokens[index]!.toLowerCase();
    if (DIFFICULTY_TOKENS.has(token)) {
      facets.difficulty = token;
      continue;
    }
    const colon = token.indexOf(':');
    if (colon <= 0) break;
    const value = token.slice(colon + 1);
    if (!value) break;
    const key = token.slice(0, colon);
    if (key === 'wing') facets.wing = value;
    else if (key === 'floor') facets.floor = value;
    else break;
  }
  return { terms: tokens.slice(index).join(' '), facets };
}

function hasJumpFacets(facets: JumpFacets): boolean {
  return Boolean(facets.wing || facets.floor || facets.difficulty);
}

/**
 * A place matches on either its name or its id, punctuation-insensitively —
 * "two pointers", "two-pointers" and "twopointers" are one floor to everyone
 * except a string comparison.
 */
function matchesPlace(needle: PlaceNeedle, title: string, id: string): boolean {
  const haystack = `${title} ${id}`.toLowerCase();
  if (haystack.includes(needle.text)) return true;
  return needle.compact.length > 0 && compactSearchText(haystack).includes(needle.compact);
}

/** A facet value with its compact form, derived once per query rather than once per door. */
type PlaceNeedle = Readonly<{ text: string; compact: string }>;

function placeNeedle(text: string): PlaceNeedle {
  return { text, compact: compactSearchText(text) };
}

function jumpFacetMatcher(facets: JumpFacets): (door: MemoryRoomDoor) => boolean {
  const wing = facets.wing ? placeNeedle(facets.wing) : null;
  const floor = facets.floor ? placeNeedle(facets.floor) : null;
  const { difficulty } = facets;
  return (door) => {
    if (wing && !matchesPlace(wing, door.courseTitle, door.courseId)) return false;
    if (floor && !matchesPlace(floor, door.topicTitle, door.topicId)) return false;
    // A room with no difficulty on its catalog item is not "Easy"; it is outside
    // every difficulty filter, exactly as `doorInScope` reads it.
    if (difficulty && (door.difficulty ?? '').toLowerCase() !== difficulty) return false;
    return true;
  };
}

export function doorMatchesJumpFacets(door: MemoryRoomDoor, facets: JumpFacets): boolean {
  return jumpFacetMatcher(facets)(door);
}

/**
 * Documents are cached per door for the same reason the scorer caches its field
 * blobs: this runs over the whole house on every keystroke, and a door object
 * is stable for as long as the catalog snapshot that built it.
 */
const documents = new WeakMap<MemoryRoomDoor, SearchDocument>();

function jumpDocument(door: MemoryRoomDoor): SearchDocument {
  const cached = documents.get(door);
  if (cached) return cached;
  const doc: SearchDocument = {
    kind: 'problem',
    id: door.itemId,
    title: door.title,
    subtitle: `${door.courseTitle} › ${door.topicTitle}`,
    keywords: [door.difficulty ?? '', door.courseTitle, door.topicTitle, door.itemId].filter(
      Boolean,
    ),
  };
  documents.set(door, doc);
  return doc;
}

/**
 * Doors for a query, best first.
 *
 * An empty query keeps the source order rather than inventing a ranking of its
 * own — the source IS house order (or recents ahead of it), and any other
 * arrangement would be a claim about relevance that nothing was typed to
 * support.
 */
/**
 * Ranked doors, and how many actually matched.
 *
 * `matched` is reported alongside because the list is capped: printing the
 * capped length as the match count told a learner searching a 381-door house
 * that exactly 40 rooms matched "a", every time.
 */
export type JumpRanking = Readonly<{ doors: readonly MemoryRoomDoor[]; matched: number }>;

export function rankJumpDoors(
  doors: readonly MemoryRoomDoor[],
  query: ParsedJumpQuery,
  limit: number = JUMP_RESULT_LIMIT,
): JumpRanking {
  const filtered = hasJumpFacets(query.facets)
    ? doors.filter(jumpFacetMatcher(query.facets))
    : doors;
  const terms = parseSearchTerms(query.terms);
  if (terms.length === 0) return { doors: filtered.slice(0, limit), matched: filtered.length };

  const scored: { door: MemoryRoomDoor; score: number }[] = [];
  for (const door of filtered) {
    const score = scoreDocument(jumpDocument(door), terms);
    if (score > 0) scored.push({ door, score });
  }
  // Ties break on house order, so two equally-good matches still read as a walk.
  scored.sort((a, b) => b.score - a.score || a.door.ordinal - b.door.ordinal);
  return { doors: scored.slice(0, limit).map((entry) => entry.door), matched: scored.length };
}

/**
 * House order with the last few jumps lifted to the front.
 *
 * Only ever used for an EMPTY query: with something typed, the score decides,
 * and a recent visit is not evidence about a word you just wrote. The tail is
 * untouched house order, so the palette opens on the house you actually live in
 * rather than on a private list of six.
 */
export function recentDoorsFirst(
  house: MemoryRoomWalk,
  recents: readonly string[],
): readonly MemoryRoomDoor[] {
  if (!recents.length) return house.doors;
  const lifted: MemoryRoomDoor[] = [];
  const seen = new Set<string>();
  for (const id of recents) {
    // A remembered id can name a door that no longer exists, or the same door
    // under a second name (plugin id, room key) — resolve then dedupe.
    const door = house.door(id);
    if (!door || seen.has(door.itemId)) continue;
    seen.add(door.itemId);
    lifted.push(door);
  }
  if (!lifted.length) return house.doors;
  return [...lifted, ...house.doors.filter((door) => !seen.has(door.itemId))];
}

export type JumpScopeSuggestion = Readonly<{
  scope: WalkScope;
  /** The place's own name, as the pager would print it. */
  label: string;
  /** Doors in that scope, house-wide — including any this viewer cannot open. */
  doors: number;
}>;

/**
 * The one place a filter names, when it names exactly one.
 *
 * This row is how scoping gets discovered: nothing else on the page says out
 * loud that you can walk one floor instead of the house. An ambiguous filter
 * ("wing:s") offers nothing rather than guessing — an offer to walk the wrong
 * wing is worse than no offer.
 */
export function jumpScopeSuggestion(
  house: readonly MemoryRoomDoor[],
  facets: JumpFacets,
): JumpScopeSuggestion | null {
  // Narrowest first: a query naming both a wing and one of its floors means the
  // floor, since scoping to the wing would leave the floor's own filter unspent.
  return (
    solePlace(house, facets.floor, 'topic', (door) => [door.topicTitle, door.topicId]) ??
    solePlace(house, facets.wing, 'course', (door) => [door.courseTitle, door.courseId]) ??
    // A difficulty token names its scope outright — there is nothing to
    // disambiguate, only doors to count.
    (facets.difficulty ? describeScope(house, { kind: 'difficulty', id: facets.difficulty }) : null)
  );
}

function solePlace(
  house: readonly MemoryRoomDoor[],
  needle: string | undefined,
  kind: 'course' | 'topic',
  placeOf: (door: MemoryRoomDoor) => readonly [title: string, id: string],
): JumpScopeSuggestion | null {
  if (!needle) return null;
  const place = placeNeedle(needle);
  const ids = new Set<string>();
  for (const door of house) {
    const [title, id] = placeOf(door);
    if (matchesPlace(place, title, id)) ids.add(id);
    if (ids.size > 1) return null;
  }
  const id = [...ids][0];
  return id ? describeScope(house, { kind, id }) : null;
}

function describeScope(
  house: readonly MemoryRoomDoor[],
  scope: WalkScope,
): JumpScopeSuggestion | null {
  // Counted with the scope's own predicate, so the number on the row is the
  // number of doors the scoped walk will actually hold.
  const doors = house.filter((door) => doorInScope(door, scope));
  if (!doors.length) return null;
  return { scope, label: walkScopeLabel(scope, doors), doors: doors.length };
}

/**
 * Command mode: a query that opens with `>` asks for an action, not a door.
 * Returns what follows the `>`, lowercased, or null for an ordinary search.
 */
export function parseActionQuery(raw: string): string | null {
  const trimmed = raw.trim();
  return trimmed.startsWith('>') ? trimmed.slice(1).trim().toLowerCase() : null;
}

/** The order the palette prints its action groups in. */
const ACTION_GROUP_ORDER: readonly JumpPaletteAction['group'][] = ['Room', 'House', 'Practice'];

/**
 * Actions whose label holds every typed word, grouped in palette order and
 * otherwise left in the order their owners registered them. Nothing is scored:
 * a dozen labels do not need a ranking, and a list that reshuffled itself as
 * you typed would be harder to scan than the dozen.
 */
export function rankActions<A extends Pick<JumpPaletteAction, 'label' | 'group'>>(
  actions: readonly A[],
  needle: string,
): readonly A[] {
  const words = needle.toLowerCase().split(/\s+/).filter(Boolean);
  const matching = words.length
    ? actions.filter((action) => {
        const label = action.label.toLowerCase();
        return words.every((word) => label.includes(word));
      })
    : actions;
  return ACTION_GROUP_ORDER.flatMap((group) => matching.filter((action) => action.group === group));
}

/**
 * Recent jumps.
 *
 * A convenience, not learning state: this is "where was I heading a minute
 * ago", so it is a short list of ids, capped, and losing it costs nothing. It
 * still follows the recall log's store shape — identity-stable snapshots for
 * `useSyncExternalStore`, a validator on read, cross-tab notification — because
 * a second, looser pattern for the same job is how stores drift apart.
 */
export const MEMORY_ROOMS_JUMP_RECENTS_KEY = STORAGE_KEYS.MEMORY_ROOMS_JUMP_RECENTS;

/** Short enough that the list is still readable at a glance when it opens. */
const MAX_RECENTS = 6;

const EMPTY_RECENTS: readonly string[] = [];

type Listener = () => void;
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === MEMORY_ROOMS_JUMP_RECENTS_KEY || event.key === null) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

function readRecents(): readonly string[] {
  try {
    const raw = readStorageText(MEMORY_ROOMS_JUMP_RECENTS_KEY);
    if (!raw) return EMPTY_RECENTS;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_RECENTS;
    const clean = [
      ...new Set(
        parsed
          .filter((id): id is string => typeof id === 'string' && id.length > 0)
          .map(canonicalItemId),
      ),
    ];
    return clean.length ? clean.slice(0, MAX_RECENTS) : EMPTY_RECENTS;
  } catch {
    return EMPTY_RECENTS;
  }
}

let cacheRaw: string | null = null;
let cacheParsed: readonly string[] = EMPTY_RECENTS;
let temporaryRecents: readonly string[] = EMPTY_RECENTS;

onAccountStateCleared(() => {
  temporaryRecents = EMPTY_RECENTS;
  emit();
});

/** getSnapshot must hold its reference until the store really changes. */
function recentsCache(): readonly string[] {
  let raw: string | null = null;
  try {
    raw = readStorageText(MEMORY_ROOMS_JUMP_RECENTS_KEY);
  } catch {
    raw = null;
  }
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    cacheParsed = readRecents();
  }
  return cacheParsed;
}

export function jumpRecents(savePersonalization = true): readonly string[] {
  return savePersonalization ? readRecents() : temporaryRecents;
}

/** Most recent first, no duplicates — jumping back to a door promotes it. */
export function rememberJump(itemId: string, savePersonalization = true): void {
  if (!itemId) return;
  const next = [
    itemId,
    ...jumpRecents(savePersonalization).filter((held) => held !== itemId),
  ].slice(0, MAX_RECENTS);
  if (savePersonalization) {
    try {
      writeStorageText(MEMORY_ROOMS_JUMP_RECENTS_KEY, JSON.stringify(next));
    } catch {
      // Private mode or a full store: the jump simply is not remembered.
    }
  } else {
    temporaryRecents = next;
  }
  emit();
}

export function useJumpRecents(): readonly string[] {
  const { canMark } = usePersonalizationAccess();
  const saved = useSyncExternalStore(subscribe, recentsCache, () => EMPTY_RECENTS);
  const temporary = useSyncExternalStore(
    subscribe,
    () => temporaryRecents,
    () => EMPTY_RECENTS,
  );
  return canMark ? saved : temporary;
}

/** Test hygiene: clear the list and notify subscribers. */
export function resetJumpRecentsForTests(): void {
  try {
    removeStorageValue(MEMORY_ROOMS_JUMP_RECENTS_KEY);
  } catch {
    // Nothing to clear.
  }
  cacheRaw = null;
  cacheParsed = EMPTY_RECENTS;
  temporaryRecents = EMPTY_RECENTS;
  emit();
}
