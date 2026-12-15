# Amount of New Area Painted Each Day — Sweep Line / jump array

A test-only Design Memory Room. The scene asks the learner to infer its name and domain before revealing the implementation.

```yaml
room:
  problem: prep-design-amount-of-new-area-painted-each-day
  id: design-amount-new-area-painted-depth-v3-2026-10-27
  source_room_id: prep-design-amount-of-new-area-painted-each-day
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/design-amount-new-area-painted-depth-v4-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Hard
  setting: sunlit-linear-pantry-fence-workshop
  setting_line: "Bruno moves along a household fence: old blue boards carry one spring arrow toward the next candidate, and the far bare board is taking the only fresh brushstroke."
  temporal_mode: three-zone-depth
  style_mode: grounded-physical
  depth_layout:
    foreground: "Previously painted equal-width boards and the queued new daily stretch."
    midground: "One hinged jump arrow over old paint; Bruno saves its prior direction before repointing."
    background: "A single bare board receives new blue paint and counts toward this day."
  name_domain_inference:
    ask_problem: "What coding problem would make this household event happen?"
    ask_domain: "Which algorithm or data structure explains the physical constraint?"
    physical_evidence: "The old blue boards, one bent spring arrow, and the isolated bare board signal repeated daily interval painting and a jump over previously covered units."
    reveal_problem: "Amount of New Area Painted Each Day"
    reveal_domain: "Sweep Line / jump array"
  causal_inference:
    visual_paradox: "Old paint throws Bruno's brush forward, yet a bare board inside today's range is not skipped."
    constraint_question: "Why must Bruno follow the old arrow before pointing it to today's end?"
    invariant_rule: "For a finished day, every jump over a painted run lands at its next possible bare cell; fresh cells are counted once."
    code_mapping: "next := jump[i]; jump[i] = r; i = next"
    counterfactual:
      scenario: "What if Bruno leapt directly to today's end on the first painted board?"
      consequence: "In [[1,4],[2,5]], he would miss bare board 4 and report zero new boards on day two."
  anchor:
    technique: "Sweep Line / jump array"
    performer: bruno
    action: "paint only the first bare board after the old spring arrow"
    apparatus: "equal-width fence boards, fresh paint, and one hinged jump arrow"
    expression: "Focused on the one constrained physical decision."
  witness: null
  visible_motion: "paint only the first bare board after the old spring arrow"
  sensory_tells:
    - "suspended droplets around Bruno's single moving brush"
    - "fine vibration marks around the spring arrow"
  event_effects: []
  data:
    representation: "one physical plank per half-open unit and a jump arrow for each painted plank"
    input_sample: "paint=[[1,4],[2,5]]"
    solution_target: "[3,1]"
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.60
        width_ratio: 0.60
        code_mapping: "jump := make([]int, maxR+1); res := make([]int, len(paint))"
        visible_proof: "The smallest Bruno stands by prior blue boards and the queued new stretch."
        handoff: "Today's interval [l,r) starts at its first board."
      - zone: midground
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if jump[i] == 0 { jump[i] = i + 1; cnt++; i++ } else { next := jump[i]; jump[i] = r; i = next }"
        visible_proof: "The middle Bruno follows the old spring arrow before repointing it."
        handoff: "The saved next position reaches the first still-unpainted board."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "jump[i] = i + 1; cnt++; i++; res[day] = cnt"
        visible_proof: "The largest Bruno paints the bare board, leaving already blue boards untouched."
        handoff: "The counted fresh boards yield day totals [3,1]."
  trap: null
```

The input and answer above are the technical trace. The painting uses physical props instead of printed numbers.
