# Check if Word Can Be Placed in Crossword — a physical invariant in the Matrices wing

The learner watches dex act in bookshop crossword desk with a four-by-four board, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-matrices-check-if-word-can-be-placed-in-crossword
  id: matrices-crossword-fit-depth-v3-2026-10-27
  source_room_id: prep-matrices-check-if-word-can-be-placed-in-crossword
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/matrices-crossword-fit-depth-v5-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(mn·L) worst case
    space: O(L) slot
    friction_model: "Split rows and columns at # boundaries; a slot must have exactly word length and match every nonblank letter in forward or reverse order."
  setting: bookshop crossword desk with a four-by-four board
  setting_line: bookshop crossword desk with a four-by-four board
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can a slot accept a word backward without crossing blocked cells or mismatching fixed letters?
    domain_question: How can a slot accept a word backward without crossing blocked cells or mismatching fixed letters?
    physical_evidence: The word cat fits bottom-to-top even though the visible slot reads blank,a,c from top to bottom.
    reveal: Check if Word Can Be Placed in Crossword — Exact bounded slot and reverse match
  depth_layout:
    foreground: "The four-by-four board has o at (0,1), a at (2,3), c at (3,3), and five # walls."
    midground: Dex writes t into the open square above a and c on the right edge.
    background: The word cat fits bottom-to-top even though the visible slot reads blank,a,c from top to bottom.
  code_stages:
    - zone: foreground
      code_mapping: "m, n, wLen := len(board), len(board[0]), len(word)"
      visible_proof: "word cat, board [blank,o,blank,# / #,blank,#,blank / blank,blank,blank,a / #,#,blank,c] → true. The four-by-four board has o at (0,1), a at (2,3), c at (3,3), and five # walls."
      handoff: Rightmost column slot is blank,a,c from top to bottom; reverse placement c,a,t from bottom to top fills its blank with t.
    - zone: midground
      code_mapping: "if len(seg) != wLen { return false }; fwd, bwd := true, true"
      visible_proof: The right-edge slot has length3 and fixed a,c compatible with reverse cat.
      handoff: "Split rows and columns at # boundaries; a slot must have exactly word length and match every nonblank letter in forward or reverse order."
    - zone: background
      code_mapping: "if seg[i] != ' ' && seg[i] != word[i] { fwd = false }; if seg[i] != ' ' && seg[i] != word[wLen-1-i] { bwd = false }; return fwd || bwd"
      visible_proof: "Bottom-to-top c,a,t fits, and the top # bounds the slot exactly."
      handoff: Rightmost column slot is blank,a,c from top to bottom; reverse placement c,a,t from bottom to top fills its blank with t.
  causal_inference:
    visual_paradox: The word cat fits bottom-to-top even though the visible slot reads blank,a,c from top to bottom.
    constraint_question: How can a slot accept a word backward without crossing blocked cells or mismatching fixed letters?
    invariant_rule: "Split rows and columns at # boundaries; a slot must have exactly word length and match every nonblank letter in forward or reverse order."
    code_mapping: "m, n, wLen := len(board), len(board[0]), len(word); if len(seg) != wLen { return false }; fwd, bwd := true, true; if seg[i] != ' ' && seg[i] != word[i] { fwd = false }; if seg[i] != ' ' && seg[i] != word[wLen-1-i] { bwd = false }; return fwd || bwd"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Checking only left-to-right would miss this valid bottom-to-top placement.
  anchor:
    technique: Exact bounded slot and reverse match
    performer: dex
    action: Dex writes t into the open square above a and c on the right edge.
    apparatus: bookshop crossword desk with a four-by-four board
    expression: The word cat fits bottom-to-top even though the visible slot reads blank,a,c from top to bottom.
  witness: null
  data:
    representation: bookshop crossword desk with a four-by-four board
    input_sample: "word cat, board [blank,o,blank,# / #,blank,#,blank / blank,blank,blank,a / #,#,blank,c]"
    worked_trace: Rightmost column slot is blank,a,c from top to bottom; reverse placement c,a,t from bottom to top fills its blank with t.
    solution_target: "true"
  visible_motion: Dex writes t into the open square above a and c on the right edge.
  sensory_tells:
    - Graphite rasps into the final blank.
    - The wooden crossword border clicks under Dex's pencil.
  texture_details:
    - paper grain
    - graphite dust
    - wooden border scratches
    - wool seam
    - eraser chips
  event_effects: []
  trap: Destiny peers from a small upper-right hatch beside the rejected CAT / 2 cells slot; a run shorter than the three-letter word returns false before any letters are placed.
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
