import { arrayCityDistrictsPalace } from './arrayCityDistricts';
import { ARRAY_FORGE_SCENE_LESSONS } from './arrayCityForgeLessons';
import { ARRAY_ROUTE_SCENE_LESSONS } from './arrayCityRouteLessons';
import { palace, type SceneLesson } from './palaceBuilders';

const ARRAY_SCENE_LESSONS: Readonly<Record<string, SceneLesson>> = {
  ...ARRAY_ROUTE_SCENE_LESSONS,
  ...ARRAY_FORGE_SCENE_LESSONS,
};

type ArrayRoomMetadata = {
  id: string;
  name: string;
  subtitle: string;
};

const ARRAY_ROOM_METADATA: Readonly<Record<string, ArrayRoomMetadata>> = {
  'two-sum': {
    id: 'lookup-gate',
    name: 'Hash Brown Café',
    subtitle: 'Problem 01 · Complement lookup',
  },
  'two-sum-ii': {
    id: 'lookup-gate-two-sum-ii',
    name: 'Ice Bridge',
    subtitle: 'Problem 02 · Sorted pair scan',
  },
  'sorted-intersection': {
    id: 'lookup-gate-sorted-intersection',
    name: 'Twin Turnstiles',
    subtitle: 'Problem 03 · Synchronized scan',
  },
  'merge-sorted-arrays': {
    id: 'in-place-workshop',
    name: 'Rear-Loading Crane',
    subtitle: 'Problem 04 · Three-pointer merge',
  },
  'move-zeroes': {
    id: 'in-place-workshop-move-zeroes',
    name: 'Zeroes Conveyor',
    subtitle: 'Problem 05 · Stable compaction',
  },
  'remove-duplicates': {
    id: 'in-place-workshop-remove-duplicates',
    name: 'Customs Desk',
    subtitle: 'Problem 06 · Sorted dedupe',
  },
  'reverse-array': {
    id: 'in-place-workshop-reverse-array',
    name: 'Mirror Gloves',
    subtitle: 'Problem 07 · In-place reversal',
  },
  'rotate-array': {
    id: 'in-place-workshop-rotate-array',
    name: 'Turntable Bay',
    subtitle: 'Problem 08 · Three reversals',
  },
  'next-permutation': {
    id: 'in-place-workshop-next-permutation',
    name: 'Control Staircase',
    subtitle: 'Problem 09 · Lexicographic pivot',
  },
  'maximum-sum-k': {
    id: 'windows-train',
    name: 'Parcel Car',
    subtitle: 'Problem 10 · Fixed window',
  },
  'max-subarray-k-drill': {
    id: 'windows-train-max-subarray-k-drill',
    name: 'Conductor Drill',
    subtitle: 'Problem 11 · Fixed-window trace',
  },
  'longest-unique-substring': {
    id: 'windows-train-longest-unique-substring',
    name: 'Accordion Car',
    subtitle: 'Problem 12 · Variable window',
  },
  'best-stock-profit': {
    id: 'greedy-station',
    name: 'Fare Board',
    subtitle: 'Problem 13 · Running minimum',
  },
  'jump-game': {
    id: 'greedy-station-jump-game',
    name: 'Reachable Platform',
    subtitle: 'Problem 14 · Reachable frontier',
  },
  'majority-element': {
    id: 'greedy-station-majority-element',
    name: 'Ballot Scale',
    subtitle: 'Problem 15 · Cancellation',
  },
  'task-scheduler': {
    id: 'greedy-station-task-scheduler',
    name: 'Cooldown Clock',
    subtitle: 'Problem 16 · Frequency frame',
  },
  'product-except-self': {
    id: 'product-forge',
    name: 'Twin Product Belts',
    subtitle: 'Problem 17 · Prefix × suffix',
  },
  'maximum-product-subarray': {
    id: 'product-forge-maximum-product-subarray',
    name: 'Signal Flame Hall',
    subtitle: 'Problem 18 · Max/min dynamic scan',
  },
  'container-most-water': {
    id: 'waterworks',
    name: 'Canal Walls',
    subtitle: 'Problem 19 · Area maximization',
  },
  'trapping-rain-water': {
    id: 'waterworks-trapping-rain-water',
    name: 'Levee Walk',
    subtitle: 'Problem 20 · Trusted boundaries',
  },
  'largest-histogram-rectangle': {
    id: 'waterworks-largest-histogram-rectangle',
    name: 'Permit Skyline',
    subtitle: 'Problem 21 · Monotonic spans',
  },
  'duplicate-and-missing': {
    id: 'anomaly-lab',
    name: 'XOR Specimen Lab',
    subtitle: 'Problem 22 · Bit partition',
  },
  'find-duplicate-number': {
    id: 'anomaly-lab-find-duplicate-number',
    name: 'Loop Corridor',
    subtitle: 'Problem 23 · Cycle entrance',
  },
  'bubble-sort': {
    id: 'sorting-observatory',
    name: 'Comet Exchange',
    subtitle: 'Problem 24 · Adjacent exchange',
  },
  'selection-sort': {
    id: 'sorting-observatory-selection-sort',
    name: 'Minimum Telescope',
    subtitle: 'Problem 25 · Repeated minimum',
  },
  'insertion-sort': {
    id: 'sorting-observatory-insertion-sort',
    name: 'Star-Card Hand',
    subtitle: 'Problem 26 · Ordered prefix',
  },
  'merge-sort': {
    id: 'sorting-observatory-merge-sort',
    name: 'Mirror Constellation',
    subtitle: 'Problem 27 · Stable merge',
  },
  'quick-sort': {
    id: 'sorting-observatory-quick-sort',
    name: 'Pivot Prism',
    subtitle: 'Problem 28 · Partition',
  },
  'heap-sort': {
    id: 'sorting-observatory-heap-sort',
    name: 'Heap Star Dome',
    subtitle: 'Problem 29 · Heap selection',
  },
};

export const arrayCity = palace({
  id: arrayCityDistrictsPalace.id,
  name: arrayCityDistrictsPalace.name,
  eyebrow: '29 problem rooms · one method at a time',
  tagline: 'Give every array problem its own unforgettable stage before the blackout bell.',
  description:
    'Ada and Bit cross 29 distinct Array City rooms. Each large physical object carries one problem, its invariant, a worked trace, and a solution plan.',
  thumbnail: arrayCityDistrictsPalace.thumbnail,
  palette: arrayCityDistrictsPalace.palette,
  rooms: arrayCityDistrictsPalace.rooms.flatMap((district) =>
    district.scenes.map((sourceScene) => {
      const room = ARRAY_ROOM_METADATA[sourceScene.id];
      const lesson = ARRAY_SCENE_LESSONS[sourceScene.id];
      if (!room || !lesson) {
        throw new Error('Missing Array City room lesson for ' + sourceScene.id);
      }
      return {
        id: room.id,
        name: room.name,
        subtitle: room.subtitle,
        description: sourceScene.story,
        accent: district.accent,
        scenes: [{ ...sourceScene, lesson }],
      };
    }),
  ),
});
