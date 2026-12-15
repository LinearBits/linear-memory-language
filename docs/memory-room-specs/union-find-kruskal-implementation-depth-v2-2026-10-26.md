# Union-Find · Kruskal MST — Bruno takes the cheapest safe rope

The published six-node example has eight weighted candidates. Three
graduated echoes of canonical Bruno Uno sort the ropes, compare
component roots, then inspect the five-edge tree of total weight 13.
Two weight-four ropes would close cycles; weight six is never reached.

```yaml
room:
  problem: union-find
  id: union-find-kruskal-implementation-depth-v2
  source_room_id: union-find
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/union-find-kruskal-bruno-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(E log E)
    space: O(V)
  setting: attic-case-room
  setting_line: >
    A community garden needs the least costly set of rope bridges
    connecting all its plots. In the Graph Wing courtyard, six
    garden islands face a rack of length-graded ropes; two linked
    plot rings show which islands are already connected.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  texture_details:
    - faint rope fibers at the candidate rack
    - tiny grain lines on the garden rail
    - small sunflower petals beside island one
    - worn metal rim on the watering can
    - stray moss flecks between the plot stones
  depth_layout:
    foreground: >
      The smallest Bruno echo lines up the candidate garden
      ropes from shortest to longest. Equal-length ropes keep
      their original order, and no bridge has yet been tied.
    midground: >
      A taller Bruno echo stands beside two separate plot rings
      before tying one candidate bridge. One ring holds a lone
      island, the other several already linked gardens; the
      bridge crosses between rings and therefore cannot close a loop.
      One last garden remains outside the connected area.
    background: >
      Full-size Bruno braces the final safe bridge on the complete
      garden network. Every plot is reachable with no loop.
      Two tempting shorter ropes remain untied because their ends
      already share a ring; an even longer rope remains unused.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          sort.SliceStable(edges,func(i,j int) bool {
          return edges[i][2] < edges[j][2] });
          dsu := newDSU(n); mst = [][3]int{}
        visible_proof: >
          The ticket rack is ordered 1,2,2,3,4,4,5,6, and the two
          weight-two tickets stay in their original input order.
        handoff: >
          Offer each cheapest remaining edge to the disjoint-set
          gate and keep an initially empty, non-nil MST list.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          ra,rb := d.find(a),d.find(b);
          if ra == rb { return false };
          if d.rank[ra] < d.rank[rb] { ra,rb = rb,ra };
          d.parent[rb] = ra; if d.rank[ra] == d.rank[rb] { d.rank[ra]++ }; return true
        visible_proof: >
          Before edge 0–2:3, root 0 and the root of {1,2,3,4}
          are separate. Joining them adds no cycle; an edge whose
          endpoints already share a root would be crossed out.
        handoff: >
          Compare roots, attach one root below the other, and reject
          every edge whose endpoints already share a component.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          for _,e := range edges { if len(mst) == n-1 { break };
          if dsu.union(e[0],e[1]) { mst = append(mst,e);
          total += e[2] } }; return mst,total
        visible_proof: >
          The five accepted weights sum 1+2+2+3+5=13. Both
          weight-four candidates are cycle rejects, and the
          weight-six ticket stays unused after five edges.
        handoff: >
          Stop once n−1 safe edges connect the six nodes and return
          the accepted edges in order with total weight 13.
  causal_inference:
    visual_paradox: >
      Two short garden ropes stay untied because each would loop
      back to a connected plot, while a longer safe rope finally
      reaches the last isolated island.
    constraint_question: >
      Why does Bruno reject weight four twice but accept weight five
      without sacrificing the cheapest connected tree?
    invariant_rule: >
      Accepted edges form a forest whose components equal the DSU
      sets. In nondecreasing weight order, an edge crosses between
      different roots exactly when it can extend the forest safely.
    code_mapping: >
      if ra == rb { return false };
      if dsu.union(e[0],e[1]) {
      mst = append(mst,e); total += e[2] }
    counterfactual:
      scenario: What if Bruno appended the weight-four 0–1 rope without checking roots?
      consequence: >
        Nodes 0 and 1 already share a root. The extra loop would be
        the fifth accepted edge, causing an early stop at total 12
        while node 5 remained disconnected.
  anchor:
    technique: Kruskal minimum spanning tree with union-find by rank
    performer: bruno
    action: brace the final safe rope to the last unconnected garden plot
    apparatus: six garden islands, length-graded ropes, component rings
    expression: steady confidence that a heavier safe rope beats a cheaper loop
  witness: null
  data:
    representation: six garden islands and eight candidate rope bridges of measured length
    input_sample: 'n=6, edges=[[0,1,4],[0,2,3],[1,2,1],[1,3,2],[2,3,4],[3,4,2],[4,5,6],[2,5,5]]'
    solution_target: 'MST=[[1,2,1],[1,3,2],[3,4,2],[0,2,3],[2,5,5]], total=13'
  visible_motion: full-size Bruno braces only the final 2–5 rope to the last island
  sensory_tells:
    - two rejected rope tickets fall into the felt-lined cycle tray
    - the final bridge knot pulls taut with a visible strand vibration
  event_effects:
    - event: 0–1:4 and 2–3:4 are offered after four safe edges
      evidence: both endpoints of each edge already share a DSU root
      effect: both tickets gain a red cycle cross and the forest stays loop-free
    - event: 2–5:5 connects the remaining node 5
      evidence: node 5 has a different root and its edge weight is five
      effect: the tree reaches five edges and total weight thirteen
  trap: null
```

The middle rings depict the earlier root check before edge 0–2:3;
the distant board depicts the complete tree. The three Bruno figures
are sequential echoes of one established character.
