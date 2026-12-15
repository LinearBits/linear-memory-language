# Permutations (Integer Array) — a physical invariant

Permutations (Integer Array) uses Badger as the scene owner. the same three physical ore cars make six orders while every branch returns the cars to their original positions before the next swap.

```yaml
room:
  problem: "imp-41-permutations"
  id: "backtracking-integer-permutations-depth-v3-2026-10-27"
  source_room_id: "imp-41-permutations"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-integer-permutations-depth-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n!·n)"
    space: "O(n) recursion, excluding output"
    friction_model: "At position pos, swap each remaining element into pos, recurse, then swap it back; copy the full array at pos==n."
  setting: "catacomb-maze-numbered-rail-car-swap"
  setting_line: "a catacomb rail switchyard with three numbered miniature ore cars 1, 2, 3, a fixed-position swap lever, and six finished train orders"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "coal dust on rail ties"
    - "brass scratches on the swap lever"
    - "chipped paint on numbered cars"
    - "loose rope fiber on buffer stops"
    - "wet slate under the track"
  learner_inference:
    problem_name_question: "How can Badger lock one array position at a time without losing another ordering?"
    domain_question: "How can Badger lock one array position at a time without losing another ordering?"
    physical_evidence: "a catacomb rail switchyard with three numbered miniature ore cars 1, 2, 3, a fixed-position swap lever, and six finished train orders"
    reveal: "Permutations (Integer Array) — DFS and Backtracking"
  depth_layout:
    foreground: "Badger lines up numbered cars 1,2,3 at the rail entrance."
    midground: "He swaps a remaining car into the next fixed slot, then swaps it back."
    background: "Six distinct three-car orders occupy the far result sidings."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "res:=make([][]int,0); nums:=make([]int,len(a)); copy(nums,a); btPerm(nums,0,&res)"
        visible_proof: "Badger places cars 1, 2, and 3 at the first rail switch."
        handoff: "For [1,2,3], there are three candidates for position zero."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if idx==len(a) { row:=make([]int,len(a)); copy(row,a); *res=append(*res,row); return }; for i:=idx;i<len(a);i++ { a[idx],a[i]=a[i],a[idx]; btPerm(a,idx+1,res); a[idx],a[i]=a[i],a[idx] }"
        visible_proof: "Badger moves a numbered ore car into a fixed slot then restores it."
        handoff: "Restoring the array lets sibling branches begin from the same state."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return res"
        visible_proof: "Six distinct three-car trains stand in the far sidings."
        handoff: "Return all six orders of [1,2,3], each once."
  causal_inference:
    visual_paradox: "the same three physical ore cars make six orders while every branch returns the cars to their original positions before the next swap"
    constraint_question: "How can Badger lock one array position at a time without losing another ordering?"
    invariant_rule: "At position pos, swap each remaining element into pos, recurse, then swap it back; copy the full array at pos==n."
    code_mapping: "if idx==len(a) { row:=make([]int,len(a)); copy(row,a); *res=append(*res,row); return }; for i:=idx;i<len(a);i++ { a[idx],a[i]=a[i],a[idx]; btPerm(a,idx+1,res); a[idx],a[i]=a[i],a[idx] }"
    counterfactual:
      scenario: "What if Badger forgot to swap the cars back?"
      consequence: "The next branch would start from a changed arrangement and skip or duplicate orderings."
  anchor:
    technique: "in-place swap-backtracking over integer array"
    performer: "badger"
    action: "Badger swaps a candidate numbered car into the fixed rail slot and restores it after exploring."
    apparatus: "a catacomb rail switchyard with three numbered miniature ore cars 1, 2, 3, a fixed-position swap lever, and six finished train orders"
    expression: "the same three physical ore cars make six orders while every branch returns the cars to their original positions before the next swap"
  witness: null
  data:
    representation: "Three numbered ore cars are array elements; rail positions fix the prefix, and each finished train is one integer-array permutation."
    input_sample: "nums=[1,2,3]"
    solution_target: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,2,1],[3,1,2]] (any order)"
  visible_motion: "Only the middle Badger echo performs the active step: Badger swaps a candidate numbered car into the fixed rail slot and restores it after exploring. The earlier and final echoes remain frozen."
  sensory_tells:
    - "The swap lever clacks as two cars exchange slots."
    - "A restored car bumps lightly against its original buffer."
  event_effects:
    - event: "Copy all six train orders"
      evidence: "Six distinct three-car trains stand in the far sidings."
      effect: "A complete fixed prefix is one integer-array permutation."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
