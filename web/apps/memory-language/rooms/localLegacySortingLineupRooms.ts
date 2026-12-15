import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';
import type { MemoryRoomSceneSpec } from '@/surfaces/learning/learn/memory-room/decoder/types';
import { depthRoomAsset } from '@/surfaces/learning/learn/memory-room/depthRoomAsset';

type LegacySortingLineup = Readonly<{
  roomId: string;
  title: string;
  imagePath: string;
  imageWidth: number;
  turn: string;
  characters: MemoryRoomSceneSpec['characters'];
  facts: MemoryRoomSceneSpec['facts'];
  hotspots: MemoryRoomSceneSpec['hotspots'];
  probe: NonNullable<MemoryRoomSceneSpec['probe']>;
}>;

const legacySortingLineups: Readonly<Record<string, LegacySortingLineup>> = {
  'insertion-sort': {
    roomId: 'legacy-insertion-sort-lineup-v4-2026-10-28',
    title: 'Insertion Sort',
    imagePath: '/assets/memory-scene-previews/legacy-insertion-sort-lineup-v4-2026-10-28.png',
    imageWidth: 1671,
    turn: 'Bruno shifts the larger prefix right, then presses key 1 into the open front slot.',
    characters: [
      {
        id: 'bruno',
        role: 'anchor',
        mode: 'insertion sorting',
        action:
          'Bruno presses key 1 into the first ACTION socket after the larger prefix shifts right.',
      },
      {
        id: 'dex',
        role: 'support',
        mode: 'height-lineup data',
        action: 'Dex stands tallest at the left of the grounded lineup.',
      },
      {
        id: 'ness',
        role: 'support',
        mode: 'height-lineup data',
        action: 'Ness stands between Dex and Tya on the same floor.',
      },
      {
        id: 'tya',
        role: 'support',
        mode: 'height-lineup data',
        action: 'Tya stands shortest at screen-right on the same floor.',
      },
    ],
    facts: [
      {
        id: 'input',
        slot: 'data',
        label: 'Keep the input record',
        value: 'The rear INPUT rail reads 5,2,8,1,9,3.',
        detail: 'The rear row stays untouched; both rails are time records of one array.',
        code: 'nums := []int{5, 2, 8, 1, 9, 3}',
      },
      {
        id: 'shift',
        slot: 'anchor',
        label: 'Shift larger values',
        value: 'The rightward impact wave moves 8,5,2 one socket each.',
        detail: 'The working prefix was 2,5,8 before key 1 arrived; 9 and 3 do not move.',
        code: 'for j >= 0 && nums[j] > key { nums[j+1] = nums[j]; j-- }',
      },
      {
        id: 'result',
        slot: 'turn',
        label: 'Place the held key',
        value: 'The front ACTION rail reads 1,2,5,8,9,3.',
        detail: 'The first four values are now sorted; the final fully sorted row is not pictured.',
        code: 'nums[j+1] = key',
      },
    ],
    hotspots: [
      {
        id: 'input',
        label: 'Rear INPUT rail',
        x: 52,
        y: 58,
        detail: 'The original six values remain intact.',
        characterId: 'bruno',
        factId: 'input',
        placement: 'authored',
        code: 'nums := []int{5, 2, 8, 1, 9, 3}',
      },
      {
        id: 'shift',
        label: 'Rightward shift wave',
        x: 49,
        y: 68,
        detail: 'Only larger prefix values move right.',
        characterId: 'bruno',
        factId: 'shift',
        placement: 'authored',
        code: 'for j >= 0 && nums[j] > key { nums[j+1] = nums[j]; j-- }',
      },
      {
        id: 'result',
        label: 'Front ACTION rail',
        x: 51,
        y: 73,
        detail: 'Key 1 lands in the first open slot.',
        characterId: 'bruno',
        factId: 'result',
        placement: 'authored',
        code: 'nums[j+1] = key',
      },
    ],
    probe: {
      room: 'the deep pantry with one shared INPUT and ACTION sorting table',
      who: 'Bruno pressing key 1 while Dex, Ness, and Tya stand in descending height order',
      impossible: 'One palm strike sends 2,5,8 right without touching 9 or 3.',
      means:
        'Shift larger prefix values right, then insert key 1 into the gap to reach 1,2,5,8,9,3.',
    },
  },
  'selection-sort': {
    roomId: 'legacy-selection-sort-lineup-v4-2026-10-28',
    title: 'Selection Sort',
    imagePath: '/assets/memory-scene-previews/legacy-selection-sort-lineup-v4-2026-10-28.png',
    imageWidth: 1672,
    turn: 'Ness selects the distant minimum 1 and swaps it into the first ACTION socket.',
    characters: [
      {
        id: 'ness',
        role: 'anchor',
        mode: 'selection sorting',
        action: 'Ness drives 1 into the first ACTION socket as 5 lands in the fourth.',
      },
      {
        id: 'dex',
        role: 'support',
        mode: 'height-lineup data',
        action: 'Dex stands taller at the left of the grounded lineup.',
      },
      {
        id: 'tya',
        role: 'support',
        mode: 'height-lineup data',
        action: 'Tya stands shorter at screen-right on the same floor.',
      },
      {
        id: 'ben',
        role: 'witness',
        mode: 'sorting witness',
        action: 'Ben holds his pink donut and reacts to the distant swap.',
      },
    ],
    facts: [
      {
        id: 'input',
        slot: 'data',
        label: 'Keep the input record',
        value: 'The rear INPUT rail reads 5,2,8,1,9,3.',
        detail: 'The rear row stays untouched; both rails are time records of one array.',
        code: 'nums := []int{5, 2, 8, 1, 9, 3}',
      },
      {
        id: 'minimum',
        slot: 'anchor',
        label: 'Choose the suffix minimum',
        value: 'Ness finds 1 in the fourth input socket.',
        detail: 'The full remaining suffix is scanned before committing the first slot.',
        code: 'for j := i+1; j < len(nums); j++ { if nums[j] < nums[minIdx] { minIdx = j } }',
      },
      {
        id: 'result',
        slot: 'turn',
        label: 'Swap distant positions',
        value: 'The front ACTION rail reads 1,2,8,5,9,3.',
        detail:
          'The crossed arcs connect slots one and four; only 1 is fixed in the sorted prefix.',
        code: 'nums[i], nums[minIdx] = nums[minIdx], nums[i]',
      },
    ],
    hotspots: [
      {
        id: 'input',
        label: 'Rear INPUT rail',
        x: 52,
        y: 61,
        detail: 'The original six values remain intact.',
        characterId: 'ness',
        factId: 'input',
        placement: 'authored',
        code: 'nums := []int{5, 2, 8, 1, 9, 3}',
      },
      {
        id: 'minimum',
        label: 'Minimum 1',
        x: 56,
        y: 60,
        detail: 'The fourth input value is the smallest.',
        characterId: 'ness',
        factId: 'minimum',
        placement: 'authored',
        code: 'for j := i+1; j < len(nums); j++ { if nums[j] < nums[minIdx] { minIdx = j } }',
      },
      {
        id: 'result',
        label: 'Crossed swap',
        x: 51,
        y: 71,
        detail: 'The first and fourth ACTION sockets exchange values.',
        characterId: 'ness',
        factId: 'result',
        placement: 'authored',
        code: 'nums[i], nums[minIdx] = nums[minIdx], nums[i]',
      },
    ],
    probe: {
      room: 'the deep pantry with one shared INPUT and ACTION sorting table',
      who: 'Ness making the distant swap, Ben reacting, and Dex and Tya standing in descending height order',
      impossible: 'Golden crossing tracks connect the distant 1 and 5 sockets in one exchange.',
      means: 'Find the suffix minimum and swap it to the first open slot, producing 1,2,8,5,9,3.',
    },
  },
};

export function buildLegacySortingLineupRoom(itemId: string): ProblemMemoryRoom | null {
  const room = legacySortingLineups[itemId];
  if (!room) return null;
  const asset = depthRoomAsset(room.imagePath);
  return {
    id: room.roomId,
    kind: 'problem',
    sceneId: 'problem',
    name: room.title,
    variant: 'Legacy Sorting Lineup',
    blurb: room.turn,
    imageLogicalPath: asset.logicalPath,
    imageAssetKey: asset.assetKey,
    imageWidth: room.imageWidth,
    imageHeight: 941,
    imageUrl: asset.imageUrl,
    gifUrl: null,
    videoUrl: null,
  };
}

export function localLegacySortingLineupRoom(itemId: string): ProblemMemoryRoom | null {
  if (import.meta.env.MODE === 'test') return null;
  return buildLegacySortingLineupRoom(itemId);
}

export function resolveLocalSortingLineupRooms(
  localPreview: ProblemMemoryRoom | null,
  legacyPreview: ProblemMemoryRoom | null,
  published: readonly ProblemMemoryRoom[],
): readonly ProblemMemoryRoom[] {
  const retained = legacyPreview
    ? published.filter((room) => room.id !== 'problem-extended')
    : published;
  return [
    ...retained,
    ...(localPreview ? [localPreview] : []),
    ...(legacyPreview ? [legacyPreview] : []),
  ];
}

export function withLegacySortingLineupScene(
  scene: MemoryRoomSceneSpec,
  itemId: string,
): MemoryRoomSceneSpec {
  const room = legacySortingLineups[itemId];
  if (!room) return scene;
  return {
    ...scene,
    imageWidth: room.imageWidth,
    imageHeight: 941,
    grammar: 'v3.1',
    cueCodeLanguage: 'go',
    verification: 'authored',
    status: 'verified',
    plateAlignment: 'aligned',
    turn: room.turn,
    characters: room.characters,
    facts: room.facts,
    hotspots: room.hotspots,
    probe: { ...room.probe, identity: `${room.title} — legacy sorting lineup preview` },
  };
}
