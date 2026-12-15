# Sum of Digits — a physical invariant in the Math wing

The learner watches dex act in coin-counting desk with digit coins, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-sum-of-digits
  id: math-sum-of-digits-depth-v3-2026-10-27
  source_room_id: prep-math-sum-of-digits
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/math-sum-of-digits-depth-v5-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(log10 |n|)
    space: O(1)
    friction_model: Remove the sign, repeatedly take n%10 and divide by10, adding
      each decimal digit once.
  setting: coin-counting desk with digit coins
  setting_line: coin-counting desk with digit coins
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which parts of the paper number are countable digits?
    domain_question: Which parts of the paper number are countable digits?
    physical_evidence: The red minus sticker changes the whole number’s sign but
      contributes no digit to the sum.
    reveal: Sum of Digits — Peel sign then add decimal digits
  depth_layout:
    foreground: n=-4907 → 20
    midground: Dex peels the minus sticker and drops the final 7 coin into the bowl.
    background: The red minus sticker changes the whole number’s sign but
      contributes no digit to the sum.
  code_stages:
    - zone: foreground
      code_mapping: if n<0 { n=-n }; sum:=0
      visible_proof: n=-4907 → 20. The complete sample remains visible.
      handoff: The red minus sticker changes the whole number’s sign but contributes
        no digit to the sum.
    - zone: midground
      code_mapping: for n>0 { sum+=n%10; n/=10 }
      visible_proof: Ignore minus sticker; pop digits7,0,9,4 with running sums7,7,16,20.
      handoff: Remove the sign, repeatedly take n%10 and divide by10, adding each
        decimal digit once.
    - zone: background
      code_mapping: return sum
      visible_proof: The four digits sum to 20.
      handoff: Ignore minus sticker; pop digits7,0,9,4 with running sums7,7,16,20.
  causal_inference:
    visual_paradox: The red minus sticker changes the whole number’s sign but
      contributes no digit to the sum.
    constraint_question: Which parts of the paper number are countable digits?
    invariant_rule: Remove the sign, repeatedly take n%10 and divide by10, adding
      each decimal digit once.
    code_mapping: for n>0 { sum+=n%10; n/=10 }; return sum
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Adding the sign as a digit would make a nonsense total instead of 20.
  anchor:
    technique: Peel sign then add decimal digits
    performer: dex
    action: Dex peels the minus sticker and drops the final 7 coin into the bowl.
    apparatus: coin-counting desk with digit coins
    expression: The red minus sticker changes the whole number’s sign but
      contributes no digit to the sum.
  witness: null
  data:
    representation: coin-counting desk with digit coins
    input_sample: n=-4907
    worked_trace: Ignore minus sticker; pop digits7,0,9,4 with running sums7,7,16,20.
    solution_target: "20"
  visible_motion: Dex peels the minus sticker and drops the final 7 coin into the bowl.
  sensory_tells:
    - A sticker peels with a papery crackle.
    - Digit coins ring in the brass bowl.
  texture_details:
    - sticker curl
    - coin rim nick
    - brass bowl scratch
    - paper fiber
    - felt mat lint
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
