# Topological Sort with DFS — a physical invariant

Badger builds a bicycle from the ground up: he files a station card only after its outgoing neighbors are complete, then reverses the finish record into a valid build order.

```yaml
room:
  problem: "imp-0-08-topological-sort-with-dfs"
  id: "imp-topological-sort-dfs-depth-v3-2026-10-27"
  source_room_id: "imp-0-08-topological-sort-with-dfs"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/imp-topological-sort-dfs-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(V+E)"
    space: "O(V)"
    friction_model: "DFS appends each node after all reachable outgoing neighbors; reversing this postorder makes every directed edge u→v place u before v."
  setting: "bike-assembly-stand-dfs-finish-order"
  setting_line: "a half-built bicycle clamped in a repair stand, loose parts on the floor, a directed graph card, and distinct finish and reversed-order trays"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "taut prerequisite strings around loose bicycle parts"
    - "felt dust on Badger's sleeve"
    - "brass stack-tray rivets"
    - "worn number-card corners"
    - "sawdust beneath the bicycle repair stand"
    - "two dark border stripes on the foreground difficulty rug"
  learner_inference:
    problem_name_question: "Why does recording a node after its neighbors and reversing the stack give a valid order?"
    domain_question: "Why does recording a node after its neighbors and reversing the stack give a valid order?"
    physical_evidence: "Badger holds card 3 above an empty finish slot while 4 and 5 are complete, beside a half-built bicycle, its loose parts, and a separate reversed-order tray."
    reveal: "Topological Sort with DFS — Graph DFS"
  depth_layout:
    foreground: "The small Badger checks every socket on the directed graph card beside the half-built bicycle, including disconnected starts."
    midground: "The middle Badger holds card 3 over its empty finish slot while downstream cards 4 and 5 are already filed."
    background: "The full-size Badger stands still by the separate completed and reversed trays; the build order reads 1,0,3,5,2,4."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "seen:=make([]bool,len(adj)); finish:=[]int{}; var dfs func(int)"
        visible_proof: "Badger checks every graph-card socket, including disconnected ones, beside the bicycle repair stand."
        handoff: "The six-node sample includes edges 0→2,0→3,1→3,2→4,3→4,3→5."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "dfs=func(u int){ seen[u]=true; for _,v:=range adj[u] { if !seen[v] { dfs(v) } }; finish=append(finish,u) }"
        visible_proof: "Badger holds card 3 over an empty slot while outgoing cards 4 and 5 are already filed."
        handoff: "The sample finish stack becomes [4,2,5,3,0,1]."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for u:=range adj { if !seen[u] { dfs(u) } }; for i,j:=0,len(finish)-1;i<j;i,j=i+1,j-1 { finish[i],finish[j]=finish[j],finish[i] }; return finish"
        visible_proof: "The completed finish tray and its reversed build order are distinct physical records beside the bicycle."
        handoff: "For the sample, return [1,0,3,5,2,4]; any valid topological order is accepted."
  causal_inference:
    visual_paradox: "card 3 cannot enter the finish tray until cards 4 and 5 are filed, yet the reversed tray puts 3 before both in the bicycle build order"
    constraint_question: "Why does recording a node after its neighbors and reversing the stack give a valid order?"
    invariant_rule: "DFS appends each node after all reachable outgoing neighbors; reversing this postorder makes every directed edge u→v place u before v."
    code_mapping: "finish=append(finish,u); reverse(finish)"
    counterfactual:
      scenario: "What if Badger stacked a node as soon as he entered it?"
      consequence: "A source could appear after a target reached through a later branch."
  anchor:
    technique: "DFS postorder then reverse"
    performer: "badger"
    action: "Badger holds card 3 over its empty finish slot after 4 and 5 are filed."
    apparatus: "half-built bicycle clamped in a repair stand, loose parts, directed graph card, and separate finish and reversed-order trays"
    expression: "the recorded child-first finish order reverses into a parent-before-child bicycle build order"
  witness: null
  data:
    representation: "The numbered graph card keeps the exact directed edges; the unnumbered bicycle and loose parts embody the ground-up prerequisite build."
    input_sample: "adj=[[2,3],[3],[4],[4,5],[],[]]"
    solution_target: "[1,0,3,5,2,4] (one valid order)"
  visible_motion: "Only the middle Badger's hand holds card 3 above its empty fourth finish slot after 4 and 5 are filed; the other Badgers and bicycle remain still."
  sensory_tells:
    - "The brass finish slot retains a slight vibration after card 5 clicked into place."
    - "A little sawdust hangs above the bicycle repair stand."
  event_effects:
    - event: "Reverse the finish tray"
      evidence: "The distinct completed finish and reversed trays read [4,2,5,3,0,1] and [1,0,3,5,2,4]."
      effect: "Reversed postorder places every prerequisite source before its target."
  trap: "Destiny offers to file 3 before outgoing cards 4 and 5 finish; the side trap is marked wrong because reversing that premature record can place a target before its source."
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
