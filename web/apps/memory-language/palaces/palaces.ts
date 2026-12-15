type WorkedExample = {
  label: string;
  input: string;
  output: string;
  note: string;
};

type SceneLesson = {
  problem: string;
  recognition: string;
  invariant: string;
  steps: readonly string[];
  time: string;
  space: string;
  examples: readonly WorkedExample[];
  codeShape: string;
  traps: readonly string[];
};

export type MemoryScene = {
  id: string;
  title: string;
  method: string;
  methodId: string;
  story: string;
  recallPrompt: string;
  answer: string;
  lesson: SceneLesson;
};

export type PalaceRoom = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  accent: string;
  scenes: readonly MemoryScene[];
};

type PalacePalette = {
  background: string;
  surface: string;
  floor: string;
  wall: string;
  accent: string;
  glow: string;
};

export type PalaceDefinition = {
  id: string;
  name: string;
  eyebrow: string;
  tagline: string;
  description: string;
  thumbnail: string;
  sceneCount: number;
  palette: PalacePalette;
  rooms: readonly PalaceRoom[];
};

const methodIdFor = (method: string) => {
  if (method.startsWith('Fixed sliding window')) return 'fixed-window-running-sum';
  return method
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
};

const TITLE_COSTS: Readonly<Record<string, { time: string; space: string }>> = {
  'Two Pointers': { time: 'O(n)', space: 'O(1)' },
  'Sliding Window': { time: 'O(n)', space: 'O(1) to O(alphabet)' },
  'Prefix Sum': { time: 'Build O(n), query O(1)', space: 'O(n)' },
  'Hash Map': { time: 'Expected O(n) scan', space: 'O(n)' },
  'Sort, Then Solve': { time: 'O(n log n)', space: 'Method dependent' },
  'Binary Search': { time: 'O(log n)', space: 'O(1)' },
  'Monotonic Stack': { time: 'O(n)', space: 'O(n)' },
  'Merge Intervals': { time: 'O(n log n)', space: 'O(n)' },
  'Top K': { time: 'O(n log k)', space: 'O(k)' },
  'Fast & Slow': { time: 'O(n)', space: 'O(1)' },
  'Reverse a List': { time: 'O(n)', space: 'O(1)' },
  Trie: { time: 'O(L) per operation', space: 'O(total characters)' },
  'Bit Tricks': { time: 'O(1) per machine word', space: 'O(1)' },
  'Breadth-First Search': { time: 'O(V + E)', space: 'O(V)' },
  'Depth-First Search': { time: 'O(V + E)', space: 'O(V)' },
  'Graph Coloring': { time: 'O(V + E)', space: 'O(V)' },
  'Topological Sort': { time: 'O(V + E)', space: 'O(V)' },
  'Union–Find': { time: 'Near O(1) amortized', space: 'O(n)' },
  'Minimum Spanning Tree': { time: 'O(E log E) with Kruskal', space: 'O(V + E)' },
  Dijkstra: { time: 'O((V + E) log V)', space: 'O(V + E)' },
  'Greedy Choice': { time: 'Problem dependent', space: 'Problem dependent' },
  Backtracking: { time: 'Exponential worst case', space: 'O(search depth)' },
  'Dynamic Programming': { time: 'State-space dependent', space: 'State-space dependent' },
  'Divide & Conquer': { time: 'Often O(n log n)', space: 'Call-stack dependent' },
  Array: { time: 'Access O(1); insert/delete O(n)', space: 'O(n)' },
  'Dynamic Array': { time: 'Append O(1) amortized; resize O(n)', space: 'O(n)' },
  'Linked List': { time: 'Known-node insert O(1); search O(n)', space: 'O(n)' },
  Stack: { time: 'Push, pop, peek O(1)', space: 'O(n)' },
  Queue: { time: 'Enqueue, dequeue, peek O(1)', space: 'O(n)' },
  'Hash Table': { time: 'Expected O(1) lookup/insert/delete', space: 'O(n)' },
  Set: { time: 'Expected O(1) membership/add', space: 'O(n)' },
  'Binary Search Tree': { time: 'O(log n) average; O(n) worst', space: 'O(n)' },
  Heap: { time: 'Peek O(1); push/pop O(log n)', space: 'O(n)' },
  Graph: { time: 'Build/traverse O(V + E)', space: 'O(V + E)' },
  Matrix: { time: 'Access O(1); traverse O(rows × cols)', space: 'O(rows × cols)' },
  String: { time: 'Index O(1); edit often O(n)', space: 'O(n)' },
};

const methodCosts = (title: string, method: string) => {
  const titleCost = TITLE_COSTS[title];
  if (titleCost) return titleCost;
  const normalized = method.toLowerCase();
  if (normalized.includes('binary search')) return { time: 'O(log n)', space: 'O(1)' };
  if (normalized.includes('merge sort')) return { time: 'O(n log n)', space: 'O(n)' };
  if (normalized.includes('quick sort'))
    return { time: 'O(n log n) average', space: 'O(log n) average' };
  if (normalized.includes('heap sort')) return { time: 'O(n log n)', space: 'O(1)' };
  if (normalized.includes('divide and conquer'))
    return { time: 'Usually O(n log n)', space: 'Call-stack dependent' };
  if (normalized.includes('sorting') || normalized.includes('sort,'))
    return { time: 'O(n²)', space: 'O(1)' };
  if (normalized.includes('dynamic programming'))
    return { time: 'State-space dependent', space: 'State-space dependent' };
  if (
    normalized.includes('graph') ||
    normalized.includes('dijkstra') ||
    normalized.includes('topological')
  )
    return { time: 'O(V + E)', space: 'O(V)' };
  if (normalized.includes('heap') || normalized.includes('top k'))
    return { time: 'O(n log k)', space: 'O(k)' };
  if (normalized.includes('trie')) return { time: 'O(L) per word', space: 'O(total characters)' };
  if (normalized.includes('hash') || normalized.includes('set'))
    return { time: 'Expected O(n)', space: 'O(n)' };
  if (normalized.includes('prefix') || normalized.includes('suffix'))
    return { time: 'O(n)', space: 'O(n)' };
  if (
    normalized.includes('linked') ||
    normalized.includes('tree') ||
    normalized.includes('queue') ||
    normalized.includes('stack')
  )
    return { time: 'O(n)', space: 'O(1) to O(n)' };
  return { time: 'O(n)', space: 'O(1) to O(n)' };
};

const genericCodeShape = (method: string) => {
  const normalized = method.toLowerCase();
  if (normalized.includes('binary search'))
    return 'lo, hi = searchBounds\nwhile lo < hi:\n  mid = lo + (hi - lo) // 2\n  if predicate(mid): hi = mid\n  else: lo = mid + 1\nreturn lo';
  if (normalized.includes('stack'))
    return 'stack = []\nfor item in items:\n  while stack and violatesOrder(stack[-1], item):\n    resolve(stack.pop(), item)\n  stack.append(item)';
  if (
    normalized.includes('graph') ||
    normalized.includes('breadth') ||
    normalized.includes('depth')
  )
    return 'frontier = [start]\nmark(start)\nwhile frontier:\n  node = takeNext(frontier)\n  for next in neighbors(node):\n    if unvisited(next): mark(next); frontier.add(next)';
  if (normalized.includes('sort'))
    return "prepare the active region\nrepeat the method's local operation\nshrink or partition the solved region\nstop when every region is settled";
  if (normalized.includes('pointer') || normalized.includes('window'))
    return 'left, right = initialBounds\nwhile scanIsValid:\n  update the method state\n  move only the pointer the invariant permits\n  record a completed answer';
  return 'name the state\nupdate it once per observation\nreject invalid states early\nreturn only when the invariant proves the answer';
};

const defaultLesson = (
  title: string,
  method: string,
  story: string,
  recallPrompt: string,
  answer: string,
): SceneLesson => {
  const costs = methodCosts(title, method);
  return {
    problem: `Learn when ${title} is the smallest reliable tool for the shape in front of you.`,
    recognition: `Reach for ${method.toLowerCase()} when this cue is present: ${recallPrompt}`,
    invariant: answer,
    steps: [
      'Name the state, boundary, or structure that has to stay trustworthy.',
      answer,
      'Trace a tiny case and a boundary case before you rely on the pattern.',
    ],
    time: costs.time,
    space: costs.space,
    examples: [
      {
        label: 'Physical cue',
        input: story,
        output: method,
        note: answer,
      },
      {
        label: 'Boundary rehearsal',
        input: 'First item, final item, repeated state, and an empty or impossible case.',
        output: 'Keep the invariant intact before returning.',
        note: `Ask yourself: ${recallPrompt}`,
      },
    ],
    codeShape: genericCodeShape(method),
    traps: [
      'Borrowing a neighboring pattern without re-checking its invariant.',
      `Skipping the guard hidden in this question: ${recallPrompt}`,
    ],
  };
};

const scene = (
  id: string,
  title: string,
  method: string,
  story: string,
  recallPrompt: string,
  answer: string,
): MemoryScene => ({
  id,
  title,
  method,
  methodId: methodIdFor(method),
  story,
  recallPrompt,
  answer,
  lesson: defaultLesson(title, method, story, recallPrompt, answer),
});

const palace = (definition: Omit<PalaceDefinition, 'sceneCount'>): PalaceDefinition => ({
  ...definition,
  sceneCount: definition.rooms.reduce((total, room) => total + room.scenes.length, 0),
});

const arrayCityDistrictsPalace = palace({
  id: 'array-city',
  name: 'Array City',
  eyebrow: '29 problem scenes · 8 route families',
  tagline: 'Repair the Celestial Array before the sixth blackout bell.',
  description:
    'Race with Ada and her brass fox Bit through cafés, trains, flooded canals, and star domes. Every obstacle is an array algorithm made physical.',
  thumbnail: '✦',
  palette: {
    background: '#070b21',
    surface: '#111936',
    floor: '#1a2850',
    wall: '#243b6a',
    accent: '#f7c95c',
    glow: '#70e6ff',
  },
  rooms: [
    {
      id: 'lookup-gate',
      name: 'Lookup Gate',
      subtitle: 'Act I · Find the route',
      description: 'Decode the pair-key while Echo seals the inner city gate.',
      accent: '#70e6ff',
      scenes: [
        scene(
          'two-sum',
          'Two Sum',
          'Hash map · complement lookup',
          'At Hash Brown Café, a raccoon waiter asks each ticket for its missing partner before filing it in a brass cubby.',
          'In what order do you handle each value?',
          'Compute the complement, look in the past, then store the present value and index.',
        ),
        scene(
          'two-sum-ii',
          'Two Sum II (sorted)',
          'Two pointers · sorted scan',
          'Two pointer penguins squeeze inward across a sorted ice bridge while a lighthouse judges their sum.',
          'Which penguin moves when the sum misses?',
          'Small sum moves the left pointer right; large sum moves the right pointer left; equal returns the pair.',
        ),
        scene(
          'sorted-intersection',
          'Intersection of Two Sorted Arrays',
          'Two pointers · synchronized scan',
          'Twin lantern queues face matching turnstiles: equal badges pass together, but the smaller badge advances alone.',
          'How do the two queues advance?',
          'Emit and advance both on equality; otherwise advance only the pointer holding the smaller value.',
        ),
      ],
    },
    {
      id: 'in-place-workshop',
      name: 'In-place Workshop',
      subtitle: 'Act II · Rebuild the escape train',
      description: 'Repair, reorder, and aim the only train fast enough to catch Echo.',
      accent: '#ff9b78',
      scenes: [
        scene(
          'merge-sorted-arrays',
          'Merge Two Sorted Arrays',
          'Three pointers · reverse merge',
          'A polar crane rear-loads the larger unread crate into the last empty train slot, protecting cargo at the front.',
          'Why load from the rear?',
          'Compare the largest unread values, write the larger at the back, and drain B if it remains.',
        ),
        scene(
          'move-zeroes',
          'Move Zeroes',
          'Read/write pointers · stable compaction',
          'A conveyor packs solid crates forward while hollow zero-crates rattle into a white tail yard.',
          'What does the write pointer count?',
          'Scan everything, write only nonzero values in order, then fill the remaining suffix with zeroes.',
        ),
        scene(
          'remove-duplicates',
          'Remove Duplicates in Place',
          'Read/write pointers · sorted dedupe',
          'A customs clerk stamps only labels that differ from the last kept crate; copies tumble into Echo’s junk yard.',
          'When does the write pointer move?',
          'Advance and write only when the sorted value changes; the clean prefix is the result.',
        ),
        scene(
          'reverse-array',
          'Reverse Array',
          'Two pointers · in-place swap',
          'Two giant mirror gloves swap the first and last railcars with a thunderclap, then step inward.',
          'When do the gloves stop?',
          'Swap the ends while left is less than right, moving both inward until they meet or cross.',
        ),
        scene(
          'rotate-array',
          'Rotate Array',
          'Reversal · in-place rotation',
          'A three-lock turntable flips the whole train, then the new head, then the remaining tail.',
          'What are the three flips?',
          'Normalize k, reverse all, reverse the first k, then reverse the rest.',
        ),
        scene(
          'next-permutation',
          'Next Permutation',
          'Pivot and suffix · lexicographic order',
          'Ada finds the first rise on a descending control staircase, swaps in the next taller step, and straightens the tail.',
          'How do you make the smallest possible increase?',
          'Find the rightmost pivot, swap with its rightmost greater successor, then reverse the suffix; reverse all if no pivot exists.',
        ),
      ],
    },
    {
      id: 'windows-train',
      name: 'Windows Train',
      subtitle: 'Act III · Race the clock',
      description: 'Keep the moving window valid and restore power to the escape train.',
      accent: '#76e2c5',
      scenes: [
        scene(
          'maximum-sum-k',
          'Maximum Sum of Subarray Size K',
          'Fixed sliding window · running sum',
          'Exactly k parcel seats glow; one parcel enters and one leaves while the tallest projected sum remains gold.',
          'How is each new window scored without recounting?',
          'Seed the first k values, then add the entrant, subtract the leaver, and keep the maximum.',
        ),
        scene(
          'max-subarray-k-drill',
          'Max Subarray Sum (Size K)',
          'Fixed sliding window · index drill',
          'The conductor pounds a baton—enter, exit, compare—while Bit points to the exact seat at right minus k.',
          'Which value exits when right advances?',
          'The value at right − k exits; the first complete window supplies the baseline best.',
        ),
        scene(
          'longest-unique-substring',
          'Longest Substring Without Repeating',
          'Variable window · last-seen map',
          'A repeated letter badge makes an accordion carriage snap its left wall just beyond that badge’s previous seat.',
          'How does left react to a duplicate?',
          'If the duplicate is inside the window, jump left past its last index; never move left backward, and measure each valid window.',
        ),
      ],
    },
    {
      id: 'greedy-station',
      name: 'Greedy Station',
      subtitle: 'Act III · Clear the timetable',
      description: 'Cross broken platforms and schedule every train before the third bell fades.',
      accent: '#f7c95c',
      scenes: [
        scene(
          'best-stock-profit',
          'Best Time to Buy and Sell Stock',
          'Greedy scan · running minimum',
          'A falling fare board drops cheaper tickets while a gold frame preserves the best later sale.',
          'What must be evaluated before lowering the minimum?',
          'Compute today’s profit against the cheapest earlier price, then update the running minimum.',
        ),
        scene(
          'jump-game',
          'Jump Game',
          'Greedy scan · reachable frontier',
          'Ada paints one continuous reachable stripe; each legal tile fires an arc that may extend its glowing edge.',
          'When is the route impossible?',
          'If the current index lies beyond farthest reach, fail; otherwise extend farthest with i + nums[i].',
        ),
        scene(
          'majority-element',
          'Majority Element',
          'Boyer–Moore · cancellation',
          'Rival voters vanish from a balance scale in opposing pairs until the true majority remains alone.',
          'How are candidate and count updated?',
          'At count zero choose the next value; matching values add one and different values subtract one.',
        ),
        scene(
          'task-scheduler',
          'Task Scheduler',
          'Frequency frame · greedy counting',
          'Copies of the busiest train form a cooldown clock frame while every other task rushes to fill its idle cubbies.',
          'What determines the minimum schedule length?',
          'Use max(total tasks, (fmax − 1) × (cooldown + 1) + number tied at fmax).',
        ),
      ],
    },
    {
      id: 'product-forge',
      name: 'Product Forge',
      subtitle: 'Act IV · Crack the counterfeit',
      description: 'Twin furnaces expose the false casing around Echo’s stolen crystal.',
      accent: '#ff755f',
      scenes: [
        scene(
          'product-except-self',
          'Product of Array Except Self',
          'Prefix and suffix products',
          'Two soot-black belts stamp each mold with everything before it, then everything after it; even a zero-crate cannot stop them.',
          'When is the current value multiplied into each running product?',
          'Write the left product before consuming the current value, then multiply by the right product during the reverse pass—never divide.',
        ),
        scene(
          'maximum-product-subarray',
          'Maximum Product Subarray',
          'Dynamic scan · max/min products',
          'A negative spark swaps a bright maximum flame with a dark minimum flame; zero-smoke starts both anew.',
          'Why must you carry both extremes?',
          'A negative can turn the minimum into the maximum, so update both from the current value and preserve a global best.',
        ),
      ],
    },
    {
      id: 'waterworks',
      name: 'Waterworks',
      subtitle: 'Act IV · Survive the flood',
      description: 'Measure canals, settle levees, and drain a drowned skyline.',
      accent: '#55c7ff',
      scenes: [
        scene(
          'container-most-water',
          'Container With Most Water',
          'Two pointers · area maximization',
          'Endpoint penguins begin at the widest canal; after measuring, the shorter limiting wall steps inward.',
          'Which wall moves, and when?',
          'Record width times the shorter height first, then move a pointer at the shorter wall.',
        ),
        scene(
          'trapping-rain-water',
          'Trapping Rain Water',
          'Two pointers · trusted boundaries',
          'Two levee inspectors advance while the lower trusted maximum settles and measures its next basin.',
          'Which side is safe to settle?',
          'Settle the side with the lower running maximum; the opposite boundary is already tall enough to contain it.',
        ),
        scene(
          'largest-histogram-rectangle',
          'Largest Rectangle in Histogram',
          'Monotonic stack · span boundaries',
          'A shorter building revokes taller permit cards; each newly exposed card reveals a wider left boundary before a zero siren flushes all.',
          'When is a bar’s full rectangle known?',
          'When a shorter bar arrives, pop taller bars and measure to the new stack top; append a zero sentinel to close every span.',
        ),
      ],
    },
    {
      id: 'anomaly-lab',
      name: 'Anomaly Lab',
      subtitle: 'Act V · Expose Echo',
      description: 'Separate the duplicate identity from the missing star, then chase its cycle.',
      accent: '#c99cff',
      scenes: [
        scene(
          'duplicate-and-missing',
          'Find Duplicate and Missing',
          'XOR partition · bit grouping',
          'Matching specimen tags cancel in electric pairs; one glowing bit separates the two surviving suspects into colored rooms.',
          'How do you name which survivor is duplicate?',
          'XOR observed and expected values, split by a set bit, then rescan the input: the survivor present is duplicate and the other is missing.',
        ),
        scene(
          'find-duplicate-number',
          'Find the Duplicate Number',
          'Floyd cycle detection',
          'Numbered doors point to numbered doors; Bit runs one per beat and a clockwork hare runs two until the corridor folds into a loop.',
          'How do the runners locate the duplicate entrance?',
          'Meet fast and slow inside the cycle, reset one to the start, then move both one step until they meet at the entrance.',
        ),
      ],
    },
    {
      id: 'sorting-observatory',
      name: 'Sorting Observatory',
      subtitle: 'Act VI · Restore the sky',
      description: 'Six rotating domes turn scattered stars back into the Celestial Array.',
      accent: '#ffd96b',
      scenes: [
        scene(
          'bubble-sort',
          'Bubble Sort',
          'Sorting · adjacent exchange',
          'Out-of-order stars collide with a chime, pushing the heaviest remaining comet into a sealed seat at the right edge.',
          'What ends a pass early?',
          'Swap adjacent inversions; if a full pass makes no swaps, stop, and shrink the next pass before the sorted suffix.',
        ),
        scene(
          'selection-sort',
          'Selection Sort',
          'Sorting · repeated minimum',
          'A telescope surveys the entire dark suffix, then one arm installs its minimum star into the next gold seat.',
          'How many swaps does each outer pass need?',
          'Scan the full unsorted suffix for its minimum, then make one swap to grow the sorted prefix.',
        ),
        scene(
          'insertion-sort',
          'Insertion Sort',
          'Sorting · ordered prefix',
          'Ada lifts a key star-card, slides every larger card right, and drops the key into the traveling gap.',
          'How does the key enter the sorted prefix?',
          'Hold the key aside, shift larger prefix values right, then place the key in the final gap.',
        ),
        scene(
          'merge-sort',
          'Merge Sort',
          'Divide and conquer · stable merge',
          'Mirror beams split a constellation to single stars, then rebuild it by taking the smaller front star from two sorted beams.',
          'What are the divide and combine rules?',
          'Split until size one, repeatedly take the smaller front, then drain whichever half remains.',
        ),
        scene(
          'quick-sort',
          'Quick Sort',
          'Divide and conquer · partition',
          'A prism sweeps smaller stars behind a scout line, then slams Echo’s pivot into its final seat between both sides.',
          'What must be true after partitioning?',
          'Values are separated around a fixed pivot; recursively sort both valid sides and remember skewed partitions can be quadratic.',
        ),
        scene(
          'heap-sort',
          'Heap Sort',
          'Heap · in-place selection',
          'A tree dome crowns its brightest root, swaps it into the last active celestial seat, then sinks the stand-in to repair the heap.',
          'What repeats after the heap is built?',
          'Swap the root with the active end, shrink the heap, and sift the new root down until the sorted suffix fills the sky.',
        ),
      ],
    },
  ],
});

const example = (label: string, input: string, output: string, note: string): WorkedExample => ({
  label,
  input,
  output,
  note,
});

const arrayLesson = (lesson: SceneLesson) => lesson;

const ARRAY_SCENE_LESSONS: Readonly<Record<string, SceneLesson>> = {
  'two-sum': arrayLesson({
    problem:
      'Given an unsorted array and a target, return the indices of two distinct values whose sum is the target.',
    recognition: 'You need a pair, the input is not sorted, and original indices matter.',
    invariant: 'Before index i, seen maps every earlier value to the index where it appeared.',
    steps: [
      'At index i, compute want = target − nums[i].',
      'If want already exists in seen, return its stored index with i.',
      'Only then record nums[i] in seen, so one value cannot be reused.',
    ],
    time: 'O(n)',
    space: 'O(n)',
    examples: [
      example(
        'Main trace',
        '[2, 7, 11, 15], target 9',
        '[0, 1]',
        'Store 2 at index 0; when 7 arrives, its complement 2 is already in seen.',
      ),
      example(
        'Reuse guard',
        '[3, 3], target 6',
        '[0, 1]',
        'Check before inserting the current 3, then the second 3 finds the first one.',
      ),
    ],
    codeShape:
      'seen = {}\nfor i, value in enumerate(nums):\n  want = target - value\n  if want in seen: return [seen[want], i]\n  seen[value] = i',
    traps: [
      'Storing before checking can reuse one element.',
      'Returning values instead of the required indices.',
      'Sorting loses the original index relationship.',
    ],
  }),
  'two-sum-ii': arrayLesson({
    problem:
      'Given a sorted array, return the one-indexed positions of two values that add to the target.',
    recognition: 'The values are sorted and exactly one pair is promised.',
    invariant: 'Every pair outside [left, right] is already proven too small or too large.',
    steps: [
      'Start left at the smallest value and right at the largest.',
      'Measure nums[left] + nums[right].',
      'Move left right for a small sum, right left for a large sum, or return on equality.',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[2, 7, 11, 15], target 9',
        '[1, 2]',
        '2 + 15 is too large, so right moves; 2 + 7 matches.',
      ),
      example(
        'Tight pair',
        '[1, 2, 4, 8], target 10',
        '[2, 4]',
        '1 + 8 is too small, so left advances to 2; 2 + 8 matches.',
      ),
    ],
    codeShape:
      'left, right = 0, len(numbers) - 1\nwhile left < right:\n  total = numbers[left] + numbers[right]\n  if total == target: return [left + 1, right + 1]\n  if total < target: left += 1\n  else: right -= 1',
    traps: [
      'Moving both pointers after a miss.',
      'Using this on unsorted input.',
      'Forgetting the one-indexed result contract.',
    ],
  }),
  'sorted-intersection': arrayLesson({
    problem: 'Return the values shared by two sorted arrays without losing the ordering advantage.',
    recognition: 'Two ordered streams must be compared in lockstep.',
    invariant: 'Anything before either pointer has been emitted or proven unable to match later.',
    steps: [
      'Compare the two current values.',
      'On equality, emit the value and advance both pointers.',
      'Otherwise advance only the pointer holding the smaller value.',
    ],
    time: 'O(m + n)',
    space: 'O(1) beyond output',
    examples: [
      example(
        'Main trace',
        'A = [1, 2, 4], B = [2, 4, 6]',
        '[2, 4]',
        "1 is too small to match B's 2; equality emits both 2 and 4.",
      ),
      example(
        'No overlap',
        'A = [1, 3], B = [2, 4]',
        '[]',
        'Each smaller value advances until one stream is exhausted.',
      ),
    ],
    codeShape:
      'i = j = 0\nwhile i < len(a) and j < len(b):\n  if a[i] == b[j]: emit(a[i]); i += 1; j += 1\n  elif a[i] < b[j]: i += 1\n  else: j += 1',
    traps: [
      'Advancing both pointers when values differ.',
      'Using a set first and discarding the sorted streaming benefit.',
      'Ignoring duplicate policy when the variant specifies one.',
    ],
  }),
  'merge-sorted-arrays': arrayLesson({
    problem: 'Merge two sorted arrays into the first array when its tail has enough empty slots.',
    recognition: 'The destination is one input, and writing forward could overwrite unread values.',
    invariant:
      'The suffix after write is already filled with the largest values from both unread prefixes.',
    steps: [
      "Point i at A's last real value, j at B's last value, and write at A's final slot.",
      'Write the larger of A[i] and B[j] into A[write].',
      'Move the used pointer backward; drain B if it still has values.',
    ],
    time: 'O(m + n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        'A = [1, 2, 3, 0, 0, 0], B = [2, 5, 6]',
        '[1, 2, 2, 3, 5, 6]',
        'Place 6, then 5, then 3 from the back so no A value is overwritten.',
      ),
      example(
        'B is empty',
        'A = [1], B = []',
        '[1]',
        "Nothing needs to move; A's existing values are already in place.",
      ),
    ],
    codeShape:
      'i, j, write = m - 1, n - 1, m + n - 1\nwhile j >= 0:\n  if i >= 0 and a[i] > b[j]: a[write] = a[i]; i -= 1\n  else: a[write] = b[j]; j -= 1\n  write -= 1',
    traps: [
      'Writing from the front and clobbering unread A values.',
      'Forgetting to drain B.',
      'Comparing A[i] after i has passed the start.',
    ],
  }),
  'move-zeroes': arrayLesson({
    problem:
      'Move every zero to the end while keeping nonzero values in their original relative order.',
    recognition: 'You need stable filtering in place.',
    invariant:
      'All indices before write contain the nonzero values seen so far in their original order.',
    steps: [
      'Scan every value with read.',
      'Write each nonzero value at write and advance write.',
      'Fill the remaining suffix with zeroes.',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[0, 1, 0, 3, 12]',
        '[1, 3, 12, 0, 0]',
        'The clean prefix grows only when read sees a nonzero value.',
      ),
      example(
        'Already compact',
        '[1, 2, 3]',
        '[1, 2, 3]',
        'write reaches the end; no tail needs zeroes.',
      ),
    ],
    codeShape:
      'write = 0\nfor value in nums:\n  if value != 0: nums[write] = value; write += 1\nwhile write < len(nums):\n  nums[write] = 0; write += 1',
    traps: [
      'Swapping every zero and breaking stability.',
      'Leaving stale values after the compacted prefix.',
      'Treating zero as false when the predicate is actually more specific.',
    ],
  }),
  'remove-duplicates': arrayLesson({
    problem:
      'Remove duplicates from a sorted array in place and return the length of its unique prefix.',
    recognition: 'Duplicates are adjacent because the array is sorted.',
    invariant: 'nums[0..write] is the deduplicated prefix of everything read so far.',
    steps: [
      'Keep write on the final unique value.',
      'Read forward; whenever nums[read] differs from nums[write], advance write and copy it.',
      'Return write + 1; only that prefix is part of the answer.',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[1, 1, 2]',
        'k = 2, prefix [1, 2]',
        'The second 1 is skipped; 2 is copied into the next unique slot.',
      ),
      example(
        'All same',
        '[5, 5, 5]',
        'k = 1, prefix [5]',
        'write never advances because no new value appears.',
      ),
    ],
    codeShape:
      'if not nums: return 0\nwrite = 0\nfor read in range(1, len(nums)):\n  if nums[read] != nums[write]:\n    write += 1; nums[write] = nums[read]\nreturn write + 1',
    traps: [
      'Returning the whole mutated array instead of k.',
      'Using it on unsorted input.',
      'Comparing read to read - 1 after the write prefix has changed.',
    ],
  }),
  'reverse-array': arrayLesson({
    problem: 'Reverse an array in place using constant extra space.',
    recognition: 'The desired output is symmetric around the center.',
    invariant: 'Everything outside [left, right] is already in its final reversed position.',
    steps: [
      'Place left at the start and right at the end.',
      'Swap nums[left] and nums[right].',
      'Move both inward until they meet or cross.',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[1, 2, 3, 4]',
        '[4, 3, 2, 1]',
        'Swap outer values, then the inner pair.',
      ),
      example(
        'Odd length',
        '[1, 2, 3]',
        '[3, 2, 1]',
        'The middle value remains untouched when pointers meet.',
      ),
    ],
    codeShape:
      'left, right = 0, len(nums) - 1\nwhile left < right:\n  nums[left], nums[right] = nums[right], nums[left]\n  left += 1\n  right -= 1',
    traps: [
      'Looping while left <= right and doing a needless middle swap.',
      'Allocating a second array when in-place is required.',
      'Moving only one pointer.',
    ],
  }),
  'rotate-array': arrayLesson({
    problem: 'Rotate an array right by k positions without allocating another full array.',
    recognition: 'A suffix must become a prefix, and k may exceed the array length.',
    invariant: 'Three reversals transform the cyclic shift into locally reversible segments.',
    steps: [
      'Normalize k with k % n.',
      'Reverse the full array.',
      'Reverse the first k values, then reverse the remaining values.',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[1, 2, 3, 4, 5, 6, 7], k = 3',
        '[5, 6, 7, 1, 2, 3, 4]',
        'Full reverse gives [7..1]; reverse the two final segments to restore their internal order.',
      ),
      example(
        'Large k',
        '[1, 2], k = 5',
        '[2, 1]',
        'Normalize 5 % 2 = 1 before choosing segment boundaries.',
      ),
    ],
    codeShape:
      'k %= len(nums)\nreverse(nums, 0, len(nums) - 1)\nreverse(nums, 0, k - 1)\nreverse(nums, k, len(nums) - 1)',
    traps: [
      'Skipping k normalization.',
      'Reversing the wrong first segment after the full reversal.',
      'Using a shift loop that becomes O(nk).',
    ],
  }),
  'next-permutation': arrayLesson({
    problem:
      'Transform a sequence into the next lexicographically larger permutation, or wrap to the smallest order.',
    recognition: 'You need the smallest possible increase, not merely any larger rearrangement.',
    invariant:
      'The suffix after the rightmost ascent is non-increasing and can be made minimal by reversal.',
    steps: [
      'Scan from the end for the rightmost index i where nums[i] < nums[i + 1].',
      'If it exists, swap nums[i] with the rightmost value greater than it.',
      'Reverse the suffix after i; if no pivot exists, reverse everything.',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[1, 2, 3]',
        '[1, 3, 2]',
        'Pivot 2 swaps with 3; the one-value suffix is already minimal.',
      ),
      example(
        'Wraparound',
        '[3, 2, 1]',
        '[1, 2, 3]',
        'There is no ascent, so this is the largest permutation and reverses to the first.',
      ),
    ],
    codeShape:
      'i = len(nums) - 2\nwhile i >= 0 and nums[i] >= nums[i + 1]: i -= 1\nif i >= 0:\n  j = len(nums) - 1\n  while nums[j] <= nums[i]: j -= 1\n  swap(nums, i, j)\nreverse(nums, i + 1, len(nums) - 1)',
    traps: [
      'Choosing the leftmost instead of rightmost pivot.',
      'Sorting the suffix when reversal is enough.',
      'Forgetting the all-descending case.',
    ],
  }),
  'maximum-sum-k': arrayLesson({
    problem: 'Find the largest sum among all contiguous subarrays of exactly size k.',
    recognition:
      'The window size never changes, so adjacent windows differ by exactly one entrant and one leaver.',
    invariant:
      'windowSum equals the sum of the current k values, and best is the largest completed window seen.',
    steps: [
      'Sum the first k values and use it as the first best.',
      'For each new right endpoint, add nums[right] and subtract nums[right − k].',
      'Update best after every complete window.',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[2, 1, 5, 1, 3, 2], k = 3',
        '9',
        'First sum is 8; slide to [5, 1, 3] for the best sum 9.',
      ),
      example(
        'Single window',
        '[4, 2, 7], k = 3',
        '13',
        'The seeded first window is both the first and final answer.',
      ),
    ],
    codeShape:
      'window = sum(nums[:k])\nbest = window\nfor right in range(k, len(nums)):\n  window += nums[right] - nums[right - k]\n  best = max(best, window)\nreturn best',
    traps: [
      'Recounting every k values and drifting to O(nk).',
      'Using right − k + 1 as the leaving index.',
      'Updating best before a window is complete.',
    ],
  }),
  'max-subarray-k-drill': arrayLesson({
    problem:
      'Practice the same fixed-size rolling-sum method by naming the exact value that leaves each new window.',
    recognition:
      'This is the same exact method as Maximum Sum of Subarray Size K; only the trace emphasis changes.',
    invariant:
      'When right is included, nums[right − k] is the value that must leave the previous full window.',
    steps: [
      'Seed the first k values as the baseline.',
      'At right, add nums[right] and remove nums[right − k].',
      'Compare the newly complete window with best.',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Exit-index drill',
        '[3, 4, 2, 1, 6], k = 2; right = 3',
        'Remove nums[1] = 4',
        'The new [2, 1] window is old [4, 2] plus 1 minus 4.',
      ),
      example(
        'Baseline drill',
        '[5, -1, 2], k = 2',
        'first best = 4',
        'Do not wait for the slide: the first complete window is a candidate.',
      ),
    ],
    codeShape:
      'window = sum(nums[0:k]); best = window\nfor right in range(k, len(nums)):\n  leaving = nums[right - k]\n  window += nums[right] - leaving\n  best = max(best, window)',
    traps: [
      'Calling this a variable window.',
      'Removing nums[right − k + 1].',
      'Skipping the first complete window.',
    ],
  }),
  'longest-unique-substring': arrayLesson({
    problem: 'Find the length of the longest substring containing no repeated character.',
    recognition:
      "A contiguous window is valid until a duplicate appears, and each character's last position matters.",
    invariant: 'left never moves backward, and s[left..right] contains no duplicate character.',
    steps: [
      "Record each character's latest index in a map.",
      'If the current character was seen inside the window, move left to one past that index.',
      "Update the character's latest index and measure the valid window.",
    ],
    time: 'O(n)',
    space: 'O(min(n, alphabet))',
    examples: [
      example(
        'Main trace',
        '"abcabcbb"',
        '3',
        'At the second a, move left from 0 to 1; the best remains abc.',
      ),
      example(
        'Repeated start',
        '"bbbbb"',
        '1',
        'Each new b forces left just past the previous b, leaving a one-character window.',
      ),
    ],
    codeShape:
      'last = {}; left = best = 0\nfor right, char in enumerate(s):\n  if char in last and last[char] >= left:\n    left = last[char] + 1\n  last[char] = right\n  best = max(best, right - left + 1)',
    traps: [
      'Resetting left backward.',
      'Shrinking one step instead of jumping past the duplicate.',
      'Using a set without enough information to jump efficiently.',
    ],
  }),
  'best-stock-profit': arrayLesson({
    problem: 'Choose one buy day before one sell day to maximize stock profit.',
    recognition: 'One earlier minimum should be compared with every later price.',
    invariant:
      'minPrice is the cheapest price before today; best is the best legal sell profit so far.',
    steps: [
      'Start with the first price as the running minimum.',
      'At each price, score price − minPrice before changing minPrice.',
      'Keep the largest score and then lower minPrice if today is cheaper.',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[7, 1, 5, 3, 6, 4]',
        '5',
        'Buy at 1, sell at 6; evaluating profit before updating the minimum preserves order.',
      ),
      example(
        'No profit',
        '[7, 6, 4, 3, 1]',
        '0',
        'Every later price is lower, so the no-transaction baseline survives.',
      ),
    ],
    codeShape:
      'minPrice = infinity\nbest = 0\nfor price in prices:\n  best = max(best, price - minPrice)\n  minPrice = min(minPrice, price)\nreturn best',
    traps: [
      'Buying after selling by reversing the update logic.',
      'Forcing a loss when no profit is allowed.',
      'Treating this as a two-transaction problem.',
    ],
  }),
  'jump-game': arrayLesson({
    problem:
      'Decide whether you can reach the final index when nums[i] gives the farthest jump from i.',
    recognition: 'You only need to remember the farthest reachable frontier, not every path.',
    invariant: 'farthest is the largest index reachable from some valid position already scanned.',
    steps: [
      'Scan indices from left to right.',
      'If i exceeds farthest, no prior jump can reach i, so fail.',
      'Otherwise extend farthest with max(farthest, i + nums[i]).',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Reachable',
        '[2, 3, 1, 1, 4]',
        'true',
        'Index 1 extends farthest to 4, which reaches the end.',
      ),
      example(
        'Blocked',
        '[3, 2, 1, 0, 4]',
        'false',
        'The frontier stops at index 3; index 4 is beyond it.',
      ),
    ],
    codeShape:
      'farthest = 0\nfor i, jump in enumerate(nums):\n  if i > farthest: return false\n  farthest = max(farthest, i + jump)\nreturn true',
    traps: [
      'Trying to enumerate all paths.',
      'Checking i >= farthest instead of i > farthest.',
      'Forgetting a zero can be harmless if the frontier already passes it.',
    ],
  }),
  'majority-element': arrayLesson({
    problem: 'Find the value appearing more than n / 2 times when a majority is guaranteed.',
    recognition: 'Pairs of different values can cancel without changing the true majority.',
    invariant: 'count is the unmatched balance for the current candidate after cancellation.',
    steps: [
      'When count is zero, adopt the current value as candidate.',
      'Increase count for a match and decrease it for a mismatch.',
      'The surviving candidate is the majority under the guarantee.',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[3, 2, 3]',
        '3',
        '3 and 2 cancel; the final 3 becomes the surviving candidate.',
      ),
      example(
        'Longer trace',
        '[2, 2, 1, 1, 1, 2, 2]',
        '2',
        'Opposing pairs vanish, but the extra 2s survive.',
      ),
    ],
    codeShape:
      'candidate = none; count = 0\nfor value in nums:\n  if count == 0: candidate = value\n  count += 1 if value == candidate else -1\nreturn candidate',
    traps: [
      'Using this without the majority guarantee and skipping verification.',
      'Resetting candidate after changing count in the wrong order.',
      'Confusing frequency with count balance.',
    ],
  }),
  'task-scheduler': arrayLesson({
    problem:
      'Schedule tasks with a cooldown so identical tasks are separated by at least n intervals.',
    recognition: 'The most frequent task dictates the skeleton; other tasks fill its gaps.',
    invariant:
      'The minimum schedule is at least the task count and at least the busiest-task cooldown frame.',
    steps: [
      'Find fmax, the highest task frequency, and how many tasks tie it.',
      'Build the frame (fmax − 1) × (n + 1) + tiedMax.',
      'Return the larger of that frame and the total task count.',
    ],
    time: 'O(T + alphabet)',
    space: 'O(alphabet)',
    examples: [
      example(
        'Main trace',
        'A A A B B B, cooldown 2',
        '8',
        'The frame A _ _ A _ _ A has B tasks filling two gaps, leaving two idles.',
      ),
      example(
        'Enough fillers',
        'A A A B B B C C, cooldown 1',
        '8',
        'The frame is 6, but all eight tasks still must be scheduled.',
      ),
    ],
    codeShape:
      'counts = frequencies(tasks)\nfmax = max(counts)\ntied = count(freq == fmax)\nframe = (fmax - 1) * (cooldown + 1) + tied\nreturn max(len(tasks), frame)',
    traps: [
      'Counting only one max-frequency task.',
      'Returning the frame when there are more total tasks.',
      'Simulating unnecessarily when the formula is enough.',
    ],
  }),
  'product-except-self': arrayLesson({
    problem: 'For each index, produce the product of every other value without using division.',
    recognition: 'Each output factorizes into everything left of i times everything right of i.',
    invariant:
      'During the forward pass output[i] holds the prefix product; the reverse pass multiplies in the suffix product.',
    steps: [
      'Write the running left product into each output slot before consuming nums[i].',
      'Walk backward with a running right product.',
      'Multiply the stored prefix by the current suffix, then consume nums[i].',
    ],
    time: 'O(n)',
    space: 'O(1) beyond output',
    examples: [
      example(
        'Main trace',
        '[1, 2, 3, 4]',
        '[24, 12, 8, 6]',
        'Prefix pass writes [1, 1, 2, 6]; suffix pass contributes [24, 12, 4, 1].',
      ),
      example(
        'Zero-safe',
        '[-1, 1, 0, -3, 3]',
        '[0, 0, 9, 0, 0]',
        'No division means a zero is handled naturally by the two directional products.',
      ),
    ],
    codeShape:
      'out = [1] * len(nums)\nprefix = 1\nfor i in range(len(nums)): out[i] = prefix; prefix *= nums[i]\nsuffix = 1\nfor i in reversed(range(len(nums))): out[i] *= suffix; suffix *= nums[i]',
    traps: [
      'Dividing a total product and failing on zero.',
      'Consuming nums[i] before writing its prefix.',
      'Allocating two full prefix/suffix arrays when output can carry one side.',
    ],
  }),
  'maximum-product-subarray': arrayLesson({
    problem:
      'Find the maximum product of a contiguous subarray that may include negative values and zeroes.',
    recognition: 'A negative can turn the smallest product into the next largest product.',
    invariant:
      'At each index, maxHere and minHere are the largest and smallest products ending exactly here.',
    steps: [
      'When the new value is negative, swap maxHere and minHere first.',
      'Update each with either the new value alone or the value times its previous extreme.',
      'Update the global best from maxHere.',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[2, 3, -2, 4]',
        '6',
        'The best is 2 × 3; multiplying by −2 makes the running maximum negative.',
      ),
      example(
        'Negative flip',
        '[-2, 3, -4]',
        '24',
        'The old minimum −6 becomes the winning 24 after multiplying by −4.',
      ),
    ],
    codeShape:
      'best = maxHere = minHere = nums[0]\nfor value in nums[1:]:\n  if value < 0: swap(maxHere, minHere)\n  maxHere = max(value, value * maxHere)\n  minHere = min(value, value * minHere)\n  best = max(best, maxHere)',
    traps: [
      'Tracking only a maximum.',
      'Failing to swap extremes before a negative.',
      'Letting zero erase the option to restart at the current value.',
    ],
  }),
  'container-most-water': arrayLesson({
    problem: 'Choose two vertical lines that hold the maximum water area.',
    recognition: 'Area is limited by the shorter wall, while moving inward always loses width.',
    invariant:
      'No discarded pair using the moved shorter wall can beat the best without finding a taller limiting wall.',
    steps: [
      'Start at the widest pair of endpoints.',
      'Score width × min(height[left], height[right]).',
      'Move the shorter wall inward; on a tie, either move is safe.',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[1, 8, 6, 2, 5, 4, 8, 3, 7]',
        '49',
        'Lines at indices 1 and 8 give width 7 × limiting height 7.',
      ),
      example('Two lines', '[1, 1]', '1', 'The only pair has width one and height one.'),
    ],
    codeShape:
      'left, right = 0, len(height) - 1\nbest = 0\nwhile left < right:\n  best = max(best, (right - left) * min(height[left], height[right]))\n  if height[left] < height[right]: left += 1\n  else: right -= 1',
    traps: [
      'Moving the taller wall after a miss.',
      'Using max height instead of min height.',
      'Forgetting width shrinks each move.',
    ],
  }),
  'trapping-rain-water': arrayLesson({
    problem: 'Compute how much rain water a skyline traps between its bars.',
    recognition:
      'The water above a bar depends on the lower of its best left and right boundaries.',
    invariant:
      "When leftMax <= rightMax, the current left bar's water level is fully known; symmetrically for right.",
    steps: [
      'Track left, right, leftMax, and rightMax.',
      'Advance the side with the smaller trusted maximum.',
      'Add that maximum minus the current bar when it is positive.',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]',
        '6',
        'Each lower-side step is safe because the opposite maximum is already high enough.',
      ),
      example(
        'Bowl',
        '[4, 2, 0, 3, 2, 5]',
        '9',
        'Interior bars fill up to the lower trusted boundary on each step.',
      ),
    ],
    codeShape:
      'left, right = 0, len(height) - 1\nleftMax = rightMax = water = 0\nwhile left <= right:\n  if leftMax <= rightMax:\n    leftMax = max(leftMax, height[left]); water += leftMax - height[left]; left += 1\n  else:\n    rightMax = max(rightMax, height[right]); water += rightMax - height[right]; right -= 1',
    traps: [
      'Using the taller boundary to settle a side.',
      'Adding negative water.',
      'Confusing this with the area problem; every bar matters here.',
    ],
  }),
  'largest-histogram-rectangle': arrayLesson({
    problem: 'Find the largest rectangle that fits under a histogram.',
    recognition: "A bar's maximal span ends exactly when a shorter bar arrives.",
    invariant:
      'The stack holds indices with nondecreasing heights whose right boundary has not yet been discovered.',
    steps: [
      'Append a zero-height sentinel to flush every remaining bar.',
      'For each height, pop taller bars and compute their width to the new stack top.',
      'Push the current index after all violated heights are resolved.',
    ],
    time: 'O(n)',
    space: 'O(n)',
    examples: [
      example(
        'Main trace',
        '[2, 1, 5, 6, 2, 3]',
        '10',
        'When height 2 arrives, bars 6 and 5 close; height 5 spans width two for area 10.',
      ),
      example('Single bar', '[4]', '4', 'The sentinel closes the one-bar rectangle at the end.'),
    ],
    codeShape:
      'stack = []\nfor i, height in enumerate(heights + [0]):\n  while stack and heights[stack[-1]] > height:\n    h = heights[stack.pop()]\n    left = stack[-1] if stack else -1\n    best = max(best, h * (i - left - 1))\n  stack.append(i)',
    traps: [
      'Forgetting the sentinel flush.',
      'Using the popped index as the left boundary.',
      'Popping equal heights without a deliberate duplicate policy.',
    ],
  }),
  'duplicate-and-missing': arrayLesson({
    problem:
      'In values expected to be 1..n, find the duplicated value and the missing value using XOR.',
    recognition:
      'Every normal value appears once in both observed and expected sets, so matching pairs cancel.',
    invariant:
      'The combined XOR equals duplicate XOR missing; a set bit divides those two survivors.',
    steps: [
      'XOR every observed value and every expected value 1..n.',
      'Isolate one set bit from the result and XOR each number into one of two groups.',
      'Rescan the input to see which survivor appears; that one is the duplicate.',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[1, 2, 2, 4]',
        'duplicate 2, missing 3',
        'All matching values cancel, leaving 2 XOR 3 before bit grouping separates them.',
      ),
      example(
        'Other ordering',
        '[3, 1, 3]',
        'duplicate 3, missing 2',
        'The final membership rescan labels the two XOR survivors.',
      ),
    ],
    codeShape:
      'xorAll = xor(nums) ^ xor(1..n)\nbit = xorAll & -xorAll\na = b = 0\nfor value in nums and 1..n:\n  if value & bit: a ^= value\n  else: b ^= value\nreturn labelByMembership(a, b, nums)',
    traps: [
      'Forgetting to include the expected range.',
      'Using a bit that is not set.',
      'Returning the two survivors without identifying duplicate versus missing.',
    ],
  }),
  'find-duplicate-number': arrayLesson({
    problem:
      'Find one duplicate in an array of n + 1 values from 1..n without modifying the array.',
    recognition:
      'Treat each value as a next pointer; the duplicate creates a cycle in the functional graph.',
    invariant:
      'Fast and slow pointers eventually meet inside the cycle; equal-speed walkers from start and meeting point meet at its entrance.',
    steps: [
      'Move slow one step and fast two steps until they meet.',
      'Reset one pointer to the start.',
      'Move both one step at a time; their next meeting value is the duplicate.',
    ],
    time: 'O(n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[1, 3, 4, 2, 2]',
        '2',
        'Indices follow 0 → 1 → 3 → 2 → 4 → 2, so 2 is the cycle entrance.',
      ),
      example(
        'Short cycle',
        '[3, 1, 3, 4, 2]',
        '3',
        'The pointer graph loops through the duplicate value 3.',
      ),
    ],
    codeShape:
      'slow = fast = nums[0]\nwhile true:\n  slow = nums[slow]\n  fast = nums[nums[fast]]\n  if slow == fast: break\nslow = nums[0]\nwhile slow != fast: slow = nums[slow]; fast = nums[fast]\nreturn slow',
    traps: [
      'Treating values as data instead of pointers.',
      'Resetting both pointers for phase two.',
      'Using a set when the space constraint forbids it.',
    ],
  }),
  'bubble-sort': arrayLesson({
    problem: 'Sort by repeatedly swapping adjacent inversions.',
    recognition:
      'A simple local swap is enough and the input is small or the method is pedagogical.',
    invariant:
      'After each pass, the largest remaining unsorted value has bubbled into the sorted suffix.',
    steps: [
      'Compare adjacent values across the unsorted prefix.',
      'Swap whenever the left value is larger.',
      'Shrink the next pass and stop early if no swap occurred.',
    ],
    time: 'O(n²) worst case',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[5, 1, 4, 2, 8]',
        '[1, 2, 4, 5, 8]',
        'The first pass sends 8 to the end; later passes need not inspect the sorted suffix.',
      ),
      example(
        'Early exit',
        '[1, 2, 3]',
        '[1, 2, 3]',
        'A full pass with no swaps proves the array is sorted.',
      ),
    ],
    codeShape:
      'for end in range(len(nums) - 1, 0, -1):\n  swapped = false\n  for i in range(end):\n    if nums[i] > nums[i + 1]: swap(nums, i, i + 1); swapped = true\n  if not swapped: break',
    traps: [
      'Continuing through the already sorted suffix.',
      'Missing the no-swap exit.',
      'Calling it a good general-purpose O(n log n) sort.',
    ],
  }),
  'selection-sort': arrayLesson({
    problem:
      'Sort by selecting the smallest remaining value and placing it at the next output position.',
    recognition: 'You want few swaps and can afford repeated scans.',
    invariant:
      'Everything before start is sorted and contains the smallest values from the original array.',
    steps: [
      'Treat start as the next position to fill.',
      'Scan the remaining suffix for its minimum index.',
      'Swap that minimum into start and advance start.',
    ],
    time: 'O(n²)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[64, 25, 12, 22, 11]',
        '[11, 12, 22, 25, 64]',
        'Find 11 in the full suffix, then 12 in the smaller suffix, and so on.',
      ),
      example(
        'Already sorted',
        '[1, 2, 3]',
        '[1, 2, 3]',
        'It still scans every suffix even though each minimum is already at start.',
      ),
    ],
    codeShape:
      'for start in range(len(nums)):\n  smallest = start\n  for i in range(start + 1, len(nums)):\n    if nums[i] < nums[smallest]: smallest = i\n  swap(nums, start, smallest)',
    traps: [
      'Comparing only adjacent values like bubble sort.',
      'Expecting an early-exit best case.',
      'Assuming it is stable after swaps.',
    ],
  }),
  'insertion-sort': arrayLesson({
    problem: 'Build a sorted prefix by inserting each next value into its proper gap.',
    recognition: 'The data is nearly sorted or arrives one item at a time.',
    invariant: 'Before index i, the prefix is sorted; key is held aside while a gap moves left.',
    steps: [
      'Save nums[i] as key.',
      'Shift larger prefix values one slot right.',
      'Write key into the final gap.',
    ],
    time: 'O(n²) worst case',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[5, 2, 4, 6, 1, 3]',
        '[1, 2, 3, 4, 5, 6]',
        'When key 4 arrives, shift 5 right and insert 4 into its gap.',
      ),
      example(
        'Nearly sorted',
        '[1, 2, 4, 3, 5]',
        '[1, 2, 3, 4, 5]',
        'Only 4 shifts one slot, so the practical work is small.',
      ),
    ],
    codeShape:
      'for i in range(1, len(nums)):\n  key = nums[i]; j = i - 1\n  while j >= 0 and nums[j] > key:\n    nums[j + 1] = nums[j]; j -= 1\n  nums[j + 1] = key',
    traps: [
      'Swapping key repeatedly instead of shifting.',
      'Losing key before the gap is found.',
      'Using a strict comparison that breaks desired stability.',
    ],
  }),
  'merge-sort': arrayLesson({
    problem: 'Sort by splitting into independent halves and stably merging sorted results.',
    recognition: 'The combine step is linear and subproblems are structurally identical.',
    invariant: 'Every recursive result is sorted; merge emits the smaller available front item.',
    steps: [
      'Split until each piece has at most one value.',
      'Recursively sort both halves.',
      'Merge with two front pointers, draining the remaining half at the end.',
    ],
    time: 'O(n log n)',
    space: 'O(n)',
    examples: [
      example(
        'Main trace',
        '[5, 2, 4, 7, 1, 3, 2, 6]',
        '[1, 2, 2, 3, 4, 5, 6, 7]',
        'Singletons merge into sorted pairs, then larger sorted runs.',
      ),
      example(
        'Stable tie',
        '[(2, A), (2, B)]',
        '[(2, A), (2, B)]',
        'Taking the left tie first preserves original order.',
      ),
    ],
    codeShape:
      'sort(values):\n  if len(values) <= 1: return values\n  left, right = split(values)\n  return merge(sort(left), sort(right))\nmerge: repeatedly take the smaller front, then drain',
    traps: [
      'Forgetting to drain a half.',
      'Using an unstable tie rule when stability matters.',
      'Ignoring auxiliary-space cost.',
    ],
  }),
  'quick-sort': arrayLesson({
    problem: 'Sort by partitioning values around a pivot, then recursively sorting the two sides.',
    recognition: 'In-place partitioning is useful and pivot balance is expected to be reasonable.',
    invariant:
      'After partitioning, every value left of pivot belongs before it and every value right belongs after it.',
    steps: [
      'Choose a pivot and partition the active range around it.',
      'Place the pivot in its final position.',
      'Recursively sort only the ranges on each side.',
    ],
    time: 'O(n log n) average',
    space: 'O(log n) average',
    examples: [
      example(
        'Main trace',
        '[3, 6, 8, 10, 1, 2, 1]',
        '[1, 1, 2, 3, 6, 8, 10]',
        'A partition fixes one pivot; the untouched sides remain smaller subproblems.',
      ),
      example(
        'Bad pivot risk',
        '[1, 2, 3, 4] with last pivot',
        'O(n²) behavior',
        'Each partition leaves an empty side and a size n − 1 side.',
      ),
    ],
    codeShape:
      'quick(lo, hi):\n  if lo >= hi: return\n  pivotIndex = partition(nums, lo, hi)\n  quick(lo, pivotIndex - 1)\n  quick(pivotIndex + 1, hi)',
    traps: [
      'Recursing on the pivot again.',
      'Ignoring worst-case skew from deterministic pivots.',
      'Assuming quick sort is stable.',
    ],
  }),
  'heap-sort': arrayLesson({
    problem:
      'Sort in place by repeatedly moving the maximum heap root into a growing sorted suffix.',
    recognition: 'You need guaranteed O(n log n) time and constant auxiliary space.',
    invariant:
      'The active prefix is a max heap; the suffix is sorted and never re-enters the heap.',
    steps: [
      'Build a max heap from the array.',
      'Swap the root with the last active index.',
      'Shrink the heap and sift the new root down, repeating until one item remains.',
    ],
    time: 'O(n log n)',
    space: 'O(1)',
    examples: [
      example(
        'Main trace',
        '[4, 10, 3, 5, 1]',
        '[1, 3, 4, 5, 10]',
        'Build a max heap, extract 10 to the end, then repair the smaller active heap.',
      ),
      example(
        'One value',
        '[7]',
        '[7]',
        'The heap is already valid and the sorted suffix is the whole array.',
      ),
    ],
    codeShape:
      'buildMaxHeap(nums)\nfor end from len(nums) - 1 down to 1:\n  swap(nums, 0, end)\n  siftDown(nums, 0, end)',
    traps: [
      'Forgetting to shrink the active heap.',
      'Sifting through the sorted suffix.',
      'Expecting stable ordering from heap sort.',
    ],
  }),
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

const arrayCity = palace({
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

type RoomRow = readonly [
  id: string,
  name: string,
  title: string,
  method: string,
  story: string,
  recallPrompt: string,
  answer: string,
  accent: string,
];

const roomsFromRows = (rows: readonly RoomRow[]): PalaceRoom[] =>
  rows.map(([id, name, title, method, storyText, recallPrompt, answer, accent]) => ({
    id,
    name,
    subtitle: title,
    description: storyText,
    accent,
    scenes: [scene(id, title, method, storyText, recallPrompt, answer)],
  }));

const algorithmsHouseRooms: readonly PalaceRoom[] = roomsFromRows([
  [
    'two-pointers',
    'Front hall',
    'Two Pointers',
    'Ordered scan',
    'Two brass hands move inward until they meet at the exact key.',
    'What condition lets the sum choose a hand?',
    'Sorted input: start at both ends and move the side the sum rules out.',
    '#ffb765',
  ],
  [
    'sliding-window',
    'Living room',
    'Sliding Window',
    'Contiguous range',
    'A glowing picture window glides across the rug and keeps only the useful view.',
    'How do you restore a broken window invariant?',
    'Extend to learn; shrink in a loop until the invariant is valid again.',
    '#72d8d2',
  ],
  [
    'prefix-sum',
    'Kitchen counter',
    'Prefix Sum',
    'Precomputation',
    'Numbered jars remember every coin poured into all jars before them.',
    'How do two jars reveal a range total?',
    'Build a leading-zero prefix array; range l..r is pre[r+1] − pre[l].',
    '#f9d56e',
  ],
  [
    'hash-map',
    'Post room',
    'Hash Map',
    'Direct lookup',
    'Speak a key and its tiny brass mailbox springs open with the value inside.',
    'What do you gain by spending extra memory?',
    'A direct lookup of keys or values already seen, usually in expected O(1) time.',
    '#f58f85',
  ],
  [
    'sort-then-solve',
    'Laundry room',
    'Sort, Then Solve',
    'Ordering',
    'A storm of laundry becomes useful only after every color is laid into order.',
    'When is the sorting cost worth paying?',
    'Pay O(n log n) once when order unlocks a simple scan, grouping, or two-pointer invariant.',
    '#c5a7ff',
  ],
  [
    'binary-search',
    'Library',
    'Binary Search',
    'Monotonic search',
    'A beam opens the middle book and makes the impossible half of the bookcase vanish.',
    'What are you truly searching for?',
    'A monotonic yes/no boundary; discard one half after every safe comparison.',
    '#83b9ff',
  ],
  [
    'monotonic-stack',
    'Store room',
    'Monotonic Stack',
    'Ordered stack',
    'Wrong-sized crates topple off a leaning tower until its required order returns.',
    'Why is the scan still linear despite popping?',
    'Each item enters and leaves the stack at most once.',
    '#9bd68a',
  ],
  [
    'merge-intervals',
    'Dining room',
    'Merge Intervals',
    'Interval sweep',
    'Overlapping paper ribbons melt into one longer strip across the dining table.',
    'What comparison follows sorting by start?',
    'Compare each interval with the last merged end; extend overlap or start a new result.',
    '#ff9eb6',
  ],
  [
    'top-k',
    'Trophy landing',
    'Top K',
    'Bounded heap',
    'Only the strongest K trophies fit on a tiny winners podium.',
    'Which item belongs at the top of the winners heap?',
    'Keep a min-heap of K winners so the weakest winner is the one you can replace.',
    '#f4cd64',
  ],
  [
    'fast-slow-pointers',
    'Clock room',
    'Fast & Slow',
    'Cycle detection',
    'The fast hand laps the slow hand inside a longcase clock whose face is a loop.',
    'What do different pointer speeds expose?',
    'They reveal a cycle or midpoint; after a cycle meeting, reset one pointer to find the entrance.',
    '#ffb765',
  ],
  [
    'reverse-linked-list',
    'Bedroom',
    'Reverse a List',
    'Pointer rewiring',
    'Each bead of a necklace turns its clasp toward the bead behind it.',
    'What must be saved before a link is reversed?',
    'Save next, redirect current.next to previous, then advance previous and current.',
    '#f58f85',
  ],
  [
    'trie',
    'Balcony garden',
    'Trie',
    'Prefix tree',
    'Every letter chooses a branch on one shared tree, with bells marking complete words.',
    'What do words with the same prefix share?',
    'They share a trunk; follow one character per edge and mark word endings explicitly.',
    '#88d29a',
  ],
  [
    'bit-manipulation',
    'Switch room',
    'Bit Tricks',
    'Bitwise state',
    'A bank of binary switches masks, flips, and combines entire machine states.',
    'What question comes before choosing an operator?',
    'Decide what one bit represents, then choose mask, shift, set, clear, toggle, XOR, or test.',
    '#83b9ff',
  ],
  [
    'breadth-first-search',
    'Gallery',
    'Breadth-First Search',
    'Graph traversal',
    'Gallery doors open in bright rings, every nearby room before the next distance.',
    'Why does first arrival give a shortest path?',
    'A queue explores an unweighted graph level by level, marking nodes when enqueued.',
    '#72d8d2',
  ],
  [
    'depth-first-search',
    'Secret passage',
    'Depth-First Search',
    'Graph traversal',
    'A spool of red thread follows one tunnel to its end, then rewinds to the last fork.',
    'What are the three motions of DFS?',
    'Go deep, mark visited, then backtrack—recursively or with an explicit stack.',
    '#c5a7ff',
  ],
  [
    'graph-coloring',
    'Playroom',
    'Graph Coloring',
    'Bipartite test',
    'Touching toy blocks refuse to wear the same red or blue paint.',
    'What proves a graph is not bipartite?',
    'Alternate colors across edges; an edge joining equal colors is a conflict.',
    '#ff9eb6',
  ],
  [
    'topological-sort',
    'Workshop',
    'Topological Sort',
    'Dependency order',
    'A half-built bicycle accepts each part only after every prerequisite part is fitted.',
    'Which items may enter the order now?',
    'Process zero-indegree nodes, or reverse DFS finish order; a cycle prevents a full ordering.',
    '#f4cd64',
  ],
  [
    'union-find',
    'Tool wall',
    'Union–Find',
    'Disjoint sets',
    'Color-coded extension cords snap together and reveal whether two sockets share a source.',
    'How do unions remain fast?',
    'Compress paths during find and attach the smaller tree beneath the larger root.',
    '#9bd68a',
  ],
  [
    'minimum-spanning-tree',
    'Garden room',
    'Minimum Spanning Tree',
    'Weighted graph',
    'A copper reel wires every garden bench with the cheapest cable and never closes a loop.',
    'What makes an edge safe?',
    'Use the cheapest non-cycling edge with Kruskal, or grow the cheapest frontier with Prim.',
    '#88d29a',
  ],
  [
    'dijkstra',
    'Lantern walk',
    'Dijkstra',
    'Shortest path',
    'The nearest unlit lantern settles first and sends cheaper light toward its neighbors.',
    'When is the min-heap greedy choice valid?',
    'Only with non-negative edge weights; ignore stale heap entries and relax shorter routes.',
    '#83b9ff',
  ],
  [
    'greedy-choice',
    'Pantry',
    'Greedy Choice',
    'Local optimization',
    'A row of shining fruit invites one best-looking safe choice that is never returned.',
    'What proof makes a greedy choice trustworthy?',
    'Show the local choice can be exchanged into an optimal solution without making it worse.',
    '#ffb765',
  ],
  [
    'backtracking',
    'Walk-in closet',
    'Backtracking',
    'Search tree',
    'Choose a corridor in a maze of hanging string, explore it, then rewind every strand cleanly.',
    'What must happen after each recursive choice?',
    'Choose, recurse, unchoose, and prune branches that can no longer succeed.',
    '#c5a7ff',
  ],
  [
    'dynamic-programming',
    'Home office',
    'Dynamic Programming',
    'Overlapping subproblems',
    'Solved puzzle pieces slide into labeled drawers and are reused whenever they reappear.',
    'Which four facts define a DP?',
    'Name the state, recurrence, base cases, and a valid evaluation order.',
    '#f58f85',
  ],
  [
    'divide-and-conquer',
    'Lower dining room',
    'Divide & Conquer',
    'Recursive decomposition',
    'A many-layered cake is sliced into independent pieces, solved, then plated together.',
    'When does divide and conquer fit?',
    'When independent subproblems can split, recurse to a base case, and combine.',
    '#f9d56e',
  ],
]);

const algorithmsHouse = palace({
  id: 'algorithms-house',
  name: 'Algorithms House',
  eyebrow: '24 patterns · 3 floors',
  tagline: 'A grand house where every room performs one reusable algorithmic pattern.',
  description:
    'Follow an unbroken route from the brass front doors to the garden level. Touch the anchor in every room, recover the invariant, and rebuild the method.',
  thumbnail: '⌂',
  palette: {
    background: '#111827',
    surface: '#263349',
    floor: '#8a6447',
    wall: '#eadcc5',
    accent: '#f6b85f',
    glow: '#79dfff',
  },
  rooms: algorithmsHouseRooms,
});

const dataStructuresCabinRooms: readonly PalaceRoom[] = roomsFromRows([
  [
    'array',
    'Boot room',
    'Array',
    'Contiguous storage',
    'Twelve numbered iron boot pegs sit fixed on one oak rail; peg zero is always first.',
    'What makes indexed access constant-time?',
    'Fixed contiguous slots let address = base + index × width; the final valid index is n − 1.',
    '#ffb765',
  ],
  [
    'dynamic-array',
    'Woodshed',
    'Dynamic Array',
    'Resizable contiguous storage',
    'When the log rack fills, the woodsman builds one twice as wide and carries every log across once.',
    'Why is append cheap on average?',
    'Doubling makes expensive O(n) copies rare, yielding O(1) amortized append.',
    '#72d8d2',
  ],
  [
    'linked-list',
    'Lantern passage',
    'Linked List',
    'Linked nodes',
    'Each lantern holds its own flame and one cord to the next; the route begins at the head.',
    'What must you save before relinking?',
    'Save next before changing a pointer, and keep hold of the head or the chain becomes unreachable.',
    '#f9d56e',
  ],
  [
    'stack',
    'Hearth room',
    'Stack',
    'LIFO collection',
    'The last log thrown onto the stone hearth pile is the first one Bit can lift away.',
    'Which end may you use?',
    'Push, peek, and pop only at the top; guard against popping an empty stack.',
    '#f58f85',
  ],
  [
    'queue',
    'Drying room',
    'Queue',
    'FIFO collection',
    'Wet mittens enter at the cold end of a rail and the oldest dry pair leaves from the warm end.',
    'Where do items enter and leave?',
    'Enqueue at the tail and dequeue at the head; use two ends so both stay O(1).',
    '#c5a7ff',
  ],
  [
    'hash-table',
    'Spice pantry',
    'Hash Table',
    'Keyed lookup',
    'Say a spice name and your hand jumps to its labeled drawer without reading along the row.',
    'What happens when two keys choose one drawer?',
    'Hash keys to buckets, then resolve collisions with chaining or probing while preserving equality checks.',
    '#83b9ff',
  ],
  [
    'set',
    'Antler hall',
    'Set',
    'Unique membership',
    'Every stag owns one labeled antler hook; a duplicate rack has nowhere new to hang.',
    'What changes when the same value is added twice?',
    'Nothing: a set tracks unique membership, not tally.',
    '#9bd68a',
  ],
  [
    'binary-search-tree',
    'Ladder library',
    'Binary Search Tree',
    'Ordered tree',
    'At every ladder landing, smaller titles fork left and larger titles fork right.',
    'What does an in-order walk produce?',
    'Left, node, right produces sorted order; search follows one comparison branch at a time.',
    '#ff9eb6',
  ],
  [
    'heap',
    'Rope loft',
    'Heap',
    'Priority queue',
    'A pulley hoists the heaviest sack to the root hook, while the sacks below remain only partially ordered.',
    'What does a heap actually promise?',
    'Only the root is extreme; sift up after push and sift down after pop.',
    '#f4cd64',
  ],
  [
    'graph',
    'Map room',
    'Graph',
    'Nodes and edges',
    'Brass peak pins are joined by colored trail cords, some running in only one direction.',
    'What representation do traversals need first?',
    'Build neighbor lists, then explore with BFS or DFS while tracking visited nodes.',
    '#88d29a',
  ],
  [
    'matrix',
    'Quilt room',
    'Matrix',
    'Two-dimensional array',
    'A patchwork quilt locks rows and columns into a grid where one pair of coordinates finds one square.',
    'Which coordinate comes first?',
    'Use grid[row][column], check boundaries, and derive neighbors from direction offsets.',
    '#83b9ff',
  ],
  [
    'string',
    'Herb eave',
    'String',
    'Character sequence',
    'Leaves hang in a fixed order along one twine; cutting or editing usually spins a new cord.',
    'Why can repeated edits be expensive?',
    'Strings are commonly immutable, so edits allocate new sequences; accumulate pieces and join once.',
    '#ffb765',
  ],
]);

const dataStructuresCabin = palace({
  id: 'data-structures-cabin',
  name: 'Data Structures Cabin',
  eyebrow: '12 structures · 2 timber floors',
  tagline: 'Learn the shape of data by touching the objects of a mountain cabin.',
  description:
    'Enter through the boot room, cross the warm hearth, and climb into a loft of maps, pulleys, quilts, and herbs. Each cabin object reveals one core structure.',
  thumbnail: '▲',
  palette: {
    background: '#0c1714',
    surface: '#172a24',
    floor: '#694a32',
    wall: '#c6ad82',
    accent: '#e5a94f',
    glow: '#91e0b1',
  },
  rooms: dataStructuresCabinRooms,
});

export const PALACES: readonly PalaceDefinition[] = [
  arrayCity,
  algorithmsHouse,
  dataStructuresCabin,
];
