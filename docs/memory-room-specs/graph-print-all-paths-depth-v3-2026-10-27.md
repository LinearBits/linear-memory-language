# Print All Paths from Source to Destination — a physical invariant

Print All Paths from Source to Destination uses badger as the scene owner. a station is forbidden twice in one active route yet becomes available again after Badger rewinds.

```yaml
room:
  problem: "imp-0-06-print-all-paths-from-source-to-destination"
  id: "graph-print-all-paths-depth-v3-2026-10-27"
  source_room_id: "imp-0-06-print-all-paths-from-source-to-destination"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/graph-print-all-paths-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Hard"
  complexity:
    time: "O(P·V + E) for P output paths"
    space: "O(V) search stack plus O(P·V) output"
    friction_model: "Every completed yarn route must be physically copied; the thread is rewound between branches instead of forbidding a station across all answers."
  setting: "catacomb-maze-directed-all-paths"
  setting_line: "a family catacomb maze with one-way doors, an on-path yarn thread, and three finished route trays"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "frayed colored yarn fibers"
    - "chipped catacomb stone"
    - "tiny brass door hinges"
    - "pickaxe scuffs on the floor"
    - "dust in finished-route trays"
    - "three colored border stripes on the foreground difficulty rug"
  learner_inference:
    problem_name_question: "Why can Badger save one route and then reuse an earlier station on a different route?"
    domain_question: "What DFS rule lists every simple source-to-destination path?"
    physical_evidence: "Directed one-way doors, an active no-repeat thread, a rewind point, three finished route trays, and a three-stripe rug."
    reveal: "Print All Paths from Source to Destination — DFS and Backtracking"
  depth_layout:
    foreground: "Badger anchors a yarn route at the source and marks it active."
    midground: "He dives through unseen outgoing doors along one branch."
    background: "Three saved destination routes wait in separate trays while the middle Badger rewinds one branch."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "seen:=make([]bool,len(adj)); path:=[]int{}; ans:=[][]int{}; var dfs func(int)"
        visible_proof: "Badger anchors a thread at the source before entering the directed maze."
        handoff: "If src equals dest, the only result is [[src]]."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "dfs=func(u int){ seen[u]=true; path=append(path,u); if u==dest { ans=append(ans,append([]int(nil),path...)) } else { for _,v:=range adj[u] { if !seen[v] { dfs(v) } } };"
        visible_proof: "Badger follows one directed branch while another waits for backtracking."
        handoff: "A path may reuse a station across different answers, but never twice inside one answer."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "path=path[:len(path)-1]; seen[u]=false }; dfs(src); return ans"
        visible_proof: "Three distinct complete yarn routes sit in separate trays; the middle Badger rewinds one branch while the final echo is still."
        handoff: "For adj [[1,2],[3],[3,4],[5],[5],[]], src 0, dest 5, return three paths: [0,1,3,5], [0,2,3,5], [0,2,4,5]."
  causal_inference:
    visual_paradox: "a station is forbidden twice in one active route yet becomes available again after Badger rewinds"
    constraint_question: "How can every simple directed path be explored without discarding valid later branches?"
    invariant_rule: "seen contains exactly nodes on the current DFS recursion path; reaching dest copies that path, and backtracking removes the node from both path and seen."
    code_mapping: "seen[u]=true; path=append(path,u); if u==dest { ans=append(ans,append([]int(nil),path...)) }; path=path[:len(path)-1]; seen[u]=false"
    counterfactual:
      scenario: "What if Badger left a station marked after rewinding from one branch?"
      consequence: "A different valid route through that station would be skipped."
  anchor:
    technique: "DFS path enumeration with on-path visited guard and backtracking"
    performer: "badger"
    action: "Badger rewinds one yarn branch after saving a destination route."
    apparatus: "a family catacomb maze with one-way doors, an on-path yarn thread, and three finished route trays"
    expression: "one source-to-destination route is saved while the same thread rewinds to discover another without revisiting a station inside either route"
  witness: null
  data:
    representation: "Fixed maze stations are nodes, one-way doors are directed edges, and yarn is the current simple path."
    input_sample: "adj=[[1,2],[3],[3,4],[5],[5],[]]; src=0; dest=5"
    solution_target: "[[0,1,3,5],[0,2,3,5],[0,2,4,5]] in any order"
  visible_motion: "Only the middle Badger's yarn hand rewinds one blue branch; the other echoes and saved routes are still."
  sensory_tells:
    - "The rewinding yarn leaves a faint vibration in a brass doorway peg."
    - "Stone dust hangs where Badger turned from the finished route."
  event_effects:
    - event: "Badger reaches the destination without repeating a station."
      evidence: "A copy of the active path enters a finished tray."
      effect: "The current node is popped and unmarked for the next branch."
  trap: "Destiny tries to leave station 3 marked after the active thread rewinds; that would suppress a valid later route through 3, so Badger unmarks it on return."
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.

