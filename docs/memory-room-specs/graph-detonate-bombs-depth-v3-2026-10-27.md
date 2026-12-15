# Detonate the Maximum Bombs — a physical invariant

Detonate the Maximum Bombs uses badger as the scene owner. a popper outside the starter's own reach hoop still activates through a second popper's hoop.

```yaml
room:
  problem: "imp-16-detonate-the-maximum-bombs"
  id: "graph-detonate-bombs-depth-v3-2026-10-27"
  source_room_id: "imp-16-detonate-the-maximum-bombs"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/graph-detonate-bombs-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n² + n·(n+e))"
    space: "O(n²)"
    friction_model: "Every pair of safe party poppers is checked for center-inside-hoop reach; each candidate starter then walks its one-way trigger chain once."
  setting: "botanical-courtyard-festival-popper-table"
  setting_line: "a festival tabletop with circular reach hoops, directed trigger cords, four linked party poppers, and one isolated popper"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "frayed festival trigger cords"
    - "tiny brass hoop rivets"
    - "matte clay popper surfaces"
    - "rough paper confetti edges"
    - "wood scratches on the festival table"
  learner_inference:
    problem_name_question: "Why can one starter reach four poppers while the far fifth stays untouched?"
    domain_question: "What directed radius graph and search finds the largest chain reaction?"
    physical_evidence: "Transparent circular reach hoops, one-way trigger cords, four raised confetti flags, and one isolated popper."
    reveal: "Detonate the Maximum Bombs — Directed Graph Search"
  depth_layout:
    foreground: "Badger measures each center against every starter's radius hoop with squared lengths."
    midground: "He follows one-way trigger cords from a chosen starter, marking each activated popper once."
    background: "He tries all starters and keeps the largest activated count."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "dx,dy:=int64(bombs[i][0]-bombs[j][0]),int64(bombs[i][1]-bombs[j][1]); r:=int64(bombs[i][2]); if dx*dx+dy*dy<=r*r { adj[i]=append(adj[i],j) }"
        visible_proof: "One popper center lies inside an earlier popper's transparent radius hoop."
        handoff: "Use squared integer distance to avoid floating-point edge mistakes; the reverse edge may be absent."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "seen:=make([]bool,len(bombs)); count:=0; var dfs func(int); dfs=func(u int){ if seen[u] { return }; seen[u]=true; count++; for _,v:=range adj[u] { dfs(v) } }"
        visible_proof: "Badger follows directed cords through four festival poppers."
        handoff: "A visited guard prevents cycles from counting a popper twice."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "best:=0; for start:=range bombs { seen=make([]bool,len(bombs)); count=0; dfs(start); if count>best { best=count } }; return best"
        visible_proof: "Four confetti flags are active while the far fifth popper remains still."
        handoff: "For centers (10,10),(13,13),(16,16),(19,19) with radius 5 and isolated (40,40,1), the maximum is 4."
  causal_inference:
    visual_paradox: "a popper outside the starter's own reach hoop still activates through a second popper's hoop"
    constraint_question: "Which directed trigger links are physically possible, and which starter reaches the most poppers?"
    invariant_rule: "i→j exists exactly when squared center distance is at most radius_i²; DFS from each start reaches exactly its transitive detonation set."
    code_mapping: "if dx*dx+dy*dy<=r*r { adj[i]=append(adj[i],j) }; dfs(start); best=max(best,count)"
    counterfactual:
      scenario: "What if Badger assumed every trigger cord worked in both directions?"
      consequence: "A small-radius target could falsely activate a larger-radius starter and inflate the count."
  anchor:
    technique: "directed radius graph plus DFS from every starter"
    performer: "badger"
    action: "Badger trips one party-popper starter cord."
    apparatus: "a festival tabletop with circular reach hoops, directed trigger cords, four linked party poppers, and one isolated popper"
    expression: "one starter activates four poppers through a chain while a fifth remains untouched beyond every reach hoop"
  witness: null
  data:
    representation: "Safe festival party poppers are graph nodes, transparent hoops are blast radii, and one-way cords are directed edges."
    input_sample: "bombs=[[10,10,5],[13,13,5],[16,16,5],[19,19,5],[40,40,1]]"
    solution_target: "4"
  visible_motion: "Only Badger's middle trigger hand pulls one safe popper cord; all other echoes are frozen."
  sensory_tells:
    - "A tiny confetti cloud hangs above the most recent popper."
    - "The trigger cord retains a slight snap vibration."
  event_effects:
    - event: "A triggered popper's center lies inside the previous popper's hoop."
      evidence: "Its one-way cord carries the activation onward."
      effect: "The reachable chain adds one new flag to the count."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.

