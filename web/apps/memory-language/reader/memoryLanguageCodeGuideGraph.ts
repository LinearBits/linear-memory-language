import { guideEntry, type CodeGuideChapter } from './memoryLanguageCodeGuideTypes';
import { CODE_GUIDE_SQL_ENTRIES } from './memoryLanguageCodeGuideGraphSql';

export const CODE_GUIDE_GRAPH_DATA_CHAPTER: CodeGuideChapter = {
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
    ...CODE_GUIDE_SQL_ENTRIES,
  ],
};
