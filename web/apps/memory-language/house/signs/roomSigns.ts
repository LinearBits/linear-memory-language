import { useMemo } from 'react';
import { createRuntimeToken, type AppRuntime } from '@/lib/runtime/appRuntimeTypes';
import { useAppRuntime } from '@/lib/runtime/RuntimeContext';
import { resolveLanguageMeta } from '@/lib/editor/languageCatalog';
import { cipherArtKey, settingArtId } from '@/lib/memory/cipherArtKeys';
import {
  BEACON_GLYPHS,
  FAMILY_GLYPHS,
  OWNER_GLYPHS,
  RUG_ART,
  TONE_SWATCHES,
  settingGlyph,
} from '@/lib/memory/memoryLanguageGlyphs';
import { modifierArtSlug, quizQuestionIdFor } from '@/lib/memory/memoryLanguageSigns';
import { memoryRoomCharacter } from '@/lib/memory/memoryRoomCharacterRegistry';
import {
  MEMORY_ROOM_CLIMB_RUNS,
  memoryRoomClimbKey,
  type MemoryRoomClimbKey,
  type MemoryRoomLexiconBeacon,
  type MemoryRoomPayload,
} from '@/lib/memory/roomSpec';
import { useMemoryRoomStudy } from '../../rooms/house';
import {
  humanizeSlot,
  orderedFacts,
  relatedHotspot,
  useMemoryRoomScene,
  type CueLineMatch,
  type MemoryRoomGrammarSlot,
  type MemoryRoomSceneFact,
  type MemoryRoomSceneFocus,
  type MemoryRoomSceneSpec,
} from '../../rooms/houseConsole';
import { useOptionalRoomConsole } from '../console/consoleContext';
import { signLane, type SignLane } from './lanes';

/**
 * One cue of the room sentence, read as a sign of the memory language.
 *
 * The room's facts say what is in the painting; a sign says which entry of the
 * public cipher that object IS, so the same beacon or prop is recognisably the
 * same thing in every room it appears in. Two keys, because the cipher's art
 * and the City Decoder's questions do not always agree: the climb and the rug
 * are drawn with the v2.0 glyphs the decoder's copy describes (never the v2.5
 * crops, which contradict it), yet they are still trained through the v2.5
 * questions.
 */
export type RoomSign = Readonly<{
  factId: string;
  slot: MemoryRoomGrammarSlot;
  lane: SignLane;
  /** Position in the read order — the walk's index for this cue. */
  order: number;
  /** The number the plate prints on this cue's dot. */
  dotNumber: number | null;
  hotspotId: string | null;
  placement: 'authored' | 'measured' | 'derived' | null;
  standIn: boolean;
  label: string;
  value: string;
  /** Display art in the public cipher manifest. Never set for the climb or the rug. */
  artKey: string | null;
  /** The v2.0 glyph drawn in place of art for the climb and the rug. */
  svg: 'climb' | 'rug' | null;
  /** What a drawn sign is keyed by: the climb bucket, the rug's difficulty, the tone's register. */
  drawKey: string | null;
  /** Fallback glyph when there is no art to show. */
  glyph: string;
  /** The cipher key the City Decoder trains this sign under. */
  trainKey: string | null;
  questionId: string | null;
  name: string;
  kindLabel: string;
  /** The beacon family, for a beacon sign. */
  family: string | null;
  meaning: string | null;
  /** Humans performing a beacon: a retrieval aid, never the owner of the move. */
  carriedBy: readonly string[];
  code: string | null;
  hasCode: boolean;
  codeLines: number;
}>;

type SignArt = Pick<
  RoomSign,
  | 'artKey'
  | 'svg'
  | 'drawKey'
  | 'glyph'
  | 'trainKey'
  | 'name'
  | 'kindLabel'
  | 'family'
  | 'meaning'
  | 'carriedBy'
>;

type SignContext = Readonly<{
  spec: MemoryRoomSceneSpec;
  payload: MemoryRoomPayload | null;
  beacons: ReadonlyMap<string, MemoryRoomLexiconBeacon>;
}>;

/** The grammar's owners perform themselves (§3.1) and have no cipher crop of their own. */
const OWNERS = new Set(['badger', 'gigabyte', 'buffer']);

/** Cipher settings that were never cropped; the setting glyph stands in. */
const SETTINGS_WITHOUT_ART = new Set(['bike-stand']);

const NULL_BEACON = 'null-doorway';

/** Slots with no cipher entry are drawn as their lane's glyph. */
const SLOT_GLYPHS: Readonly<Record<MemoryRoomGrammarSlot, string>> = {
  setting: '🚪',
  anchor: '✦',
  support: '✦',
  witness: '👀',
  data: '🗃️',
  modifier: '🏷️',
  prop: '🧩',
  oddity: '✨',
  turn: '💡',
  tone: '🎨',
  climb: '🪜',
  rug: '🧶',
  trap: '🚫',
  null: '🚪',
  route: '🧭',
  locus: '📍',
};

const NO_ART = {
  artKey: null,
  svg: null,
  drawKey: null,
  trainKey: null,
  family: null,
  meaning: null,
  carriedBy: [],
} as const;

function sentenceCase(value: string): string {
  const text = value.trim();
  return text ? text[0]!.toUpperCase() + text.slice(1) : text;
}

function beaconArt(
  beacon: MemoryRoomLexiconBeacon | undefined,
  id: string,
  fact: MemoryRoomSceneFact,
  carriedBy: readonly string[],
): SignArt {
  const key = cipherArtKey.beacon(id);
  return {
    artKey: key,
    svg: null,
    drawKey: null,
    glyph: BEACON_GLYPHS[id] ?? (beacon ? FAMILY_GLYPHS[beacon.family] : undefined) ?? '✦',
    trainKey: key,
    name: beacon?.name ?? humanizeSlot(id),
    kindLabel: beacon ? `Beacon · ${beacon.family}` : 'Beacon',
    family: beacon?.family ?? null,
    meaning: beacon?.meaning ?? fact.detail ?? null,
    carriedBy,
  };
}

/** The humans in frame performing this beacon — named, never credited with it. */
function performersOf(spec: MemoryRoomSceneSpec, beaconId: string): readonly string[] {
  return spec.characters
    .filter(
      (character) =>
        character.beaconId === beaconId &&
        (character.role === 'anchor' ||
          character.role === 'co-anchor' ||
          character.role === 'support'),
    )
    .map((character) => memoryRoomCharacter(character.id).name);
}

function performerArt(fact: MemoryRoomSceneFact, context: SignContext): SignArt {
  const id = fact.cueId;
  if (!id)
    return {
      ...NO_ART,
      glyph: SLOT_GLYPHS[fact.slot],
      name: fact.slot === 'anchor' ? fact.value : fact.label,
      kindLabel: 'Act',
    };
  if (id === 'mr-null') return nullArt(fact, context);
  if (OWNERS.has(id)) {
    const owner = context.payload?.referencedLexicon.characters.find((entry) => entry.id === id);
    return {
      ...NO_ART,
      glyph: OWNER_GLYPHS[id] ?? '✦',
      name: owner?.name ?? humanizeSlot(id),
      kindLabel: 'Owner · performs himself',
      meaning: fact.detail ?? null,
    };
  }
  return beaconArt(context.beacons.get(id), id, fact, performersOf(context.spec, id));
}

function nullArt(fact: MemoryRoomSceneFact, context: SignContext): SignArt {
  const beacon = context.beacons.get(NULL_BEACON);
  return {
    ...beaconArt(beacon, NULL_BEACON, fact, []),
    name: beacon?.name ?? 'Mr. Null',
    meaning: beacon?.meaning ?? fact.detail ?? null,
  };
}

function settingArt(fact: MemoryRoomSceneFact, context: SignContext): SignArt {
  const setting = context.payload?.referencedLexicon.settings.find(
    (entry) => entry.id === fact.cueId,
  );
  const structure = setting?.structure ?? null;
  const settingId = structure ? settingArtId(structure) : (fact.cueId ?? null);
  const key = settingId && !SETTINGS_WITHOUT_ART.has(settingId) ? `setting/${settingId}` : null;
  return {
    ...NO_ART,
    artKey: key,
    glyph: settingGlyph(structure ?? fact.value),
    trainKey: key,
    name: setting?.name ?? fact.label,
    kindLabel: 'Setting',
    meaning: structure ?? fact.value,
  };
}

function modifierArt(fact: MemoryRoomSceneFact): SignArt {
  const name = fact.cueId?.startsWith('modifier:') ? fact.cueId.slice('modifier:'.length) : '';
  const slug = name ? modifierArtSlug(name) : null;
  const key = slug ? `modifier/${slug}` : null;
  return {
    ...NO_ART,
    artKey: key,
    glyph: SLOT_GLYPHS.modifier,
    trainKey: key,
    name: fact.label,
    kindLabel: 'Modifier',
    meaning: fact.detail ?? null,
  };
}

function propArt(fact: MemoryRoomSceneFact, context: SignContext): SignArt {
  const prop = context.payload?.referencedLexicon.props.find((entry) => entry.id === fact.cueId);
  const key = fact.cueId ? cipherArtKey.prop(fact.cueId) : null;
  return {
    ...NO_ART,
    artKey: key,
    glyph: SLOT_GLYPHS.prop,
    trainKey: key,
    name: prop?.idea ?? fact.label,
    kindLabel: prop ? `Prop · ${prop.group}` : 'Prop',
    meaning: prop?.idea ?? null,
  };
}

function toneArt(fact: MemoryRoomSceneFact, context: SignContext): SignArt {
  const register = context.payload?.spec.tone.register ?? fact.value.split(' · ')[0] ?? '';
  const swatch = Object.keys(TONE_SWATCHES).find(
    (name) => name.toLowerCase() === register.trim().toLowerCase(),
  );
  return {
    ...NO_ART,
    drawKey: swatch ?? null,
    glyph: SLOT_GLYPHS.tone,
    trainKey: register ? cipherArtKey.tone(register) : null,
    name: sentenceCase(register) || fact.label,
    kindLabel: 'Tone',
  };
}

function climbArt(fact: MemoryRoomSceneFact, context: SignContext): SignArt {
  const climbKey: MemoryRoomClimbKey =
    (/O\(/i.test(fact.value) ? memoryRoomClimbKey(fact.value) : null) ??
    context.payload?.summary.climbKey ??
    memoryRoomClimbKey(fact.value);
  return {
    ...NO_ART,
    svg: 'climb',
    drawKey: climbKey,
    glyph: SLOT_GLYPHS.climb,
    trainKey: `climb/${MEMORY_ROOM_CLIMB_RUNS[climbKey]}`,
    name: `Climb ${climbKey}`,
    kindLabel: 'Climb',
    meaning: fact.code ?? null,
  };
}

function rugArt(fact: MemoryRoomSceneFact, context: SignContext): SignArt {
  const authored =
    context.payload?.summary.rug.difficulty ?? fact.value.split(/\s+[·—]\s+/)[0] ?? '';
  const rug = RUG_ART.find((art) => art.difficulty.toLowerCase() === authored.trim().toLowerCase());
  const difficulty = rug?.difficulty ?? sentenceCase(authored);
  return {
    ...NO_ART,
    svg: 'rug',
    drawKey: rug?.difficulty ?? null,
    glyph: SLOT_GLYPHS.rug,
    trainKey: difficulty ? cipherArtKey.difficulty(difficulty) : null,
    name: `${difficulty} rug`,
    kindLabel: 'Rug',
  };
}

/**
 * The anchor's headline names who performs it ("Long arms, performed by
 * Ness"); the sign shows the move itself. The scene's performers carry it
 * too, so a room whose payload has not arrived still never names a human.
 */
function anchorMove(
  spec: MemoryRoomSceneSpec,
  payload: MemoryRoomPayload | null,
  fact: MemoryRoomSceneFact,
): string {
  return (
    payload?.spec.anchor.action ||
    spec.characters.find(
      (character) => character.role === 'anchor' || character.role === 'co-anchor',
    )?.action ||
    fact.value
  );
}

function artFor(fact: MemoryRoomSceneFact, context: SignContext): SignArt {
  switch (fact.slot) {
    case 'setting':
      return settingArt(fact, context);
    case 'anchor':
    case 'support':
      return performerArt(fact, context);
    case 'null':
      return nullArt(fact, context);
    case 'modifier':
      return modifierArt(fact);
    case 'prop':
      return propArt(fact, context);
    case 'tone':
      return toneArt(fact, context);
    case 'climb':
      return climbArt(fact, context);
    case 'rug':
      return rugArt(fact, context);
    case 'turn':
      return {
        ...NO_ART,
        glyph: SLOT_GLYPHS.turn,
        name: fact.value,
        kindLabel: 'The turn',
        meaning: context.spec.probe?.means ?? fact.code ?? null,
      };
    case 'witness':
      // A witness carries the room's reaction, not a move: no meaning, no
      // technique, and no name that could read as one.
      return { ...NO_ART, glyph: SLOT_GLYPHS.witness, name: 'Witness', kindLabel: 'Witness' };
    default:
      return {
        ...NO_ART,
        glyph: SLOT_GLYPHS[fact.slot],
        name: fact.value,
        kindLabel: humanizeSlot(fact.slot),
      };
  }
}

/** The room's signs, one per cue, in the order the sentence is read. */
export function buildRoomSigns({
  spec,
  payload,
  cueLines,
}: Readonly<{
  spec: MemoryRoomSceneSpec;
  payload: MemoryRoomPayload | null;
  cueLines: ReadonlyMap<string, CueLineMatch>;
}>): readonly RoomSign[] {
  const context: SignContext = {
    spec,
    payload,
    beacons: new Map(payload?.referencedLexicon.beacons.map((entry) => [entry.id, entry]) ?? []),
  };
  return orderedFacts(spec).flatMap((fact, order) => {
    const lane = signLane(fact.slot);
    if (!lane) return [];
    const hotspot = relatedHotspot(spec, { factId: fact.id });
    const art = artFor(fact, context);
    return [
      {
        factId: fact.id,
        slot: fact.slot,
        lane,
        order,
        dotNumber: hotspot ? spec.hotspots.indexOf(hotspot) + 1 : null,
        hotspotId: hotspot?.id ?? null,
        placement: hotspot ? (hotspot.placement ?? 'authored') : null,
        standIn: hotspot?.standIn === true,
        label: fact.label,
        value: fact.slot === 'anchor' ? anchorMove(spec, payload, fact) : fact.value,
        ...art,
        questionId: art.trainKey ? quizQuestionIdFor(art.trainKey) : null,
        code: fact.code ?? null,
        hasCode: Boolean(fact.code),
        codeLines: cueLines.get(fact.id)?.lines.length ?? 0,
      },
    ];
  });
}

const EMPTY_SIGNS: readonly RoomSign[] = [];

/*
 * Every surface that shows a sign (the ribbon, the lens, a glyph per strip
 * chip) asks for the same list, several of them per room. One build per
 * (spec, payload, cue lines) is shared rather than recomputed per caller.
 */
type CachedRoomSigns = Readonly<{
  payload: MemoryRoomPayload | null;
  cueLines: ReadonlyMap<string, CueLineMatch>;
  signs: readonly RoomSign[];
}>;

const ROOM_SIGNS_TOKEN = createRuntimeToken<WeakMap<MemoryRoomSceneSpec, CachedRoomSigns>>(
  'memory-language/roomSigns',
);

function roomSignsFor(
  runtime: AppRuntime,
  spec: MemoryRoomSceneSpec,
  payload: MemoryRoomPayload | null,
  cueLines: ReadonlyMap<string, CueLineMatch>,
): readonly RoomSign[] {
  const built = runtime.get(
    ROOM_SIGNS_TOKEN,
    () => new WeakMap<MemoryRoomSceneSpec, CachedRoomSigns>(),
  );
  const hit = built.get(spec);
  if (hit && hit.payload === payload && hit.cueLines === cueLines) return hit.signs;
  const signs = buildRoomSigns({ spec, payload, cueLines });
  built.set(spec, { payload, cueLines, signs });
  return signs;
}

/**
 * The current room's signs. The payload is optional on purpose: the full
 * plate's strip asks for glyphs from inside the immersive layer, and a room
 * whose vocabulary has not arrived still has signs, only plainer ones.
 */
export function useRoomSigns(): readonly RoomSign[] {
  const runtime = useAppRuntime();
  const { spec } = useMemoryRoomScene();
  const { cueLines } = useMemoryRoomStudy();
  const payload = useOptionalRoomConsole()?.payload ?? null;
  return useMemo(
    () => (spec ? roomSignsFor(runtime, spec, payload, cueLines) : EMPTY_SIGNS),
    [cueLines, payload, runtime, spec],
  );
}

/** The sign a focus points at: its fact first, then its dot. */
export function signForFocus(
  signs: readonly RoomSign[],
  focus: MemoryRoomSceneFocus | null,
): RoomSign | null {
  if (!focus) return null;
  return (
    (focus.factId && signs.find((sign) => sign.factId === focus.factId)) ||
    (focus.hotspotId && signs.find((sign) => sign.hotspotId === focus.hotspotId)) ||
    null
  );
}

/** Public cipher keys a room's signs are met under — the art, or the trained key when it is drawn. */
export function signKeysOf(signs: readonly RoomSign[]): readonly string[] {
  return [...new Set(signs.flatMap((sign) => sign.artKey ?? sign.trainKey ?? []))];
}

export function languageLabel(lang: string): string {
  return resolveLanguageMeta(lang).title;
}

/**
 * The one honest verb for what the solution says about a sign: a line
 * MENTIONS a cue's identifiers. Nothing here understands the code, so nothing
 * may claim a line is where the cue is carried out.
 */
export function linesMention(count: number): string {
  return `${count} ${count === 1 ? 'line mentions' : 'lines mention'}`;
}

export function linesMentionText(
  sign: Pick<RoomSign, 'hasCode' | 'codeLines'>,
  matched: readonly string[] | undefined,
  lang: string | undefined,
): string {
  if (!sign.hasCode) return 'Carries no code.';
  if (!sign.codeLines && !lang) return 'Code cue in the room steps.';
  if (!sign.codeLines) return 'No line of this solution mentions it.';
  const names = matched?.length ? ` ${matched.slice(0, 3).join(', ')}` : '';
  return `${linesMention(sign.codeLines)}${names}${lang ? ` in ${languageLabel(lang)}` : ''}.`;
}
