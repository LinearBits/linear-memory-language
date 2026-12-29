import { arrayLesson, example, type SceneLesson } from './palaceBuilders';

export const ARRAY_ROUTE_SCENE_LESSONS: Readonly<Record<string, SceneLesson>> = {
  'two-sum': arrayLesson({
    problem:
      'Given an unsorted array and a target, return two distinct indices whose elements sum to the target.',
    recognition: 'You need a pair, the input is not sorted, and original indices matter.',
    invariant: 'Before index i, seen maps every earlier value to the index where it appeared.',
    steps: [
      'At index i, compute want = target − nums[i].',
      'If want already exists in seen, return its stored index with i.',
      'Only then record nums[i] in seen, so the same element cannot be reused.',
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
};
