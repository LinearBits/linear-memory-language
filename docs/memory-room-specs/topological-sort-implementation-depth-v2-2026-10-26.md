# Topological sort — implementation depth room

An additive, unpublished room for the Studio's DFS post-order solution. The
input is an adjacency list, so there is **no edge-list construction step**.
Use published Example 2: `adj = [[1, 3], [2], [], [1], []]` (directed edges
`0→1`, `0→3`, `3→1`, `1→2`; node `4` is isolated). With neighbors visited in
listed order, the DFS finish stack is `[2, 1, 3, 0, 4]`; reversing it gives
`[4, 0, 3, 1, 2]`. Every edge's source precedes its target in that result.
The problem promises a DAG and accepts any valid order; this exact output is
the designated Go traversal's trace, not the only valid topological order.

```yaml
room:
  problem: topological-sort
  id: topological-sort-implementation-depth-v2-2026-10-26
  source_room_id: topological-sort
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/topological-sort-everyday-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  input_contract:
    representation: adjacency lists for vertices 0 through n-1
    edge_meaning: u→v requires u before v
    promise: directed acyclic graph
    output: all n vertices exactly once in any valid topological order
    empty_graph: the outer loop makes no DFS call; reversal has no elements to swap
    disconnected_graph: the outer loop reaches isolated vertex 4
    shared_neighbor: the visited guard prevents a second DFS through 3→1
    cycle_scope: outside the promised domain; this bool-visited solution does not detect cycles
  complexity:
    time: O(V+E)
    space: O(V)
    friction_model: >
      Badger scans every one of the five node stations once and follows each
      of the four directed cords once; visited flags and finish tickets occupy
      one station per vertex, plus DFS call frames.
  danger:
    complexity: O(V+E)
    bound: worst-case for the promised DAG input
    signature: continuous-green-growth-route
    visible_proof: >
      One connected line of real moss and tiny leaves grows from the doorway
      plant along wall and floor seams toward the repair stand; it never acts
      as a graph cord, blocks the walk, or becomes a second light.
  setting: bike-stand
  setting_line: >
    A bicycle mechanic cannot finish a repair before its prerequisite
    tasks are done. One walkable bike-shop bay leads from work-order
    sockets by the door,
    past directed jute cords, to a half-built cobalt bicycle clamped in its
    black stand and a five-slot finish rack bolted to that repair station.
    One unnumbered front wheel rests loose under the open fork. A modest
    boarded door in the near right flank holds Destiny's wrong work-order tray.
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  tone:
    register: steady-craft
    intensity: medium
    primary_light: warm left doorway with ordinary workshop shadows
    reaction_exemption: >
      The three Badgers are one owner across sequential code phases. Each
      holds a focused working face, not a second reaction or witness; the
      seven-group density count is already at cap.
  density:
    salient_groups: 7
    accounting: >
      One grouped Badger owner across three temporal echoes; one foreground
      socket row; one midgraph with its two finish-state tickets; one combined
      bicycle stand and bolted finish rack; one neutral rug; one continuous
      growth route; one boarded trap recess including Destiny and its wrong
      two-ticket tray. No separate witness, queue, second graph or second trap.
  depth_layout:
    foreground: >
      The smallest Badger echo checks the five numbered work-order sockets in
      order. The socket for isolated 4 remains in the sweep even though no
      cord touches it. His palm rests on socket 0's raised tab; socket 4 is
      still visible at the far end of the same row. This earlier echo and its
      props are motionless.
    midground: >
      A taller and wider Badger echo follows arrowed cords 0→1→2 and 0→3→1.
      A separate 2 finish ticket has clicked into its slot below post 2, while
      the 1 finish ticket hangs above an empty slot below post 1. Badger
      crouches with his weight on one boot, one paw holding back ticket 1 and
      the other reaching along 1→2 toward the already seated 2. The cord is
      a dependency, not a mechanical tether. A raised green visited tab on
      post 1 persists after 1 finishes: the later DFS of 3 follows 3→1 but
      does not produce another call or a second 1 ticket. Post 0 still waits
      for both 1 and 3. The middle echo holds this pose without motion.
    background: >
      The full-size, widest Badger braces a boot and grips a wooden hand crank
      connected to the rack's single brass axle. The stack was filled in
      child-first order 2,1,3,0,4; his physical turn presents the same five
      tickets as 4,0,3,1,2 on the rack's visible face. The rear wheel remains
      mounted while one unnumbered front wheel waits on the repair mat beneath
      the open fork. The clamped bicycle and loose parts remain still.
  implementation_sequence:
    performer: badger
    stages:
      - zone: foreground
        height_ratio: 0.36
        width_ratio: 0.36
        code_mapping: "for i := 0; i < n; i++ { if !visited[i] { btTopoSort(adj, visited, i, &stack) } }"
        visible_proof: >
          Five indexed sockets form one complete sweep, including disconnected
          4; Badger's planted paw at socket 0 begins that sweep and a lifted
          tab means the selected vertex has been visited.
        handoff: Each unvisited socket starts a DFS, even if it has no cords.
      - zone: midground
        height_ratio: 0.64
        width_ratio: 0.64
        code_mapping: >
          visited[v] = true; for _, nb := range adj[v] { if !visited[nb] {
          btTopoSort(adj, visited, nb, stack) } }; *stack = append(*stack, v)
        visible_proof: >
          The round post 2 remains part of the graph, with its separate 2
          ticket latched beneath it. Badger physically holds the 1 ticket over
          its empty slot and reaches toward finished 2; the 1→2 cord explains
          why he must wait. The green tab on post 1 persists for the later
          3→1 guarded skip rather than a duplicate visit.
        handoff: A node enters the finish rack after every outgoing neighbor is done.
      - zone: background
        height_ratio: 1.0
        width_ratio: 1.0
        code_mapping: >
          for i, j := 0, len(stack)-1; i < j; i, j = i+1, j-1 {
          stack[i], stack[j] = stack[j], stack[i] }; return stack
        visible_proof: >
          Badger's hand turns a real crank on one five-slot rack. It holds
          2,1,3,0,4 before the turn and reads 4,0,3,1,2 after; isolated 4 is
          present exactly once.
        handoff: The reversed finish rack is the valid topological order.
  causal_inference:
    visual_paradox: >
      Post 1 is already marked green, yet its finish ticket remains suspended
      above an empty slot while child 2's ticket is latched. Later, the 3→1
      cord reaches the same marked post without producing another 1 ticket.
      Isolated 4 finishes last despite having no cord, then leads the flipped rack.
    constraint_question: >
      Why is marked 1 not finished yet, why does 3 skip it, and why must the
      complete child-first rack be reversed before scheduling the bike jobs?
    invariant_rule: >
      Mark a vertex on entry so it is visited once. Append it only after DFS
      has finished each outgoing neighbor. For every edge u→v, u is appended
      after v; reversing the complete finish stack places u before v. The
      outer loop includes disconnected vertices such as 4.
    code_mapping: >
      if !visited[i] { btTopoSort(adj, visited, i, &stack) };
      if !visited[nb] { btTopoSort(adj, visited, nb, stack) };
      *stack = append(*stack, v);
      for i, j := 0, len(stack)-1; i < j; i, j = i+1, j-1 {
      stack[i], stack[j] = stack[j], stack[i] }
    counterfactual:
      scenario: What if every vertex were appended on DFS entry instead of return?
      consequence: >
        The same outer and neighbor order records [0,1,2,3,4]; reversing it
        gives [4,3,2,1,0]. That places 2 before 1 despite edge 1→2 and 1
        before 0 despite edge 0→1. Destiny's recess isolates the local wrong
        moment: ticket 1 is filed while ticket 2 is still loose.
  anchor:
    technique: dfs-post-order-topological-sort
    performer: badger
    action: >
      Full-size Badger plants a boot and turns the finished rack with one
      wooden crank. His smallest echo rests a paw on the first scan socket;
      his middle echo crouches and holds back 1's finish ticket until 2 is
      filed. The two earlier echoes are frozen at their hand-offs.
    apparatus: five indexed work-order sockets, directed jute cords, finish rack, and clamped bicycle
    expression: gaze fixed on the rack, brows knit, jaw set, wrists gripping the crank and weight braced through one boot
  witness: null
  visible_motion: full-size Badger's hand drives one wooden crank and its attached five-ticket rack around one brass axle; the earlier echoes and bicycle stay still
  sensory_tells:
    - brass vibration arcs around the rack axle show the crank's low groan
    - fine wood dust shakes from the tight crank grip while the jute cords stay still
  event_effects:
    - event: all five vertices, including isolated 4, have finished
      evidence: finish stack 2,1,3,0,4 from the listed adjacency order
      effect: turning the rack yields valid order 4,0,3,1,2
    - event: parent 1 filed before child 2 finishes in the trap recess
      evidence: counterfactual DFS-on-entry trace [0,1,2,3,4]
      effect: reversing that record violates the required edge 1→2
      counterfactual: true
  data:
    representation: >
      Five work-order sockets numbered 0 through 4, with exactly four
      one-way jute cords 0→1, 0→3, 3→1, 1→2; 4 has no cord. The bicycle
      remains an unnumbered physical analogy, not a second graph. Distinct
      phase stations are temporal echoes, not additional input nodes. The
      separate small finish tickets beneath posts 1 and 2 are state markers,
      not additional vertices or graph edges. The 1 and 2 tickets behind the
      boarded door are a separate wrong-turn counterfactual, not extra input.
    input_sample: "adj = [[1, 3], [2], [], [1], []]"
    solution_target: "finish [2, 1, 3, 0, 4] → order [4, 0, 3, 1, 2]"
  rug:
    material: neutral-wool
    stripes: 2
  trap:
    wrong_approach: append every node on DFS entry, then reverse that preorder as though it were a finish stack
    manifestation: >
      In one dim tray behind the near-right boarded door, 1 is already filed
      while 2 still hangs loose. Tiny horned, pointed-eared Destiny peeks from
      behind the leaf. The tray is separate from the correct graph and rack.
    broken_condition: reversing the early record places 2 before 1 despite edge 1→2
```

The three Badger silhouettes are one owner shown at successive code phases,
not the equal-size, parallel divide-and-conquer `minions` beacon. Their height
**and** width must visibly increase even after perspective. They use one owner
character group; the seven salient groups are itemized above. The rack crank
is the one active motion. Destiny stays behind the near-right boarded leaf,
with both horns and pointed ears legible at published size; his filed `1` and
loose `2` are a separate counterfactual. Keep the exact directed cords, five
vertices, isolated `4`, neutral two-stripe rug, one green growth route, and
output legible at full and card size. If a render cannot do that, keep this
variant in `test`.

Reconstruct the implementation before revealing its code: **No cord?** The
outer loop still reaches isolated `4`. **Child unfinished?** The `1` ticket
waits until `2` clicks into the finish slot, so `append` comes after the
neighbor loop. **Already marked?** The `3→1` cord reaches a green visited tab
and cannot start another DFS. **Rack full?** Reverse child-first finish order
`[2,1,3,0,4]` into `[4,0,3,1,2]`, then verify every arrow runs from an
earlier to a later ticket. As a counterfactual, dropping `1` early reverses
the required `1→2` order. A cycle is outside this problem's DAG promise and
Kahn's queue is another correct algorithm, so neither belongs behind the
door. An empty adjacency list makes the Go loop skip entirely; it is a code
boundary, not a second visible input. The loose bike wheel stays unnumbered:
the example's `u→v` direction comes from the problem, not from bike strings.

Source art: `linear-asset/Designed-Asset/problems/bike-stand/badger/topological-sort/room.png`.
Candidate art and exact prompt live beside that source in `variants/` under
the names `room-implementation-depth-v2-2026-10-26.png` and
`prompt-implementation-depth-v2-2026-10-26.md`.
In local development, Studio exposes the candidate as painting
`problem-alternate-implementation-depth-v2-2026-10-26` with four correct-code
hotspots and one trap counterfactual hotspot. The preview PNG is removed from
production output by the private-asset gate. Publication still requires
route-neighbor and two-cue comparison against the live catalog, plus review
of the trap at the actual published crop; this test variant is not selected.
