# Is Graph Bipartite — a physical invariant

Is Graph Bipartite uses Gigabyte as the scene owner. every bridge in the four-seat loop joins opposite sash colors, while a three-seat triangle forces a same-color bridge.

```yaml
room:
  problem: "imp-7-is-graph-bipartite"
  id: "imp-is-graph-bipartite-depth-v3-2026-10-27"
  source_room_id: "imp-7-is-graph-bipartite"
  grammar: "v3.1"
  asset_version: "v4"
  draft_preview_asset: /assets/memory-scene-previews/is-bipartite-diorama-v1.png
  reviewed_preview_asset: "/assets/memory-scene-previews/imp-is-graph-bipartite-depth-v4-2026-10-28.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(V+E)"
    space: "O(V)"
    friction_model: "BFS paints each uncolored neighbor opposite its current node; an edge joining equal colors proves failure, and every component must be seeded."
  setting: "arched-bridge-catacomb-two-color-seating"
  setting_line: "a misty arched bridge catacomb with four connected village seats, red and blue sashes, a BFS queue, and a triangle conflict alcove"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "teal bridge mist droplets"
    - "frayed red sash edges"
    - "blue dye flecks on felt"
    - "brass queue-rail screws"
    - "wet stone arch pores"
  learner_inference:
    problem_name_question: "How can Gigabyte prove two groups are possible or detect a contradiction?"
    domain_question: "How can Gigabyte prove two groups are possible or detect a contradiction?"
    physical_evidence: "a misty arched bridge catacomb with four connected village seats, red and blue sashes, a BFS queue, and a triangle conflict alcove"
    reveal: "Is Graph Bipartite — Graph BFS"
  depth_layout:
    foreground: "Gigabyte gives one source seat a red sash and opens a BFS queue."
    midground: "He colors each neighbor opposite its current seat and checks every bridge."
    background: "The even four-seat loop alternates red and blue with no conflict."
  implementation_sequence:
    performer: "gigabyte"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "color:=make([]int,len(adj)); for i:=range color { color[i]=-1 }"
        visible_proof: "Gigabyte marks the first seat red while others wait uncolored."
        handoff: "The sample four-cycle can start at node zero with red."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for s:=range adj { if color[s]!=-1 { continue }; color[s]=0; q:=[]int{s}; for len(q)>0 { u:=q[0]; q=q[1:]; for _,v:=range adj[u] { if color[v]==-1 { color[v]=1-color[u]; q=append(q,v) } else if color[v]==color[u] { return false } } } }"
        visible_proof: "Gigabyte gives each queued neighbor the opposite sash."
        handoff: "The four-cycle alternates colors around every edge."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return true"
        visible_proof: "Four seats alternate red and blue; the side triangle conflict remains separate."
        handoff: "The sample four-cycle returns true; a three-node triangle returns false."
  causal_inference:
    visual_paradox: "every bridge in the four-seat loop joins opposite sash colors, while a three-seat triangle forces a same-color bridge"
    constraint_question: "How can Gigabyte prove two groups are possible or detect a contradiction?"
    invariant_rule: "BFS paints each uncolored neighbor opposite its current node; an edge joining equal colors proves failure, and every component must be seeded."
    code_mapping: "if color[v]==-1 { color[v]=1-color[u] } else if color[v]==color[u] { return false }"
    counterfactual:
      scenario: "What if Gigabyte colored only the first connected component?"
      consequence: "A contradictory triangle in another component could be missed."
  anchor:
    technique: "BFS two-coloring over every component"
    performer: "gigabyte"
    action: "Gigabyte places the opposite color sash on an uncolored neighbor."
    apparatus: "a misty arched bridge catacomb with four connected village seats, red and blue sashes, a BFS queue, and a triangle conflict alcove"
    expression: "every bridge in the four-seat loop joins opposite sash colors, while a three-seat triangle forces a same-color bridge"
  witness: null
  data:
    representation: "a misty arched bridge catacomb with four connected village seats, red and blue sashes, a BFS queue, and a triangle conflict alcove"
    input_sample: "adj=[[1,3],[0,2],[1,3],[0,2]]"
    solution_target: "true"
  visible_motion: "Only the middle Gigabyte echo performs the active step: Gigabyte places the opposite color sash on an uncolored neighbor. The earlier and final echoes remain frozen."
  sensory_tells:
    - "A new sash snaps softly around a neighboring seat."
    - "A same-color side bridge rings a tiny warning bell."
  event_effects:
    - event: "Accept or reject every bridge"
      evidence: "Four seats alternate red and blue; the side triangle conflict remains separate."
      effect: "All edges joining opposite colors means the graph is bipartite."
  trap: "Destiny tries to hide the same-color edge in the odd triangle; that edge makes two-coloring impossible, so return false immediately."
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
