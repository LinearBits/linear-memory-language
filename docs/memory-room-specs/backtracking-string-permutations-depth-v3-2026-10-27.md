# Permutations (String) — a physical invariant

Permutations (String) uses Badger as the scene owner. the same three letter tiles yield six different words while every swap is undone before the next print.

```yaml
room:
  problem: "imp-43-permutations"
  id: "backtracking-string-permutations-depth-v3-2026-10-27"
  source_room_id: "imp-43-permutations"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-string-permutations-buffer-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n!·n)"
    space: "O(n) recursion, excluding output"
    friction_model: "Convert the string to a mutable byte slice; at each low position swap each remaining byte into that slot, recurse, copy a complete string, then swap back."
  setting: "catacomb-maze-letter-tile-swap-press"
  setting_line: "a catacomb word-printing press with three lowercase letter tiles a,b,c, a fixed-left-slot swap lever, and six distinct three-letter slips"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "ink in the carved a groove"
    - "splinters on the press rail"
    - "brass swap-lever patina"
    - "curling paper slip corners"
    - "chalk dust in limestone joints"
  learner_inference:
    problem_name_question: "How does Badger permute a string's characters once each rather than swap whole integer cars?"
    domain_question: "How does Badger permute a string's characters once each rather than swap whole integer cars?"
    physical_evidence: "a catacomb word-printing press with three lowercase letter tiles a,b,c, a fixed-left-slot swap lever, and six distinct three-letter slips"
    reveal: "Permutations (String) — DFS and Backtracking"
  depth_layout:
    foreground: "Badger lays a,b,c letter tiles into an ordered press row; Buffer holds a c tile by the clay-letter box."
    midground: "He swaps a candidate into the left fixed slot and restores it after exploring."
    background: "Six printed strings hang on the far drying line."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "res:=make([]string,0); path:=[]byte(str); btPermStr(path,0,len(path)-1,&res)"
        visible_proof: "Badger lays the three lowercase tiles in the press."
        handoff: "For s=abc, all three distinct lowercase letters must appear in each output."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if low==high { *res=append(*res,string(path)); return }; for i:=low;i<=high;i++ { path[low],path[i]=path[i],path[low]; btPermStr(path,low+1,high,res); path[low],path[i]=path[i],path[low] }"
        visible_proof: "Badger swaps two letter tiles then resets the row for the next print."
        handoff: "The string contract returns printed strings, not integer arrays."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return res"
        visible_proof: "Six distinct three-letter slips dry in the far alcove."
        handoff: "Return abc, acb, bac, bca, cba, cab."
  causal_inference:
    visual_paradox: "the same three letter tiles yield six different words while every swap is undone before the next print"
    constraint_question: "How does Badger permute a string's characters once each rather than swap whole integer cars?"
    invariant_rule: "Convert the string to a mutable byte slice; at each low position swap each remaining byte into that slot, recurse, copy a complete string, then swap back."
    code_mapping: "if low==high { *res=append(*res,string(path)); return }; for i:=low;i<=high;i++ { path[low],path[i]=path[i],path[low]; btPermStr(path,low+1,high,res); path[low],path[i]=path[i],path[low] }"
    counterfactual:
      scenario: "What if Badger printed from the mutable tile row without copying each completed word?"
      consequence: "Later swaps would change earlier results or lose a finished permutation."
  anchor:
    technique: "byte-slice swap-backtracking for string permutations"
    performer: "badger"
    action: "Badger swaps one lowercase letter tile into the next fixed printing slot."
    apparatus: "a catacomb word-printing press with three lowercase letter tiles a,b,c, a fixed-left-slot swap lever, and six distinct three-letter slips"
    expression: "the same three letter tiles yield six different words while every swap is undone before the next print"
  support:
    - owner: buffer
      performer: buffer
      doing: "Holding a c tile by the input row without touching the swap press."
      face: "Eyes on the fixed-left-slot lever."
  witness: null
  data:
    representation: "Each lowercase tile is a byte from the string; a completed row is copied as one output string."
    input_sample: "s=\"abc\""
    solution_target: "[\"abc\",\"acb\",\"bac\",\"bca\",\"cba\",\"cab\"] (any order)"
  visible_motion: "Only the middle Badger echo performs the active step: Badger swaps one lowercase letter tile into the next fixed printing slot. The earlier and final echoes remain frozen."
  sensory_tells:
    - "Two letter tiles clack as they exchange press slots."
    - "The press leaves a damp ink impression on each completed slip."
  event_effects:
    - event: "Dry six completed strings"
      evidence: "Six distinct three-letter slips dry in the far alcove."
      effect: "Each full byte-row is converted to a distinct output string."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
