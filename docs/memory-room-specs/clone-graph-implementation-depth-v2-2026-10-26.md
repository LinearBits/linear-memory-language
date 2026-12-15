# Clone Graph — Badger files a twin before following its ropes

The published four-node cycle can be copied only if each new node is
registered before recursion reaches another neighbor. Three graduated
echoes of canonical Badger file the first twin, follow a cycle edge,
then find the already-filed copy when the walk loops back.

```yaml
room:
  problem: imp-0-02-clone-graph
  id: clone-graph-implementation-depth-v2
  source_room_id: imp-0-02-clone-graph
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: '/assets/memory-scene-previews/clone-graph-everyday-v5-rug-2026-10-29.png'
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(V+E)
    space: O(V)
  setting: arched-bridge-catacombs
  setting_line: >
    A small riverside neighborhood has a hand-built map of four houses on one
    bank. Across a canal, empty clay lots wait for a wholly separate copied
    neighborhood; a brass cabinet between banks pairs each original house with
    its new house. Footbridges show the same routes on each bank but never
    cross between originals and copies.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Badger studies the original four-house loop and places fresh clay
      on the opposite bank. The first copied house is a genuinely new object
      rather than a rope pointing back to its original.
    midground: >
      A taller Badger has filed an original-to-new-house pair before following
      its streets. Other filed pairs show that each encountered house gets one
      copy; the return street around the loop reaches a house whose new twin
      is already known.
    background: >
      Full-size Badger touches the filled cabinet as the returning street
      comes back to the first original house. The copied bank has the same
      four-house loop, built from distinct clay; the canal contains no joining
      street. The city-map action conveys graph cloning without a written
      count plaque. A separate empty-source dock opens a tiny Destiny hatch
      for the nil-input return without joining either graph.
  implementation_sequence:
    performer: badger
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          if src == nil { return nil };
          memo := make(map[*GraphNode]*GraphNode);
          return btCloneGraph(src,memo)
        visible_proof: >
          Four original houses form one loop while the opposite bank has
          separate empty lots.
        handoff: >
          Keep a map keyed by original node identity, including
          the null-source case.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          if c,ok := memo[n]; ok { return c };
          copy := &GraphNode{Label:n.Label};
          memo[n] = copy
        visible_proof: >
          Every original encountered has exactly one fresh clay twin filed
          before its outgoing streets are copied.
        handoff: >
          Register each newly allocated copy before recursing
          into its neighbor list.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          for _,nb := range n.Neighbors {
          copy.Neighbors = append(copy.Neighbors,
          btCloneGraph(nb,memo)) }; return copy
        visible_proof: >
          The second bank repeats the original loop with distinct houses and
          no street spanning the canal.
        handoff: >
          Reconstruct neighbor pointers using recursive results,
          then return the copied source graph.
  causal_inference:
    visual_paradox: >
      A walk around the original neighborhood comes back to its first house,
      yet the copied neighborhood gains no duplicate fifth house and shares no
      building with the original.
    constraint_question: >
      Why must Badger file a new twin before walking the original
      node's ropes, and why does a return visit reuse that twin?
    invariant_rule: >
      Every original node maps to exactly one separately allocated
      copy before any neighbor recursion begins. A cycle's return
      finds the existing mapping, so recursion terminates and
      the copied adjacency preserves the original structure.
    code_mapping: >
      if c,ok := memo[n]; ok { return c };
      copy := &GraphNode{Label:n.Label}; memo[n] = copy;
      copy.Neighbors = append(copy.Neighbors,
      btCloneGraph(nb,memo))
    counterfactual:
      scenario: What if Badger filed node 0's copy only after cloning node 1?
      consequence: >
        On the cycle edge 0–1, clone(1) would revisit clone(0)
        before node 0 entered memo, creating another copy and
        recursing indefinitely around the cycle.
  anchor:
    technique: depth-first graph clone with an original-to-copy identity map
    performer: badger
    action: >
      touch the filed original-to-copy pair that closes the returning loop
    apparatus: >
      two separate four-house neighborhood maps, canal, original-to-copy
      cabinet
    expression: focused relief that the returning rope finds an existing twin
  witness: null
  data:
    representation: >
      an original neighborhood route map and separate clay copy with paired
      houses; numeric labels remain in the trace
    input_sample: 'adj=[[1,3],[0,2],[1,3],[2,0]], src=0'
    solution_target: 'four new nodes 0′..3′ with the same cycle and no shared objects'
  visible_motion: >
    full-size Badger touches only the existing memo-cabinet pair; both
    neighborhood loops and earlier echoes stay still
  sensory_tells:
    - >
        A brass cabinet latch holds a short frozen vibration line from its last
        click.
    - >
        Wet clay thumbprints on the copied houses contrast with the weathered
        original houses.
  event_effects:
    - event: a new copy is created for original node 0
      evidence: the original four-cycle returns to node 0 through node 3
      effect: storing 0→0′ first lets the return visit reuse 0′
    - event: the fourth original-to-copy mapping is filed
      evidence: the example has exactly four reachable original nodes
      effect: the completed separate twin cycle has four nodes and no cross-graph edge
  trap: 'Destiny opens the separate empty-source dock for the top-level src==nil branch; return nil before creating any copied node.'
```

The memo arrows are filing relationships, not graph edges. The
teal canal keeps the original and cloned object networks separate.
