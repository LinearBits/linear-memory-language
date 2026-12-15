# Prime Number — a physical invariant in the Math wing

The learner watches ness act in cookie bakery with rectangular trays, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-prime-number
  id: math-prime-number-depth-v3-2026-10-27
  source_room_id: prep-math-prime-number
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/math-prime-number-depth-v5-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(√n)
    space: O(1)
    friction_model: After handling numbers below two and even numbers, test odd
      divisors while d*d<=n; a larger factor would have a smaller partner.
  setting: cookie bakery with rectangular trays
  setting_line: cookie bakery with rectangular trays
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which tray widths must Ness try before a larger width is redundant?
    domain_question: Which tray widths must Ness try before a larger width is redundant?
    physical_evidence: Ninety-seven cookies refuse every nontrivial rectangular tray
      even though ninety-one fills a 7×13 tray.
    reveal: Prime Number — Test divisors only to square root
  depth_layout:
    foreground: n=97 → true; n=91 → false
    midground: Ness lifts the extra cookie from a failed rectangular arrangement of
      ninety-seven.
    background: Ninety-seven cookies refuse every nontrivial rectangular tray even
      though ninety-one fills a 7×13 tray.
  code_stages:
    - zone: foreground
      code_mapping: "if n<2 { return false }; if n%2==0 { return n==2 }"
      visible_proof: n=97 → true; n=91 → false. The complete sample
        remains visible.
      handoff: Ninety-seven cookies refuse every nontrivial rectangular tray even
        though ninety-one fills a 7×13 tray.
    - zone: midground
      code_mapping: "for i:=3;i*i<=n;i+=2 { if n%i==0 { return false } }"
      visible_proof: For97, trial divisors3,5,7,9 leave remainders1,2,6,7; 11²>97
        stops. For91, divisor7 gives 91=7×13 and false.
      handoff: After handling numbers below two and even numbers, test odd divisors
        while d*d<=n; a larger factor would have a smaller partner.
    - zone: background
      code_mapping: "return true"
      visible_proof: Ninety-seven is prime; ninety-one is composite.
      handoff: For97, trial divisors3,5,7,9 leave remainders1,2,6,7; 11²>97 stops.
        For91, divisor7 gives 91=7×13 and false.
  causal_inference:
    visual_paradox: Ninety-seven cookies refuse every nontrivial rectangular tray
      even though ninety-one fills a 7×13 tray.
    constraint_question: Which tray widths must Ness try before a larger width is redundant?
    invariant_rule: After handling numbers below two and even numbers, test odd
      divisors while d*d<=n; a larger factor would have a smaller partner.
    code_mapping: "if n<2 { return false }; if n%2==0 { return n==2 }; for i:=3;i*i<=n;i+=2 { if n%i==0 { return false } }; return true"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Stopping before the square root could miss a factor pair such as
        7×13 for 91.
  anchor:
    technique: Test divisors only to square root
    performer: ness
    action: Ness lifts the extra cookie from a failed rectangular arrangement of
      ninety-seven.
    apparatus: cookie bakery with rectangular trays
    expression: Ninety-seven cookies refuse every nontrivial rectangular tray even
      though ninety-one fills a 7×13 tray.
  witness: null
  data:
    representation: cookie bakery with rectangular trays
    input_sample: n=97 → true; n=91 → false
    worked_trace: For97, trial divisors3,5,7,9 leave remainders1,2,6,7; 11²>97
      stops. For91, divisor7 gives 91=7×13 and false.
    solution_target: true for 97
  visible_motion: Ness lifts the extra cookie from a failed rectangular
    arrangement of ninety-seven.
  sensory_tells:
    - A cookie scrapes along the baking tray.
    - Flour puffs around Ness’s testing hand.
  texture_details:
    - flour dust
    - baking-tray scratch
    - cookie crumb
    - apron seam
    - recipe-card curl
  event_effects: []
  trap: "Destiny peeks through the small side hatch with a tempting '91 prime?' cookie. Ness's 7-column tray proves 91=7×13, so the divisor guard returns false before the true exit."
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
