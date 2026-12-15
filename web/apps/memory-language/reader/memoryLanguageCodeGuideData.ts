import type { ProgrammingLanguage } from '@/lib/programmingLanguage';

export type CodeGuideEntry = Readonly<{
  id: string;
  title: string;
  cue: string;
  imageIds: readonly string[];
  assets?: readonly CodeGuideVisual[];
  code: Readonly<Record<ProgrammingLanguage, string>>;
  note?: string;
}>;

type CodeGuideVisual = Readonly<{
  src: string;
  alt: string;
  label: string;
}>;

export type CodeGuideChapter = Readonly<{
  id: string;
  title: string;
  accent: string;
  entries: readonly CodeGuideEntry[];
}>;

export type CodeGuideSpread = Readonly<{
  chapter: CodeGuideChapter;
  entries: readonly [CodeGuideEntry, CodeGuideEntry];
}>;

function entry(
  id: string,
  title: string,
  cue: string,
  imageIds: readonly string[],
  java: string,
  python: string,
  go: string,
  note?: string,
): CodeGuideEntry {
  return { id, title, cue, imageIds, code: { java, python, go }, ...(note ? { note } : {}) };
}

function guideEntry(
  id: string,
  title: string,
  cue: string,
  assetName: string,
  alt: string,
  java: string,
  python: string,
  go: string,
  note?: string,
): CodeGuideEntry {
  return {
    id,
    title,
    cue,
    imageIds: [],
    assets: [{ src: `/assets/memory-language/guide/${assetName}`, alt, label: title }],
    code: { java, python, go },
    ...(note ? { note } : {}),
  };
}

export const MEMORY_LANGUAGE_CODE_GUIDE_CHAPTERS: readonly CodeGuideChapter[] = [
  {
    id: 'everyday-containers',
    title: 'Everyday containers',
    accent: '#4fc8c4',
    entries: [
      entry(
        'array',
        'Array / list',
        'A straight pantry run gives each value a numbered position.',
        ['setting-pantry-run', 'prop-open-lids-behind'],
        'int[] nums = {2, 7, 11};\nint value = nums[1];',
        'nums = [2, 7, 11]\nvalue = nums[1]',
        'nums := []int{2, 7, 11}\nvalue := nums[1]',
      ),
      entry(
        'string',
        'String',
        'The compositor bench holds characters in an ordered line.',
        ['setting-compositor-bench', 'prop-spacer-blanks'],
        'String text = "cat";\nchar letter = text.charAt(1);',
        'text = "cat"\nletter = text[1]',
        'text := []rune("cat")\nletter := text[1]',
        'Go converts to runes here so indexing means characters rather than UTF-8 bytes.',
      ),
      entry(
        'hash-map',
        'Hash map',
        'A labelled cabinet hook retrieves the value stored under its key.',
        ['setting-key-cabinet', 'modifier-frequency-counting'],
        'Map<Integer, Integer> index = new HashMap<>();\nindex.put(7, 1);\nInteger position = index.get(7);',
        'index = {7: 1}\nposition = index.get(7)',
        'index := map[int]int{7: 1}\nposition, found := index[7]',
      ),
      entry(
        'set',
        'Set / visited',
        'A bare tag records membership; a marked place has already been seen.',
        ['prop-map-bare-tag-vs-keyed-tag', 'modifier-visited-or-seen'],
        'Set<Integer> seen = new HashSet<>();\nseen.add(7);\nboolean found = seen.contains(7);',
        'seen = {7}\nfound = 7 in seen',
        'seen := map[int]struct{}{7: {}}\n_, found := seen[7]',
      ),
      entry(
        'matrix',
        'Grid / matrix',
        'Rows and columns become tiled floor coordinates.',
        ['setting-tiled-floor', 'beacon-tile-march'],
        'int[][] grid = {{1, 2}, {3, 4}};\nint cell = grid[1][0];',
        'grid = [[1, 2], [3, 4]]\ncell = grid[1][0]',
        'grid := [][]int{{1, 2}, {3, 4}}\ncell := grid[1][0]',
      ),
      entry(
        'linked-list',
        'Linked list',
        'Each chain link points to the next link; rewiring changes the route.',
        ['setting-chain-workshop', 'beacon-re-link'],
        'ListNode head = new ListNode(3);\nhead.next = new ListNode(5);',
        'head = ListNode(3)\nhead.next = ListNode(5)',
        'head := &ListNode{Val: 3}\nhead.Next = &ListNode{Val: 5}',
        'ListNode is the node type supplied by the problem.',
      ),
      entry(
        'stack',
        'Stack',
        'The latest plate placed on top is the first one removed.',
        ['plate-tower', 'prop-next-cells-plate-tower'],
        'Deque<Integer> stack = new ArrayDeque<>();\nstack.push(3);\nint top = stack.pop();',
        'stack = []\nstack.append(3)\ntop = stack.pop()',
        'stack := []int{3}\ntop := stack[len(stack)-1]\nstack = stack[:len(stack)-1]',
      ),
      entry(
        'queue',
        'Queue',
        'The first ticket in the hallway is served first.',
        ['ticket-hallway', 'gigabyte-ripples'],
        'Deque<Integer> queue = new ArrayDeque<>();\nqueue.addLast(3);\nint first = queue.removeFirst();',
        'from collections import deque\nqueue = deque([3])\nfirst = queue.popleft()',
        'queue := []int{3, 5}\nhead := 0\nfirst := queue[head]\nhead++',
        'For a long-lived Go queue, advance a head index or use a ring buffer.',
      ),
    ],
  },
  {
    id: 'scanning-and-order',
    title: 'Scanning and order',
    accent: '#f0b23e',
    entries: [
      entry(
        'sorting',
        'Sorting',
        'The sorted jars line up by value; the preparation produces an ordered row.',
        ['sorted-jars', 'modifier-sorting', 'prop-board-loose-slat-tray'],
        'int[] nums = {7, 2, 5};\nArrays.sort(nums);',
        'nums = [7, 2, 5]\nnums.sort()',
        'nums := []int{7, 2, 5}\nsort.Ints(nums)',
        'Java uses java.util.Arrays; Go uses sort. These calls sort ascending in place.',
      ),
      entry(
        'binary-search',
        'Binary search',
        'Test the middle jar and discard the half that cannot contain the target.',
        ['too-hot-too-cold'],
        'int lo = 0, hi = nums.length - 1;\nwhile (lo <= hi) {\n  int mid = lo + (hi - lo) / 2;\n  if (nums[mid] == target) {\n    return mid;\n  }\n  if (nums[mid] < target) {\n    lo = mid + 1;\n  } else {\n    hi = mid - 1;\n  }\n}\nreturn -1;',
        'lo, hi = 0, len(nums) - 1\nwhile lo <= hi:\n    mid = lo + (hi - lo) // 2\n    if nums[mid] == target:\n        return mid\n    if nums[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1\nreturn -1',
        'lo, hi := 0, len(nums)-1\nfor lo <= hi {\n    mid := lo + (hi-lo)/2\n    if nums[mid] == target {\n        return mid\n    }\n    if nums[mid] < target {\n        lo = mid+1\n    } else {\n        hi = mid-1\n    }\n}\nreturn -1',
        'Inside a search function; nums must already be sorted.',
      ),
      entry(
        'two-pointers',
        'Two pointers',
        'Two markers move through one sorted range, or independently through two sequences.',
        ['two-windows', 'beacon-long-arms'],
        'int left = 0, right = nums.length - 1;\nwhile (left < right) {\n  int sum = nums[left] + nums[right];\n  if (sum < target) left++;\n  else if (sum > target) right--;\n  else break;\n}',
        'left, right = 0, len(nums) - 1\nwhile left < right:\n    total = nums[left] + nums[right]\n    if total < target: left += 1\n    elif total > target: right -= 1\n    else: break',
        'left, right := 0, len(nums)-1\nfor left < right {\n    sum := nums[left] + nums[right]\n    if sum < target { left++ } else if sum > target { right-- } else { break }\n}',
        'This example uses the opposite-ends variant on a sorted array.',
      ),
      entry(
        'sliding-window',
        'Sliding window',
        'One frame encloses exactly the current contiguous range.',
        ['sliding-window', 'prop-stream-k-trough'],
        'int window = 0, best = Integer.MIN_VALUE;\nfor (int i = 0; i < nums.length; i++) {\n  window += nums[i];\n  if (i >= k) window -= nums[i - k];\n  if (i >= k - 1) best = Math.max(best, window);\n}',
        'window, best = 0, float("-inf")\nfor i, value in enumerate(nums):\n    window += value\n    if i >= k: window -= nums[i - k]\n    if i >= k - 1: best = max(best, window)',
        'window, best := 0, math.MinInt\nfor i, value := range nums {\n    window += value\n    if i >= k { window -= nums[i-k] }\n    if i >= k-1 && window > best { best = window }\n}',
        'This fixed-size window assumes 1 ≤ k ≤ len(nums); Go imports math for MinInt.',
      ),
      entry(
        'prefix-sum',
        'Prefix sums',
        'A row of vessels stores the total through each position.',
        ['prop-prefix-vessel-row', 'modifier-running-total-or-prefix-accumulation'],
        'int[] prefix = new int[nums.length + 1];\nfor (int i = 0; i < nums.length; i++)\n  prefix[i + 1] = prefix[i] + nums[i];\nint sum = prefix[right + 1] - prefix[left];',
        'prefix = [0]\nfor value in nums:\n    prefix.append(prefix[-1] + value)\ntotal = prefix[right + 1] - prefix[left]',
        'prefix := make([]int, len(nums)+1)\nfor i, value := range nums {\n    prefix[i+1] = prefix[i] + value\n}\nsum := prefix[right+1] - prefix[left]',
        'The query uses inclusive left and right indices.',
      ),
      entry(
        'frequency-count',
        'Frequency counting',
        'Repeated tags collect on one hook; each key keeps its count.',
        ['modifier-frequency-counting'],
        'Map<Integer, Integer> count = new HashMap<>();\nfor (int value : nums)\n  count.merge(value, 1, Integer::sum);',
        'count = {}\nfor value in nums:\n    count[value] = count.get(value, 0) + 1',
        'count := map[int]int{}\nfor _, value := range nums {\n    count[value]++\n}',
      ),
      entry(
        'reverse',
        'Reverse in place',
        'The array stays in the same run while values trade opposite positions.',
        ['modifier-reversal', 'prop-under-arm-temp'],
        'int left = 0, right = nums.length - 1;\nwhile (left < right) {\n  int temp = nums[left];\n  nums[left++] = nums[right];\n  nums[right--] = temp;\n}',
        'left, right = 0, len(nums) - 1\nwhile left < right:\n    nums[left], nums[right] = nums[right], nums[left]\n    left, right = left + 1, right - 1',
        'left, right := 0, len(nums)-1\nfor left < right {\n    nums[left], nums[right] = nums[right], nums[left]\n    left, right = left+1, right-1\n}',
      ),
      entry(
        'sweep-line',
        'Sweep line',
        'One upright line crosses all booking bars at the same time coordinate.',
        ['beacon-booking-board', 'setting-hotel-booking-board'],
        'events.sort(Comparator.<int[]>comparingInt(e -> e[0])\n  .thenComparingInt(e -> e[1]));\nint active = 0, peak = 0;\nfor (int[] event : events) {\n  active += event[1];\n  peak = Math.max(peak, active);\n}',
        'events.sort()\nactive = peak = 0\nfor time, delta in events:\n    active += delta\n    peak = max(peak, active)',
        'sort.Slice(events, func(i, j int) bool {\n    if events[i][0] != events[j][0] { return events[i][0] < events[j][0] }\n    return events[i][1] < events[j][1]\n})\nactive, peak := 0, 0\nfor _, e := range events {\n    active += e[1]\n    if active > peak { peak = active }\n}',
        'Each event is [time, delta]. At equal times, an end (-1) precedes a start (+1) for half-open spans.',
      ),
    ],
  },
  {
    id: 'structured-rooms',
    title: 'Structured rooms',
    accent: '#6aa6f5',
    entries: [
      entry(
        'deque',
        'Deque',
        'Two counter windows let work enter or leave at either end.',
        ['prop-queue-two-counters-deque'],
        'Deque<Integer> ends = new ArrayDeque<>();\nends.addFirst(1);\nends.addLast(2);\nint last = ends.removeLast();',
        'from collections import deque\nends = deque([1, 2])\nends.appendleft(0)\nlast = ends.pop()',
        'var ends list.List\nends.PushFront(1)\nends.PushBack(2)\nlast := ends.Back().Value.(int)\nends.Remove(ends.Back())',
        'Go uses container/list for constant-time operations at both ends.',
      ),
      entry(
        'binary-search-tree',
        'Binary search tree',
        'At a split stairwell, a comparison chooses one child and rejects the other.',
        ['stairwell-landing', 'split-staircase'],
        'TreeNode root = new TreeNode(5);\nTreeNode next = target < root.val ? root.left : root.right;',
        'root = TreeNode(5)\nnext_node = root.left if target < root.val else root.right',
        'root := &TreeNode{Val: 5}\nnext := root.Right\nif target < root.Val { next = root.Left }',
        'TreeNode and target are supplied by the problem; a BST orders its subtrees.',
      ),
      entry(
        'trie',
        'Trie',
        'Each nested drawer follows one character; the terminal box marks a whole word.',
        ['nesting-drawers', 'prop-trie-closed-box-end-of-word'],
        'TrieNode root = new TrieNode();\nroot.children.put("c".charAt(0), new TrieNode());\nroot.children.get("c".charAt(0)).end = true;',
        'root = TrieNode()\nroot.children["c"] = TrieNode()\nroot.children["c"].end = True',
        "root := &TrieNode{Next: map[rune]*TrieNode{}}\nroot.Next['c'] = &TrieNode{End: true, Next: map[rune]*TrieNode{}}",
        'TrieNode is the problem’s node type with children and an end-of-word flag.',
      ),
      entry(
        'graph',
        'Graph adjacency list',
        'The corkboard joins each vertex to its neighbouring vertices.',
        ['setting-detective-corkboard', 'prop-edge-list-on-the-desk'],
        'List<List<Integer>> graph = new ArrayList<>();\nfor (int i = 0; i < n; i++) graph.add(new ArrayList<>());\ngraph.get(u).add(v);',
        'graph = [[] for _ in range(n)]\ngraph[u].append(v)',
        'graph := make([][]int, n)\ngraph[u] = append(graph[u], v)',
        'For an undirected edge, add the reverse neighbour too.',
      ),
      entry(
        'heap',
        'Min-heap / priority queue',
        'The trophy shelf exposes the smallest priority at the top, without sorting every item.',
        ['setting-trophy-shelf', 'beacon-shelf-rank'],
        'PriorityQueue<Integer> heap = new PriorityQueue<>();\nheap.add(3);\nint smallest = heap.remove();',
        'import heapq\nheap = []\nheapq.heappush(heap, 3)\nsmallest = heapq.heappop(heap)',
        'h := &IntHeap{}\nheap.Init(h)\nheap.Push(h, 3)\nsmallest := heap.Pop(h).(int)',
        'Go’s IntHeap must implement container/heap.Interface.',
      ),
      entry(
        'interval',
        'Intervals',
        'Booking bars have a start and end; overlap is about their spans.',
        ['setting-hotel-booking-board', 'beacon-booking-board'],
        'int[][] stays = {{1, 3}, {3, 5}};\nboolean overlap = stays[0][1] > stays[1][0];',
        'stays = [(1, 3), (3, 5)]\noverlap = stays[0][1] > stays[1][0]',
        'stays := [][2]int{{1, 3}, {3, 5}}\noverlap := stays[0][1] > stays[1][0]',
        'These examples use half-open intervals [start, end), so touching endpoints do not overlap.',
      ),
      entry(
        'stream',
        'Stream',
        'Items pass the conveyor one at a time; only the necessary running state stays.',
        ['setting-conveyor-slot', 'prop-stream-k-trough'],
        'Iterator<Integer> stream = values.iterator();\nint total = 0;\nwhile (stream.hasNext()) total += stream.next();',
        'total = 0\nfor value in source:\n    total += value',
        'total := 0\nfor value := range source {\n    total += value\n}',
        'The Java values iterable, Python source iterator, and Go source channel are inputs.',
      ),
      entry(
        'segment-tree',
        'Segment tree',
        'A large breaker switch summarizes the two smaller spans beneath it.',
        ['setting-breaker-panel'],
        'int[] tree = new int[4 * n];\ntree[node] = tree[2 * node] + tree[2 * node + 1];',
        'tree = [0] * (4 * n)\ntree[node] = tree[2 * node] + tree[2 * node + 1]',
        'tree := make([]int, 4*n)\ntree[node] = tree[2*node] + tree[2*node+1]',
        'This is the combine step after both child ranges have been built.',
      ),
    ],
  },
  {
    id: 'travel-and-choice',
    title: 'Travel and choice',
    accent: '#79cfa0',
    entries: [
      entry(
        'bfs',
        'Breadth-first search',
        'Gigabyte reaches one full ring of neighbours before the next ring.',
        ['gigabyte-ripples', 'prop-corkboard-photo-flip'],
        'Deque<Integer> queue = new ArrayDeque<>();\nboolean[] seen = new boolean[n];\nqueue.addLast(start); seen[start] = true;\nwhile (!queue.isEmpty()) {\n  int u = queue.removeFirst();\n  for (int v : graph.get(u)) if (!seen[v]) {\n    seen[v] = true; queue.addLast(v);\n  }\n}',
        'from collections import deque\nqueue = deque([start]); seen = {start}\nwhile queue:\n    u = queue.popleft()\n    for v in graph[u]:\n        if v not in seen:\n            seen.add(v); queue.append(v)',
        'queue := []int{start}\nseen := map[int]bool{start: true}\nfor head := 0; head < len(queue); head++ {\n    u := queue[head]\n    for _, v := range graph[u] {\n        if !seen[v] { seen[v] = true; queue = append(queue, v) }\n    }\n}',
        'Mark each vertex when enqueued so it enters the frontier once.',
      ),
      entry(
        'dfs',
        'Depth-first search',
        'Badger follows one tunnel to its end before returning to a side branch.',
        ['badger-deep-tunnel', 'prop-next-cells-plate-tower'],
        'void dfs(int u, List<List<Integer>> graph, boolean[] seen) {\n  seen[u] = true;\n  for (int v : graph.get(u))\n    if (!seen[v]) dfs(v, graph, seen);\n}',
        'def dfs(u, graph, seen):\n    seen.add(u)\n    for v in graph[u]:\n        if v not in seen:\n            dfs(v, graph, seen)',
        'var dfs func(int)\ndfs = func(u int) {\n    seen[u] = true\n    for _, v := range graph[u] {\n        if !seen[v] { dfs(v) }\n    }\n}',
        'Go assumes seen is an initialized map[int]bool.',
      ),
      entry(
        'backtracking',
        'Backtracking',
        'A choice is made, explored, then undone before trying another path.',
        ['sad-return'],
        'for (int x : choices) {\n  if (used.contains(x)) continue;\n  used.add(x); path.add(x);\n  search();\n  path.remove(path.size() - 1); used.remove(x);\n}',
        'for x in choices:\n    if x in used: continue\n    used.add(x); path.append(x)\n    search()\n    path.pop(); used.remove(x)',
        'for _, x := range choices {\n    if used[x] { continue }\n    used[x] = true; path = append(path, x)\n    search()\n    path = path[:len(path)-1]; delete(used, x)\n}',
        'These lines belong inside a search function with path and used state.',
      ),
      entry(
        'union-find',
        'Union-find',
        'Two whole tables join when their representatives are linked.',
        ['beacon-family-table', 'prop-drag-scuffs'],
        'int[] parent = new int[n], size = new int[n];\nfor (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }\nint ra = find(parent, a), rb = find(parent, b);\nif (ra != rb) {\n  if (size[ra] < size[rb]) { int t = ra; ra = rb; rb = t; }\n  parent[rb] = ra; size[ra] += size[rb];\n}',
        'parent, size = list(range(n)), [1] * n\nra, rb = find(parent, a), find(parent, b)\nif ra != rb:\n    if size[ra] < size[rb]: ra, rb = rb, ra\n    parent[rb] = ra\n    size[ra] += size[rb]',
        'parent, size := make([]int, n), make([]int, n)\nfor i := range parent { parent[i], size[i] = i, 1 }\nra, rb := find(parent, a), find(parent, b)\nif ra != rb {\n    if size[ra] < size[rb] { ra, rb = rb, ra }\n    parent[rb] = ra; size[ra] += size[rb]\n}',
        'find returns a root and can compress paths; attach the smaller group under the larger one.',
      ),
      entry(
        'topological-sort',
        'Topological sort',
        'A graph task becomes ready only after all incoming prerequisites clear.',
        ['setting-detective-corkboard'],
        'Deque<Integer> ready = new ArrayDeque<>();\nfor (int v = 0; v < n; v++) if (indegree[v] == 0) ready.add(v);\nList<Integer> order = new ArrayList<>();\nwhile (!ready.isEmpty()) {\n  int u = ready.remove(); order.add(u);\n  for (int v : graph.get(u))\n    if (--indegree[v] == 0) ready.add(v);\n}\nboolean acyclic = order.size() == n;',
        'from collections import deque\nready = deque(v for v in range(n) if indegree[v] == 0)\norder = []\nwhile ready:\n    u = ready.popleft(); order.append(u)\n    for v in graph[u]:\n        indegree[v] -= 1\n        if indegree[v] == 0: ready.append(v)\nacyclic = len(order) == n',
        'ready := []int{}\nfor v := 0; v < n; v++ { if indegree[v] == 0 { ready = append(ready, v) } }\norder := []int{}\nfor head := 0; head < len(ready); head++ {\n    u := ready[head]; order = append(order, u)\n    for _, v := range graph[u] {\n        indegree[v]--\n        if indegree[v] == 0 { ready = append(ready, v) }\n    }\n}\nacyclic := len(order) == n',
        'The corkboard supplies the graph shape; indegree is the additional state shown in code.',
      ),
      entry(
        'dijkstra',
        'Dijkstra shortest path',
        'A lamp follows the cheapest unsettled route through weighted corridors.',
        ['lamp-carrier', 'setting-lantern-corridors'],
        'PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));\npq.add(new int[]{0, source});\nwhile (!pq.isEmpty()) {\n  int[] state = pq.remove(); int d = state[0], u = state[1];\n  if (d != dist[u]) continue;\n  for (int[] edge : graph.get(u)) {\n    int v = edge[0], w = edge[1];\n    if (d + w < dist[v]) {\n      dist[v] = d + w; pq.add(new int[]{dist[v], v});\n    }\n  }\n}',
        'import heapq\npq = [(0, source)]\nwhile pq:\n    d, u = heapq.heappop(pq)\n    if d != dist[u]: continue\n    for v, w in graph[u]:\n        if d + w < dist[v]:\n            dist[v] = d + w\n            heapq.heappush(pq, (dist[v], v))',
        'pq := &StateHeap{{Dist: 0, Node: source}}\nheap.Init(pq)\nfor pq.Len() > 0 {\n    state := heap.Pop(pq).(State)\n    d, u := state.Dist, state.Node\n    if d != dist[u] { continue }\n    for _, e := range graph[u] {\n        if d+e.Weight < dist[e.To] {\n            dist[e.To] = d+e.Weight\n            heap.Push(pq, State{Dist: dist[e.To], Node: e.To})\n        }\n    }\n}',
        'Requires nonnegative weights; dist starts at infinity except the source. Go’s StateHeap implements heap.Interface.',
      ),
      entry(
        'greedy',
        'Greedy choice',
        'After sorting by finish time, take the next compatible interval.',
        ['greedy-grab'],
        'Arrays.sort(stays, Comparator.comparingInt(a -> a[1]));\nList<int[]> chosen = new ArrayList<>();\nfor (int[] stay : stays)\n  if (chosen.isEmpty() || stay[0] >= chosen.get(chosen.size() - 1)[1])\n    chosen.add(stay);',
        'stays.sort(key=lambda stay: stay[1])\nchosen = []\nfor stay in stays:\n    if not chosen or stay[0] >= chosen[-1][1]:\n        chosen.append(stay)',
        'sort.Slice(stays, func(i, j int) bool { return stays[i][1] < stays[j][1] })\nchosen := [][2]int{}\nfor _, stay := range stays {\n    if len(chosen) == 0 || stay[0] >= chosen[len(chosen)-1][1] {\n        chosen = append(chosen, stay)\n    }\n}',
        'This is interval scheduling with half-open spans, where the earliest finish is the safe local choice.',
      ),
      entry(
        'kruskal',
        'Kruskal minimum spanning tree',
        'Pick the cheapest loose rope that joins two separate groups.',
        ['beacon-shortest-rope', 'beacon-family-table'],
        'Arrays.sort(edges, Comparator.comparingInt(e -> e[2]));\nList<int[]> tree = new ArrayList<>();\nfor (int[] e : edges)\n  if (dsu.union(e[0], e[1])) tree.add(e);',
        'edges.sort(key=lambda e: e[2])\ntree = []\nfor u, v, weight in edges:\n    if dsu.union(u, v): tree.append((u, v, weight))',
        'sort.SliceStable(edges, func(i, j int) bool { return edges[i][2] < edges[j][2] })\ntree := [][3]int{}\nfor _, e := range edges {\n    if dsu.Union(e[0], e[1]) { tree = append(tree, e) }\n}',
        'The DSU union returns false when the edge would make a cycle.',
      ),
    ],
  },
  {
    id: 'state-and-design',
    title: 'State and design',
    accent: '#b48df2',
    entries: [
      entry(
        'memoization',
        'Top-down memoization',
        'Dex checks a finished jar before repeating the same smaller task.',
        ['dex-big-head', 'prop-memo-jars-on-the-works'],
        'int fib(int n, Map<Integer, Integer> memo) {\n  if (n < 2) return n;\n  if (memo.containsKey(n)) return memo.get(n);\n  int answer = fib(n - 1, memo) + fib(n - 2, memo);\n  memo.put(n, answer);\n  return answer;\n}',
        'def fib(n, memo):\n    if n < 2: return n\n    if n in memo: return memo[n]\n    answer = fib(n - 1, memo) + fib(n - 2, memo)\n    memo[n] = answer\n    return answer',
        'var fib func(int) int\nfib = func(n int) int {\n    if n < 2 { return n }\n    if value, ok := memo[n]; ok { return value }\n    answer := fib(n-1) + fib(n-2)\n    memo[n] = answer\n    return answer\n}',
        'Go assumes memo is an initialized map[int]int. A real memo key must include every answer-changing input.',
      ),
      entry(
        'tabulation',
        'Bottom-up / rolling DP',
        'Build the next value from two completed values, then discard older work.',
        ['state-building-from-solved-states', 'beacon-rolled-sheet'],
        'int prev = 0, curr = 1;\nfor (int i = 2; i <= n; i++) {\n  int next = prev + curr;\n  prev = curr; curr = next;\n}\nint answer = n == 0 ? 0 : curr;',
        'prev, curr = 0, 1\nfor _ in range(2, n + 1):\n    prev, curr = curr, prev + curr\nanswer = 0 if n == 0 else curr',
        'prev, curr := 0, 1\nfor i := 2; i <= n; i++ {\n    prev, curr = curr, prev+curr\n}\nanswer := curr\nif n == 0 { answer = 0 }',
        'Fibonacci is a compact example of keeping only the states still needed.',
      ),
      entry(
        'monotonic-stack',
        'Monotonic stack',
        'A new taller arrival resolves the waiting shorter heights.',
        ['taller-arrival'],
        'int[] next = new int[nums.length];\nArrays.fill(next, -1);\nDeque<Integer> stack = new ArrayDeque<>();\nfor (int i = 0; i < nums.length; i++) {\n  while (!stack.isEmpty() && nums[i] > nums[stack.peek()])\n    next[stack.pop()] = nums[i];\n  stack.push(i);\n}',
        'next_value = [-1] * len(nums)\nstack = []\nfor i, value in enumerate(nums):\n    while stack and value > nums[stack[-1]]:\n        next_value[stack.pop()] = value\n    stack.append(i)',
        'nextValue := make([]int, len(nums))\nfor i := range nextValue { nextValue[i] = -1 }\nstack := []int{}\nfor i, value := range nums {\n    for len(stack) > 0 && value > nums[stack[len(stack)-1]] {\n        j := stack[len(stack)-1]; stack = stack[:len(stack)-1]\n        nextValue[j] = value\n    }\n    stack = append(stack, i)\n}',
      ),
      entry(
        'bitmask',
        'Bitmask flags',
        'Each flat brass toggle is one independent bit.',
        ['beacon-byte-switches'],
        'int mask = 0, bit = 3;\nmask |= 1 << bit;\nboolean on = (mask & (1 << bit)) != 0;\nmask &= ~(1 << bit);',
        'mask, bit = 0, 3\nmask |= 1 << bit\non = (mask & (1 << bit)) != 0\nmask &= ~(1 << bit)',
        'mask, bit := 0, uint(3)\nmask |= 1 << bit\non := mask&(1<<bit) != 0\nmask &^= 1 << bit',
        'Set, test, and clear the bit at a known position.',
      ),
      entry(
        'partition',
        'Partition around a pivot',
        'A divider separates smaller values from values not yet placed to its left.',
        ['modifier-partitioning'],
        'int pivot = nums[nums.length - 1], store = 0;\nfor (int i = 0; i < nums.length - 1; i++)\n  if (nums[i] < pivot) {\n    int temp = nums[store]; nums[store++] = nums[i]; nums[i] = temp;\n  }\nint temp = nums[store]; nums[store] = nums[nums.length - 1];\nnums[nums.length - 1] = temp;',
        'pivot, store = nums[-1], 0\nfor i in range(len(nums) - 1):\n    if nums[i] < pivot:\n        nums[store], nums[i] = nums[i], nums[store]\n        store += 1\nnums[store], nums[-1] = nums[-1], nums[store]',
        'pivot, store := nums[len(nums)-1], 0\nfor i := 0; i < len(nums)-1; i++ {\n    if nums[i] < pivot {\n        nums[store], nums[i] = nums[i], nums[store]\n        store++\n    }\n}\nnums[store], nums[len(nums)-1] = nums[len(nums)-1], nums[store]',
        'Assumes a nonempty array; store is the final pivot index.',
      ),
      entry(
        'two-heaps',
        'Two heaps for the median',
        'Two mirrored shelves keep the lower and upper halves apart.',
        ['prop-two-mirrored-shelves-median', 'setting-trophy-shelf'],
        'PriorityQueue<Integer> low = new PriorityQueue<>(Comparator.reverseOrder());\nPriorityQueue<Integer> high = new PriorityQueue<>();\nlow.add(3); high.add(7);\ndouble median = (low.peek() + (double) high.peek()) / 2;',
        'import heapq\nlow, high = [], []\nheapq.heappush(low, -3)\nheapq.heappush(high, 7)\nmedian = (-low[0] + high[0]) / 2',
        'low, high := &MaxHeap{}, &MinHeap{}\nheap.Init(low); heap.Init(high)\nheap.Push(low, 3); heap.Push(high, 7)\nmedian := float64((*low)[0]+(*high)[0]) / 2',
        'This shows the two-heap state; insertion also rebalances sizes. Go heap types implement heap.Interface.',
      ),
      entry(
        'recursion',
        'Recursion and base case',
        'Each smaller gear repeats the job until the smallest gear stops.',
        ['gear-nest', 'setting-gear-machine'],
        'int factorial(int n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}',
        'def factorial(n):\n    if n <= 1: return 1\n    return n * factorial(n - 1)',
        'func factorial(n int) int {\n    if n <= 1 { return 1 }\n    return n * factorial(n-1)\n}',
        'A small structural example; real problems also need bounds and overflow handling.',
      ),
      entry(
        'object-design',
        'Object design / API',
        'The outside controls expose a small API while a map works inside the machine.',
        ['beacon-open-machine', 'prop-bench-slot-lever-lip'],
        'class Counter {\n  private final Map<String, Integer> counts = new HashMap<>();\n  void add(String key) { counts.merge(key, 1, Integer::sum); }\n}',
        'class Counter:\n    def __init__(self): self.counts = {}\n    def add(self, key):\n        self.counts[key] = self.counts.get(key, 0) + 1',
        'type Counter struct { counts map[string]int }\nfunc NewCounter() *Counter {\n    return &Counter{counts: map[string]int{}}\n}\nfunc (c *Counter) Add(key string) { c.counts[key]++ }',
      ),
    ],
  },
  {
    id: 'working-moves',
    title: 'Working moves',
    accent: '#e8a13e',
    entries: [
      entry(
        'closed-form',
        'Closed-form math',
        'One chalk arrow goes straight from the input to the answer.',
        ['beacon-chalk-pair'],
        'long n = 5L;\nlong sum = n * (n + 1) / 2;',
        'n = 5\nsum_1_to_n = n * (n + 1) // 2',
        'n := int64(5)\nsum := n * (n + 1) / 2',
        'This formula sums 1 through n; verify numeric bounds for the problem.',
      ),
      entry(
        'random-pick',
        'Random pick',
        'A shuffled deck supplies one item without ranking the whole collection.',
        ['beacon-shuffled-deck'],
        'Random random = new Random();\nint choice = values[random.nextInt(values.length)];',
        'import random\nchoice = random.choice(values)',
        'choice := values[rand.Intn(len(values))]',
        'Requires a nonempty collection; Go imports math/rand.',
      ),
      entry(
        'ring-buffer',
        'Circular buffer',
        'The lazy Susan reuses fixed slots as the position wraps around.',
        ['prop-lazy-susan-ring-buffer', 'setting-conveyor-slot'],
        'int[] ring = new int[capacity];\nint head = 0, size = 0;\nring[(head + size) % capacity] = value;\nsize++;',
        'ring = [None] * capacity\nhead = size = 0\nring[(head + size) % capacity] = value\nsize += 1',
        'ring := make([]int, capacity)\nhead, size := 0, 0\nring[(head+size)%capacity] = value\nsize++',
        'Insert only when capacity > 0 and size < capacity; removal advances head modulo capacity.',
      ),
      entry(
        'two-stack-queue',
        'Queue from two stacks',
        'Move plates between two towers so the oldest item reaches the top of the output stack.',
        ['prop-two-plate-towers-queue', 'plate-tower'],
        'Deque<Integer> input = new ArrayDeque<>(), output = new ArrayDeque<>();\ninput.push(3);\nif (output.isEmpty())\n  while (!input.isEmpty()) output.push(input.pop());\nint first = output.pop();',
        'incoming, outgoing = [], []\nincoming.append(3)\nif not outgoing:\n    while incoming: outgoing.append(incoming.pop())\nfirst = outgoing.pop()',
        'incoming, outgoing := []int{3}, []int{}\nif len(outgoing) == 0 {\n    for len(incoming) > 0 {\n        last := len(incoming)-1\n        outgoing = append(outgoing, incoming[last])\n        incoming = incoming[:last]\n    }\n}\nfirst := outgoing[len(outgoing)-1]\noutgoing = outgoing[:len(outgoing)-1]',
        'Transfer only when the output stack is empty.',
      ),
      entry(
        'floyd-cycle',
        'Fast and slow cycle test',
        'A faster walker catches the slower one only if the linked route loops.',
        ['two-walkers'],
        'ListNode slow = head, fast = head;\nwhile (fast != null && fast.next != null) {\n  slow = slow.next; fast = fast.next.next;\n  if (slow == fast) break;\n}\nboolean cycle = fast != null && fast.next != null && slow == fast;',
        'slow = fast = head\nwhile fast is not None and fast.next is not None:\n    slow, fast = slow.next, fast.next.next\n    if slow is fast: break\ncycle = fast is not None and fast.next is not None and slow is fast',
        'slow, fast := head, head\nfor fast != nil && fast.Next != nil {\n    slow, fast = slow.Next, fast.Next.Next\n    if slow == fast { break }\n}\ncycle := fast != nil && fast.Next != nil && slow == fast',
        'ListNode is the node type supplied by the problem.',
      ),
      entry(
        'duplicate-detection',
        'Duplicate detection',
        'A matching footprint or tag reveals a value already seen.',
        ['modifier-duplicate-detection', 'prop-corkboard-photo-flip'],
        'Set<Integer> seen = new HashSet<>();\nfor (int value : nums)\n  if (!seen.add(value)) return true;\nreturn false;',
        'seen = set()\nfor value in nums:\n    if value in seen: return True\n    seen.add(value)\nreturn False',
        'seen := map[int]bool{}\nfor _, value := range nums {\n    if seen[value] { return true }\n    seen[value] = true\n}\nreturn false',
        'Inside a function that returns whether a duplicate exists.',
      ),
      entry(
        'break-and-continue',
        'Break and continue',
        'A skipped lid is passed over; a found target closes the walk.',
        ['prop-skipped-lid', 'prop-lidded-run-ahead'],
        'for (int value : nums) {\n  if (value < 0) continue;\n  if (value == target) break;\n  process(value);\n}',
        'for value in nums:\n    if value < 0: continue\n    if value == target: break\n    process(value)',
        'for _, value := range nums {\n    if value < 0 { continue }\n    if value == target { break }\n    process(value)\n}',
        'process is the problem-specific operation on an accepted value.',
      ),
      entry(
        'output-collection',
        'Separate result collection',
        'The output bench fills while the input run remains available.',
        ['prop-output-bench'],
        'List<Integer> result = new ArrayList<>();\nfor (int value : nums)\n  if (value % 2 == 0) result.add(value);',
        'result = []\nfor value in nums:\n    if value % 2 == 0: result.append(value)',
        'result := []int{}\nfor _, value := range nums {\n    if value%2 == 0 { result = append(result, value) }\n}',
      ),
    ],
  },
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
  {
    id: 'graph-and-database-variations',
    title: 'Graph and data variations',
    accent: '#7daaf2',
    entries: [
      guideEntry(
        'graph-two-coloring',
        'Graph two-coloring',
        'Neighbors must wear opposite colors; one same-color edge rejects the graph.',
        'graph-coloring-v1.webp',
        'Every string crosses between red and blue node groups, with the last blue node being colored.',
        `int[] color = new int[n];
Arrays.fill(color, -1);
for (int start = 0; start < n; start++) {
  if (color[start] != -1) continue;
  Queue<Integer> queue = new ArrayDeque<>();
  color[start] = 0; queue.add(start);
  while (!queue.isEmpty()) {
    int u = queue.remove();
    for (int v : graph.get(u)) {
      if (color[v] == -1) { color[v] = 1 - color[u]; queue.add(v); }
      else if (color[v] == color[u]) return false;
    }
  }
}
return true;`,
        `from collections import deque
color = [-1] * len(graph)
for start in range(len(graph)):
    if color[start] != -1: continue
    color[start] = 0
    queue = deque([start])
    while queue:
        u = queue.popleft()
        for v in graph[u]:
            if color[v] == -1:
                color[v] = 1 - color[u]
                queue.append(v)
            elif color[v] == color[u]: return False
return True`,
        `color := make([]int, len(graph))
for i := range color { color[i] = -1 }
for start := range graph {
    if color[start] != -1 { continue }
    color[start] = 0
    queue := []int{start}
    for head := 0; head < len(queue); head++ {
        u := queue[head]
        for _, v := range graph[u] {
            if color[v] == -1 { color[v] = 1-color[u]; queue = append(queue, v)
            } else if color[v] == color[u] { return false }
        }
    }
}
return true`,
        'Inside a function returning whether every connected component is bipartite.',
      ),
      guideEntry(
        'bidirectional-bfs',
        'Bidirectional BFS',
        'Two level-by-level frontiers meet between the start and target.',
        'bidirectional-bfs-v1.webp',
        'Teal and amber breadth-first wavefronts meet at a central graph bridge.',
        `Set<String> front = new HashSet<>(Set.of(begin));
Set<String> back = new HashSet<>(Set.of(end));
Map<String, Integer> fromDistance = new HashMap<>(Map.of(begin, 1));
Map<String, Integer> toDistance = new HashMap<>(Map.of(end, 1));
while (!front.isEmpty() && !back.isEmpty()) {
  if (front.size() > back.size()) {
    Set<String> swap = front; front = back; back = swap;
    Map<String, Integer> distances = fromDistance;
    fromDistance = toDistance; toDistance = distances;
  }
  Set<String> next = new HashSet<>();
  for (String word : front) for (String neighbor : neighbors(word)) {
    if (toDistance.containsKey(neighbor))
      return fromDistance.get(word) + toDistance.get(neighbor);
    if (!fromDistance.containsKey(neighbor)) {
      fromDistance.put(neighbor, fromDistance.get(word) + 1);
      next.add(neighbor);
    }
  }
  front = next;
}`,
        `front, back = {begin}, {end}
from_distance, to_distance = {begin: 1}, {end: 1}
while front and back:
    if len(front) > len(back):
        front, back = back, front
        from_distance, to_distance = to_distance, from_distance
    following = set()
    for word in front:
        for neighbor in neighbors(word):
            if neighbor in to_distance:
                return from_distance[word] + to_distance[neighbor]
            if neighbor not in from_distance:
                from_distance[neighbor] = from_distance[word] + 1
                following.add(neighbor)
    front = following`,
        `front, back := map[string]bool{begin: true}, map[string]bool{end: true}
fromDistance := map[string]int{begin: 1}
toDistance := map[string]int{end: 1}
for len(front) > 0 && len(back) > 0 {
    if len(front) > len(back) {
        front, back = back, front
        fromDistance, toDistance = toDistance, fromDistance
    }
    next := map[string]bool{}
    for word := range front {
        for _, neighbor := range neighbors(word) {
            if other, ok := toDistance[neighbor]; ok {
                return fromDistance[word]+other
            }
            if _, ok := fromDistance[neighbor]; !ok {
                fromDistance[neighbor] = fromDistance[word]+1
                next[neighbor] = true
            }
        }
    }
    front = next
}`,
        'Word-ladder style: neighbors yields valid one-step words; distances count words including both ends. Handle begin = end and an exhausted frontier outside this loop.',
      ),
      guideEntry(
        'bellman-ford',
        'Bellman–Ford relaxation',
        'Sweep every weighted edge again, allowing a better route to emerge later.',
        'bellman-ford-v1.webp',
        'Repeated sweeps across graph edges replace a costly route with a cheaper one.',
        `long inf = Long.MAX_VALUE / 4;
long[] distance = new long[n];
Arrays.fill(distance, inf);
distance[source] = 0;
for (int pass = 1; pass < n; pass++) {
  boolean changed = false;
  for (int[] edge : edges) {
    int u = edge[0], v = edge[1], w = edge[2];
    if (distance[u] != inf && distance[u] + w < distance[v]) {
      distance[v] = distance[u] + w; changed = true;
    }
  }
  if (!changed) break;
}`,
        `inf = float('inf')
distance = [inf] * n
distance[source] = 0
for _ in range(n - 1):
    changed = False
    for u, v, weight in edges:
        if distance[u] != inf and distance[u] + weight < distance[v]:
            distance[v] = distance[u] + weight
            changed = True
    if not changed: break`,
        `inf := int(^uint(0)>>1) / 4
distance := make([]int, n)
for i := range distance { distance[i] = inf }
distance[source] = 0
for pass := 1; pass < n; pass++ {
    changed := false
    for _, edge := range edges {
        u, v, weight := edge[0], edge[1], edge[2]
        if distance[u] != inf && distance[u]+weight < distance[v] {
            distance[v] = distance[u]+weight
            changed = true
        }
    }
    if !changed { break }
}`,
        'Handles negative weights; one extra edge sweep detects a reachable negative cycle. Keep sums within the chosen integer range.',
      ),
      guideEntry(
        'floyd-warshall',
        'Floyd–Warshall all-pairs paths',
        'Try each junction as an intermediate stop for every start–finish pair.',
        'floyd-warshall-v1.webp',
        'A three-node detour shortens one cell of the all-pairs distance grid.',
        `for (int middle = 0; middle < n; middle++)
  for (int from = 0; from < n; from++)
    for (int to = 0; to < n; to++)
      if (distance[from][middle] != inf && distance[middle][to] != inf)
        distance[from][to] = Math.min(distance[from][to],
          distance[from][middle] + distance[middle][to]);`,
        `for middle in range(n):
    for start in range(n):
        for finish in range(n):
            if distance[start][middle] != inf and distance[middle][finish] != inf:
                distance[start][finish] = min(distance[start][finish],
                    distance[start][middle] + distance[middle][finish])`,
        `for middle := 0; middle < n; middle++ {
    for from := 0; from < n; from++ {
        for to := 0; to < n; to++ {
            if distance[from][middle] != inf && distance[middle][to] != inf {
                candidate := distance[from][middle] + distance[middle][to]
                if candidate < distance[from][to] { distance[from][to] = candidate }
            }
        }
    }
}`,
        'Initialize each diagonal to zero, direct edges to their weights, and all other cells to infinity.',
      ),
      guideEntry(
        'a-star',
        'A* guided search',
        'Rank each open grid tile by distance walked plus distance still estimated.',
        'a-star-v1.webp',
        'A visited path and a glowing estimate toward the goal identify the next grid frontier.',
        `int tentative = cost[u] + edgeWeight;
if (tentative < cost[v]) {
  cost[v] = tentative;
  open.add(new int[]{tentative + heuristic(v, goal), tentative, v});
}`,
        `tentative = cost[u] + edge_weight
if tentative < cost[v]:
    cost[v] = tentative
    heapq.heappush(open_heap, (tentative + heuristic(v, goal), tentative, v))`,
        `tentative := cost[u] + edgeWeight
if tentative < cost[v] {
    cost[v] = tentative
    heap.Push(open, State{Priority: tentative + heuristic(v, goal), Cost: tentative, Node: v})
}`,
        'This is the neighbor-relaxation step; pop lowest priority first, ignore stale states, and use an admissible heuristic with nonnegative edges.',
      ),
      guideEntry(
        'critical-connection',
        'Graph bridge / critical edge',
        'A tree edge is critical when its child cannot reach an earlier ancestor.',
        'graph-bridge-v1.webp',
        'Lifting the only connector splits two otherwise internally connected graph clusters.',
        `time[u] = low[u] = clock[0]++;
for (int v : graph.get(u)) {
  if (v == parent) continue;
  if (time[v] == -1) {
    dfs(v, u);
    low[u] = Math.min(low[u], low[v]);
    if (low[v] > time[u]) bridges.add(new int[]{u, v});
  } else low[u] = Math.min(low[u], time[v]);
}`,
        `time[u] = low[u] = next(clock)
for v in graph[u]:
    if v == parent: continue
    if time[v] == -1:
        dfs(v, u)
        low[u] = min(low[u], low[v])
        if low[v] > time[u]: bridges.append((u, v))
    else:
        low[u] = min(low[u], time[v])`,
        `time[u], low[u] = *clock, *clock
*clock++
for _, v := range graph[u] {
    if v == parent { continue }
    if time[v] == -1 {
        dfs(v, u)
        if low[v] < low[u] { low[u] = low[v] }
        if low[v] > time[u] { bridges = append(bridges, [2]int{u, v}) }
    } else if time[v] < low[u] { low[u] = time[v] }
}`,
        'Inside Tarjan DFS with unvisited times initialized to −1; this compact form assumes a simple graph without parallel edges.',
      ),
      guideEntry(
        'sql-join',
        'SQL inner join',
        'Match rows from two tables on the same key, then carry both values forward.',
        'sql-join-v1.webp',
        'Two blue-circle keys connect across tables and make one combined output row.',
        `String sql = "SELECT u.name, o.amount " +
    "FROM users u JOIN orders o " +
    "ON o.user_id = u.id";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
        `sql = ("SELECT u.name, o.amount "
       "FROM users u JOIN orders o "
       "ON o.user_id = u.id")
rows = connection.execute(sql).fetchall()`,
        `query := "SELECT u.name, o.amount " +
    "FROM users u JOIN orders o " +
    "ON o.user_id = u.id"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
        'The SQL is the same in each language; examples assume an open connection. Close Java statement and rows after use.',
      ),
      guideEntry(
        'sql-group-by',
        'SQL group and count',
        'Group rows into shared-key trays, then count each tray once.',
        'sql-group-v1.webp',
        'Red and blue rows flow into two category trays, each holding a count of two.',
        `String sql = "SELECT category, COUNT(*) " +
    "AS total FROM items GROUP " +
    "BY category";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
        `sql = ("SELECT category, COUNT(*) "
       "AS total FROM items GROUP "
       "BY category")
rows = connection.execute(sql).fetchall()`,
        `query := "SELECT category, COUNT(*) " +
    "AS total FROM items GROUP " +
    "BY category"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
        'COUNT(*) counts every row in each group. Close Java statement and rows after use.',
      ),
      guideEntry(
        'sql-window-rank',
        'SQL window rank',
        'Rank rows within each department while keeping every original row.',
        'sql-window-rank-v1.webp',
        'Two department trays each have their own salary podium ranked one through three.',
        `String sql = "SELECT department, salary, " +
    "ROW_NUMBER() OVER " +
    "(PARTITION BY department " +
    "ORDER BY salary DESC) AS " +
    "rank FROM employees";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
        `sql = ("SELECT department, salary, "
       "ROW_NUMBER() OVER "
       "(PARTITION BY department "
       "ORDER BY salary DESC) AS "
       "rank FROM employees")
rows = connection.execute(sql).fetchall()`,
        `query := "SELECT department, salary, " +
    "ROW_NUMBER() OVER " +
    "(PARTITION BY department " +
    "ORDER BY salary DESC) AS " +
    "rank FROM employees"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
        'PARTITION BY restarts numbering for each department; equal salaries still get distinct ROW_NUMBER values. Close Java statement and rows after use.',
      ),
      guideEntry(
        'sql-cte',
        'SQL named step (CTE)',
        'Name an intermediate result so a later query can filter it again.',
        'sql-cte-v1.webp',
        'Five input rows narrow to three in a named middle tray, then two in the final tray.',
        `String sql = "WITH active AS (SELECT " +
    "name, score FROM players " +
    "WHERE active = TRUE) " +
    "SELECT name FROM active " +
    "WHERE score >= 80";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
        `sql = ("WITH active AS (SELECT "
       "name, score FROM players "
       "WHERE active = TRUE) "
       "SELECT name FROM active "
       "WHERE score >= 80")
rows = connection.execute(sql).fetchall()`,
        `query := "WITH active AS (SELECT " +
    "name, score FROM players " +
    "WHERE active = TRUE) " +
    "SELECT name FROM active " +
    "WHERE score >= 80"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
        'A CTE names a query result for this statement; the database may inline it rather than store a physical tray. Close Java statement and rows after use.',
      ),
      guideEntry(
        'sql-left-join-count',
        'SQL left join and count',
        'Keep every customer, then count only real matching order IDs.',
        'sql-left-join-count-v1.webp',
        'Three customers remain with order counters two, one, and zero.',
        `String sql = "SELECT c.name, COUNT(o.id) " +
    "AS order_count FROM " +
    "Customer c LEFT JOIN " +
    "Orders o ON o.customerId = " +
    "c.id GROUP BY c.id, c.name";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
        `sql = ("SELECT c.name, COUNT(o.id) "
       "AS order_count FROM "
       "Customer c LEFT JOIN "
       "Orders o ON o.customerId = "
       "c.id GROUP BY c.id, c.name")
rows = connection.execute(sql).fetchall()`,
        `query := "SELECT c.name, COUNT(o.id) " +
    "AS order_count FROM " +
    "Customer c LEFT JOIN " +
    "Orders o ON o.customerId = " +
    "c.id GROUP BY c.id, c.name"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
        'COUNT(o.id) gives a customer with no orders zero; COUNT(*) would count the placeholder row. Close Java statement and rows after use.',
      ),
      guideEntry(
        'sql-anti-join',
        'SQL NOT EXISTS',
        'Keep a customer only when no order with the same key exists.',
        'sql-anti-join-v1.webp',
        'The customer with an order stops; two customers without orders pass into the output.',
        `String sql = "SELECT c.name FROM " +
    "Customer c WHERE NOT " +
    "EXISTS (SELECT 1 FROM " +
    "Orders o WHERE " +
    "o.customerId = c.id)";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
        `sql = ("SELECT c.name FROM "
       "Customer c WHERE NOT "
       "EXISTS (SELECT 1 FROM "
       "Orders o WHERE "
       "o.customerId = c.id)")
rows = connection.execute(sql).fetchall()`,
        `query := "SELECT c.name FROM " +
    "Customer c WHERE NOT " +
    "EXISTS (SELECT 1 FROM " +
    "Orders o WHERE " +
    "o.customerId = c.id)"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
        'NOT EXISTS tests each customer key independently, so equal names remain separate rows. Close Java statement and rows after use.',
      ),
      guideEntry(
        'sql-having',
        'SQL HAVING threshold',
        'Filter input rows, group by email, then retain groups meeting a count rule.',
        'sql-having-v1.webp',
        'Three matching envelopes and two matching envelopes pass the two-plus gate; a singleton stops.',
        `String sql = "SELECT email, COUNT(*) AS " +
    "total FROM Users WHERE " +
    "isActive = TRUE AND email " +
    "<> '' GROUP BY email " +
    "HAVING COUNT(*) >= 2";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
        `sql = ("SELECT email, COUNT(*) AS "
       "total FROM Users WHERE "
       "isActive = TRUE AND email "
       "<> '' GROUP BY email "
       "HAVING COUNT(*) >= 2")
rows = connection.execute(sql).fetchall()`,
        `query := "SELECT email, COUNT(*) AS " +
    "total FROM Users WHERE " +
    "isActive = TRUE AND email " +
    "<> '' GROUP BY email " +
    "HAVING COUNT(*) >= 2"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
        'WHERE filters rows before grouping; HAVING filters complete groups. Close Java statement and rows after use.',
      ),
      guideEntry(
        'sql-dense-rank',
        'SQL dense rank',
        'Give equal salaries the same rank, with no gap before the next distinct salary.',
        'sql-dense-rank-v1.webp',
        'Two workers share rank one, followed by distinct salaries at ranks two and three.',
        `String sql = "SELECT name, salary FROM " +
    "(SELECT name, salary, " +
    "DENSE_RANK() OVER " +
    "(PARTITION BY departmentId " +
    "ORDER BY salary DESC) AS " +
    "salary_rank FROM Employee) " +
    "ranked WHERE salary_rank " +
    "<= 3";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
        `sql = ("SELECT name, salary FROM "
       "(SELECT name, salary, "
       "DENSE_RANK() OVER "
       "(PARTITION BY departmentId "
       "ORDER BY salary DESC) AS "
       "salary_rank FROM Employee) "
       "ranked WHERE salary_rank "
       "<= 3")
rows = connection.execute(sql).fetchall()`,
        `query := "SELECT name, salary FROM " +
    "(SELECT name, salary, " +
    "DENSE_RANK() OVER " +
    "(PARTITION BY departmentId " +
    "ORDER BY salary DESC) AS " +
    "salary_rank FROM Employee) " +
    "ranked WHERE salary_rank " +
    "<= 3"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
        'DENSE_RANK includes every employee tied at one of the three highest distinct salary levels in a department. Close Java statement and rows after use.',
      ),
      guideEntry(
        'sql-conditional-sum',
        'SQL conditional totals',
        'Send each payment into the sum for its status; pending adds zero.',
        'sql-conditional-sum-v1.webp',
        'Two paid coins fill the green total, one refund fills the blue total, and pending coins bypass both.',
        `String sql = "SELECT month, SUM(CASE " +
    "WHEN status = 'paid' THEN " +
    "amount ELSE 0 END) AS " +
    "paid_total, SUM(CASE WHEN " +
    "status = 'refunded' THEN " +
    "amount ELSE 0 END) AS " +
    "refunded_total FROM " +
    "Payments GROUP BY month";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
        `sql = ("SELECT month, SUM(CASE "
       "WHEN status = 'paid' THEN "
       "amount ELSE 0 END) AS "
       "paid_total, SUM(CASE WHEN "
       "status = 'refunded' THEN "
       "amount ELSE 0 END) AS "
       "refunded_total FROM "
       "Payments GROUP BY month")
rows = connection.execute(sql).fetchall()`,
        `query := "SELECT month, SUM(CASE " +
    "WHEN status = 'paid' THEN " +
    "amount ELSE 0 END) AS " +
    "paid_total, SUM(CASE WHEN " +
    "status = 'refunded' THEN " +
    "amount ELSE 0 END) AS " +
    "refunded_total FROM " +
    "Payments GROUP BY month"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
        'The two CASE expressions aggregate over the same month group while choosing different rows. Close Java statement and rows after use.',
      ),
      guideEntry(
        'sql-recursive-cte',
        'SQL recursive hierarchy',
        'Start at manager roots, then repeatedly add their direct reports with depth plus one.',
        'sql-recursive-cte-v1.webp',
        'A manager at depth zero connects to two direct reports at one, then a grandchild at two.',
        `String sql = "WITH RECURSIVE hierarchy " +
    "AS (SELECT id, name, 0 AS " +
    "depth FROM Employee WHERE " +
    "managerId = 0 UNION ALL " +
    "SELECT e.id, e.name, " +
    "h.depth + 1 FROM Employee " +
    "e JOIN hierarchy h ON " +
    "e.managerId = h.id) SELECT " +
    "name, depth FROM hierarchy";
Statement stmt =
    connection.createStatement();
ResultSet rows =
    stmt.executeQuery(sql);`,
        `sql = ("WITH RECURSIVE hierarchy "
       "AS (SELECT id, name, 0 AS "
       "depth FROM Employee WHERE "
       "managerId = 0 UNION ALL "
       "SELECT e.id, e.name, "
       "h.depth + 1 FROM Employee "
       "e JOIN hierarchy h ON "
       "e.managerId = h.id) SELECT "
       "name, depth FROM hierarchy")
rows = connection.execute(sql).fetchall()`,
        `query := "WITH RECURSIVE hierarchy " +
    "AS (SELECT id, name, 0 AS " +
    "depth FROM Employee WHERE " +
    "managerId = 0 UNION ALL " +
    "SELECT e.id, e.name, " +
    "h.depth + 1 FROM Employee " +
    "e JOIN hierarchy h ON " +
    "e.managerId = h.id) SELECT " +
    "name, depth FROM hierarchy"
rows, err := db.Query(query)
if err != nil { return err }
defer rows.Close()`,
        'The anchor query finds roots; UNION ALL repeats the join for each new level. The input hierarchy is acyclic. Close Java statement and rows after use.',
      ),
    ],
  },
];

export const MEMORY_LANGUAGE_CODE_GUIDE_SPREADS: readonly CodeGuideSpread[] =
  MEMORY_LANGUAGE_CODE_GUIDE_CHAPTERS.flatMap((chapter) => {
    const spreads: CodeGuideSpread[] = [];
    for (let index = 0; index < chapter.entries.length; index += 2) {
      const first = chapter.entries[index];
      const second = chapter.entries[index + 1];
      if (first && second) spreads.push({ chapter, entries: [first, second] });
    }
    return spreads;
  });
