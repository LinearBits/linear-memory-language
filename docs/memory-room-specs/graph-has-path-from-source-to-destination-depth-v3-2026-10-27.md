# Has Path from Source to Destination — a physical invariant

Gigabyte spreads a BFS search across connected canal docks and rings the target hut's bell immediately upon arrival. A separate island illustrates the false case after exhaustion.

```yaml
room:
  problem: "imp-0-05-has-path-from-source-to-destination"
  id: "graph-has-path-from-source-to-destination-depth-v3-2026-10-27"
  source_room_id: "imp-0-05-has-path-from-source-to-destination"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/graph-has-path-from-source-to-destination-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(V + E)"
    space: "O(V)"
    friction_model: "Each reachable dock enters the basket once, and the search stops as soon as the target is dequeued."
  setting: "overgrown-botanical-courtyard-canal-rescue-map"
  setting_line: "a botanical canal-lock rescue map with a FIFO basket, reachable docks, and a separated island"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "moss on the canal stone blocks"
    - "splintered ends of the broken bridge"
    - "tiny brass bell screw heads"
    - "woven fibers in the rescue basket"
    - "water droplets on the dock rails"
  learner_inference:
    problem_name_question: "Why does one hut ring while the other remains beyond an uncrossable gap?"
    domain_question: "What graph search decides existence of a path without reconstructing it?"
    physical_evidence: "Marked source dock, FIFO rescue cards, connected footbridges, target bell, and disconnected island."
    reveal: "Has Path from Source to Destination — BFS Reachability"
  depth_layout:
    foreground: "The first small Gigabyte echo marks the source and seeds the queue."
    midground: "The middle echo marks each neighboring dock when it enters the queue."
    background: "The final full-size echo rings the destination bell or finds the queue empty beside the island gap."
  implementation_sequence:
    performer: "gigabyte"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "if src==dst { return true }; seen:=make([]bool,len(adj)); seen[src]=true; q:=[]int{src}"
        visible_proof: "The source dock is already marked before crossing a bridge."
        handoff: "A destination equal to the source succeeds immediately."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for _,v:=range adj[u] { if !seen[v] { seen[v]=true; q=append(q,v) } }"
        visible_proof: "The reachability wave advances through new docks without going around a cycle twice."
        handoff: "Stamp on enqueue so no neighbor enters the queue twice."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for len(q)>0 { u:=q[0]; q=q[1:]; if u==dst { return true }; for _,v:=range adj[u] { if !seen[v] { seen[v]=true; q=append(q,v) } } }; return false"
        visible_proof: "Gigabyte rings the connected hut's bell while the second hut remains beyond a broken span."
        handoff: "The connected six-node sample returns true; two disconnected triangles from 0 to 5 return false."
  causal_inference:
    visual_paradox: "one target bell rings instantly while an equally visible hut across a gap remains silent"
    constraint_question: "How can Gigabyte decide only whether any path exists?"
    invariant_rule: "The visited set contains exactly the docks discovered from src; dst found in the BFS queue proves a path, and an empty queue without dst proves none exists."
    code_mapping: "if u==dst { return true }; for _,v:=range adj[u] { if !seen[v] { seen[v]=true; q=append(q,v) } }; return false"
    counterfactual:
      scenario: "What if Gigabyte treated the distant visible hut as reachable without a bridge chain?"
      consequence: "The disconnected example would incorrectly return true."
  anchor:
    technique: "BFS reachability with early success"
    performer: "gigabyte"
    action: "Gigabyte rings the destination hut's brass bell upon dequeuing it."
    apparatus: "source dock, FIFO rescue basket, physical footbridges, target bell, and island gap"
    expression: "Relief appears at the connected bell while the separate island stays silent."
  witness: null
  data:
    representation: "Docks are graph nodes and footbridges are adjacency-list edges."
    input_sample: "adj=[[1,2],[0,3],[0,4],[1],[2,5],[4]]; src=0; dst=5"
    solution_target: "true; disconnected triangles with src=0,dst=5 return false"
  visible_motion: "Only Gigabyte's final bell hand moves; the queue and disconnected island are still."
  sensory_tells:
    - "The brass bell hangs with a slight after-ring vibration."
    - "A cool mist wisp rises across the uncrossable canal gap."
  event_effects:
    - event: "The dequeued dock is the destination."
      evidence: "The arrival bell is rung before exploring further neighbors."
      effect: "Return true immediately."
  trap: "Destiny beckons Gigabyte past the target bell; once the dequeued station equals dst, return true immediately. If the queue empties first, return false."
```

The generated 1536×1024 plate is a local test candidate. Exact inputs and outputs are supplied by the interactive stages while the physical props keep the invariant legible at card size.

