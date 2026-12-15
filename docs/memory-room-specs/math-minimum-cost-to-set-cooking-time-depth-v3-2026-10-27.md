# Minimum Cost to Set Cooking Time — a physical invariant in the Math wing

The learner watches dex act in kitchen microwave with worn keypad, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-minimum-cost-to-set-cooking-time
  id: math-minimum-cost-to-set-cooking-time-depth-v3-2026-10-27
  source_room_id: prep-math-minimum-cost-to-set-cooking-time
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/math-minimum-cost-to-set-cooking-time-depth-v5-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(1)
    space: O(1)
    friction_model: Try both legal minute-second encodings; skip leading zeros and
      charge moveCost only when the finger changes key, then pushCost for every
      press.
  setting: kitchen microwave with worn keypad
  setting_line: kitchen microwave with worn keypad
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which legal keypad spelling costs Dex the fewest finger moves and pushes?
    domain_question: Which legal keypad spelling costs Dex the fewest finger moves and pushes?
    physical_evidence: The same seventy-six seconds can be typed as 1:16 or 0:76,
      but the shorter-looking route is not automatically cheapest without finger
      cost.
    reveal: Minimum Cost to Set Cooking Time — Compare legal minute-second encodings
  depth_layout:
    foreground: startAt=0, moveCost=1, pushCost=2, targetSeconds=76 → 6
    midground: Dex presses 7 then moves to 6 while the cost meter stops at six.
    background: The same seventy-six seconds can be typed as 1:16 or 0:76, but the
      shorter-looking route is not automatically cheapest without finger cost.
  code_stages:
    - zone: foreground
      code_mapping: "if m<0 || m>99 || s<0 || s>99 { return 1<<30 }; var digits []int"
      visible_proof: startAt=0, moveCost=1, pushCost=2, targetSeconds=76 → 6. The
        complete sample remains visible.
      handoff: The same seventy-six seconds can be typed as 1:16 or 0:76, but the
        shorter-looking route is not automatically cheapest without finger cost.
    - zone: midground
      code_mapping: "if m>=10 { digits=append(digits,m/10) }; if m>0 { digits=append(digits,m%10) }; if len(digits)>0 || s>=10 { digits=append(digits,s/10) }; digits=append(digits,s%10); cost,pos:=0,startAt; for _,d:=range digits { if d!=pos { cost+=moveCost; pos=d }; cost+=pushCost }; return cost"
      visible_proof: 1:16 uses digits 1,1,6 and costs 3+2+3=8; 0:76 uses digits 7,6
        and costs 3+3=6.
      handoff: Try both legal minute-second encodings; skip leading zeros and charge
        moveCost only when the finger changes key, then pushCost for every
        press.
    - zone: background
      code_mapping: "m,s:=targetSeconds/60,targetSeconds%60; c1:=costOf(m,s); c2:=costOf(m-1,s+60); if c1<c2 { return c1 }; return c2"
      visible_proof: The minimum cost is 6.
      handoff: 1:16 uses digits 1,1,6 and costs 3+2+3=8; 0:76 uses digits 7,6 and
        costs 3+3=6.
  causal_inference:
    visual_paradox: The same seventy-six seconds can be typed as 1:16 or 0:76, but
      the shorter-looking route is not automatically cheapest without finger
      cost.
    constraint_question: Which legal keypad spelling costs Dex the fewest finger moves and pushes?
    invariant_rule: Try both legal minute-second encodings; skip leading zeros and
      charge moveCost only when the finger changes key, then pushCost for every
      press.
    code_mapping: "if m<0 || m>99 || s<0 || s>99 { return 1<<30 }; var digits []int; if m>=10 { digits=append(digits,m/10) }; if m>0 { digits=append(digits,m%10) }; if len(digits)>0 || s>=10 { digits=append(digits,s/10) }; digits=append(digits,s%10); cost,pos:=0,startAt; for _,d:=range digits { if d!=pos { cost+=moveCost; pos=d }; cost+=pushCost }; return cost; m,s:=targetSeconds/60,targetSeconds%60; c1:=costOf(m,s); c2:=costOf(m-1,s+60); if c1<c2 { return c1 }; return c2"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Treating 1:16 and 0:76 as the same button sequence would miss the
        cheaper entry.
  anchor:
    technique: Compare legal minute-second encodings
    performer: dex
    action: Dex presses 7 then moves to 6 while the cost meter stops at six.
    apparatus: kitchen microwave with worn keypad
    expression: The same seventy-six seconds can be typed as 1:16 or 0:76, but the
      shorter-looking route is not automatically cheapest without finger cost.
  witness: null
  data:
    representation: kitchen microwave with worn keypad
    input_sample: startAt=0, moveCost=1, pushCost=2, targetSeconds=76
    worked_trace: 1:16 uses digits 1,1,6 and costs 3+2+3=8; 0:76 uses digits 7,6 and
      costs 3+3=6.
    solution_target: "6"
  visible_motion: Dex presses 7 then moves to 6 while the cost meter stops at six.
  sensory_tells:
    - A keycap clicks as Dex moves from seven to six.
    - Soup steam fogs the timer glass.
  texture_details:
    - worn keycap edge
    - soup steam curl
    - brass timer scuff
    - paper recipe stain
    - sleeve lint
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
