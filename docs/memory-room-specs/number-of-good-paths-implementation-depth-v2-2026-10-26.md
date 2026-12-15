# Number of Good Paths — Bruno opens equal-value gates

The published five-node tree has one non-singleton good path. Three
graduated echoes of canonical Bruno Uno process values 1, 2 and 3 in order.
The value-1 endpoints stay apart because their connecting route crosses
a value-3 node; the two value-3 endpoints finally share a component.

```yaml
room:
  problem: imp-18-number-of-good-paths
  id: number-of-good-paths-implementation-depth-v2
  source_room_id: imp-18-number-of-good-paths
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/number-of-good-paths-bruno-v6-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n log n)
    space: O(n)
  setting: atrium-conservatory
  setting_line: >
    In an overgrown botanical courtyard, five hillside cottages are joined
    by narrow stone footpaths. Their different real elevations govern a set
    of latch gates, while a small abacus counts completed walks.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  texture_details:
    - chipped edges on the cottage roof tiles
    - tiny flower petals beside the footpath
    - worn brass on the gate latches
    - shallow grooves in the stone steps
    - small scratches on the abacus frame
  depth_layout:
    foreground: >
      Small Bruno inspects the low cottages first. Two cottages sit at the same
      low elevation, but the only connecting footpath climbs past a higher
      closed gate, so they cannot yet share a valid walk. Each cottage still
      counts as a path to itself.
    midground: >
      Taller Bruno opens the next height band. One middle cottage connects to
      its already admitted lower neighbor, but the two low cottages remain
      disconnected because the higher intervening cottage is still closed.
    background: >
      Full-size Bruno joins the two high cottages through the lower valley
      cottage after their height band opens. They share one valid walk with
      equal-height endpoints and no higher interior. The abacus gains one
      bead beyond the five one-cottage walks.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          ids := make([]int,n); for i := range ids { ids[i] = i };
          sort.Sort(idsByVal{vals:vals,ids:ids}); res := n
        visible_proof: >
          The physical gate rack visibly reads 1,1,2,3,3 from left to right;
          each cottage counts as its own walk while the low pair is separated
          by a locked higher ridge.
        handoff: >
          Process all nodes of the same value together before moving
          to a larger gate.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          for k := i; k < j; k++ { u := ids[k];
          for _, v := range adj[u] { if vals[v] <= vals[u] {
          goodPathsUnion(parent,vals,u,v) } } }
        visible_proof: >
          The middle-height gate joins a valley cottage to its lower
          neighbor, but the tall ridge remains closed.
        handoff: >
          Union only neighbors whose value does not exceed the
          current group's value.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          cnt := map[int]int{};
          for k := i; k < j; k++ {
          cnt[goodPathsFind(parent,ids[k])]++ };
          for _, c := range cnt { res += c*(c-1)/2 }
        visible_proof: >
          The high pair now shares one admitted valley route and adds one
          bead to the walk abacus.
        handoff: >
          Count equal-value endpoints per component after unioning
          the current value group.
  causal_inference:
    visual_paradox: >
      Two low cottages on the same path network cannot count as a good walk
      because a tall locked ridge separates them, while two distant high
      cottages can connect through a low valley.
    constraint_question: >
      Why does opening tree edges in ascending value order reject
      nodes 0 and 3 but admit nodes 1 and 4?
    invariant_rule: >
      At value v, each union-find component contains exactly the nodes
      connected by paths whose node values are at most v. Only nodes
      with endpoint value v in the same component create new good pairs.
    code_mapping: >
      if vals[v] <= vals[u] { goodPathsUnion(parent,vals,u,v) };
      cnt[goodPathsFind(parent,ids[k])]++;
      res += c*(c-1)/2
    counterfactual:
      scenario: What if Bruno joined value-1 nodes through the closed value-3 node 1?
      consequence: >
        The path 0→1→2→3 would be counted even though its interior
        value 3 exceeds both endpoint values 1, producing a false pair.
  anchor:
    technique: ascending-value disjoint-set union and per-component pair counting
    performer: bruno
    action: >
      link the equal-height high cottages through their now-admitted lower
      valley path
    apparatus: >
      five cottage elevations, gated footpaths, union rings, one walk-count
      abacus
    expression: focused satisfaction as the only valid non-singleton pair links
  witness: null
  data:
    representation: >
      hill cottages at physical elevations with footpath gates; exact node
      values and edges stay in data
    input_sample: 'vals=[1,3,2,1,3], edges=[[0,1],[1,2],[2,3],[2,4]]'
    solution_target: '5 singleton paths + pair (1,4) = 6 good paths'
  visible_motion: full-size Bruno links only the value-3 node pendants 1 and 4
  sensory_tells:
    - the high gate latch vibrates where Bruno links the matching cottages
    - a settled abacus bead rests against the count rail after the new walk is admitted
  event_effects:
    - event: value-3 nodes 1 and 4 join through node 2
      evidence: the exact tree has edges 1–2 and 2–4, and values 3,2,3
      effect: one new non-singleton good path raises the total from 5 to 6
  trap: null
```

The value-1 nodes are deliberately shown in separate gate-1 rings.
Their route passes through a value-3 node and becomes available only
after the algorithm has moved beyond their endpoint value.
