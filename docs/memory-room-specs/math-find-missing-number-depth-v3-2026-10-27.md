# Find Missing Number — a physical invariant in the Math wing

Dex compares a shuffled tray of five ticket numbers with six numbered theater hooks. He holds the last input ticket while the unmatched hook remains empty.

```yaml
room:
  problem: prep-math-find-missing-number
  id: math-find-missing-number-depth-v3-2026-10-27
  source_room_id: prep-math-find-missing-number
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/math-find-missing-number-depth-v5-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(1)
    friction_model: XOR all expected numbers 0..n and all actual values; every equal
      pair cancels, leaving the absent number.
  setting: theater ticket rack with one empty numbered hook
  setting_line: theater ticket rack with one empty numbered hook
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which number is missing from the shuffled ticket set?
    domain_question: Why do matched input tickets and expected hook numbers cancel without sorting the tray?
    physical_evidence: The tray holds 4,2,0,1 and Dex holds its fifth ticket 5; hooks are 0 through 5, with only hook 3 empty.
    reveal: Find Missing Number — XOR pairs cancel
  depth_layout:
    foreground: Four shuffled input tickets 4,2,0,1 lie in the tray while Dex holds the fifth ticket 5.
    midground: Dex lifts the ticket 5 toward its matching hook in the 0-through-5 rack; the other present values already have matching hanging tags.
    background: Hook 3 remains empty above a neutral floor rug with one complete dark border stripe.
  code_stages:
    - zone: foreground
      code_mapping: 'n := len(nums); xorAll := n'
      visible_proof: The four tray tickets plus Dex's held 5 read [4,2,0,1,5]; six hooks are labeled 0 through 5.
      handoff: Start the XOR accumulator at n=5 before pairing expected indices with input values.
    - zone: midground
      code_mapping: 'for i, v := range nums { xorAll ^= i ^ v }'
      visible_proof: The input value 5 in Dex's hand has a matching hook; every other present value is paired, leaving hook 3 visibly empty.
      handoff: XOR the expected index and actual value in each iteration so equal numbers cancel in any input order.
    - zone: background
      code_mapping: 'return xorAll'
      visible_proof: Only the expected number 3 has no input ticket mate.
      handoff: The remaining XOR value is 3.
  causal_inference:
    visual_paradox: A shuffled input tray and hand provide five numbers, yet the ordered six-hook rack has one empty position after all matching labels cancel.
    constraint_question: Which hook remains after matching ticket and hook labels cancel?
    invariant_rule: XOR all expected numbers 0..n and all actual values; every equal
      pair cancels, leaving the absent number.
    code_mapping: 'xorAll := n; for i, v := range nums { xorAll ^= i ^ v }; return xorAll'
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Using addition can overflow on a huge range while XOR cancellation
        remains bounded.
  anchor:
    technique: XOR pairs cancel
    performer: dex
    action: Dex lifts the last input ticket 5 while its matching hook 5 is already occupied; hook 3 remains empty.
    apparatus: theater ticket rack with one empty numbered hook
    expression: Six expected hooks meet five shuffled input tickets, and only hook 3 lacks a mate.
  witness: null
  data:
    representation: theater ticket rack with one empty numbered hook
    input_sample: nums=[4,2,0,1,5], range 0..5
    worked_trace: Pair each present ticket with its numbered hook using XOR; equal
      pairs disappear and only hook 3 remains. Running XOR
      5^0^4^1^2^2^0^3^1^4^5=3.
    solution_target: "3"
  visible_motion: Only Dex lifts the input ticket 5; the hanging tags, empty hook, and floor rug stay still.
  sensory_tells:
    - Ticket paper snaps off a brass hook.
    - The lone empty hook taps against the rack.
  texture_details:
    - ticket perforation
    - brass hook wear
    - ink stamp fleck
    - velvet curtain thread
    - wood rack nick
    - one complete dark stripe on the neutral woven floor rug
  event_effects:
    - event: Dex lifts the fifth input ticket 5 from its tray slot.
      evidence: The tray still shows 4,2,0,1 in order; hook 5 already has a matching ticket while hook 3 is empty.
      effect: The ticket can pair with expected 5, leaving 3 as the only unpaired number.
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full and 480px card size for cast identity, exact [4,2,0,1,5] sample, hook 3, one active motion, and one complete Easy rug stripe. It remains a local test preview.
