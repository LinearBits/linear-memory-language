# Square Root — a physical invariant in the Math wing

The learner watches ness act in floor-tile shop with twenty-seven ceramic squares, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-square-root
  id: math-square-root-depth-v3-2026-10-27
  source_room_id: prep-math-square-root
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/math-square-root-depth-v6-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(log x)
    space: O(1)
    friction_model: Binary-search candidates and compare mid with x/mid to avoid
      multiplication overflow; save the largest fitting midpoint.
  setting: floor-tile shop with twenty-seven ceramic squares
  setting_line: floor-tile shop with twenty-seven ceramic squares
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which largest square side fits in the tile supply?
    domain_question: Which largest square side fits in the tile supply?
    physical_evidence: Twenty-seven tiles fill a five-by-five square with two spare,
      but cannot fill a six-by-six square.
    reveal: Square Root — Binary search floor square root
  depth_layout:
    foreground: x=27 → 5
    midground: Ness slides two leftover tiles beside the complete five-by-five square.
    background: Twenty-seven tiles fill a five-by-five square with two spare, but
      cannot fill a six-by-six square.
  code_stages:
    - zone: foreground
      code_mapping: "if x<2 { return x }; lo,hi,ans:=1,x/2,1"
      visible_proof: x=27 → 5. The complete sample remains visible.
      handoff: Twenty-seven tiles fill a five-by-five square with two spare, but
        cannot fill a six-by-six square.
    - zone: midground
      code_mapping: "for lo<=hi { mid:=lo+(hi-lo)/2; if mid<=x/mid { ans=mid; lo=mid+1 } else { hi=mid-1 } }"
      visible_proof: Try midpoint7 too large (7>27/7); midpoint3 fits; midpoint5 fits;
        midpoint6 too large, so the last valid side is5. 5²=25≤27<36=6².
      handoff: Binary-search candidates and compare mid with x/mid to avoid
        multiplication overflow; save the largest fitting midpoint.
    - zone: background
      code_mapping: "return ans"
      visible_proof: The integer square root of 27 is 5.
      handoff: Try midpoint7 too large (7>27/7); midpoint3 fits; midpoint5 fits;
        midpoint6 too large, so the last valid side is5. 5²=25≤27<36=6².
  causal_inference:
    visual_paradox: Twenty-seven tiles fill a five-by-five square with two spare,
      but cannot fill a six-by-six square.
    constraint_question: Which largest square side fits in the tile supply?
    invariant_rule: Binary-search candidates and compare mid with x/mid to avoid
      multiplication overflow; save the largest fitting midpoint.
    code_mapping: "if x<2 { return x }; lo,hi,ans:=1,x/2,1; for lo<=hi { mid:=lo+(hi-lo)/2; if mid<=x/mid { ans=mid; lo=mid+1 } else { hi=mid-1 } }; return ans"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Rounding upward would claim a six-by-six square that needs nine
        more tiles.
  anchor:
    technique: Binary search floor square root
    performer: ness
    action: Ness slides two leftover tiles beside the complete five-by-five square.
    apparatus: floor-tile shop with twenty-seven ceramic squares
    expression: Twenty-seven tiles fill a five-by-five square with two spare, but
      cannot fill a six-by-six square.
  witness: null
  data:
    representation: floor-tile shop with twenty-seven ceramic squares
    input_sample: x=27
    worked_trace: Try midpoint7 too large (7>27/7); midpoint3 fits; midpoint5 fits;
      midpoint6 too large, so the last valid side is5. 5²=25≤27<36=6².
    solution_target: "5"
  visible_motion: Ness slides two leftover tiles beside the complete five-by-five square.
  sensory_tells:
    - "Tiny Destiny guards the separate 0/1 base-case hatch."
    - Ceramic tiles tap together in the fifth row.
    - The caliper slides over dusty grout.
  texture_details:
    - tile glaze chip
    - grout dust
    - brass caliper scratch
    - linen sleeve seam
    - pencil mark
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
