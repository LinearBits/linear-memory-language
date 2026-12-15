import type { ProblemMemoryRoom } from '@/lib/memory/problemMemoryRoom';

const PRIMARY_METHODS: Readonly<Record<string, string>> = {
  'prep-arrays-two-sum': 'Hash map',
  'frequency-counts-core': 'Frequency map',
  'prep-hash-maps-get-all-element-counts': 'Frequency map',
  'prep-hash-maps-find-top-k-frequent-elements': 'Frequency buckets',
  'subarray-sum-k-core': 'Prefix-frequency map',
  'prep-prefix-sum-subarray-sum-equals-k': 'Prefix-frequency map',
  'prep-trees-path-sum-to-k': 'Ancestor-prefix map',
  'prep-prefix-sum-continuous-subarray-sum': 'Earliest-remainder map',
  'prep-trees-lowest-common-ancestor-of-a-binary-tree': 'Recursive return',
  'prep-strings-find-first-unique-character': 'Count then scan',
  'two-sum-sorted': 'Two pointers',
  'prep-sorting-3sum': 'Sorting and two pointers',
  'three-sum-core': 'Sorting and two pointers',
  'max-subarray-sum-k': 'Fixed sliding window',
  'longest-substring': 'Last-seen index jump',
  'bubble-sort': 'Adjacent-exchange passes',
  'selection-sort': 'Minimum-first selection',
  'insertion-sort': 'Adjacent shift insertion',
  'merge-sort': 'Bottom-up merge passes',
  'quick-sort': 'Lomuto end-pivot partition',
  'heap-sort': 'In-place max-heap sort',
  'prep-arrays-find-duplicate-and-missing': 'XOR bit partition',
  'prep-arrays-find-duplicate-number': 'Floyd cycle detection',
  'prep-arrays-find-intersection-of-two-sorted': 'Two pointers',
  'prep-arrays-find-majority-element': 'Boyer–Moore voting',
  'prep-arrays-jump-game': 'Greedy farthest reach',
  'prep-arrays-max-product-of-subarray': 'Running max/min products',
  'prep-arrays-max-profit-selling-stocks': 'Minimum-price scan',
  'prep-arrays-max-rectangle-in-histogram': 'Monotonic increasing stack',
  'prep-arrays-max-sum-of-subarray-size-k': 'Fixed sliding window',
  'prep-arrays-merge-two-sorted-arrays': 'Backward in-place merge',
  'prep-arrays-move-all-zeros-to-end': 'In-place write pointer',
  'prep-arrays-next-permutation': 'Pivot swap and reverse suffix',
  'prep-arrays-remove-duplicates-in-place': 'Adjacent sorted compaction',
  'prep-arrays-reverse-array': 'In-place two pointers',
  'prep-arrays-rotate-array': 'Three-step reversal',
  'prep-arrays-self-exclude-product': 'Prefix and suffix products',
  'prep-arrays-task-scheduler': 'Max-frequency frame formula',
  'prep-arrays-trap-most-water': 'Two pointers',
  'prep-arrays-trap-rain-water': 'Two pointers',
};

const SECOND_METHODS: Readonly<Record<string, string>> = {
  'brute-force-pairs': 'Brute-force pairs',
  'sorted-run-length-counts': 'Sorted run lengths',
  'bounded-min-heap-by-frequency': 'Bounded min-heap by frequency',
  'prefix-pair-scan': 'Prefix-pair scan',
  'all-downward-path-recursion': 'All downward path recursion',
  'eligible-remainder-set': 'Eligible remainder set',
  'iterative-parent-map': 'Iterative parent map',
  'nested-byte-scan': 'Nested byte scan',
  'per-index-complement-search': 'Binary search per index',
  'pair-complement-hash-set': 'Pair complement hash set',
  'prefix-sum-window-query': 'Prefix-sum window query',
  'duplicate-shrinking-set': 'Duplicate-shrinking set',
  'cocktail-shaker-passes': 'Cocktail shaker passes',
  'bidirectional-min-max-selection': 'Bidirectional min-max selection',
  'binary-position-insertion': 'Binary-position insertion',
  'top-down-shared-buffer': 'Top-down shared-buffer merge',
  'three-way-middle-pivot': 'Three-way middle-pivot partition',
  'auxiliary-min-heap-extraction': 'Auxiliary min-heap extraction',
  'frequency-counting': 'Frequency counting',
  'hash-set-lookup': 'Hash set lookup',
  'frequency-counted-intersection': 'Frequency-counted intersection',
  'frequency-map': 'Frequency map',
  'bottom-up-reachability': 'Bottom-up reachability DP',
  'brute-force-subarray-products': 'Brute-force subarray products',
  'expand-around-each-bar': 'Expand around each bar',
  'brute-force-windows': 'Brute-force windows',
  'front-buffer-merge': 'Front-buffer merge',
  'stable-buffer-rewrite': 'Stable buffer rewrite',
  'sort-suffix-after-pivot': 'Sort suffix after pivot',
  'seen-set-compaction': 'Seen-set compaction',
  'extra-buffer-copy': 'Extra buffer copy',
  'priority-queue-cooldown-simulation': 'Priority-queue cooldown simulation',
  'all-pairs-area-scan': 'All-pairs area scan',
  'prefix-suffix-maxima': 'Prefix/suffix maxima',
};

const ITEM_SECOND_METHODS: Readonly<Record<string, string>> = {
  'prep-arrays-rotate-array:extra-buffer-copy': 'Extra buffer rotation',
  'prep-arrays-max-profit-selling-stocks:brute-force-pairs': 'Brute-force buy/sell pairs',
};

export function memoryRoomSolutionLabel(itemId: string, room: ProblemMemoryRoom): string | null {
  const primaryMethod = PRIMARY_METHODS[itemId];
  if (!primaryMethod) return null;
  if (room.approachId) {
    const method =
      ITEM_SECOND_METHODS[`${itemId}:${room.approachId}`] ??
      SECOND_METHODS[room.approachId] ??
      room.approachId;
    return `Solution 2 · ${method}`;
  }
  return `Solution 1 · ${primaryMethod}`;
}

export function memoryRoomChoiceLabel(itemId: string, room: ProblemMemoryRoom): string {
  const solution = memoryRoomSolutionLabel(itemId, room);
  if (!solution) return room.variant ?? room.name;
  if (room.approachId || !room.variant) return solution;
  const variant = room.variant.replace(/^1st Solution · /, '');
  return variant ? `${solution} · ${variant}` : solution;
}
