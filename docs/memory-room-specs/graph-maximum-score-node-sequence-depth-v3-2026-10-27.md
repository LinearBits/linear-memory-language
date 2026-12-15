# Maximum Score of a Node Sequence — a physical invariant

Maximum Score of a Node Sequence uses leo as the scene owner. only three neighbor cards on each side suffice to find the best valid four-station score.

```yaml
room:
  problem: "imp-19-maximum-score-of-a-node-sequence"
  id: "graph-maximum-score-node-sequence-depth-v3-2026-10-27"
  source_room_id: "imp-19-maximum-score-of-a-node-sequence"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/graph-maximum-score-node-sequence-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Hard"
  complexity:
    time: "O(n + m) with fixed top-three lists"
    space: "O(n + m)"
    friction_model: "Each edge is tested against at most three neighbor cards at each endpoint, only nine tiny pairings rather than the whole network."
  setting: "sunlit-linear-workshop-four-stop-score-rail"
  setting_line: "a family toy rail network with engraved station score plates, top-three neighbor slots, and a four-card path tray"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "felt fibers on Leo's black-haired jacket cuff"
    - "tiny brass rail screws"
    - "scratched cedar score tray"
    - "rough card edges"
    - "sawdust by the repeat gate"
  learner_inference:
    problem_name_question: "How can Leo choose the best four-station path without testing every pair of all neighbors?"
    domain_question: "Why are three top neighbors at each middle endpoint enough?"
    physical_evidence: "Toy rail edges, score-bead stacks, top-three neighbor pockets, a repeat-station stop gate, and one four-card winning tray."
    reveal: "Maximum Score of a Node Sequence — Graph Enumeration"
  depth_layout:
    foreground: "Leo places each station's highest-scoring neighbor cards in descending score order."
    midground: "He treats each rail edge as the middle of a four-station path and rejects reused nodes."
    background: "He keeps the greatest valid four-card score sum, or -1 if no path exists."
  implementation_sequence:
    performer: "leo"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "best:=-1; for _,e:=range edges { u,v:=e[0],e[1]; top[u]=insertTop3(top[u],v,scores); top[v]=insertTop3(top[v],u,scores) }"
        visible_proof: "Leo sorts station 1's neighbor cards as 2:9, 3:8, 0:5 and station 0's as 2:9, 1:2."
        handoff: "At most two neighbor candidates can be excluded by the other path positions."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for _,e:=range edges { u,v:=e[0],e[1]; for _,a:=range top[u] { for _,b:=range top[v] { if a==v||b==u||a==b { continue }; score:=scores[a]+scores[u]+scores[v]+scores[b];"
        visible_proof: "Leo builds one four-station rail path and a stop gate blocks any reused card."
        handoff: "Reject a==b, a==v, and b==u; the middle edge itself guarantees u!=v."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if score>best { best=score } } } }; return best"
        visible_proof: "Four distinct station cards with the highest engraved score sum rest in the final tray."
        handoff: "For scores [5,2,9,8,4] and the catalog edges, 2-0-1-3 scores 9+5+2+8=24."
  causal_inference:
    visual_paradox: "only three neighbor cards on each side suffice to find the best valid four-station score"
    constraint_question: "Which outer neighbors can extend a middle edge without repeating one of its stations?"
    invariant_rule: "For edge (u,v), at most two candidates per side can be forbidden by v or the chosen opposite outer node, so one of the top three neighbors suffices; evaluate all distinct a-u-v-b."
    code_mapping: "if a==v||b==u||a==b { continue }; score:=scores[a]+scores[u]+scores[v]+scores[b]; best=max(best,score)"
    counterfactual:
      scenario: "What if Leo kept only the single highest-scoring neighbor on each side?"
      consequence: "Those two choices might be the same node or a middle endpoint, hiding the best valid path."
  anchor:
    technique: "top-three neighbor pruning around each edge"
    performer: "leo"
    action: "Leo places the fourth distinct station card into the score tray."
    apparatus: "a family toy rail network with engraved station score plates, top-three neighbor slots, and a four-card path tray"
    expression: "the highest four-card score emerges from only a few neighbor cards at each middle edge without reusing a station"
  witness: null
  data:
    representation: "Toy stations are nodes, rails are edges, and bead stacks stand for node scores."
    input_sample: "scores=[5,2,9,8,4]; edges=[[0,1],[1,2],[2,3],[0,2],[1,3],[2,4]]"
    solution_target: "24 via 2-0-1-3"
  visible_motion: "Leo lifts the 2:9 neighbor card from station 0's descending score rack toward the distinct four-stop rail tray."
  sensory_tells:
    - "The winning bead tray carries a slight brass rattle."
    - "A puff of sawdust marks the stop gate that rejected a repeated station."
  event_effects:
    - event: "A middle edge receives two distinct outer neighbors."
      evidence: "Leo sums the four score bead stacks."
      effect: "The candidate replaces the best score only if larger."
  trap: null
```

The selected 1536×1024 plate shows the exact catalog scores, sorted neighbor racks, duplicate-node rejection, and 2-0-1-3=24 result. The interactive stages retain the full input edge list.

