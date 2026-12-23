import { entry, guideEntry, type CodeGuideChapter } from './memoryLanguageCodeGuideTypes';

export const CODE_GUIDE_VARIATION_CHAPTERS: readonly CodeGuideChapter[] = [
  {
    id: 'catalog-variations',
    title: 'More ways to solve it',
    accent: '#f28d65',
    entries: [
      guideEntry(
        'majority-vote',
        'Boyer–Moore majority vote',
        'Different-color votes cancel in pairs; only a possible majority remains.',
        'boyer-moore-v1.webp',
        'Three pairs of opposing votes cancel while two red tokens remain as the candidate.',
        `int candidate = 0, votes = 0;
for (int value : nums) {
  if (votes == 0) candidate = value;
  votes += value == candidate ? 1 : -1;
}
int count = 0;
for (int value : nums) if (value == candidate) count++;
boolean majority = count > nums.length / 2;`,
        `candidate = votes = 0
for value in nums:
    if votes == 0: candidate = value
    votes += 1 if value == candidate else -1
majority = nums.count(candidate) > len(nums) // 2`,
        `candidate, votes := 0, 0
for _, value := range nums {
    if votes == 0 { candidate = value }
    if value == candidate { votes++ } else { votes-- }
}
count := 0
for _, value := range nums { if value == candidate { count++ } }
majority := count > len(nums)/2`,
        'The second pass verifies the candidate when a majority is not guaranteed.',
      ),
      guideEntry(
        'xor-cancel',
        'XOR cancellation',
        'Every identical pair disappears, leaving the one value without a partner.',
        'xor-cancel-v1.webp',
        'Three pairs of matching tokens fade away, leaving one amber diamond.',
        `int single = 0;
for (int value : nums) single ^= value;`,
        `from functools import reduce
from operator import xor
single = reduce(xor, nums, 0)`,
        `single := 0
for _, value := range nums { single ^= value }`,
        'Correct when every other integer occurs exactly twice.',
      ),
      guideEntry(
        'search-on-answer',
        'Binary search on the answer',
        'Test a candidate length, then discard every length on one impossible side.',
        'search-on-answer-v1.webp',
        'A middle ribbon length is tested while the shorter candidate lengths are shuttered.',
        `int low = 0, high = maxLength;
while (low < high) {
  int mid = low + (high - low + 1) / 2;
  if (canCut(ribbons, mid, k)) low = mid;
  else high = mid - 1;
}
int best = low;`,
        `low, high = 0, max_length
while low < high:
    mid = low + (high - low + 1) // 2
    if can_cut(ribbons, mid, k): low = mid
    else: high = mid - 1
best = low`,
        `low, high := 0, maxLength
for low < high {
    mid := low + (high-low+1)/2
    if canCut(ribbons, mid, k) { low = mid } else { high = mid-1 }
}
best := low`,
        'For ribbon cutting, canCut is monotone and is called only with a positive length.',
      ),
      entry(
        'rotated-binary-search',
        'Search a rotated sorted array',
        'One side of each split remains sorted; use it to choose the possible half.',
        ['too-hot-too-cold', 'sorted-jars'],
        `int low = 0, high = nums.length - 1, found = -1;
while (low <= high) {
  int mid = low + (high - low) / 2;
  if (nums[mid] == target) { found = mid; break; }
  if (nums[low] <= nums[mid]) {
    if (nums[low] <= target && target < nums[mid]) high = mid - 1;
    else low = mid + 1;
  } else if (nums[mid] < target && target <= nums[high]) low = mid + 1;
  else high = mid - 1;
}`,
        `low, high, found = 0, len(nums) - 1, -1
while low <= high:
    mid = (low + high) // 2
    if nums[mid] == target: found = mid; break
    if nums[low] <= nums[mid]:
        if nums[low] <= target < nums[mid]: high = mid - 1
        else: low = mid + 1
    elif nums[mid] < target <= nums[high]: low = mid + 1
    else: high = mid - 1`,
        `low, high, found := 0, len(nums)-1, -1
for low <= high {
    mid := low + (high-low)/2
    if nums[mid] == target { found = mid; break }
    if nums[low] <= nums[mid] {
        if nums[low] <= target && target < nums[mid] { high = mid-1 } else { low = mid+1 }
    } else if nums[mid] < target && target <= nums[high] { low = mid+1 } else { high = mid-1 }
}`,
        'This branch logic assumes distinct values; duplicates need an extra boundary rule.',
      ),
      guideEntry(
        'difference-array',
        'Difference array for range updates',
        'Mark where a range change starts and ends, then sweep once to fill it.',
        'difference-array-v1.webp',
        'Green and red boundary pegs mark a range whose middle bins receive the update.',
        `int[] diff = new int[n + 1];
diff[left] += delta;
diff[right + 1] -= delta;
int running = 0;
for (int i = 0; i < n; i++) {
  running += diff[i];
  result[i] = running;
}`,
        `diff = [0] * (n + 1)
diff[left] += delta
diff[right + 1] -= delta
running = 0
for i in range(n):
    running += diff[i]
    result[i] = running`,
        `diff := make([]int, n+1)
diff[left] += delta
diff[right+1] -= delta
running := 0
for i := 0; i < n; i++ {
    running += diff[i]
    result[i] = running
}`,
        'The update covers both left and right; right must be below n.',
      ),
      entry(
        'frequency-buckets',
        'Direct-index frequency buckets',
        'Use each bounded value as the address of its own counting cubby.',
        ['prop-pigeonhole-bucket-rack', 'prop-string-type-case'],
        `int[] frequency = new int[maxValue + 1];
for (int value : nums) frequency[value]++;`,
        `frequency = [0] * (max_value + 1)
for value in nums: frequency[value] += 1`,
        `frequency := make([]int, maxValue+1)
for _, value := range nums { frequency[value]++ }`,
        'Use when values are nonnegative and the maximum is small enough to allocate.',
      ),
      entry(
        'divide-and-conquer',
        'Divide and conquer',
        'Two smaller workers solve separate halves; their results combine at the center.',
        ['minions', 'beacon-minion-basket'],
        `int[] mergeSort(int[] values) {
  if (values.length < 2) return values;
  int mid = values.length / 2;
  int[] left = mergeSort(Arrays.copyOfRange(values, 0, mid));
  int[] right = mergeSort(Arrays.copyOfRange(values, mid, values.length));
  return merge(left, right);
}`,
        `def merge_sort(values):
    if len(values) < 2: return values
    mid = len(values) // 2
    return merge(merge_sort(values[:mid]), merge_sort(values[mid:]))`,
        `func mergeSort(values []int) []int {
    if len(values) < 2 { return values }
    mid := len(values)/2
    return merge(mergeSort(values[:mid]), mergeSort(values[mid:]))
}`,
        'merge combines the two sorted halves into a new result.',
      ),
      entry(
        'monotonic-deque',
        'Monotonic deque for window maximum',
        'Outdated indices leave the front; smaller candidates leave the back.',
        ['prop-queue-two-counters-deque', 'taller-arrival'],
        `Deque<Integer> deque = new ArrayDeque<>();
int[] maximum = new int[nums.length - k + 1];
for (int i = 0; i < nums.length; i++) {
  while (!deque.isEmpty() && deque.peekFirst() <= i - k) deque.removeFirst();
  while (!deque.isEmpty() && nums[deque.peekLast()] <= nums[i]) deque.removeLast();
  deque.addLast(i);
  if (i >= k - 1) maximum[i - k + 1] = nums[deque.peekFirst()];
}`,
        `from collections import deque
queue = deque()
maximum = []
for i, value in enumerate(nums):
    while queue and queue[0] <= i - k: queue.popleft()
    while queue and nums[queue[-1]] <= value: queue.pop()
    queue.append(i)
    if i >= k - 1: maximum.append(nums[queue[0]])`,
        `queue, maximum := []int{}, []int{}
for i, value := range nums {
    for len(queue) > 0 && queue[0] <= i-k { queue = queue[1:] }
    for len(queue) > 0 && nums[queue[len(queue)-1]] <= value { queue = queue[:len(queue)-1] }
    queue = append(queue, i)
    if i >= k-1 { maximum = append(maximum, nums[queue[0]]) }
}`,
        'Requires 1 ≤ k ≤ len(nums); the deque stores indices in decreasing value order.',
      ),
      guideEntry(
        'morris-inorder',
        'Morris inorder traversal',
        'A temporary return thread avoids a stack, then disappears after its visit.',
        'morris-inorder-v1.webp',
        'A teal temporary thread connects a predecessor back to its tree ancestor and is removed.',
        `List<Integer> order = new ArrayList<>();
TreeNode current = root;
while (current != null) {
  if (current.left == null) {
    order.add(current.val); current = current.right;
  } else {
    TreeNode predecessor = current.left;
    while (predecessor.right != null && predecessor.right != current)
      predecessor = predecessor.right;
    if (predecessor.right == null) {
      predecessor.right = current; current = current.left;
    } else {
      predecessor.right = null;
      order.add(current.val); current = current.right;
    }
  }
}`,
        `order = []
current = root
while current:
    if current.left is None:
        order.append(current.val)
        current = current.right
    else:
        predecessor = current.left
        while predecessor.right and predecessor.right is not current:
            predecessor = predecessor.right
        if predecessor.right is None:
            predecessor.right = current
            current = current.left
        else:
            predecessor.right = None
            order.append(current.val)
            current = current.right`,
        `order := []int{}
current := root
for current != nil {
    if current.Left == nil {
        order = append(order, current.Val)
        current = current.Right
    } else {
        predecessor := current.Left
        for predecessor.Right != nil && predecessor.Right != current { predecessor = predecessor.Right }
        if predecessor.Right == nil {
            predecessor.Right = current
            current = current.Left
        } else {
            predecessor.Right = nil
            order = append(order, current.Val)
            current = current.Right
        }
    }
}`,
        'Restores every temporary link; TreeNode is supplied by the problem.',
      ),
      guideEntry(
        'rolling-hash',
        'Rolling hash update',
        'A fixed window drops one character and admits one without recounting all of them.',
        'rolling-hash-v1.webp',
        'One three-block brass window slides right while its hash bead updates.',
        `long outgoing = text.charAt(left);
long incoming = text.charAt(left + width);
hash = ((hash - outgoing * power % mod + mod) * base + incoming) % mod;`,
        `outgoing = ord(text[left])
incoming = ord(text[left + width])
hash = ((hash - outgoing * power) * base + incoming) % mod`,
        `outgoing := int64(text[left])
incoming := int64(text[left+width])
hash = ((hash-outgoing*power%mod+mod)*base + incoming) % mod`,
        'For ASCII text: hash is the old window hash, power = base^(width−1) mod mod; verify equal windows to rule out collisions.',
      ),
    ],
  },
];
