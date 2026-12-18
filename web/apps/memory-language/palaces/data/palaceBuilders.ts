export type WorkedExample = {
  label: string;
  input: string;
  output: string;
  note: string;
};

export type SceneLesson = {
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

export type PalacePalette = {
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

export const scene = (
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

export const palace = (definition: Omit<PalaceDefinition, 'sceneCount'>): PalaceDefinition => ({
  ...definition,
  sceneCount: definition.rooms.reduce((total, room) => total + room.scenes.length, 0),
});

export const example = (
  label: string,
  input: string,
  output: string,
  note: string,
): WorkedExample => ({
  label,
  input,
  output,
  note,
});

export const arrayLesson = (lesson: SceneLesson) => lesson;

export type RoomRow = readonly [
  id: string,
  name: string,
  title: string,
  method: string,
  story: string,
  recallPrompt: string,
  answer: string,
  accent: string,
];

export const roomsFromRows = (rows: readonly RoomRow[]): PalaceRoom[] =>
  rows.map(([id, name, title, method, storyText, recallPrompt, answer, accent]) => ({
    id,
    name,
    subtitle: title,
    description: storyText,
    accent,
    scenes: [scene(id, title, method, storyText, recallPrompt, answer)],
  }));
