# Student Attendance Record II — State DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-84-student-attendance-record-ii"
  id: "dp-attendance-record-ii-depth-v3-2026-10-27"
  source_room_id: "imp-84-student-attendance-record-ii"
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-attendance-record-ii-depth-v6-2026-10-29.png"
  publication_state: test
  difficulty: Hard
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family school attendance ledger in the subterranean stone archive"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  texture_details:
    - creases in Quest's elongated tan trouser legs
    - scratched brass corners on the six state drawers
    - paper fibers on the daily attendance tickets
    - soot-darkened lantern cages in the stone archive
    - worn stamp handles on the foreground counter
  depth_layout:
    foreground: "Remember whether an absence has been used and the current late streak."
    midground: "Present clears lateness; absence spends the sole absence; late advances a streak shorter than two."
    background: "All legal final absence and lateness states contribute to the answer."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "Two records with the same number of marked days can have different futures because their latest run differs. The stamp can enter only a pocket allowed by the prior record."
    reveal_problem: "Student Attendance Record II"
    reveal_domain: "State DP"
  causal_inference:
    visual_paradox: "Two records with the same number of marked days can have different futures because their latest run differs."
    constraint_question: "Which past information must be carried to decide the next day?"
    invariant_rule: "dp[a][l] counts valid prefixes with a absences and l consecutive trailing lates; present resets l, absent is allowed only from a=0, late increments l only below two."
    code_mapping: "nd[0][1] = dp[0][0]; nd[0][2] = dp[0][1]; nd[1][1] = dp[1][0]; nd[1][2] = dp[1][1]"
    counterfactual:
      scenario: "If trailing late count were discarded?"
      consequence: "A third consecutive late could be accepted even though the award rule forbids it."
  anchor:
    technique: "six-state DP over absence count and trailing lateness"
    performer: "prof-quest"
    action: "Prof. Quest presses one date stamp."
    apparatus: "One date stamp"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Prof. Quest presses one date stamp."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family school attendance ledger in the subterranean stone archive"
    input_sample: "The six ledger pockets represent absence count zero or one crossed with trailing late count zero, one or two."
    solution_target: "The Go implementation sums dp[a][l] modulo the constant."
  trap: null
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
