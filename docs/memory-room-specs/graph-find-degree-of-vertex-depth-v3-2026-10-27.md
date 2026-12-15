# Find Degree of Vertex — a physical invariant

Find Degree of Vertex uses prof-quest as the scene owner. Quest knows a city's whole touching-road count by opening one small drawer.

```yaml
room:
  problem: "imp-22-find-degree-of-vertex"
  id: "graph-find-degree-of-vertex-depth-v3-2026-10-27"
  source_room_id: "imp-22-find-degree-of-vertex"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/graph-find-degree-of-vertex-depth-v4-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(1) after adjacency lists exist"
    space: "O(1) additional"
    friction_model: "Quest opens one adjacency drawer at arm's reach and reads its four road ends without traversing the wider map."
  setting: "botanical-courtyard-adjacency-drawer-town"
  setting_line: "a miniature town with one chosen city, four touching roads, an adjacency drawer, and a directed in/out side tray"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "fine wood grain on the city drawer"
    - "tiny brass road pins"
    - "weathered house-roof paint"
    - "paper fibers along four ribbons"
    - "chalk dust in the count cup"
  learner_inference:
    problem_name_question: "Why does one city drawer reveal the count of all roads touching that city?"
    domain_question: "What adjacency-list row or directed in/out rows give a vertex's degree?"
    physical_evidence: "Chosen city house, four attached paper roads, one open adjacency drawer, and a directed in/out side tray."
    reveal: "Find Degree of Vertex — Graph Fundamentals"
  depth_layout:
    foreground: "Quest selects vertex v and opens only row v's adjacency drawer."
    midground: "He counts its undirected incident-road entries."
    background: "He reads four for the sample and shows the directed alternative as in-degree plus out-degree."
  implementation_sequence:
    performer: "prof-quest"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "neighbors:=adj[v]"
        visible_proof: "Quest opens only the drawer for the selected central city."
        handoff: "The six-node sample queries vertex 2."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "degree:=len(adj[v])"
        visible_proof: "Four road ribbons attach to the selected city building."
        handoff: "The sample vertex 2 touches four roads, so deg(2)=4."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if directed { return len(inAdj[v])+len(outAdj[v]) }; return degree"
        visible_proof: "Quest places four beads in the cup; a side appliance separates directed arrivals and departures."
        handoff: "The directed side tray distinguishes incoming from outgoing; the undirected example returns 4."
  causal_inference:
    visual_paradox: "Quest knows a city's whole touching-road count by opening one small drawer"
    constraint_question: "What information does the chosen vertex's adjacency row already contain?"
    invariant_rule: "For an undirected adjacency list each incident edge appears once in adj[v], so degree=len(adj[v]); for directed lists total degree=len(in[v])+len(out[v])."
    code_mapping: "degree:=len(adj[v]); directedDegree:=len(inAdj[v])+len(outAdj[v])"
    counterfactual:
      scenario: "What if Quest counted both endpoints' undirected adjacency rows for the chosen vertex?"
      consequence: "Every touching road would be counted twice."
  anchor:
    technique: "adjacency row length; directed in-degree plus out-degree"
    performer: "prof-quest"
    action: "Prof. Quest drops the fourth touching-road bead into the count cup."
    apparatus: "a miniature town with one chosen city, four touching roads, an adjacency drawer, and a directed in/out side tray"
    expression: "a vertex's degree appears from one small drawer without walking the entire city map"
  witness: null
  data:
    representation: "A city house is vertex v and each ribbon in its drawer is one incident adjacency entry."
    input_sample: "adj=[[1,2,3],[0,2],[0,1,3,4],[0,2],[2,5],[4]]; v=2"
    solution_target: "4"
  visible_motion: "Only Quest's final hand drops the fourth road bead into a cup; the other echoes remain still."
  sensory_tells:
    - "The adjacency drawer leaves a faint wooden scrape."
    - "The fourth brass bead still quivers in the count cup."
  event_effects:
    - event: "Quest opens the drawer for vertex 2."
      evidence: "Exactly four road ribbons lie in its row."
      effect: "Return degree 4."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.

