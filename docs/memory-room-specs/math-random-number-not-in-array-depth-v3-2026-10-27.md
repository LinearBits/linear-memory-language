# Random Number Not in Array — a physical invariant in the Math wing

The learner watches leo act in carnival raffle shelf with ten compartments, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-random-number-not-in-array
  id: math-random-number-not-in-array-depth-v3-2026-10-27
  source_room_id: prep-math-random-number-not-in-array
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/math-random-number-not-in-array-leo-v6-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(maxVal+|blocked|)
    space: O(|blocked|)
    friction_model: Deduplicate in-range blocked values, draw a uniform rank over
      available values, then scan free values until that rank reaches zero.
  setting: carnival raffle shelf with ten compartments
  setting_line: carnival raffle shelf with ten compartments
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which free compartment has the seeded rank after blocked
      numbers are skipped?
    domain_question: Which free compartment has the seeded rank after blocked
      numbers are skipped?
    physical_evidence: A repeated blocked ticket and an out-of-range ticket must not
      remove extra raffle choices.
    reveal: Random Number Not in Array — Uniform rank among unblocked values
  depth_layout:
    foreground: maxVal=9, blocked=[2,5,5,7,12], seed=2 → 6 for this seed
    midground: Leo counts the fifth free compartment and rests his finger on number six.
    background: A repeated blocked ticket and an out-of-range ticket must not remove
      extra raffle choices.
  code_stages:
    - zone: foreground
      code_mapping: "blockedSet:=make(map[int]bool,len(blocked)); for _,v:=range blocked { if v>=0&&v<=maxVal { blockedSet[v]=true } }"
      visible_proof: maxVal=9, blocked=[2,5,5,7,12], seed=2 → 6 for this seed. The
        complete sample remains visible.
      handoff: A repeated blocked ticket and an out-of-range ticket must not remove
        extra raffle choices.
    - zone: midground
      code_mapping: "available:=maxVal+1-len(blockedSet); if available<=0 { return -1 }; rng:=rand.New(rand.NewSource(seed)); k:=rng.Intn(available)"
      visible_proof: Valid blocked set is {2,5,7}; seven values remain. Seed2 draws
        free rank k=4 (zero-based); free walk 0,1,3,4,6 lands on6.
      handoff: Deduplicate in-range blocked values, draw a uniform rank over available
        values, then scan free values until that rank reaches zero.
    - zone: background
      code_mapping: "for v:=0;v<=maxVal;v++ { if blockedSet[v] { continue }; if k==0 { return v }; k-- }; return -1"
      visible_proof: Seed 2 selects number 6 from seven allowed values.
      handoff: Valid blocked set is {2,5,7}; seven values remain. Seed2 draws free
        rank k=4 (zero-based); free walk 0,1,3,4,6 lands on6.
  causal_inference:
    visual_paradox: A repeated blocked ticket and an out-of-range ticket must not
      remove extra raffle choices.
    constraint_question: Which free compartment has the seeded rank after blocked
      numbers are skipped?
    invariant_rule: Deduplicate in-range blocked values, draw a uniform rank over
      available values, then scan free values until that rank reaches zero.
    code_mapping: "blockedSet:=make(map[int]bool,len(blocked)); for _,v:=range blocked { if v>=0&&v<=maxVal { blockedSet[v]=true } }; available:=maxVal+1-len(blockedSet); if available<=0 { return -1 }; rng:=rand.New(rand.NewSource(seed)); k:=rng.Intn(available); for v:=0;v<=maxVal;v++ { if blockedSet[v] { continue }; if k==0 { return v }; k-- }; return -1"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Counting duplicate blocked entries twice would draw from too small
        an interval and bias the result.
  anchor:
    technique: Uniform rank among unblocked values
    performer: leo
    action: Leo counts the fifth free compartment and rests his finger on number six.
    apparatus: carnival raffle shelf with ten compartments
    expression: A repeated blocked ticket and an out-of-range ticket must not remove
      extra raffle choices.
  witness: null
  data:
    representation: carnival raffle shelf with ten compartments
    input_sample: maxVal=9, blocked=[2,5,5,7,12], seed=2
    worked_trace: Valid blocked set is {2,5,7}; seven values remain. Seed2 draws
      free rank k=4 (zero-based); free walk 0,1,3,4,6 lands on6.
    solution_target: 6 for this seed
  visible_motion: Leo counts the fifth free compartment and rests his finger on number six.
  sensory_tells:
    - A raffle ticket tears at its perforation.
    - Leo’s finger taps the sixth compartment.
  texture_details:
    - ticket tear
    - brass shelf scuff
    - chalk tick
    - wood nick
    - wool cuff stitch
  event_effects: []
  trap: "Destiny peeks from a separate boarded hatch marked all 0–9 blocked → -1. The available<=0 guard exits before Leo's valid raffle draw of 6."
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
