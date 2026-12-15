# Maximum Profit Selling Stocks — a physical array invariant

The learner sees the everyday action before naming the problem or domain. The only performer is a retained LinearBits character; the code cues follow the Go reference solution.

```yaml
room:
  problem: "prep-arrays-max-profit-selling-stocks"
  id: "arrays-max-profit-selling-stocks-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-max-profit-selling-stocks"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-max-profit-selling-stocks-depth-v6-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Greedy one-pass optimization"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "One linear runway or linked track is traversed once: the family fruit-market tag rail with an earlier buy basket, a later sale tag, and a best-profit clasp"
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "the family fruit-market tag rail with an earlier buy basket, a later sale tag, and a best-profit clasp"
  temporal_mode: "three-zone-depth"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "When should the family buy and later sell one crate for the largest gain?"
    domain_question: "What ordered-array optimization domain needs both a minimum so far and a best so far?"
    physical_evidence: "a tall price tag before the low basket cannot be paired with that basket, while a later tag can"
    reveal: "Maximum Profit Selling Stocks — Arrays · Greedy one-pass optimization"
  depth_layout:
    foreground: "The brass basket sits below the lowest price tag encountered to the left."
    midground: "Ness lifts the later 8 tag after the anchored 2 buy basket."
    background: "A separate brass clasp reads 6 for the strongest legal trade."
  implementation_sequence:
    performer: "ness"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        label: "Remember the cheapest earlier buy"
        code_mapping: "minP,best:=int(^uint(0)>>1),0; for _,p:=range prices { if p<minP { minP=p }"
        visible_proof: "The brass basket sits below the lowest price tag encountered to the left."
        handoff: "Initialize minP to the largest int and best to zero; update minP before testing today’s difference."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        label: "Compare today against that earlier buy"
        code_mapping: "if p-minP>best { best=p-minP }"
        visible_proof: "Ness lifts the later 8 tag after the anchored 2 buy basket."
        handoff: "For prices [5,2,8,4,1,3], buying at 2 and selling later at 8 gives profit 6."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        label: "Return the best single trade"
        code_mapping: "return best"
        visible_proof: "The separate brass clasp reads 6 for the strongest legal trade."
        handoff: "One buy and one later sale are allowed, so repeated trades are not added together."
  causal_inference:
    visual_paradox: "a tall price tag before the low basket cannot be paired with that basket, while a later tag can"
    constraint_question: "When should the family buy and later sell one crate for the largest gain?"
    invariant_rule: "At every day the cheapest previously seen buy maximizes today’s legal sale profit; the best stores the largest one-trade difference."
    code_mapping: "if p-minP>best { best=p-minP }"
    counterfactual:
      scenario: "Ness chooses a tall price tag before the cheap basket as its sale day."
      consequence: "The trade would run backward in time."
  anchor:
    technique: "one-pass minimum-so-far and best single-transaction profit"
    performer: "ness"
    action: "Ness lifts one current-day sale tag while the earlier low-price basket stays anchored."
    apparatus: "the family fruit-market tag rail with an earlier buy basket, a later sale tag, and a best-profit clasp"
    expression: "Ness compares a later fruit-market sale tag with the cheapest earlier basket; an older expensive crate cannot be chosen as a future sale."
  data:
    representation: "Fruit-market price tags on a time-ordered rail with buy and sale baskets"
    input_sample: "prices=[5,2,8,4,1,3]"
    solution_target: "6"
  visible_motion: "Ness lifts one current-day sale tag while the earlier low-price basket stays anchored."
  sensory_tells:
    - "Chalk dust falls from the lifted market tag."
    - "The brass profit clasp hums with tension."
  event_effects: []
  trap: null
```

Published after full-size and gallery-size review of the cast, physical action, sample trace, and hotspot placement on 2026-10-30.
