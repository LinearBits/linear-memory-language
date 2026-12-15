# Hamming Distance — a physical invariant in the Math wing

The learner watches leo act in repair bench with two three-lamp panels, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-hamming-distance
  id: math-hamming-distance-depth-v3-2026-10-27
  source_room_id: prep-math-hamming-distance
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/math-hamming-distance-leo-v5-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(1)
    space: O(1)
    friction_model: XOR marks exactly the bit positions that differ; n&(n-1) counts
      one marked bit per turn.
  setting: repair bench with two three-lamp panels
  setting_line: repair bench with two three-lamp panels
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which lamp positions disagree between the two panels?
    domain_question: Which lamp positions disagree between the two panels?
    physical_evidence: Only the two end lamps disagree, while the middle matching
      lamps vanish from comparison.
    reveal: Hamming Distance — Count differing XOR bits
  depth_layout:
    foreground: x=1 (001), y=4 (100) → 2
    midground: Leo switches off the second XOR lamp and the difference counter
      reaches two.
    background: Only the two end lamps disagree, while the middle matching lamps
      vanish from comparison.
  code_stages:
    - zone: foreground
      code_mapping: different:=x^y; count:=0
      visible_proof: x=1 (001), y=4 (100) → 2. The complete sample remains visible.
      handoff: Only the two end lamps disagree, while the middle matching lamps vanish
        from comparison.
    - zone: midground
      code_mapping: for different!=0 { different &= different-1; count++ }
      visible_proof: XOR 001^100=101; clear low set bit to 100 count1; clear again to
        000 count2.
      handoff: XOR marks exactly the bit positions that differ; n&(n-1) counts one
        marked bit per turn.
    - zone: background
      code_mapping: return count
      visible_proof: Two lamp positions differ.
      handoff: XOR 001^100=101; clear low set bit to 100 count1; clear again to 000
        count2.
  causal_inference:
    visual_paradox: Only the two end lamps disagree, while the middle matching lamps
      vanish from comparison.
    constraint_question: Which lamp positions disagree between the two panels?
    invariant_rule: XOR marks exactly the bit positions that differ; n&(n-1) counts
      one marked bit per turn.
    code_mapping: for different!=0 { different &= different-1; count++ }; return count
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Counting lit bulbs separately in each panel would not identify
        positions where they differ.
  anchor:
    technique: Count differing XOR bits
    performer: leo
    action: Leo switches off the second XOR lamp and the difference counter reaches
      two.
    apparatus: repair bench with two three-lamp panels
    expression: Only the two end lamps disagree, while the middle matching lamps
      vanish from comparison.
  witness: null
  data:
    representation: repair bench with two three-lamp panels
    input_sample: x=1 (001), y=4 (100)
    worked_trace: XOR 001^100=101; clear low set bit to 100 count1; clear again to
      000 count2.
    solution_target: "2"
  visible_motion: Leo switches off the second XOR lamp and the difference counter reaches two.
  sensory_tells:
    - A switch crackles as the second mismatch clears.
    - Copper contact springs back against bakelite.
  texture_details:
    - glass lamp seam
    - copper contact tarnish
    - bakelite scratch
    - wire bend
    - paper label fuzz
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
