# Random Number — a physical invariant in the Math wing

The learner watches bruno act in board-game table with a six-faced die, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-random-number
  id: math-random-number-depth-v3-2026-10-27
  source_room_id: prep-math-random-number
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/math-random-number-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(1)
    space: O(1)
    friction_model: Normalize the endpoints, draw one uniformly from width
      high-low+1, then add the lower bound; a fixed seed replays this example.
  setting: board-game table with a six-faced die
  setting_line: board-game table with a six-faced die
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How does Bruno make a fair inclusive die from reversed bounds?
    domain_question: How does Bruno make a fair inclusive die from reversed bounds?
    physical_evidence: The endpoint cards arrive backward, yet the die must still
      have six equally likely faces.
    reveal: Random Number — Seeded inclusive uniform interval
  depth_layout:
    foreground: minVal=6, maxVal=1, seed=42 → 6 for this seed
    midground: Bruno swaps the endpoint tags and rolls the seeded die to face six.
    background: The endpoint cards arrive backward, yet the die must still have six
      equally likely faces.
  code_stages:
    - zone: foreground
      code_mapping: "rng:=rand.New(rand.NewSource(seed))"
      visible_proof: minVal=6, maxVal=1, seed=42 → 6 for this seed. The complete sample
        remains visible.
      handoff: The endpoint cards arrive backward, yet the die must still have six
        equally likely faces.
    - zone: midground
      code_mapping: "if minVal>maxVal { minVal,maxVal=maxVal,minVal }"
      visible_proof: Swap endpoints to1 and6; width6; a Go RNG with seed42 draws
        Intn(6)=5, so 1+5=6.
      handoff: Normalize the endpoints, draw one uniformly from width maxVal-minVal+1, then
        add the lower bound; a fixed seed replays this example.
    - zone: background
      code_mapping: "return minVal+rng.Intn(maxVal-minVal+1)"
      visible_proof: Seed 42 replays a roll of 6 in the inclusive interval 1..6.
      handoff: Swap endpoints to1 and6; width6; a Go RNG with seed42 draws Intn(6)=5,
        so 1+5=6.
  causal_inference:
    visual_paradox: The endpoint cards arrive backward, yet the die must still have
      six equally likely faces.
    constraint_question: How does Bruno make a fair inclusive die from reversed bounds?
    invariant_rule: Normalize the endpoints, draw one uniformly from width
      high-low+1, then add the lower bound; a fixed seed replays this example.
    code_mapping: "rng:=rand.New(rand.NewSource(seed)); if minVal>maxVal { minVal,maxVal=maxVal,minVal }; return minVal+rng.Intn(maxVal-minVal+1)"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Using high-low instead of high-low+1 would never roll the upper endpoint.
  anchor:
    technique: Seeded inclusive uniform interval
    performer: bruno
    action: Bruno swaps the endpoint tags and rolls the seeded die to face six.
    apparatus: board-game table with a six-faced die
    expression: The endpoint cards arrive backward, yet the die must still have six
      equally likely faces.
  witness: null
  data:
    representation: board-game table with a six-faced die
    input_sample: minVal=6, maxVal=1, seed=42
    worked_trace: Swap endpoints to1 and6; width6; a Go RNG with seed42 draws
      Intn(6)=5, so 1+5=6.
    solution_target: 6 for this seed
  visible_motion: Bruno swaps the endpoint tags and rolls the seeded die to face six.
  sensory_tells:
    - The die rattles across felt.
    - A brass seed key taps the replay ticket.
  texture_details:
    - die corner chip
    - felt mat lint
    - brass key scratch
    - paper replay ticket
    - wood grain
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
