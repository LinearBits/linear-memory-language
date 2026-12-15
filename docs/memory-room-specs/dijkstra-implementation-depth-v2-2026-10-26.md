# Dijkstra — Ness trusts the cheapest ticket

The published five-node example places source 4 across a heavy direct
bridge from goal 1. Three graduated echoes of canonical Ness seed the
distance heap, relax lower weighted routes, then choose `(4,1)` while
the older `(5,1)` and `(6,1)` tickets wait to be discarded as stale.

```yaml
room:
  problem: dijkstra
  id: dijkstra-implementation-depth-v2
  source_room_id: dijkstra
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: '/assets/memory-scene-previews/dijkstra-everyday-v4-rug-2026-10-29.png'
  publication_state: test
  difficulty: Medium
  complexity:
    time: O((V+E)*log V)
    space: O(V+E)
  setting: lantern-corridor-junction
  setting_line: >
    In a walkable canal town, a courier must find the cheapest route from her
    starting quay to every other quay. One nearby direct bridge demands a
    heavy toll, while several short crossings each take a small coin. A
    spring-ranked bowl holds tentative travel tickets; discarded older tickets
    remain visible beside it.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Ness starts at the source quay with no toll paid and offers two
      tentative route tickets to the spring-ranked bowl. The direct expensive
      crossing and the first cheap crossing are both physically present; exact
      junction IDs and tolls remain in the reference trace.
    midground: >
      A taller Ness follows the linked low-toll bridges through the canal
      town. Each better arrival replaces a quay's best known cost, while older
      tickets for that same quay stay in a stale tray rather than changing
      history.
    background: >
      Full-size Ness lifts the cheapest current ticket for the destination
      quay. The longer-looking chain of small-toll bridges beats the heavy
      direct crossing; a row of settled route cards shows the cheapest cost to
      every quay without a large numeric wall plaque.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          dist := make([]int,len(adj));
          for i := range dist { dist[i] = int(^uint(0)>>1) };
          dist[src] = 0;
          h := &distHeap{{0,src}}
        visible_proof: >
          The source quay offers a cheap first crossing and a costly direct
          alternative to the same town.
        handoff: >
          Pop the smallest tentative distance before relaxing its edges.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          for _, e := range adj[cur.node] {
          if nd := cur.dist+e.Weight; nd < dist[e.Next] {
          dist[e.Next] = nd;
          heap.Push(h,distItem{nd,e.Next}) } }
        visible_proof: >
          Following the linked low-toll crossings repeatedly improves one
          quay's tentative cost.
        handoff: >
          Keep the best-known distance per node and ignore older
          heap tickets after a cheaper one has been found.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          cur := heap.Pop(h).(distItem);
          if cur.dist > dist[cur.node] { continue }
        visible_proof: >
          The newest cheap ticket wins the bowl while older tickets for that
          quay sit stale; every quay has a settled card.
        handoff: >
          Drain the heap, skip stale entries, and return the five
          distances in node order 0 through 4.
  causal_inference:
    visual_paradox: >
      A courier reaches a quay more cheaply by crossing several bridges than
      by using one direct bridge. Earlier tickets to that quay still exist,
      but the ranked bowl lifts the better route first.
    constraint_question: >
      Why can Ness trust the new distance 4 and pass over the older
      5 and 6 tickets even though they reached node 1 first?
    invariant_rule: >
      With nonnegative edge weights, the smallest current heap distance
      settles next. Relax an edge only if it improves dist; a popped
      ticket whose distance exceeds dist[node] is stale.
    code_mapping: >
      cur := heap.Pop(h).(distItem);
      if cur.dist > dist[cur.node] { continue };
      if nd := cur.dist+e.Weight; nd < dist[e.Next] {
      dist[e.Next] = nd; heap.Push(h,distItem{nd,e.Next}) }
    counterfactual:
      scenario: What if Ness marked node 1 final when direct ticket (6,1) was pushed?
      consequence: >
        The later four-bridge route of total 4 could not replace 6,
        so both node 1 and the returned distance vector would be wrong.
  anchor:
    technique: Dijkstra shortest-path relaxation with a min-heap
    performer: ness
    action: >
      lift the cheapest current route ticket while its older copies stay in
      the stale tray
    apparatus: >
      canal-town bridge map, physical toll coins, spring-ranked route bowl,
      stale-ticket tray
    expression: measured relief when four small tolls beat the heavy direct toll
  witness: null
  data:
    representation: >
      weighted canal crossings and courier route tickets; exact costs and
      junction IDs remain in the trace
    input_sample: 'n=5, edges=[[4,2,1],[2,0,1],[4,1,6],[2,1,4],[0,3,1],[1,3,1],[2,3,5]], src=4'
    solution_target: 'dist=[2,4,1,3,0] and route 4→2→0→3→1 costs 4'
  visible_motion: >
    full-size Ness lifts only the current cheapest ticket; the bridges and
    stale tickets remain still
  sensory_tells:
    - >
        The ranked bowl's spring holds one frozen brass vibration line beneath the
        lifted ticket.
    - >
        Fine stone dust settles on the low-toll crossings worn by the courier's
        route.
  event_effects:
    - event: relaxing edge 3–1 improves node 1 from distance 5 to 4
      evidence: route 4→2→0→3→1 has four edges of weight 1
      effect: ticket (4,1) becomes current and older node-1 tickets are stale
  trap: null
```

The result contains distances to every node. The courier's destination
quay makes the direct-six versus detour-four comparison memorable.
