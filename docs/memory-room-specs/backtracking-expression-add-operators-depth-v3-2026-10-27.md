# Expression Add Operators — a physical invariant

Expression Add Operators uses Badger as the scene owner. The 2+3×2 receipt reads eight because the clutch replaces the previous term before multiplication.

```yaml
room:
  problem: "imp-31-expression-add-operators"
  id: "backtracking-expression-add-operators-depth-v3-2026-10-27"
  source_room_id: "imp-31-expression-add-operators"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-expression-add-operators-buffer-v6-2026-10-29.png"
  publication_state: "test"
  plate_review: "full-and-card-reviewed"
  difficulty: "Hard"
  complexity:
    time: "O(4^n·n) worst case"
    space: "O(n) auxiliary, excluding output"
    friction_model: "Carry the current total and last signed operand; multiplication replaces that operand with its product, while split choices cannot form leading-zero operands."
  setting: "catacomb-maze-arithmetic-toll-gate"
  setting_line: "a slate catacomb arithmetic tollbooth with three digit tiles, plus/minus/multiply brass gears, a previous-operand clutch, and two target-eight receipts"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "copper filings around the gear axle"
    - "grease in the clutch teeth"
    - "chalk scuffs beside the target dial"
    - "felt friction pad under a digit tile"
    - "creased paper on the receipt roll"
  learner_inference:
    problem_name_question: "What task inserts operations between the fixed 2,3,2 tiles to reach eight?"
    domain_question: "Which recursive state lets the gear replace the previous term when multiplication is chosen?"
    physical_evidence: "A previous-term clutch moves 3 out before the 3×2 gear engages, while two accepted receipts reach the eight dial."
    reveal: "Expression Add Operators — DFS and Backtracking"
  depth_layout:
    foreground: "Badger lays the 2,3,2 tiles beside a target-eight dial; Buffer holds a separate 2 tile, and a flank trap offers a completed seven receipt."
    midground: "He tries digit splits and inserts +, -, or × while preserving the last signed operand."
    background: "Two successful expression receipts hang under the target-eight light."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: 'res := []string{}; btAddOperators(num, target, 0, "", 0, 0, &res)'
        visible_proof: "Badger sets the three ordered digit tiles at the toll gate."
        handoff: "For num 232 and target 8, no split may reorder the digits."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for i := idx; i < len(num); i++ { if i > idx && num[idx] == '0' { break }; sub := num[idx:i+1]; val, _ := strconv.Atoi(sub); if idx == 0 { btAddOperators(num, target, i+1, sub, val, val, res) } else { btAddOperators(num, target, i+1, path+\"+\"+sub, eval+val, val, res); btAddOperators(num, target, i+1, path+\"-\"+sub, eval-val, -val, res); btAddOperators(num, target, i+1, path+\"*\"+sub, eval-prev+prev*val, prev*val, res) } }"
        visible_proof: "Badger reverses the last term's brass gear before turning a multiplication gear."
        handoff: "For 2+3*2, replace previous +3 by +6: 2+3-3+6=8."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if idx == len(num) { if eval == target { *res = append(*res, path) }; return }; return res"
        visible_proof: "Only the two eight-valued receipts hang beneath the dial; a seven-valued receipt remains in Destiny's flank recess."
        handoff: "Return 2+3*2 and 2*3+2; reject the completed 2+3+2 because it evaluates to seven."
  causal_inference:
    visual_paradox: "the plus receipt 2+3×2 reads eight even though a left-to-right toll wheel would read ten"
    constraint_question: "How does Badger preserve multiplication precedence while inserting operators between digit tiles?"
    invariant_rule: "Carry the current total and last signed operand; multiplication replaces that operand with its product, while split choices cannot form leading-zero operands."
    code_mapping: "dfs(j,expr+\"*\"+part,total-prev+prev*v,prev*v)"
    counterfactual:
      scenario: "What if Badger simply multiplied the running total by the next tile?"
      consequence: "2+3×2 would become 10 instead of 8, so a valid expression would be missed."
  anchor:
    technique: "DFS digit splits with last-operand multiplication adjustment"
    performer: "badger"
    action: "Badger reverses the last term's gear before engaging multiplication on the new digit tile."
    apparatus: "a slate catacomb arithmetic tollbooth with three digit tiles, plus/minus/multiply brass gears, a previous-operand clutch, and two target-eight receipts"
    expression: "the plus receipt 2+3×2 reads eight even though a left-to-right toll wheel would read ten"
  support:
    - owner: buffer
      performer: buffer
      doing: "Holding one 2 tile beside the ordered 232 input."
      face: "Eyes on the expression gear train."
  witness: null
  data:
    representation: "Three digit tiles form num; a brass gear inserted between digits is an operator, and the target dial reads the computed value."
    input_sample: "num=\"232\", target=8"
    solution_target: "[\"2+3*2\",\"2*3+2\"] (any order)"
  visible_motion: "Only the middle Badger echo operates the previous-term clutch; the other echoes, Buffer, Destiny, and receipts stay fixed."
  sensory_tells:
    - "The engaged brass clutch shows a tight vibration ripple."
    - "Copper filings hang in a tiny puff above the gear teeth."
  event_effects:
    - event: "A complete expression reaches the target dial."
      evidence: "For num=232, 2+3*2 and 2*3+2 evaluate to eight; 2+3+2 evaluates to seven."
      effect: "The target check saves the two eight-valued receipts and returns without saving the seven-valued one."
  trap:
    wrong_approach: "Append a completed expression without checking whether its evaluated total equals target."
    manifestation: "Destiny offers the completed 2+3+2 receipt stamped seven from the boarded flank door; the eval==target guard keeps it off the target-eight rack."
```

The reviewed 1536×1024 plate remains a local test candidate. Its two accepted receipts, rejected completed receipt, and three complete Hard rug stripes were checked at full and card size.
