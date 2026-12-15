# Generate Binary Strings — a physical invariant

Generate Binary Strings uses Badger as the scene owner. Three successive two-way lantern forks yield exactly eight different length-three pennants.

```yaml
room:
  problem: "imp-32-generate-binary-strings"
  id: "backtracking-generate-binary-strings-depth-v3-2026-10-27"
  source_room_id: "imp-32-generate-binary-strings"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-generate-binary-strings-buffer-v6-2026-10-29.png"
  publication_state: "test"
  plate_review: "full-and-card-reviewed"
  difficulty: "Easy"
  complexity:
    time: "O(2^n·n)"
    space: "O(n) auxiliary, excluding output"
    friction_model: "At each of n positions, DFS branches once with 0 and once with 1; only a length-n path is emitted."
  setting: "catacomb-maze-three-binary-lantern-forks"
  setting_line: "a slate catacomb with three successive fork gates, each offering a dark 0 lantern and a lit 1 lantern, plus eight finished signal pennants"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "soot on unlit lantern glass"
    - "brass wick screws on lit lamps"
    - "scuffed stone at each open fork"
    - "fraying pennant thread"
    - "damp slate pebbles along the return trail"
  learner_inference:
    problem_name_question: "What task makes Badger collect every three-position signal made from 0 and 1?"
    domain_question: "Which recursive branching rule explains two valid choices at each fork and eight finished paths?"
    physical_evidence: "Three open paired lantern forks lead to eight unique three-digit pennants, while a fourth tile waits only in Destiny's recess."
    reveal: "Generate Binary Strings — DFS and Backtracking"
  depth_layout:
    foreground: "Badger sees an open dark-0 and lit-1 passage at the first fork; Buffer holds a 0 tile."
    midground: "The active Badger chooses one valid lantern at the second of three fork gates."
    background: "Eight unique three-digit pennants fill the rack; a fourth digit is confined to Destiny's flank trap."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: 'res := make([]string, 0); btBin("", n, &res)'
        visible_proof: "Badger approaches the first pair of dark and lit lanterns."
        handoff: "Each position can hold only 0 or 1."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: 'btBin(path+"0", n, res); btBin(path+"1", n, res)'
        visible_proof: "Both dark-0 and lit-1 passages are open at each fork; Badger turns one middle lantern."
        handoff: "Three independent forks create 2^3 leaves."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if len(path) == n { *res = append(*res, path); return }; return res"
        visible_proof: "Eight distinct three-lantern trails hang as finished pennants."
        handoff: "Save exactly the length-three paths 000, 001, 010, 011, 100, 101, 110, and 111; then return before a fourth choice."
  causal_inference:
    visual_paradox: "three tiny two-way lantern forks fill eight different length-three pennants without any fork being skipped"
    constraint_question: "Why are there exactly 2^n outputs, and how does Badger know a signal is complete?"
    invariant_rule: "At each of n positions, DFS branches once with 0 and once with 1; only a length-n path is emitted."
    code_mapping: 'btBin(path+"0", n, res); btBin(path+"1", n, res); if len(path) == n { *res = append(*res, path); return }'
    counterfactual:
      scenario: "What if Badger stopped after two lantern forks?"
      consequence: "He would produce length-two strings and miss all eight required length-three signals."
  anchor:
    technique: "binary DFS with two choices at every depth"
    performer: "badger"
    action: "Badger toggles one fork lantern and follows its 0 or 1 corridor."
    apparatus: "a slate catacomb with three successive fork gates, each offering a dark 0 lantern and a lit 1 lantern, plus eight finished signal pennants"
    expression: "three tiny two-way lantern forks fill eight different length-three pennants without any fork being skipped"
  support:
    - owner: buffer
      performer: buffer
      doing: "Holding one 0 tile beside the empty signal strip."
      face: "Eyes on the first binary fork."
  witness: null
  data:
    representation: "Each lantern fork is one output character position; unlit is 0 and lit is 1; each finished pennant records a three-bit path."
    input_sample: "n=3"
    solution_target: "[\"000\",\"001\",\"010\",\"011\",\"100\",\"101\",\"110\",\"111\"] (any order)"
  visible_motion: "Only the middle Badger toggles one lantern at the second fork; the other echoes, Buffer, Destiny, and result rack remain static."
  sensory_tells:
    - "The chosen lantern's brass mount shows a tight vibration shimmer."
    - "A small chalk dust puff hangs at Badger's boot on the active fork."
  event_effects:
    - event: "The trail passes its third lantern fork."
      evidence: "For n=3, every path of three 0/1 choices reaches len(path)==n, producing eight distinct paths."
      effect: "Save that three-digit pennant and return to explore another branch."
  trap:
    wrong_approach: "Keep branching after a path already has n=3 digits."
    manifestation: "Destiny peers from a boarded flank door with a fourth 1 tile beside a completed 111 pennant; the len(path)==n guard saves 111 and returns before that extra choice."
```

The reviewed 1536×1024 plate remains a local test candidate. Its three open forks, eight distinct three-digit outputs, guard trap, and one complete Easy rug stripe were checked at full and card size.
