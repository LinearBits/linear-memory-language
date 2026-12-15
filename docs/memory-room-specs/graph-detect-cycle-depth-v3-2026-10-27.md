# Detect Cycle — a physical invariant

Detect Cycle uses badger as the scene owner. a doorway into a gray station is a cycle alarm but a doorway into a black station is silent.

```yaml
room:
  problem: "imp-23-detect-cycle"
  id: "graph-detect-cycle-depth-v3-2026-10-27"
  source_room_id: "imp-23-detect-cycle"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/graph-detect-cycle-depth-v6-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(V + E)"
    space: "O(V)"
    friction_model: "Badger walks each directed door at most once while the gray thread marks only the current descent; a back edge rings immediately."
  setting: "catacomb-maze-gray-thread-cycle"
  setting_line: "a directed catacomb maze with gray active thread, black finished stations, one-way doors, and a cycle bell"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "frayed gray yarn fibers"
    - "chips on one-way stone doors"
    - "tiny brass bell screws"
    - "pickaxe scrapes on the floor"
    - "dust on black finished-room markers"
    - "two dark border stripes on the foreground difficulty rug"
  learner_inference:
    problem_name_question: "Why does a return to a gray station ring the alarm while a black station does not?"
    domain_question: "What DFS state distinguishes a directed back edge from a finished cross edge?"
    physical_evidence: "Gray active tabs on 0,1,2; arrows 0→1,1→2,2→0; a separate unnumbered black finished-state alcove; a loop bell and two-stripe rug."
    reveal: "Detect Cycle — DFS Cycle Detection"
  depth_layout:
    foreground: "The small Badger keeps station 0 on the gray active path."
    midground: "The middle Badger holds the gray yarn through 1 and 2 toward the back edge 2→0."
    background: "The full-size Badger rings the cycle bell; a separate unnumbered black side alcove contrasts a finished, quiet state."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "color:=make([]uint8,len(adj)); var dfs func(int)bool"
        visible_proof: "Station 0 carries a gray active tab before the thread follows 0→1→2."
        handoff: "Check every node as a possible DFS start so disconnected components are included."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "dfs=func(u int)bool { color[u]=1; for _,v:=range adj[u] { if color[v]==1 { return true }; if color[v]==0&&dfs(v) { return true } }; color[u]=2; return false }"
        visible_proof: "The 2→0 thread returns to a gray active tab, while the separate black finished-state alcove stays silent."
        handoff: "An edge into a black completed node is not a directed back edge; undirected DFS ignores its parent edge."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for u:=range adj { if color[u]==0&&dfs(u) { return true } }; return false"
        visible_proof: "The full-size Badger rings the bell for the gray 2→0 back edge; the unnumbered black comparison alcove remains quiet."
        handoff: "The directed sample 0→1→2→0 returns true; the acyclic example returns false."
  causal_inference:
    visual_paradox: "a doorway into a gray station is a cycle alarm but a doorway into a black station is silent"
    constraint_question: "Which visited node is on the current directed recursion path?"
    invariant_rule: "Color 1 means active on the DFS stack and a 1→1 edge proves a directed cycle; color 2 means finished and cannot close the current path."
    code_mapping: "if color[v]==1 { return true }; if color[v]==0&&dfs(v) { return true }; color[u]=2"
    counterfactual:
      scenario: "What if Badger treated every visited neighbor as a directed cycle?"
      consequence: "An edge to a black completed station could produce a false alarm."
  anchor:
    technique: "directed DFS three-color recursion stack; undirected parent exception"
    performer: "badger"
    action: "The full-size Badger rings one cycle bell as the static 2→0 yarn edge closes on a gray active station."
    apparatus: "a directed catacomb maze with gray active thread, black finished stations, one-way doors, and a cycle bell"
    expression: "a yarn thread returning to a gray active station rings the bell while a link to black finished station does not"
  witness: null
  data:
    representation: "Catacomb stations are graph nodes, one-way doors are directed edges, and gray yarn traces the active recursion stack."
    input_sample: "adj=[[1],[2],[0,3],[4],[]]"
    solution_target: "true; acyclic adj=[[1,2],[3],[3],[4],[]] returns false"
  visible_motion: "Only the full-size Badger's bell hand moves; the gray yarn path, earlier echoes, and black comparison alcove remain still."
  sensory_tells:
    - "The loop bell trembles after its first strike."
    - "Stone dust hangs over the doorway where the thread doubled back."
  event_effects:
    - event: "An active DFS room has an outgoing edge to another active gray room."
      evidence: "Badger sees the yarn loop close before either room finishes."
      effect: "Return true for a directed cycle."
  trap: "Destiny tempts Badger past an edge to a gray active station; that back edge closes the recursion-stack cycle and returns true."
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.

