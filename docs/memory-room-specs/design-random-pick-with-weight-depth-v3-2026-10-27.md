# Random Pick with Weight — the neighborhood raffle roll

A daily-life Design room. The visible objects cue the mechanism before the name or domain is revealed.

```yaml
room:
  problem: prep-design-random-pick-with-weight
  id: random-pick-with-weight-depth-v3-2026-10-27
  source_room_id: prep-design-random-pick-with-weight
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/design-random-pick-with-weight-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: "constructor O(n); pick O(log n)"
    space: "O(n)"
    friction_model: "one full setup pass across ticket stretches, then a halving caliper search for each draw"
  setting: sunlit-linear-pantry-raffle-counter
  setting_line: "A neighborhood raffle booth holds one uninterrupted roll of paper tickets divided into unequal family stretches, with cumulative brass end-posts and one closing caliper."
  temporal_mode: three-zone-depth
  style_mode: grounded-physical
  inference_prompts:
    problem_name: "What problem makes one uniformly dropped bead favor a family with a longer owned ticket stretch?"
    domain: "Why is this weighted sampling with prefix totals and a lower-bound search rather than counting individual tickets each time?"
    visible_evidence: "Unequal contiguous ticket lengths, a uniformly placed bead, ordered end-posts, and Tya's single closing divider."
  depth_layout:
    foreground: "Little canonical Tya lays four unequal ticket stretches along one straight roll; each family's last ticket has an end-post."
    midground: "A bead rests inside the longest stretch after one uniform drop over all ticket positions."
    background: "Full-size Tya closes one brass caliper onto the first end-post covering the bead; the matching prize hatch is open."
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "p := make([]int, len(w)); p[0] = w[0]; for i := 1; i < len(w); i++ { p[i] = p[i-1] + w[i] }"
        visible_proof: "Little canonical Tya lays four unequal ticket stretches along one straight roll; each family's last ticket has an end-post."
        handoff: "The prefix totals now locate each stretch's last ticket."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "target := rand.Intn(s.prefix[len(s.prefix)-1]) + 1"
        visible_proof: "A bead rests inside the longest stretch after one uniform drop over all ticket positions."
        handoff: "A draw over the entire total needs its containing stretch."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return sort.SearchInts(s.prefix, target)"
        visible_proof: "Full-size Tya closes one brass caliper onto the first end-post covering the bead; the matching prize hatch is open."
        handoff: "Sorted end-posts allow a halving search for the first covering prefix."
  causal_inference:
    visual_paradox: "A bead thrown uniformly across the roll favors the longer owned stretch without any bias in the throw."
    constraint_question: "Which physical boundary tells Tya who owns the ticket under the bead?"
    invariant_rule: "The owner's index is the first cumulative weight at least the uniform target in [1,total]."
    code_mapping: "return sort.SearchInts(s.prefix, target)"
    counterfactual:
      scenario: "What if Tya drew a family uniformly rather than a ticket position?"
      consequence: "Every family would have equal chance despite unequal ticket stretches."
  anchor:
    technique: "prefix sums and binary lower bound"
    performer: tya
    action: "Only one brass caliper arm closes toward the first end-post at or beyond the bead."
    apparatus: "one continuous ticket roll, unequal family stretches, cumulative end-posts, bead and brass divider"
    expression: "focused suspense as the bead settles"
  witness: null
  data:
    representation: "real paper ticket lengths proportional to weights; no numeric labels are required in the painting"
    input_sample: "weights [3,1,4,2], totals [3,4,8,10], fixed draw 7"
    solution_target: "return index 2 for fixed draw 7"
  visible_motion: "Only one brass caliper arm closes toward the first end-post at or beyond the bead."
  sensory_tells:
    - "the tiny prize bell's brass rim is frozen in vibration"
    - "paper ticket fibers curl beside the bead"
  event_effects:
    - event: "the bead lands inside the long third stretch"
      evidence: "that stretch occupies more individual ticket positions than the short second stretch"
      effect: "the third family owns the drawn ticket and its prize hatch opens"
  trap: null
```

The question about the problem name is held until after the learner inspects the painting. The technical trace and code are revealed in the room’s implementation steps.
