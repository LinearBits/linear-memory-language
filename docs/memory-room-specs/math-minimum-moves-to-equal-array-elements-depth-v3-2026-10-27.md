# Minimum Moves to Equal Array Elements — a physical invariant in the Math wing

The learner watches bruno act in coin counter with three uneven stacks, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-minimum-moves-to-equal-array-elements
  id: math-minimum-moves-to-equal-array-elements-depth-v3-2026-10-27
  source_room_id: prep-math-minimum-moves-to-equal-array-elements
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/math-minimum-moves-to-equal-array-elements-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1)
    friction_model: Adding one to all but one stack is equivalent to lowering that
      one relative to the others; total moves are sum(nums)-n*minimum.
  setting: coin counter with three uneven stacks
  setting_line: coin counter with three uneven stacks
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How many individual stack gaps above the shortest stack must disappear?
    domain_question: How many individual stack gaps above the shortest stack must disappear?
    physical_evidence: Raising two of three stacks per move seems to require
      simulation, but the relative gaps reveal the answer immediately.
    reveal: Minimum Moves to Equal Array Elements — Sum excess above minimum
  depth_layout:
    foreground: nums=[3,1,4] → 5
    midground: Bruno aligns the three stacks against the shortest stack’s height mark.
    background: Raising two of three stacks per move seems to require simulation,
      but the relative gaps reveal the answer immediately.
  code_stages:
    - zone: foreground
      code_mapping: "mn,sum:=nums[0],0"
      visible_proof: nums=[3,1,4] → 5. The complete sample remains visible.
      handoff: Raising two of three stacks per move seems to require simulation, but
        the relative gaps reveal the answer immediately.
    - zone: midground
      code_mapping: "for _,x:=range nums { sum+=x; if x<mn { mn=x } }"
      visible_proof: Total is8 and minimum is1; sum of differences
        (3-1)+(1-1)+(4-1)=5. Raising all but one stack five times reaches
        [6,6,6].
      handoff: Adding one to all but one stack is equivalent to lowering that one
        relative to the others; total moves are sum(nums)-n*minimum.
    - zone: background
      code_mapping: "return sum-len(nums)*mn"
      visible_proof: Five legal moves suffice.
      handoff: Total is8 and minimum is1; sum of differences (3-1)+(1-1)+(4-1)=5.
        Raising all but one stack five times reaches [6,6,6].
  causal_inference:
    visual_paradox: Raising two of three stacks per move seems to require
      simulation, but the relative gaps reveal the answer immediately.
    constraint_question: How many individual stack gaps above the shortest stack must disappear?
    invariant_rule: Adding one to all but one stack is equivalent to lowering that
      one relative to the others; total moves are sum(nums)-n*minimum.
    code_mapping: "mn,sum:=nums[0],0; for _,x:=range nums { sum+=x; if x<mn { mn=x } }; return sum-len(nums)*mn"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Counting only the tallest-minus-shortest gap would ignore another
        stack’s excess.
  anchor:
    technique: Sum excess above minimum
    performer: bruno
    action: Bruno aligns the three stacks against the shortest stack’s height mark.
    apparatus: coin counter with three uneven stacks
    expression: Raising two of three stacks per move seems to require simulation,
      but the relative gaps reveal the answer immediately.
  witness: null
  data:
    representation: coin counter with three uneven stacks
    input_sample: nums=[3,1,4]
    worked_trace: Total is8 and minimum is1; sum of differences (3-1)+(1-1)+(4-1)=5.
      Raising all but one stack five times reaches [6,6,6].
    solution_target: "5"
  visible_motion: Bruno aligns the three stacks against the shortest stack’s height mark.
  sensory_tells:
    - Coins clatter against the brass height mark.
    - Felt muffles the final equal stack.
  texture_details:
    - coin rim nick
    - felt mat lint
    - brass counter wear
    - ledger pencil grain
    - wood table seam
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
