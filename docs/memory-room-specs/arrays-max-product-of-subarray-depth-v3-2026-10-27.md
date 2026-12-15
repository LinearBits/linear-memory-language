# Maximum Product of a Subarray — a physical array invariant

The learner sees the everyday action before naming the problem or domain. The only performer is a retained LinearBits character; the code cues follow the Go reference solution.

```yaml
room:
  problem: "prep-arrays-max-product-of-subarray"
  id: "arrays-max-product-of-subarray-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-max-product-of-subarray"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-max-product-of-subarray-depth-v5-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Dynamic programming on contiguous products"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "One linear runway or linked track is traversed once: the family bakery multiplier-tile rail with two linked product ribbons and a separate best-ever trophy"
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "the family bakery multiplier-tile rail with two linked product ribbons and a separate best-ever trophy"
  temporal_mode: "three-zone-depth"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Which consecutive bakery-tile run yields the strongest product?"
    domain_question: "What array dynamic-programming domain must retain both strongest and weakest ending-here products?"
    physical_evidence: "turning one negative tile makes the former lowest running product become the highest while a zero can restart both"
    reveal: "Maximum Product of a Subarray — Arrays · Dynamic programming on contiguous products"
  depth_layout:
    foreground: "The consecutive tile rail begins both linked product ribbons."
    midground: "Dex turns one dark tile while the low ribbon rises above the former high ribbon."
    background: "The trophy remains at the best earlier peak as the tile row continues."
  implementation_sequence:
    performer: "dex"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        label: "Begin both running products at the first tile"
        code_mapping: "best:=nums[0]; curMax,curMin:=nums[0],nums[0]"
        visible_proof: "The consecutive tile rail begins both linked product ribbons."
        handoff: "The global best also starts at nums[0], not zero, so all-negative input remains correct."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        label: "A negative tile swaps strong and weak"
        code_mapping: "v:=nums[i]; if v<0 { curMax,curMin=curMin,curMax }; hi,lo:=curMax*v,curMin*v; curMax=max(v,hi,lo); curMin=min(v,hi,lo)"
        visible_proof: "Dex turns one dark tile while the low ribbon rises above the former high ribbon."
        handoff: "Swap curMax and curMin before multiplying when v<0; include v alone to allow a fresh start or zero reset."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        label: "Keep the best product seen anywhere"
        code_mapping: "if curMax>best { best=curMax }; return best"
        visible_proof: "The trophy remains at the best earlier peak as the tile row continues."
        handoff: "[2,-5,3,-2,0,4] returns 60 from the contiguous run before zero."
  causal_inference:
    visual_paradox: "turning one negative tile makes the former lowest running product become the highest while a zero can restart both"
    constraint_question: "Which consecutive bakery-tile run yields the strongest product?"
    invariant_rule: "A negative reverses product order; each ending maximum and minimum chooses among the tile alone and either prior ending product times it."
    code_mapping: "v:=nums[i]; if v<0 { curMax,curMin=curMin,curMax }; hi,lo:=curMax*v,curMin*v; curMax=max(v,hi,lo); curMin=min(v,hi,lo)"
    counterfactual:
      scenario: "Dex drops the weakest running product because only the largest seems useful."
      consequence: "A later negative cannot turn that old minimum into the best positive product."
  anchor:
    technique: "max/min ending-here products with negative flip and global best"
    performer: "dex"
    action: "Dex turns one negative multiplier tile under the paired running ribbons."
    apparatus: "the family bakery multiplier-tile rail with two linked product ribbons and a separate best-ever trophy"
    expression: "Dex turns a dark bakery tile; the low running ribbon suddenly becomes the high one while a separate trophy needle keeps the best ever."
  data:
    representation: "Signed multiplier tiles on a bakery rail with two product ribbons"
    input_sample: "nums=[2,-5,3,-2,0,4]"
    solution_target: "60"
  visible_motion: "Dex turns one negative multiplier tile under the paired running ribbons."
  sensory_tells:
    - "The linked ribbon springs visibly quiver."
    - "Flour rises from the turned dark tile."
  event_effects: []
  trap: null
```

Published after full-size and gallery-size review of the cast, physical action, sample trace, and hotspot placement on 2026-10-30.
