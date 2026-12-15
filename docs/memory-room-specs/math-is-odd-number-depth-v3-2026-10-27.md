# Is Odd Number — a physical invariant in the Math wing

The learner watches ness act in card-dealing table for two friends, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-is-odd-number
  id: math-is-odd-number-depth-v3-2026-10-27
  source_room_id: prep-math-is-odd-number
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/math-is-odd-number-depth-v5-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(1)
    space: O(1)
    friction_model: An integer is odd exactly when its least significant bit is one,
      including negative odd values.
  setting: card-dealing table for two friends
  setting_line: card-dealing table for two friends
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Does one card remain after pairing the pile?
    domain_question: Does one card remain after pairing the pile?
    physical_evidence: The last card has no partner even though the rest of the pile
      forms perfect pairs.
    reveal: Is Odd Number — Inspect the low bit
  depth_layout:
    foreground: n=13 → true; n=10 → false; n=-3 → true → true for 13
    midground: Ness sets the thirteenth card aside as the unpaired one.
    background: The last card has no partner even though the rest of the pile forms
      perfect pairs.
  code_stages:
    - zone: foreground
      code_mapping: n:=13
      visible_proof: n=13 → true; n=10 → false; n=-3 → true → true for 13. The
        complete sample remains visible.
      handoff: The last card has no partner even though the rest of the pile forms
        perfect pairs.
    - zone: midground
      code_mapping: lastBit:=n&1
      visible_proof: Thirteen cards leave one unpaired; 13&1=1. Ten cards pair fully;
        10&1=0. Negative -3 also has low bit1.
      handoff: An integer is odd exactly when its least significant bit is one,
        including negative odd values.
    - zone: background
      code_mapping: return lastBit==1
      visible_proof: Thirteen is odd; ten is even; negative three is odd.
      handoff: Thirteen cards leave one unpaired; 13&1=1. Ten cards pair fully;
        10&1=0. Negative -3 also has low bit1.
  causal_inference:
    visual_paradox: The last card has no partner even though the rest of the pile
      forms perfect pairs.
    constraint_question: Does one card remain after pairing the pile?
    invariant_rule: An integer is odd exactly when its least significant bit is one,
      including negative odd values.
    code_mapping: lastBit:=n&1; return lastBit==1
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Checking n%2==1 fails for negative odd numbers in Go because -3%2 is -1.
  anchor:
    technique: Inspect the low bit
    performer: ness
    action: Ness sets the thirteenth card aside as the unpaired one.
    apparatus: card-dealing table for two friends
    expression: The last card has no partner even though the rest of the pile forms
      perfect pairs.
  witness: null
  data:
    representation: card-dealing table for two friends
    input_sample: n=13 → true; n=10 → false; n=-3 → true
    worked_trace: Thirteen cards leave one unpaired; 13&1=1. Ten cards pair fully;
      10&1=0. Negative -3 also has low bit1.
    solution_target: true for 13
  visible_motion: Ness sets the thirteenth card aside as the unpaired one.
  sensory_tells:
    - Cards swish into paired piles.
    - The lone card snaps onto the felt.
  texture_details:
    - card corner wear
    - felt mat fibers
    - brass lamp bezel
    - paper score edge
    - wool sleeve stitch
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
