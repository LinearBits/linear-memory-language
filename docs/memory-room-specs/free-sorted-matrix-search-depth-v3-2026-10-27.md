# Search a Sorted Matrix — a physical invariant in the Staircase search wing

The learner sees leo act in brass post-office mailbox wall, infers the problem and method, then reveals the verified Go implementation. This is one frozen moment with one full-size performer.

```yaml
room:
  problem: "sorted-matrix-search-core"
  id: "free-sorted-matrix-search-depth-v3-2026-10-27"
  source_room_id: "sorted-matrix-search-core"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/free-sorted-matrix-search-leo-v6-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(m+n)"
    space: "O(1)"
    friction_model: "Each comparison retires one row or column of the mailbox wall."
  setting: "brass post-office mailbox wall"
  setting_line: "brass post-office mailbox wall"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Which mailbox contains the letter marked 9?"
    domain_question: "Which corner walk can discard an entire sorted row or column per look?"
    physical_evidence: "Leo leaves dozens of numbered mailboxes shut after seeing just five doors."
    reveal: "Search a Sorted Matrix — Staircase search"
  depth_layout:
    foreground: "A satchel carries the target tag 9 toward the five-by-five wall."
    midground: "Footprints run from 15 left through 11 and 7, then down through 8."
    background: "Leo opens the 9 mailbox at row 2, column 2."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "i, j := 0, len(mat[0])-1"
      visible_proof: "The top-right mailbox is the first comparison."
      handoff: "Start at 15 for key 9."
    -
      zone: "midground"
      code_mapping: "if mat[i][j] > key { j-- } else if mat[i][j] < key { i++ }"
      visible_proof: "The stamped trail goes left at 15 and 11, then down at 7 and 8."
      handoff: "Each move eliminates one full line."
    -
      zone: "background"
      code_mapping: "if mat[i][j] == key { return [2]int{i, j} }"
      visible_proof: "The third-row third-column cubby opens at 9."
      handoff: "Return [2,2]."
  causal_inference:
    visual_paradox: "Leo leaves dozens of numbered mailboxes shut after seeing just five doors."
    constraint_question: "Why does a too-large or too-small corner value rule out an entire column or row?"
    invariant_rule: "At the top-right of the remaining rectangle, larger means the current column cannot hold the key; smaller means the current row cannot hold it."
    code_mapping: "if mat[i][j] > key { j-- } else if mat[i][j] < key { i++ }"
    counterfactual:
      scenario: "What if the decisive constraint were ignored?"
      consequence: "If Leo stepped down after a too-large 15, he would discard the row that contains 9 without ruling it out."
  anchor:
    technique: "Staircase search"
    performer: "leo"
    action: "Leo opens the 9 mailbox after a left-left-down-down walk from the top-right corner."
    apparatus: "brass post-office mailbox wall"
    expression: "Leo leaves dozens of numbered mailboxes shut after seeing just five doors."
  witness: null
  data:
    representation: "brass post-office mailbox wall"
    input_sample: "5x5 rows [1,4,7,11,15]; [2,5,8,12,19]; [3,6,9,16,22]; [10,13,14,17,24]; [18,21,23,26,30], key=9"
    worked_trace: "(0,4)=15 left; (0,3)=11 left; (0,2)=7 down; (1,2)=8 down; (2,2)=9 found."
    solution_target: "[2,2]"
  visible_motion: "Leo opens the 9 mailbox after a left-left-down-down walk from the top-right corner."
  sensory_tells:
    - "Fine paper dust floats in the sunset beam."
    - "The opened brass door gives a short ring."
  texture_details:
    - "scuffed cubby handles"
    - "worn leather satchel seam"
    - "wax seal on the letter"
    - "dust between wood joints"
    - "small chipped enamel address plates"
  event_effects: []
  trap:
    wrong_approach: "Keep stepping left or down after opening target mailbox 9."
    manifestation: "Destiny peeks from the lower-left hatch beside a sealed 9 envelope; the match at row 2 column 2 returns [2,2] immediately."
```

The 1:12 handcrafted candidate was reviewed at full image size for cast identity, the sample values, one active motion, and the causal rule. It remains a local test preview.
