# Log Two — a physical invariant in the Math wing

Ness halves a 37-card deck on the felt while six labeled piles show the five integer cuts to one. Destiny watches from a separate invalid-input hatch.

```yaml
room:
  problem: prep-math-log-two
  id: math-log-two-depth-v3-2026-10-27
  source_room_id: prep-math-log-two
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/math-log-two-depth-v6-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Easy
  complexity:
    time: O(log n)
    space: O(1)
    friction_model: Repeated integer division by two counts how many powers of two
      fit before n reaches one.
  setting: card table with a thirty-seven-card deck
  setting_line: card table with a thirty-seven-card deck
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What whole-number base-two logarithm does the 37-card deck represent?
    domain_question: How many halvings can Ness make before only one card remains?
    physical_evidence: The piles read 37,18,9,4,2,1 with five cut arrows;
      the separate hatch warns that n=0 returns −1.
    reveal: Log Two — Count halving cuts to one
  depth_layout:
    foreground: n=37 → 5
    midground: Ness makes the fifth cut and leaves one card on the felt.
    background: A neutral woven rug beneath Ness and the card table shows one complete dark border stripe.
  code_stages:
    - zone: foreground
      code_mapping: 'if n<=0 { return -1 }; bits:=0'
      visible_proof: n=37 → 5. The complete sample remains visible.
      handoff: Five cuts reduce thirty-seven cards to one even though thirty-seven is
        not a power of two.
    - zone: midground
      code_mapping: 'for n>1 { n>>=1; bits++ }'
      visible_proof: 37→18→9→4→2→1 takes five integer halvings; floor(log2 37)=5.
      handoff: Repeated integer division by two counts how many powers of two fit
        before n reaches one.
    - zone: background
      code_mapping: return bits
      visible_proof: The integer base-two logarithm of 37 is 5.
      handoff: 37→18→9→4→2→1 takes five integer halvings; floor(log2 37)=5.
  causal_inference:
    visual_paradox: Five cuts reduce thirty-seven cards to one even though
      thirty-seven is not a power of two.
    constraint_question: How many halvings can Ness make before only one card remains?
    invariant_rule: Repeated integer division by two counts how many powers of two
      fit before n reaches one.
    code_mapping: 'if n<=0 { return -1 }; bits:=0; for n>1 { n>>=1; bits++ }; return bits'
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Rounding up at each cut would give a different count for values
        between powers of two.
  anchor:
    technique: Count halving cuts to one
    performer: ness
    action: Ness makes the fifth cut and leaves one card on the felt.
    apparatus: card table with a thirty-seven-card deck
    expression: Five cuts reduce thirty-seven cards to one even though thirty-seven
      is not a power of two.
  witness: null
  data:
    representation: card table with a thirty-seven-card deck
    input_sample: n=37
    worked_trace: 37→18→9→4→2→1 takes five integer halvings; floor(log2 37)=5.
    solution_target: "5"
  visible_motion: Ness makes the fifth cut and leaves one card on the felt.
  sensory_tells:
    - Card edges whisper through Ness’s fingers.
    - The final single card taps the felt.
  texture_details:
    - card edge fuzz
    - felt mat wear
    - linen sleeve seam
    - brass card clip
    - pencil tick
    - one complete dark stripe on the neutral woven rug
  event_effects:
    - event: Ness makes the fifth halving cut from the two-card pile.
      evidence: The six piles read 37,18,9,4,2,1 and the cut notebook has five marks.
      effect: One card remains after five integer divisions, so floor(log₂ 37)=5.
  trap: "Destiny peeks from a small separate bookcase hatch marked n=0 → -1. The n<=0 guard returns -1 before the 37-card halving loop; it does not change the five-cut valid trace."
```

The handcrafted 1:12 candidate was reviewed at full and 480px card size for 37→18→9→4→2→1, the n=0 trap, and one complete Easy rug stripe. It remains a local test preview.
