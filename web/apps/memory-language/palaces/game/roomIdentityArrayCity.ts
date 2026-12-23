import type { Point } from './roomEngine';

export type ResidentKind = 'human' | 'animal' | 'automaton' | 'spirit';

export type LandmarkKind =
  | 'wall-installation'
  | 'architectural-feature'
  | 'working-machine'
  | 'hanging-mobile'
  | 'floor-sculpture';

export type RoomResident = {
  id: string;
  name: string;
  role: string;
  kind: ResidentKind;
  visualCue: string;
  memoryAction: string;
  point: Point;
  scale: number;
  accent: string;
};

export type RoomLandmark = {
  id: string;
  name: string;
  kind: LandmarkKind;
  storyCue: string;
  point: Point;
  width: number;
  height: number;
  accent: string;
};

export type RoomMemoryIdentity = {
  palaceId: string;
  roomId: string;
  resident: RoomResident;
  landmark: RoomLandmark;
};

export type IdentitySeed = readonly [
  roomId: string,
  residentName: string,
  residentRole: string,
  residentKind: ResidentKind,
  visualCue: string,
  memoryAction: string,
  landmarkName: string,
  landmarkKind: LandmarkKind,
  storyCue: string,
];

export const ARRAY_CITY_IDENTITIES = [
  [
    'lookup-gate',
    'Milo Ticketwhisker',
    'complement-cubby café clerk',
    'animal',
    'raccoon in a blue waistcoat holding two mismatched tickets',
    'checks the missing ticket before filing the one in his paw',
    'Complement Cubbies',
    'wall-installation',
    'Every brass cubby represents a value already seen, so the missing complement is checked first.',
  ],
  [
    'lookup-gate-two-sum-ii',
    'Puck Frostfin',
    'ice-bridge pointer keeper',
    'animal',
    'penguin in split red-and-blue earmuffs carrying two pointer flags',
    'moves only the flag whose end cannot make the target',
    'Inward Ice Bridge',
    'architectural-feature',
    'Numbered ice slabs narrow from both ends until the sorted pair meets at the lighthouse.',
  ],
  [
    'lookup-gate-sorted-intersection',
    'Tala Twinlock',
    'paired-turnstile marshal',
    'human',
    'marshal with two synchronized lantern batons',
    'advances both gates on a match and only the smaller badge otherwise',
    'Badge-Match Turnstiles',
    'working-machine',
    'Twin queues visibly demonstrate the synchronized scan used for sorted intersection.',
  ],
  [
    'in-place-workshop',
    'Rhea Rearhook',
    'rear-loading crane pilot',
    'human',
    'pilot with a backward-facing brass hook and three numbered gloves',
    'fills the train from the rear so unread cargo is never crushed',
    'Three-Pointer Crane',
    'working-machine',
    'The crane loads the largest remaining crate into the final free slot.',
  ],
  [
    'in-place-workshop-move-zeroes',
    'Zed Zeromover',
    'stable conveyor mechanic',
    'automaton',
    'boxy mechanic with a glowing zero-shaped chest hatch',
    'slides solid crates forward without changing their order',
    'Zero Siding Conveyor',
    'working-machine',
    'Empty zero crates peel onto a siding while nonzero cargo stays in stable order.',
  ],
  [
    'in-place-workshop-remove-duplicates',
    'Cora Sealstamp',
    'sorted customs officer',
    'human',
    'officer with a single-use phoenix stamp and a long manifest',
    'stamps only the first badge in each equal run',
    'One-of-Each Customs Desk',
    'floor-sculpture',
    'The desk preserves one representative from every sorted group and rejects repeats.',
  ],
  [
    'in-place-workshop-reverse-array',
    'Mira Glassglove',
    'mirror-bay engineer',
    'human',
    'engineer wearing one gold glove and one silver mirrored glove',
    'swaps the outermost cargo pair and steps inward',
    'End-Swap Mirror',
    'wall-installation',
    'The mirror pairs the first and last positions, then the next inward pair.',
  ],
  [
    'in-place-workshop-rotate-array',
    'Orin Turntable',
    'railcar rotation master',
    'automaton',
    'round-bodied conductor with three rotating sash panels',
    'reverses the whole train, then reverses each split section',
    'Triple-Reversal Turntable',
    'working-machine',
    'Three engraved rings show whole-array reversal followed by the two segment reversals.',
  ],
  [
    'in-place-workshop-next-permutation',
    'Lexi Stairstep',
    'lexicographic stair warden',
    'human',
    'warden with an ascending-key crown and a pivot lantern',
    'finds the falling pivot, swaps its successor, then straightens the suffix',
    'Pivot Control Staircase',
    'architectural-feature',
    'The staircase falls at the pivot and rearranges the suffix into its smallest possible rise.',
  ],
  [
    'windows-train',
    'Nia Parcelglass',
    'fixed-window conductor',
    'human',
    'conductor framed by a square glowing carriage window',
    'adds the entering parcel and removes the parcel leaving the fixed frame',
    'K-Parcel Window Car',
    'architectural-feature',
    'Exactly k illuminated parcel seats remain inside the moving window.',
  ],
  [
    'windows-train-max-subarray-k-drill',
    'Baton Bluecap',
    'window-sum drill leader',
    'animal',
    'blue-capped tern beating a k-marked conductor baton',
    'calls out the running sum at every one-step window shift',
    'Conductor Sum Grid',
    'floor-sculpture',
    'A floor grid records each add-right and remove-left update in the fixed-window drill.',
  ],
  [
    'windows-train-longest-unique-substring',
    'Aria Accordion',
    'variable-window musician',
    'human',
    'musician in an accordion coat patterned with unique letters',
    'expands for a new note and contracts past the repeated note',
    'No-Repeat Accordion Car',
    'architectural-feature',
    'The carriage stretches while letters stay unique and folds inward when a repeat appears.',
  ],
  [
    'greedy-station',
    'Min Farekeeper',
    'lowest-fare stationmaster',
    'human',
    'stationmaster with a tiny low-price dial and a rising profit plume',
    "remembers the cheapest earlier fare before judging today's sale",
    'Past-Minimum Fare Board',
    'wall-installation',
    'The board keeps the lowest price seen to the left and compares every later selling fare.',
  ],
  [
    'greedy-station-jump-game',
    'Juno Leaper',
    'reachable-platform courier',
    'human',
    'courier with spring boots and a telescoping reach ribbon',
    'extends the farthest reachable edge before stepping beyond it',
    'Farthest-Reach Platforms',
    'architectural-feature',
    'Each glowing platform extends one shared frontier; darkness beyond it means failure.',
  ],
  [
    'greedy-station-majority-element',
    'Vera Ballot',
    'cancellation-scale judge',
    'automaton',
    'brass judge with one vote in each balancing hand',
    'cancels opposing ballots until one candidate remains',
    'Majority Cancellation Scale',
    'working-machine',
    'Opposing ballots vanish in pairs, leaving the only possible majority candidate.',
  ],
  [
    'greedy-station-task-scheduler',
    'Tempo Tern',
    'cooldown timetable keeper',
    'animal',
    'tern with a metronome tail and colored task cards',
    'spaces the most frequent task with cooldown slots',
    'Cooling-Interval Clock',
    'wall-installation',
    'The clock frames the schedule around the most frequent task and its required gaps.',
  ],
  [
    'product-forge',
    'Pax Beltwright',
    'prefix-suffix forge master',
    'human',
    'smith with a left-running belt gauntlet and right-running belt gauntlet',
    'multiplies what arrived from the left with what will arrive from the right',
    'Twin Product Belts',
    'working-machine',
    'One belt carries prefix products and the other suffix products, never using the current crate.',
  ],
  [
    'product-forge-maximum-product-subarray',
    'Ember Minmax',
    'dual-flame forge tender',
    'spirit',
    'two-toned flame figure, one gold and one violet',
    'keeps both the hottest and coldest product because a negative can swap them',
    'Max-Min Signal Furnace',
    'working-machine',
    'Twin flames exchange roles after a negative factor, preserving both product extremes.',
  ],
  [
    'waterworks',
    'Maris Wallwatcher',
    'canal-area surveyor',
    'human',
    'surveyor carrying a narrow ruler between two tall blue fins',
    'moves the shorter wall because only it can improve the area',
    'Two-Wall Reservoir',
    'architectural-feature',
    'The water area is limited by the shorter boundary and the distance between the walls.',
  ],
  [
    'waterworks-trapping-rain-water',
    'Raina Leveekeeper',
    'trusted-boundary engineer',
    'human',
    'engineer with left and right water gauges on a rain cape',
    'settles water only from the side with the lower trusted maximum',
    'Twin-Max Levee Model',
    'floor-sculpture',
    "The lower boundary decides a cell's trapped water while the opposite side remains high enough.",
  ],
  [
    'waterworks-largest-histogram-rectangle',
    'Hector Skyline',
    'permit-span inspector',
    'human',
    'inspector with a descending stack of skyline permits',
    'closes a rectangle when a shorter tower ends its span',
    'Monotonic Permit Skyline',
    'wall-installation',
    "Every popped permit reveals the maximal width supported by that bar's height.",
  ],
  [
    'anomaly-lab',
    'Xara Splitbit',
    'XOR specimen scientist',
    'human',
    'scientist with a split cyan-magenta visor and binary tongs',
    'separates the two anomalies by a bit where they differ',
    'Differing-Bit Specimen Bench',
    'working-machine',
    'One set bit divides numbers into two XOR groups to reveal the missing and duplicate values.',
  ],
  [
    'anomaly-lab-find-duplicate-number',
    'Floyd Loopfinder',
    'cycle-corridor tracker',
    'automaton',
    'long-legged tracker with one slow dial and one fast dial',
    'lets the fast dial meet the slow one, then resets a dial to the entrance',
    'Number-Door Cycle',
    'architectural-feature',
    'Doors point to numbered doors, making the duplicate value the entrance to an unavoidable loop.',
  ],
  [
    'sorting-observatory',
    'Bubbles Comettail',
    'adjacent-exchange astronomer',
    'animal',
    'fox astronomer with a bubble helmet and comet broom',
    'sweeps larger neighboring comets rightward until the pass is quiet',
    'Exchange-Comet Orrery',
    'hanging-mobile',
    'Adjacent comets swap out of order and the largest settles at the far edge each pass.',
  ],
  [
    'sorting-observatory-selection-sort',
    'Selene Minimum',
    'minimum-star astronomer',
    'human',
    'astronomer with one searching telescope and a smallest-star badge',
    'scans the unsorted sky for one minimum and installs it next',
    'Minimum Telescope Rail',
    'working-machine',
    'The telescope selects the smallest remaining star for the next fixed position.',
  ],
  [
    'sorting-observatory-insertion-sort',
    'Ivy Starcard',
    'ordered-hand card dealer',
    'human',
    'dealer holding a fan of constellation cards with one card raised',
    'shifts larger cards right until the raised card fits',
    'Ordered-Prefix Card Table',
    'floor-sculpture',
    'A sorted hand grows one inserted star-card at a time.',
  ],
  [
    'sorting-observatory-merge-sort',
    'Gemini Mirror',
    'constellation merger',
    'spirit',
    'paired mirror spirit whose cloak divides into equal halves',
    'splits the sky to single stars, then merges the ordered reflections',
    'Halved-Sky Mirror',
    'wall-installation',
    'Mirrored halves recursively divide and then combine through a stable two-way merge.',
  ],
  [
    'sorting-observatory-quick-sort',
    'Quinn Pivot',
    'prism partitioner',
    'human',
    'astronomer with a triangular prism staff and left-right color boots',
    'sends lesser stars left and greater stars right of the chosen pivot',
    'Pivot Prism Array',
    'hanging-mobile',
    'The prism partitions one star field around a pivot before recursing on each side.',
  ],
  [
    'sorting-observatory-heap-sort',
    'Hilda Heapstar',
    'heap-dome curator',
    'human',
    'curator in a tiered star crown with a root gem',
    'moves the brightest root star to the end and repairs the dome',
    'Max-Heap Star Dome',
    'architectural-feature',
    'The dome keeps its largest star at the root, extracts it, and restores the heap below.',
  ],
] as const satisfies readonly IdentitySeed[];
