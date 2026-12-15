# Find Shortest Path with BFS — a physical invariant

Gigabyte leaves one predecessor ribbon on each first-reached station, then pulls a chain back from the rescue hut. The longer detour remains dull.

```yaml
room:
  problem: "imp-0-03-find-shortest-path-with-bfs"
  id: "graph-find-shortest-path-with-bfs-depth-v3-2026-10-27"
  source_room_id: "imp-0-03-find-shortest-path-with-bfs"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/graph-find-shortest-path-with-bfs-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(V + E)"
    space: "O(V)"
    friction_model: "The queue crosses each station and bridge once; reconstruction follows only the short predecessor chain."
  setting: "overgrown-botanical-courtyard-rescue-footbridges"
  setting_line: "a botanical rescue footbridge network with a FIFO lantern basket and one parent ribbon per station"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "frayed yellow rescue ribbons"
    - "moss in bridge joints"
    - "tiny brass lantern hinges"
    - "worn wood on the queue basket"
    - "grit along the unused detour"
  learner_inference:
    problem_name_question: "Why can Gigabyte recover a route backward after exploring forward?"
    domain_question: "What unweighted graph method stores predecessors on first discovery?"
    physical_evidence: "A source lantern, FIFO basket, first-arrival parent ribbons, and a visibly longer unused detour."
    reveal: "Find Shortest Path with BFS — Graph Search"
  depth_layout:
    foreground: "The first Gigabyte echo seeds a source lantern and empty predecessor ledger."
    midground: "The middle echo attaches a parent ribbon as each new station enters the queue."
    background: "The final full-size echo follows ribbons backward from hut to source and reverses them."
  implementation_sequence:
    performer: "gigabyte"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "if src==dst { return []int{src} }; for i:=range dist { dist[i]=-1; pred[i]=-1 }; dist[src]=0; q:=[]int{src}"
        visible_proof: "The source lantern sits in a FIFO basket beside blank parent tags."
        handoff: "A source equal to destination returns the singleton path."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for len(q)>0 { u:=q[0]; q=q[1:]; for _,v:=range adj[u] { if dist[v]==-1 { dist[v]=dist[u]+1; pred[v]=u; q=append(q,v) } } }"
        visible_proof: "Each newly lit station gets one predecessor ribbon on first discovery."
        handoff: "A later detour cannot replace that first shortest parent."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if dist[dst]<0 { return nil }; for v:=dst;v!=-1;v=pred[v] { path=append(path,v) }; for l,r:=0,len(path)-1;l<r;l,r=l+1,r-1 { path[l],path[r]=path[r],path[l] }; return path"
        visible_proof: "The destination ribbon chain leads back to source while the longer bridge route stays dull."
        handoff: "For the seven-node catalog graph from 0 to 5, return [0,2,6,5]."
  causal_inference:
    visual_paradox: "a route appears in reverse from the destination even though exploration only moved forward"
    constraint_question: "Which one parent ribbon should each station keep so the backward chain is shortest?"
    invariant_rule: "First BFS discovery gives each node minimum edge distance and a predecessor at the preceding level; these parents form a shortest path tree."
    code_mapping: "if dist[v]==-1 { dist[v]=dist[u]+1; pred[v]=u; q=append(q,v) }"
    counterfactual:
      scenario: "What if Gigabyte replaced a station's ribbon when a later route reached it?"
      consequence: "A longer detour could overwrite the predecessor chain and return a non-shortest path."
  anchor:
    technique: "BFS predecessor reconstruction"
    performer: "gigabyte"
    action: "Gigabyte pulls one predecessor ribbon from the destination hut toward its parent."
    apparatus: "FIFO lantern basket, footbridges, and one parent ribbon per station"
    expression: "A short chain becomes visible backward while a longer detour remains unlit."
  witness: null
  data:
    representation: "Each station is a node, a bridge is an edge, and a ribbon records the first predecessor."
    input_sample: "adj=[[1,2],[0,3],[0,3,6],[1,2,4],[3,5],[4,6],[2,5]]; src=0; dst=5"
    solution_target: "[0,2,6,5]"
  visible_motion: "Only Gigabyte's final hand pulls one predecessor ribbon; prior echoes and detour stay still."
  sensory_tells:
    - "A taut ribbon carries a tiny vibration at the newly found parent peg."
    - "Lantern soot leaves a faint wisp beside the rescue hut."
  event_effects:
    - event: "The first BFS wave reaches a new station."
      evidence: "A predecessor ribbon is tied to the station that dequeued it."
      effect: "Following ribbons from destination recovers a shortest route."
  trap: "Destiny offers a predecessor ribbon to an unreachable destination; dist[dst] stays negative, so return nil instead of inventing a path."
```

The generated 1536×1024 plate is a local test candidate. Exact inputs and outputs are supplied by the interactive stages while the physical props keep the invariant legible at card size.

