# Reverse Number — a physical invariant in the Math wing

The learner watches bruno act in model train turntable with digit cars, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-reverse-number
  id: math-reverse-number-depth-v3-2026-10-27
  source_room_id: prep-math-reverse-number
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/math-reverse-number-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(log10 n)
    space: O(1)
    friction_model: Repeatedly pop the last decimal digit with %10 and append to rev
      with rev*10+digit; restore sign afterward.
  setting: model train turntable with digit cars
  setting_line: model train turntable with digit cars
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which car should Bruno move first to reverse the digits?
    domain_question: Which car should Bruno move first to reverse the digits?
    physical_evidence: The reversed train starts with a zero car, but numeric value
      discards a leading zero.
    reveal: Reverse Number — Pop decimal digits into reverse
  depth_layout:
    foreground: n=4730 → 374
    midground: Bruno lifts the zero car from the train’s tail and begins the reverse
      train.
    background: The reversed train starts with a zero car, but numeric value
      discards a leading zero.
  code_stages:
    - zone: foreground
      code_mapping: "neg:=n<0; if neg { n=-n }; rev:=0"
      visible_proof: n=4730 → 374. The complete sample remains visible.
      handoff: The reversed train starts with a zero car, but numeric value discards a
        leading zero.
    - zone: midground
      code_mapping: "for n>0 { rev=rev*10+n%10; n/=10 }"
      visible_proof: Pop 0→rev0,n473; pop3→rev3,n47; pop7→rev37,n4; pop4→rev374,n0.
        Leading zero vanishes.
      handoff: Repeatedly pop the last decimal digit with %10 and append to rev with
        rev*10+digit; restore sign afterward.
    - zone: background
      code_mapping: "if neg { return -rev }; return rev"
      visible_proof: The reversed number is 374.
      handoff: Pop 0→rev0,n473; pop3→rev3,n47; pop7→rev37,n4; pop4→rev374,n0. Leading
        zero vanishes.
  causal_inference:
    visual_paradox: The reversed train starts with a zero car, but numeric value
      discards a leading zero.
    constraint_question: Which car should Bruno move first to reverse the digits?
    invariant_rule: Repeatedly pop the last decimal digit with %10 and append to rev
      with rev*10+digit; restore sign afterward.
    code_mapping: "neg:=n<0; if neg { n=-n }; rev:=0; for n>0 { rev=rev*10+n%10; n/=10 }; if neg { return -rev }; return rev"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Keeping the leading zero as a place-value digit would treat 0374 as
        a distinct integer.
  anchor:
    technique: Pop decimal digits into reverse
    performer: bruno
    action: Bruno lifts the zero car from the train’s tail and begins the reverse
      train.
    apparatus: model train turntable with digit cars
    expression: The reversed train starts with a zero car, but numeric value
      discards a leading zero.
  witness: null
  data:
    representation: model train turntable with digit cars
    input_sample: n=4730
    worked_trace: Pop 0→rev0,n473; pop3→rev3,n47; pop7→rev37,n4; pop4→rev374,n0.
      Leading zero vanishes.
    solution_target: "374"
  visible_motion: Bruno lifts the zero car from the train’s tail and begins the reverse train.
  sensory_tells:
    - Train couplings clink as Bruno reverses the cars.
    - A wheel squeaks on the turntable.
  texture_details:
    - wheel axle grease
    - chipped paint
    - rail dust
    - brass coupling scratch
    - ticket paper fray
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
