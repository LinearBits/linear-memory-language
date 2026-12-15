# Graph Traversal — a physical invariant

Gigabyte's queue and Badger's deep yarn thread trace the same garden bridge network in different visit orders. Both follow each station's neighbor list and guard against repeats.

```yaml
room:
  problem: "imp-0-04-graph-traversal"
  id: "graph-traversal-depth-v3-2026-10-27"
  source_room_id: "imp-0-04-graph-traversal"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/graph-traversal-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(V + E) for each traversal"
    space: "O(V)"
    friction_model: "The queue and recursive thread each pass every reachable station once and inspect each bridge from its incident endpoint."
  setting: "overgrown-botanical-courtyard-dual-traversal-garden"
  setting_line: "a botanical garden bridge network with a FIFO visit tray and Badger's separate deep yarn path"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "needle-felt fibers in Badger's fur"
    - "moss in the garden stone joints"
    - "frayed yellow and blue visit ribbons"
    - "tiny brass tray hinges"
    - "flower-petal dust on the bridge pegs"
  learner_inference:
    problem_name_question: "Why does the same garden yield two different visit ribbons without repeating any station?"
    domain_question: "What graph methods visit peers first or dive a branch first?"
    physical_evidence: "Gigabyte's FIFO tray, Badger's deep thread, two distinct colored visit ribbons, and shared visited stamps."
    reveal: "Graph Traversal — BFS and DFS"
  depth_layout:
    foreground: "The first small Gigabyte echo marks node 0 as a source and lifts the first FIFO token."
    midground: "The middle Gigabyte echo follows the FIFO peer layer while Badger's separate blue DFS thread remains still at the right."
    background: "The final full-size Gigabyte holds the completed breadth-first ribbon beside Badger's contrasting deep thread."
  implementation_sequence:
    performer: "gigabyte"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "seen:=make([]bool,len(adj)); if len(adj)==0 { return nil }; seen[0]=true"
        visible_proof: "The source station carries a visited stamp before a cycle can return to it."
        handoff: "Use a fresh visited set for each traversal."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "seen=make([]bool,len(adj)); seen[0]=true; q:=[]int{0}; for len(q)>0 { u:=q[0]; q=q[1:]; order=append(order,u); for _,v:=range adj[u] { if !seen[v] { seen[v]=true; q=append(q,v) } } }"
        visible_proof: "The middle Gigabyte echo follows the yellow FIFO ribbon through a peer layer."
        handoff: "The six-node example has BFS order [0,1,2,3,4,5]."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "seen=make([]bool,len(adj)); order=nil; seen[0]=true; q:=[]int{0}; for len(q)>0 { u:=q[0]; q=q[1:]; order=append(order,u); for _,v:=range adj[u] { if !seen[v] { seen[v]=true; q=append(q,v) } } }; return order"
        visible_proof: "The final Gigabyte displays the yellow BFS ribbon while Badger holds the separate blue deep branch."
        handoff: "Badger's independent DFS visited set produces [0,1,3,5,4,2] on the same adjacency lists."
  causal_inference:
    visual_paradox: "the same bridge network produces two different complete visit ribbons with no duplicate station"
    constraint_question: "Which next station does a queue choose that a recursive thread does not?"
    invariant_rule: "Each method uses its own visited set and marks a node once in listed-neighbor order; DFS follows one recursive branch before siblings, while BFS queues all current-frontier neighbors before deeper nodes."
    code_mapping: "if !seen[v] { seen[v]=true; q=append(q,v) }"
    counterfactual:
      scenario: "What if Gigabyte delayed marking until a queued station was removed?"
      consequence: "An undirected cycle could enqueue the same station multiple times and corrupt the visit order."
  anchor:
    technique: "visited-guarded BFS queue and recursive DFS"
    performer: "gigabyte"
    action: "The small Gigabyte lifts one FIFO station token while Badger's separate thread records the contrasting deep route."
    apparatus: "one six-node garden bridge network, FIFO tray, deep yarn thread, and two visit ribbons"
    expression: "Badger watches the different order as Gigabyte lifts a peer-layer token."
  witness:
    performer: "badger"
    reaction: "Badger holds his deep yarn thread taut beside Gigabyte's breadth-first ribbon."
    target_of_gaze: "the two visit ribbons diverging on the same bridge network"
    code_mapping: "seen=make([]bool,len(adj)); var dfs func(int); dfs=func(u int){ seen[u]=true; order=append(order,u); for _,v:=range adj[u] { if !seen[v] { dfs(v) } } }; dfs(0)"
  data:
    representation: "Garden stations are nodes; colored ribbons record visit order on the same adjacency lists."
    input_sample: "adj=[[1,2],[0,3,4],[0,4],[1,5],[1,2,5],[3,4]]; start=0"
    solution_target: "BFS [0,1,2,3,4,5]; DFS [0,1,3,5,4,2]"
  visible_motion: "Only the small Gigabyte lifts one queue token in the frozen instant; the larger echoes, Badger, and both yarn routes remain still."
  sensory_tells:
    - "The queue tray retains a faint wooden rattle from the last token."
    - "A pinch of garden dust hangs where Badger's thread brushed a bridge peg."
  event_effects:
    - event: "Gigabyte sees an unseen neighbor in list order."
      evidence: "It is stamped and added to the queue tail before the next station is removed."
      effect: "BFS records peer-layer order without duplicates."
  trap: "Destiny invites a walk across an empty graph; len(adj)==0 has no start station, so return nil before BFS or DFS."
```

The generated 1536×1024 plate is a local test candidate. Exact inputs and outputs are supplied by the interactive stages while the physical props keep the invariant legible at card size.

