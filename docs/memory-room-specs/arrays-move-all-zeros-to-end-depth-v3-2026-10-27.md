# Move All Zeros to End — a physical array invariant

The learner sees the everyday action before naming the problem or domain. The only performer is a retained LinearBits character; the code cues follow the Go reference solution.

```yaml
room:
  problem: "prep-arrays-move-all-zeros-to-end"
  id: "arrays-move-all-zeros-to-end-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-move-all-zeros-to-end"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-move-all-zeros-to-end-depth-v4-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Stable in-place compaction"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "One linear runway or linked track is traversed once: the family marble tray with colored live marbles, dull zero plugs, and a compact front run"
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "the family marble tray with colored live marbles, dull zero plugs, and a compact front run"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "How can colored marbles keep their order while cork plugs collect at the back?"
    domain_question: "What stable-compaction array domain uses a read pass and a write position?"
    physical_evidence: "every colored marble keeps its original relative order although gaps vanish and all cork plugs finish at the back"
    reveal: "Move All Zeros to End — Arrays · Stable in-place compaction"
  depth_layout:
    foreground: "Colored marbles and dull plugs still share the unprocessed right side."
    midground: "Red, green, and blue marbles stay in order as H fills the next open front slot."
    background: "Only dull cork plugs remain beyond the last colored marble."
  implementation_sequence:
    performer: "h"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        label: "Read every original cubby once"
        code_mapping: "w:=0; for _,v:=range nums { if v!=0 {"
        visible_proof: "Colored marbles and dull plugs still share the unprocessed right side."
        handoff: "Skip zero values without advancing the write position."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        label: "Write each nonzero marble into the next front slot"
        code_mapping: "nums[w]=v; w++ } }"
        visible_proof: "Red, green, and blue marbles stay in order as H fills the next open front slot."
        handoff: "[0,3,0,5,1,0,2] places [3,5,1,2] at the front before zero filling."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        label: "Turn every remaining cubby into zero"
        code_mapping: "for i:=w;i<len(nums);i++ { nums[i]=0 }"
        visible_proof: "Only dull cork plugs remain beyond the last colored marble."
        handoff: "The final array is [3,5,1,2,0,0,0]."
  causal_inference:
    visual_paradox: "every colored marble keeps its original relative order although gaps vanish and all cork plugs finish at the back"
    constraint_question: "How can colored marbles keep their order while cork plugs collect at the back?"
    invariant_rule: "The read cursor scans original values; w advances only for a nonzero write, and every suffix position after w becomes zero."
    code_mapping: "nums[w]=v; w++ } }"
    counterfactual:
      scenario: "H swaps an arbitrary cork plug with a later marble."
      consequence: "Colored marbles can reverse their original order."
  anchor:
    technique: "stable write-pointer compaction followed by zero fill"
    performer: "h"
    action: "H moves one encountered colored marble into the next leftmost live cubby."
    apparatus: "the family marble tray with colored live marbles, dull zero plugs, and a compact front run"
    expression: "H slides the next colored marble into the compact left run of one tray; cork plugs wait at the far-right end."
  data:
    representation: "Colored live marbles and dull zero plugs in a slotted family tray"
    input_sample: "nums=[0,3,0,5,1,0,2]"
    solution_target: "[3,5,1,2,0,0,0]"
  visible_motion: "H moves one encountered colored marble into the next leftmost live cubby."
  sensory_tells:
    - "A glass marble clinks in its cubby."
    - "Dry wood dust follows the sliding marble."
  event_effects: []
  trap: null
```

Published after full-size and gallery-size review of the cast, physical action, sample trace, and hotspot placement on 2026-10-30.
