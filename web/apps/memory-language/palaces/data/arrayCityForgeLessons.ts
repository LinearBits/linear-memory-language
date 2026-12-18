import { arrayLesson, example, type SceneLesson } from './palaceBuilders';

export const ARRAY_FORGE_SCENE_LESSONS: Readonly<Record<string, SceneLesson>> = {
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
