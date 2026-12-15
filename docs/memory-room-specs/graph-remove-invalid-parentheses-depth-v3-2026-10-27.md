# Remove Invalid Parentheses — a physical invariant

Gigabyte returns two different balanced strips after one deletion; later candidates may wait in the queue, but no deeper deletion level is processed.

```yaml
room:
  problem: "imp-3-remove-invalid-parentheses"
  id: "graph-remove-invalid-parentheses-depth-v3-2026-10-27"
  source_room_id: "imp-3-remove-invalid-parentheses"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/graph-remove-invalid-parentheses-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Hard"
  complexity:
    time: "O(2^p · |s|) worst case"
    space: "O(2^p · |s|)"
    friction_model: "Each deeper tray requires one more physical hook removal; the search may enqueue later candidates while finishing a level but stops before processing a deeper level after valid strips appear."
  setting: "tile-weavers-gallery-parenthesis-bfs-alcove"
  setting_line: "a tile-weaver workbench with parenthesis-hook strips, FIFO depth trays, and a duplicate gate"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "fuzzy felt on Gigabyte's sleeve"
    - "wood scratches in the FIFO tray"
    - "tiny brass duplicate-gate screws"
    - "rough strip-paper edges"
    - "clay dust beneath a removed hook"
  learner_inference:
    problem_name_question: "Why are two balanced strips accepted while the next removal tray remains unprocessed?"
    domain_question: "What BFS level rule guarantees the fewest deleted parentheses?"
    physical_evidence: "Curved clay parenthesis hooks, shallow FIFO trays, a duplicate gate, and two balanced strips at the first successful level."
    reveal: "Remove Invalid Parentheses — Strings and BFS"
  depth_layout:
    foreground: "Gigabyte queues the original flawed strip at deletion depth zero."
    midground: "He removes one parenthesis hook per candidate and blocks duplicate strips."
    background: "He finishes all candidates at the first valid depth and returns every distinct balanced strip there without processing the next queued depth."
  implementation_sequence:
    performer: "gigabyte"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "q:=[]string{s}; seen:=map[string]bool{s:true}; valid:=func(x string)bool { bal:=0; for _,ch:=range x { if ch=='(' { bal++ } else if ch==')' { bal--; if bal<0 { return false } } }; return bal==0 }"
        visible_proof: "One flawed clay-hook strip sits in the shallowest queue tray."
        handoff: "The source strip ()())() is invalid and begins at removal depth zero."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "expand:=func(cur string){ for i,ch:=range cur { if ch!='('&&ch!=')' { continue }; next:=cur[:i]+cur[i+1:]; if !seen[next] { seen[next]=true; q=append(q,next) } } }"
        visible_proof: "Gigabyte lifts a single curved hook while the duplicate gate blocks identical strips."
        handoff: "Repeated deletions may yield the same string, so the seen gate admits it once."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for len(q)>0 { size:=len(q); ans:=[]string{}; for i:=0;i<size;i++ { cur:=q[0]; q=q[1:]; if valid(cur) { ans=append(ans,cur) } else { expand(cur) } }; if len(ans)>0 { return ans } }; return []string{\"\"}"
        visible_proof: "The final tray holds two distinct balanced strips; a deeper candidate tray may contain queued strips but remains unprocessed."
        handoff: "For ()())(), return [(())(), ()()()] after one removal; do not explore deeper levels."
  causal_inference:
    visual_paradox: "two different balanced strips emerge after one deletion while later queued candidates are never processed"
    constraint_question: "How can Gigabyte return every valid string with the minimum number of removals?"
    invariant_rule: "All strings in a BFS level have the same deletion count; the first level containing valid strings is minimal, and a seen set makes the output distinct."
    code_mapping: "next:=cur[:i]+cur[i+1:]; if !seen[next] { q=append(q,next) }; if len(validAtLevel)>0 { return validAtLevel }"
    counterfactual:
      scenario: "What if Gigabyte kept exploring deeper trays after finding valid strings?"
      consequence: "He would return strings with unnecessary extra deletions."
  anchor:
    technique: "BFS deletion levels with validity check and deduplication"
    performer: "gigabyte"
    action: "Gigabyte lifts one parenthesis hook from a candidate strip."
    apparatus: "a tile-weaver workbench with parenthesis-hook strips, FIFO depth trays, and a duplicate gate"
    expression: "two balanced strips survive after one hook removal while no deeper deletion level is examined"
  witness: null
  data:
    representation: "A paper strip carries lowercase letters and physical curved parenthesis hooks; each tray is one deletion depth."
    input_sample: "s=\"()())()\""
    solution_target: "[\"(())()\",\"()()()\"]"
  visible_motion: "Only Gigabyte's middle hand lifts one curved hook; earlier and later echoes are frozen."
  sensory_tells:
    - "The removed clay hook leaves a tiny dust puff above its empty slot."
    - "The duplicate gate quivers after rejecting a repeated strip."
  event_effects:
    - event: "The first valid BFS level is fully inspected."
      evidence: "Two distinct balanced strips remain in that level's tray."
      effect: "Return both without dequeuing or validating any deeper candidate."
  trap: "Destiny tugs a valid strip toward a deeper deletion tray; finish the current level, then return all distinct valid strings before processing the deeper queue."
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.

