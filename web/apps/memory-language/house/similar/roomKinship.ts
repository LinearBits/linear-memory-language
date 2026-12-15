import { cipherArtKey, cipherSlug } from '@/lib/memory/cipherArtKeys';
import { modifierArtSlug } from '@/lib/memory/memoryLanguageSigns';
import {
  MEMORY_ROOM_CLIMB_RUNS,
  memoryRoomRugLabel,
  normalizeMemoryRoomModifier,
  type MemoryRoomPayload,
} from '@/lib/memory/roomSpec';
import type { SignLane } from '../signs/lanes';

/**
 * How alike two rooms are in MEMORY, read from their two payloads.
 *
 * The grammar's two-cue test (§13): a room must differ from each hallway
 * neighbour on at least three axes, and from every room sharing its anchor on
 * at least two of setting, scene kit and starring cast. Below that bar the two
 * rooms are confusable, and the fix is re-authoring one of them. The room
 * comparison prints the verdict; the Similar face runs the same rule over every
 * neighbour the viewer may open, so the two can never disagree.
 *
 * Pure over `payload.summary` and `payload.referencedLexicon`: nothing here may
 * reach the private room index, so a neighbour the viewer cannot open is never
 * judged at all.
 */

/** The three axes §13 weighs for rooms that share an anchor. */
export const CORPUS_AXES: ReadonlySet<CompareAxis> = new Set<CompareAxis>([
  'setting',
  'kit',
  'starring',
]);

export type CompareAxis =
  | 'anchor'
  | 'setting'
  | 'kit'
  | 'starring'
  | 'register'
  | 'climb'
  | 'difficulty'
  | 'props'
  | 'modifiers';

export type CompareRow = Readonly<{
  axis: CompareAxis;
  label: string;
  left: string;
  right: string;
  same: boolean;
}>;

function characterName(payload: MemoryRoomPayload, id: string): string {
  return (
    payload.referencedLexicon.characters.find((entry) => entry.id === id)?.name ??
    id.replace(/[-_]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
  );
}

function anchorLabel(payload: MemoryRoomPayload): string {
  const { summary, referencedLexicon } = payload;
  if (summary.owner) return `${characterName(payload, summary.owner)} (owner)`;
  if (summary.beacon) {
    return (
      referencedLexicon.beacons.find((entry) => entry.id === summary.beacon)?.name ?? summary.beacon
    );
  }
  return `${summary.kit} (data cue)`;
}

function settingLabel(payload: MemoryRoomPayload): string {
  return (
    payload.referencedLexicon.settings.find((entry) => entry.id === payload.summary.setting)
      ?.name ?? payload.summary.setting
  );
}

function listLabel(values: readonly string[], empty = 'none'): string {
  return values.length ? [...values].sort().join(', ') : empty;
}

export function comparePayloads(left: MemoryRoomPayload, right: MemoryRoomPayload): CompareRow[] {
  const drafts: Array<Omit<CompareRow, 'same'>> = [
    { axis: 'anchor', label: 'Anchor', left: anchorLabel(left), right: anchorLabel(right) },
    {
      axis: 'setting',
      label: 'Setting',
      left: settingLabel(left),
      right: settingLabel(right),
    },
    { axis: 'kit', label: 'Scene kit', left: left.summary.kit, right: right.summary.kit },
    {
      axis: 'starring',
      label: 'Starring',
      left: listLabel(
        left.summary.cast.map((id) => characterName(left, id)),
        'no cast',
      ),
      right: listLabel(
        right.summary.cast.map((id) => characterName(right, id)),
        'no cast',
      ),
    },
    {
      axis: 'register',
      label: 'Register',
      left: `${left.summary.register} · ${left.summary.intensity}`,
      right: `${right.summary.register} · ${right.summary.intensity}`,
    },
    {
      axis: 'climb',
      label: 'Climb',
      left: left.summary.climbKey,
      right: right.summary.climbKey,
    },
    {
      axis: 'difficulty',
      label: 'Rug',
      left: memoryRoomRugLabel(left.summary.rug),
      right: memoryRoomRugLabel(right.summary.rug),
    },
    {
      axis: 'props',
      label: 'Props',
      left: listLabel(left.summary.props),
      right: listLabel(right.summary.props),
    },
    {
      axis: 'modifiers',
      label: 'Modifiers',
      left: listLabel(left.summary.modifiers),
      right: listLabel(right.summary.modifiers),
    },
  ];
  return drafts.map((row) => ({ ...row, same: row.left === row.right }));
}

export type KinshipVerdict = Readonly<{
  passes: boolean;
  sharesAnchor: boolean;
  differences: number;
  corpusDifferences: number;
  differing: readonly CompareAxis[];
}>;

/**
 * Two rooms sharing an anchor are held to the corpus rule (differ on ≥2 of
 * setting / kit / starring); otherwise the hallway rule (≥3 axes overall).
 */
export function kinshipVerdict(rows: readonly CompareRow[]): KinshipVerdict {
  const differing = rows.filter((row) => !row.same).map((row) => row.axis);
  const sharesAnchor = rows.find((row) => row.axis === 'anchor')?.same ?? false;
  const corpusDifferences = differing.filter((axis) => CORPUS_AXES.has(axis)).length;
  const differences = differing.length;
  return {
    passes: sharesAnchor ? corpusDifferences >= 2 : differences >= 3,
    sharesAnchor,
    differences,
    corpusDifferences,
    differing,
  };
}

export type SharedSign = Readonly<{
  lane: SignLane;
  kind: 'setting' | 'beacon' | 'owner' | 'prop' | 'modifier' | 'climb' | 'register';
  id: string;
  label: string;
  /** Public cipher art to draw, or null where the sign has none to show. */
  artKey: string | null;
}>;

function humanize(id: string): string {
  return id.replace(/[-_]+/g, ' ');
}

function shared(a: readonly string[], b: readonly string[]): string[] {
  const other = new Set(b);
  return [...new Set(a)].filter((value) => other.has(value));
}

/**
 * The signs two rooms hold in common, in reading order: the door, the act, the
 * data, the room's own codes. These are what a learner walking the house
 * actually confuses, so they are what the Similar face shows beside each kin.
 *
 * The climb is listed without art: v2.0 rooms draw their own staircase glyph,
 * and the public cipher's climb crops are a different grammar generation.
 */
export function sharedSigns(a: MemoryRoomPayload, b: MemoryRoomPayload): readonly SharedSign[] {
  const signs: SharedSign[] = [];
  const left = a.summary;
  const right = b.summary;

  if (left.setting && left.setting === right.setting) {
    const setting = a.referencedLexicon.settings.find((entry) => entry.id === left.setting);
    signs.push({
      lane: 'door',
      kind: 'setting',
      id: left.setting,
      label: setting?.name ?? humanize(left.setting),
      artKey: setting ? cipherArtKey.setting(setting.structure) : null,
    });
  }

  if (left.beacon && left.beacon === right.beacon) {
    const beacon = a.referencedLexicon.beacons.find((entry) => entry.id === left.beacon);
    signs.push({
      lane: 'act',
      kind: 'beacon',
      id: left.beacon,
      label: beacon?.name ?? humanize(left.beacon),
      artKey: cipherArtKey.beacon(left.beacon),
    });
  }

  if (left.owner && left.owner === right.owner) {
    signs.push({
      lane: 'act',
      kind: 'owner',
      id: left.owner,
      label: characterName(a, left.owner),
      artKey: null,
    });
  }

  for (const prop of shared(left.props, right.props)) {
    signs.push({
      lane: 'data',
      kind: 'prop',
      id: prop,
      label: humanize(prop),
      artKey: cipherArtKey.prop(prop),
    });
  }

  for (const modifier of shared(
    left.modifiers.map(normalizeMemoryRoomModifier),
    right.modifiers.map(normalizeMemoryRoomModifier),
  )) {
    const slug = modifierArtSlug(modifier);
    signs.push({
      lane: 'data',
      kind: 'modifier',
      id: modifier,
      label: modifier,
      artKey: slug ? `modifier/${slug}` : null,
    });
  }

  if (left.climbKey === right.climbKey) {
    signs.push({
      lane: 'room',
      kind: 'climb',
      id: MEMORY_ROOM_CLIMB_RUNS[left.climbKey],
      label: left.climbKey,
      artKey: null,
    });
  }

  if (left.register && left.register === right.register) {
    signs.push({
      lane: 'room',
      kind: 'register',
      id: cipherSlug(left.register),
      label: left.register,
      artKey: cipherArtKey.tone(left.register),
    });
  }

  return signs;
}
