# Factorial Number — a physical invariant in the Math wing

The learner watches bruno act in portrait studio with five miniature friends, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-factorial-number
  id: math-factorial-number-depth-v3-2026-10-27
  source_room_id: prep-math-factorial-number
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/math-factorial-number-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(1)
    friction_model: For each new person, multiply the running arrangements by the
      new number of insertion positions.
  setting: portrait studio with five miniature friends
  setting_line: portrait studio with five miniature friends
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How many places can the next person take in each existing line?
    domain_question: How many places can the next person take in each existing line?
    physical_evidence: Five friends make far more than five lineups because every
      new friend can stand in several positions.
    reveal: Factorial Number — Multiply choices in a photo line
  depth_layout:
    foreground: n=5 → 120
    midground: Bruno shifts the fifth miniature friend into the photo line as the
      counter jumps to 120.
    background: Five friends make far more than five lineups because every new
      friend can stand in several positions.
  code_stages:
    - zone: foreground
      code_mapping: if n < 0 { return 0 }; result := 1
      visible_proof: n=5 → 120. The full physical input stays visible.
      handoff: Five friends make far more than five lineups because every new friend
        can stand in several positions.
    - zone: midground
      code_mapping: for i:=2;i<=n;i++ { result*=i }
      visible_proof: Start 1; multiply by2→2, by3→6, by4→24, by5→120 possible standing orders.
      handoff: For each new person, multiply the running arrangements by the new
        number of insertion positions.
    - zone: background
      code_mapping: return result
      visible_proof: The photo counter reads 120 arrangements.
      handoff: Start 1; multiply by2→2, by3→6, by4→24, by5→120 possible standing orders.
  causal_inference:
    visual_paradox: Five friends make far more than five lineups because every new
      friend can stand in several positions.
    constraint_question: How many places can the next person take in each existing line?
    invariant_rule: For each new person, multiply the running arrangements by the
      new number of insertion positions.
    code_mapping: for i:=2;i<=n;i++ { result*=i }; return result
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Adding five choices rather than multiplying would greatly
        undercount the lineups.
  anchor:
    technique: Multiply choices in a photo line
    performer: bruno
    action: Bruno shifts the fifth miniature friend into the photo line as the
      counter jumps to 120.
    apparatus: portrait studio with five miniature friends
    expression: Five friends make far more than five lineups because every new
      friend can stand in several positions.
  witness: null
  data:
    representation: portrait studio with five miniature friends
    input_sample: n=5
    worked_trace: Start 1; multiply by2→2, by3→6, by4→24, by5→120 possible standing orders.
    solution_target: "120"
  visible_motion: Bruno shifts the fifth miniature friend into the photo line as
    the counter jumps to 120.
  sensory_tells:
    - The camera shutter clicks over the line.
    - Tiny shoes scuff the portrait floor.
  texture_details:
    - tripod screw
    - backdrop linen crease
    - paper photo corner
    - shoe scuff
    - camera bellows seam
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
