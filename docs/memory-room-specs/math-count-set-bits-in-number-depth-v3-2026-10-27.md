# Count Set Bits in Number — a physical invariant in the Math wing

Leo reaches toward a lit fuse while the board records three successive clear-lowest-bit steps from 44 down to zero.

```yaml
room:
  problem: prep-math-count-set-bits-in-number
  id: math-count-set-bits-in-number-depth-v3-2026-10-27
  source_room_id: prep-math-count-set-bits-in-number
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/math-count-set-bits-leo-v5-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Easy
  complexity:
    time: O(popcount(n))
    space: O(1)
    friction_model: Each n&(n-1) clears exactly the rightmost 1, so count one per
      operation until n becomes zero.
  setting: electrical fuse board with six lamp bits
  setting_line: electrical fuse board with six lamp bits
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How many bulbs are lit in the binary input 101100?
    domain_question: Which fuse disappears when Leo lowers n by one and ANDs it?
    physical_evidence: The trace board shows 101100→101000→100000→000000,
      and the result window shows three removals.
    reveal: Count Set Bits in Number — Clear lowest set bit each turn
  depth_layout:
    foreground: n=44 (binary 101100) → 3
    midground: Leo reaches toward the lit top fuse; the trace board shows the completed three-step progression.
    background: A neutral woven rug under Leo and the fuse board has one complete dark border stripe.
  code_stages:
    - zone: foreground
      code_mapping: n:=44; count:=0
      visible_proof: n=44 (binary 101100) → 3. The full physical input stays visible.
      handoff: One bit can vanish per switch even when zero bulbs lie between the lit
        bulbs.
    - zone: midground
      code_mapping: n &= n-1; count++
      visible_proof: 101100&(101011)=101000; 101000&(100111)=100000;
        100000&(011111)=000000. Three lit bits are removed.
      handoff: Each n&(n-1) clears exactly the rightmost 1, so count one per operation
        until n becomes zero.
    - zone: background
      code_mapping: for n!=0 { n &= n-1; count++ }; return count
      visible_proof: Three lit bits were counted.
      handoff: 101100&(101011)=101000; 101000&(100111)=100000; 100000&(011111)=000000.
        Three lit bits are removed.
  causal_inference:
    visual_paradox: One bit can vanish per switch even when zero bulbs lie between
      the lit bulbs.
    constraint_question: Which fuse disappears when Leo lowers n by one and ANDs it?
    invariant_rule: Each n&(n-1) clears exactly the rightmost 1, so count one per
      operation until n becomes zero.
    code_mapping: n &= n-1; count++; for n!=0 { n &= n-1; count++ }; return count
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Shifting through all positions would still work but obscures the
        one-lit-bit-per-turn invariant.
  anchor:
    technique: Clear lowest set bit each turn
    performer: leo
    action: Leo reaches toward a lit fuse while the board shows three clear-lowest-bit steps.
    apparatus: electrical fuse board with six lamp bits
    expression: One bit can vanish per switch even when zero bulbs lie between the
      lit bulbs.
  witness: null
  data:
    representation: electrical fuse board with six lamp bits
    input_sample: n=44 (binary 101100)
    worked_trace: 101100&(101011)=101000; 101000&(100111)=100000;
      100000&(011111)=000000. Three lit bits are removed.
    solution_target: "3"
  visible_motion: Only Leo's hand reaches toward the lit fuse; the trace cards and rug remain still.
  sensory_tells:
    - A glass fuse pings as its light dies.
    - Copper contacts hiss softly under the switch.
  texture_details:
    - glass fuse seam
    - copper contact tarnish
    - bakelite scratch
    - dusty screw head
    - wire insulation nick
    - one complete dark stripe on the neutral woven rug
  event_effects:
    - event: Leo clears the lowest set fuse in the current value.
      evidence: The trace card changes from 101100 to 101000 while the count advances by one.
      effect: Repeating the same operation reaches zero after three removals, yielding the displayed result 3.
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full and 480px card size for the 44→40→32→0 trace, Leo's single reach, and one complete Easy rug stripe. It remains a local test preview.
