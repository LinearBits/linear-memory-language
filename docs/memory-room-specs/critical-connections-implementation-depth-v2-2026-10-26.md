# Critical Connections — Badger finds the spans with no back-rope

The published graph has a three-node cycle and a two-edge tail.
Three graduated echoes of canonical Badger record discovery times,
carry the low value back through the cycle, then identify exactly
the tail edges `[3,4]` and `[2,3]` as bridges.

```yaml
room:
  problem: imp-25-critical-connections-in-a-network
  id: critical-connections-implementation-depth-v2
  source_room_id: imp-25-critical-connections-in-a-network
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: '/assets/memory-scene-previews/critical-connections-everyday-v4-rug-2026-10-29.png'
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(V+E)
    space: O(V+E)
  setting: lighthouse-stairwell
  setting_line: >
    A coastal village is linked by five lighthouse landings and narrow
    footbridges. Three near houses form a walkable loop with an alternate way
    home, while two more houses lie along a single tail over water. A return
    rope and discovery pebbles mark what the DFS can reach without relying on
    numbered signs; the vulnerable crossings make the critical-connection task
    recognizable.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Badger has crossed the near loop and followed the tail toward the
      last house. The five reference connections are real footbridges, not a
      diagram; discovery pebbles preserve the visited order for the revealed
      trace.
    midground: >
      A taller Badger holds the return rope from the loop's far house back
      toward its first. That alternate crossing protects every bridge inside
      the triangle; no return rope runs from either tail house to the earlier
      village.
    background: >
      Full-size Badger raises his pickaxe beside the far tail bridge. The two
      tail spans have no alternate route back to the village and are isolated
      as bridge candidates. The loop bridges remain unmarked; a small tray
      holds two bridge tokens in DFS return order, without pair-number
      plaques.
  implementation_sequence:
    performer: badger
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          adj := make([][]int,n); for _,c := range connections {
          adj[c[0]] = append(adj[c[0]],c[1]);
          adj[c[1]] = append(adj[c[1]],c[0]) };
          disc := make([]int,n); low := make([]int,n);
          for i := range disc { disc[i] = -1 };
          timer := 0; var res [][]int;
          btTarjan(adj,0,-1,disc,low,&timer,&res)
        visible_proof: >
          One village loop and a two-crossing tail provide the exact reference
          graph; discovery pebbles preserve traversal order.
        handoff: >
          Start one depth-first traversal with discovery and low
          arrays; mark each node on entry.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          disc[u] = *timer; low[u] = *timer; *timer++;
          if v == parent { continue };
          if disc[v] == -1 { btTarjan(adj,v,u,disc,low,timer,res);
          if low[v] < low[u] { low[u] = low[v] } }
          else if disc[v] < low[u] { low[u] = disc[v] }
        visible_proof: >
          The alternate return crossing reaches the early loop again, but
          cannot reach either tail house.
        handoff: >
          Propagate child lows upward and use back edges to reach
          earlier discovery times, skipping the direct parent edge.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          if low[v] > disc[u] {
          *res = append(*res,[]int{u,v}) }
        visible_proof: >
          Only the two tail crossings lack a route back to an earlier landing
          and enter the bridge tray on return.
        handoff: >
          Use strict greater-than for a bridge and return the two
          tail connections in backtracking order.
  causal_inference:
    visual_paradox: >
      A walked bridge inside the village loop remains safe because neighbors
      can return another way, while the two ordinary-looking tail bridges each
      carry the only route to a house.
    constraint_question: >
      Why does the blue 2→0 return rope protect the triangle but
      fail to protect 2–3 and 3–4?
    invariant_rule: >
      low[v] is the earliest discovery time reachable from the
      subtree at v through tree edges and at most one back edge.
      A tree edge u–v is a bridge exactly when low[v] > disc[u].
    code_mapping: >
      if disc[v] == -1 { btTarjan(adj,v,u,disc,low,timer,res) };
      if low[v] > disc[u] {
      *res = append(*res,[]int{u,v}) }
    counterfactual:
      scenario: What if Badger used low[v] >= disc[u] instead of strict greater-than?
      consequence: >
        Edge 0–1 would be falsely reported because low[1]=0
        equals disc[0]=0; the answer would contain three bridges.
  anchor:
    technique: Tarjan depth-first discovery and low-link bridge detection
    performer: badger
    action: >
      raise the pickaxe beside the far tail crossing that has no return route
    apparatus: >
      five-house coastal footbridge network, alternate return rope, discovery
      pebbles, two bridge tokens
    expression: grave recognition that the two tail spans have no alternate route
  witness: null
  data:
    representation: >
      five connected coastal houses, a triangular loop and a two-bridge tail;
      exact vertex IDs remain in the trace
    input_sample: 'n=5, connections=[[0,1],[0,2],[1,2],[2,3],[3,4]]'
    solution_target: 'disc=[0,1,2,3,4], low=[0,0,0,3,4], bridges=[[3,4],[2,3]]'
  visible_motion: >
    full-size Badger raises only his pickaxe; the bridges, return rope, tokens
    and earlier echoes remain still
  sensory_tells:
    - >
        Frayed tail-bridge fibers hold frozen vibration lines over the water.
    - >
        Salt mist beads on the protected loop rope while dry pebbles scrape the
        landing.
  event_effects:
    - event: DFS at node 2 sees the back edge to node 0
      evidence: the triangle includes the exact 0–2 connection
      effect: low[2] and then low[1] become zero, protecting the cycle edges
    - event: DFS returns across tail edges 3–4 and 2–3
      evidence: low[4]=4 > disc[3]=3 and low[3]=3 > disc[2]=2
      effect: both tail ropes glow as bridges and enter the result tray
  trap: null
```

The pickaxe is raised beside the rope, not shown severing it.
The isolation it would cause is supported by the exact five-edge graph.
