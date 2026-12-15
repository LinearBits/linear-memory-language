# BFS: Shortest Reach — a physical invariant

Gigabyte's growing echoes stamp equal-cost bridge rings in a botanical courtyard. The unreachable gray station preserves the -1 state after the queue empties.

```yaml
room:
  problem: "imp-0-01-bfs-shortest-reach"
  id: "graph-bfs-shortest-reach-depth-v3-2026-10-27"
  source_room_id: "imp-0-01-bfs-shortest-reach"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/graph-bfs-shortest-reach-depth-v4-2026-10-28.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n + m)"
    space: "O(n + m)"
    friction_model: "Every station and two-way bridge is handled once; the queue traverses successive rings without revisiting a stamped station."
  setting: "overgrown-botanical-courtyard-six-step-stations"
  setting_line: "a botanical courtyard toy-station board with equal-cost bridges, a FIFO basket, and a disconnected stop"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "moss trapped between miniature bridge stones"
    - "wood scratches on the queue basket"
    - "tiny brass screws under station roofs"
    - "frayed ticket-card edges"
    - "dust along the isolated gray dock"
    - "two dark border stripes on the foreground difficulty rug"
  learner_inference:
    problem_name_question: "Why do consecutive station rings receive one more equal-cost stamp while one stays gray?"
    domain_question: "What unweighted graph method finds each shortest reach from a start?"
    physical_evidence: "Two-way bridges, a FIFO basket, six-step tickets on successive rings, and a gray disconnected station."
    reveal: "BFS: Shortest Reach — Graph Search"
  depth_layout:
    foreground: "The first Gigabyte echo stamps source station 1 with zero and seeds the FIFO basket beside a two-stripe rug."
    midground: "The middle echo shows already stamped first-visit neighbors in FIFO ring order."
    background: "The final full-size echo points toward distances 6,6,12,18 while isolated station 6 retains -1."
  implementation_sequence:
    performer: "gigabyte"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "if start<1||start>n { ans:=make([]int,n); for i:=range ans { ans[i]=-1 }; return ans }; dist:=make([]int,n+1); for i:=range dist { dist[i]=-1 }"
        visible_proof: "Six numbered huts, two-way bridges, a gray -1 station, and two rug border stripes are staged."
        handoff: "Reject an invalid start with n negative ones; otherwise initialize every distance to -1."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "dist[start]=0; q:=[]int{start}; for len(q)>0 { u:=q[0]; q=q[1:]; for _,v:=range adj[u] { if dist[v]==-1 { dist[v]=dist[u]+6; q=append(q,v) } } }"
        visible_proof: "The first two neighbors each carry 6; the next ring carries 12, and the last reachable hut carries 18."
        handoff: "Each first visit takes the fewest bridges and gains exactly six distance units."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for node:=1;node<=n;node++ { if node!=start { ans=append(ans,dist[node]) } }; return ans"
        visible_proof: "Station 6 stays gray with -1 while the reachable huts show first-visit distances 0,6,6,12,18."
        handoff: "For n=6, edges [1,2],[1,3],[2,4],[3,4],[4,5], start=1, return [6,6,12,18,-1]."
  causal_inference:
    visual_paradox: "the station rings receive increasing equal-cost stamps while the isolated stop never receives one"
    constraint_question: "Why is the first stamp on a station already its shortest possible distance?"
    invariant_rule: "The FIFO queue processes nodes in nondecreasing edge count, so a first-visited neighbor has dist[v]=dist[u]+6 and is never updated again."
    code_mapping: "if dist[v]==-1 { dist[v]=dist[u]+6; q=append(q,v) }"
    counterfactual:
      scenario: "What if Gigabyte stamped a station again when a longer route arrived?"
      consequence: "The later route could replace a shorter first-visit distance."
  anchor:
    technique: "BFS with six-unit edge costs"
    performer: "gigabyte"
    action: "The small Gigabyte stamps source station 1 with zero and seeds the FIFO queue; the later echoes show the completed waves."
    apparatus: "toy stations, equal bridges, FIFO basket, and six-step stamp"
    expression: "A new ring brightens while a separate gray station remains silent."
  witness: null
  data:
    representation: "Station huts are graph nodes, footbridges are undirected edges, and stamp tickets carry distances."
    input_sample: "n=6; edges=[[1,2],[1,3],[2,4],[3,4],[4,5]]; start=1"
    solution_target: "[6,6,12,18,-1]"
  visible_motion: "Only the small Gigabyte's stamp hand descends on source station 1; the larger echoes and all bridges remain still."
  sensory_tells:
    - "The brass station stamp still trembles from its sharp click."
    - "A tiny puff of chalk dust hangs above the newly reached ring."
  event_effects:
    - event: "A previously gray station is taken from an unstamped bridge neighbor."
      evidence: "Its first ticket is exactly six more than its parent station's ticket."
      effect: "Record its distance and enqueue it once."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. Exact inputs and outputs are supplied by the interactive stages while the physical props keep the invariant legible at card size.

