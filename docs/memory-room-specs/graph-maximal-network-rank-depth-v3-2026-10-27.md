# Maximal Network Rank — a physical invariant

Maximal Network Rank uses prof-quest as the scene owner. adding two city degree counts gives one too many when those cities share a road.

```yaml
room:
  problem: "imp-17-maximal-network-rank"
  id: "graph-maximal-network-rank-depth-v3-2026-10-27"
  source_room_id: "imp-17-maximal-network-rank"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/graph-maximal-network-rank-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n² + m)"
    space: "O(n²)"
    friction_model: "Each city lays out its road-end beads once; every city pair is compared on the abacus and a shared road is folded back by one bead."
  setting: "botanical-courtyard-five-city-road-planner"
  setting_line: "a five-city planning table with undirected road ribbons, per-city degree beads, and a shared-road fold"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "weathered paint on town roofs"
    - "tiny brass road pegs"
    - "deckled paper-road edges"
    - "scratches on the planning abacus"
    - "chalk dust on degree beads"
  learner_inference:
    problem_name_question: "Why do two hubs with five road ends yield only four distinct roads?"
    domain_question: "How is the direct shared road corrected in a degree-sum rank?"
    physical_evidence: "Five city buildings, undirected paper roads, per-city beads, and one shared road folded into a single tally slot."
    reveal: "Maximal Network Rank — Graph Degree Counting"
  depth_layout:
    foreground: "Quest counts incident roads for every city and marks direct city connections."
    midground: "He selects two distinct cities and removes one duplicated shared-road count."
    background: "He compares all pairs and keeps the maximal corrected rank."
  implementation_sequence:
    performer: "prof-quest"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "degree:=make([]int,n); connected:=make([][]bool,n); for i:=range connected { connected[i]=make([]bool,n) }; for _,road:=range roads { a,b:=road[0],road[1]; degree[a]++; degree[b]++; connected[a][b]=true; connected[b][a]=true }"
        visible_proof: "Quest counts every road ribbon touching each city building."
        handoff: "In the five-city sample, city 0 has degree 2 and city 1 degree 3."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "i,j:=0,1; rank:=degree[i]+degree[j]; if connected[i][j] { rank-- }"
        visible_proof: "Quest places the hub-to-hub ribbon in only one tally slot."
        handoff: "For selected pair (0,1), 2+3-1=4 distinct roads."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "best:=0; for i:=0;i<n;i++ { for j:=i+1;j<n;j++ { rank:=degree[i]+degree[j]; if connected[i][j] { rank-- }; if rank>best { best=rank } } }; return best"
        visible_proof: "The full-size Quest points to four distinct road beads beside the best two hubs."
        handoff: "The catalog five-city graph returns 4."
  causal_inference:
    visual_paradox: "adding two city degree counts gives one too many when those cities share a road"
    constraint_question: "How many distinct roads touch either city in a selected pair?"
    invariant_rule: "Rank(i,j)=deg[i]+deg[j]-1 exactly when road(i,j) exists, otherwise the raw degree sum; take the maximum over i<j."
    code_mapping: "rank:=degree[i]+degree[j]; if connected[i][j] { rank-- }; best=max(best,rank)"
    counterfactual:
      scenario: "What if Quest did not fold the shared road before comparing hub pairs?"
      consequence: "A directly connected pair would overcount one road and could produce a wrong maximum."
  anchor:
    technique: "degree sum minus a direct shared edge"
    performer: "prof-quest"
    action: "Prof. Quest folds one road ribbon that touches both selected hubs into one tally slot."
    apparatus: "a five-city planning table with undirected road ribbons, per-city degree beads, and a shared-road fold"
    expression: "two hubs have five incident-road ends but only four distinct roads between them"
  witness: null
  data:
    representation: "Town houses are cities, paper ribbons are undirected roads, and beads are incident-road counts."
    input_sample: "n=5; roads=[[0,1],[0,2],[1,2],[1,3],[3,4]]"
    solution_target: "4"
  visible_motion: "Only Quest's middle hand folds one shared road ribbon; other echoes and city buildings remain still."
  sensory_tells:
    - "The folded paper road leaves a faint rustle in its brass slot."
    - "A chalk bead rail shows dust where one double count was removed."
  event_effects:
    - event: "Two selected hubs share a direct road."
      evidence: "That one physical ribbon appears at both endpoints."
      effect: "Subtract one from their degree sum before comparing ranks."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.

