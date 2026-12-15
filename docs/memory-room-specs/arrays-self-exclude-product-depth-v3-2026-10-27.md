# Product of Array Except Self — a physical invariant in the Arrays wing

The learner first sees leo act in the sunlit spice pantry with opposed mixing belts and a closed self-jar shutter, then infers the problem and domain before revealing the Go implementation. The sample trace verifies the code cues; the painting keeps numeric detail out of the visual.

```yaml
room:
  problem: "prep-arrays-self-exclude-product"
  id: "arrays-self-exclude-product-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-self-exclude-product"
  grammar: "v3.1"
  asset_version: v6
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-self-exclude-product-depth-v6-rug-2026-10-29.png"
  publication_state: "published"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(1) auxiliary beyond output"
    friction_model: "One left belt and one right belt each traverse the spice row once; only the required output bowls store products."
  setting: "sunlit-linear-pantry-workshop"
  setting_line: "the sunlit spice pantry with opposed mixing belts and a closed self-jar shutter"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Why is every spice blend missing exactly its own jar?"
    domain_question: "Which sweep combines prefix and suffix products without division?"
    physical_evidence: "The output bowl receives every other ingredient but never the spice from its own jar."
    reveal: "Product of Array Except Self — Prefix and suffix products"
  depth_layout:
    foreground: "Four empty output bowls are allocated; the first receives the identity amount 1."
    midground: "Each later bowl inherits the previous bowl's product multiplied by the previous spice jar, never its own jar."
    background: "A right-hand suffix crank multiplies one prefilled bowl while the current jar's shutter stays closed; four completed bowls read 24, 12, 8, 6."
  implementation_sequence:
    performer: "leo"
    stages:
      -
        zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "n := len(nums); out := make([]int, n); out[0] = 1"
        visible_proof: "Four separate output bowls wait beside the input jars; the first bowl starts with one identity token."
        handoff: "After allocation and out[0]=1, the left sweep can fill bowls 1 through 3 from earlier jars."
      -
        zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "for i := 1; i < n; i++ { out[i] = out[i-1] * nums[i-1] }"
        visible_proof: "Each bowl receives the product of jars strictly to its left through a linked previous-bowl pulley."
        handoff: "For [1,2,3,4] the left sweep leaves [1,1,2,6]; only then does the right suffix sweep begin."
      -
        zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "suffix := 1; for i := n-1; i >= 0; i-- { out[i] *= suffix; suffix *= nums[i] }; return out"
        visible_proof: "Leo turns one suffix crank over a prefilled bowl while that bowl's own spice jar is shuttered."
        handoff: "At i=2, stored prefix 2 meets suffix 4 to yield 8 before suffix incorporates nums[2]=3; the full result is [24,12,8,6]."
  causal_inference:
    visual_paradox: "The output bowl receives every other ingredient but never the spice from its own jar."
    constraint_question: "Why can the bowl exclude its jar without division or a fresh scan for every position?"
    invariant_rule: "A left-to-right pass stores product of earlier values; a right-to-left pass multiplies by product of later values. Neither factor includes nums[i]."
    code_mapping: "out[i] *= suffix; suffix *= nums[i]"
    counterfactual:
      scenario: "What if Leo opened the current jar shutter before combining the two belts?"
      consequence: "The bowl would contain its own ingredient, yielding the total product rather than the product except self."
  anchor:
    technique: "Prefix and suffix products"
    performer: "leo"
    action: "Leo turns the right-hand suffix crank to fill one preloaded bowl while the current spice jar remains shuttered."
    apparatus: "the sunlit spice pantry with opposed mixing belts and a closed self-jar shutter"
    expression: "The output bowl receives every other ingredient but never the spice from its own jar."
  witness: null
  data:
    representation: "the sunlit spice pantry with opposed mixing belts and a closed self-jar shutter"
    input_sample: "[1,2,3,4]"
    solution_target: "[24,12,8,6]"
  visible_motion: "Leo turns one suffix crank; the left-product bowls and current-jar shutter stay fixed."
  sensory_tells:
    - "The single brass crank carries frozen vibration lines at its bearing."
    - "Colored spice dust hangs above the already-filled output bowl."
  event_effects: []
  trap: null
```

This 1:12 LinearBits handcrafted miniature was reviewed at full image size for canonical cast, one active motion, and the shown invariant. It is published after gallery-size review.
