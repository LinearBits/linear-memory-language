# Two Sum II — human inference test, asset version 2

This additive test uses the designated sorted-array, two-pointer method and returns
one-based positions. The earlier plate remains a separate gallery image.

```yaml
room:
  problem: two-sum-sorted
  id: two-sum-sorted-human-inference-v2
  source_room_id: two-sum-sorted
  grammar: v3.1
  asset_version: v2
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1)
    friction_model: two jaws traverse one sorted aisle without an extra cabinet
  setting: pantry-run
  setting_line: >
    A walkable whitewashed pantry holds one straight cedar shelf of ascending
    jars, a brass target weight, and an opposing-jaw caliper.
  temporal_mode: kinetic-vector
  style_mode: hybrid-lore
  depth_layout:
    foreground: the sorted jars [2, 7, 11, 15] and target weight 9 are legible
    midground: >
      The left jaw grips 2. The right jaw grips 7 while 11 and 15 remain outside
      the grips to its right; the linked beam is level.
    background: >
      A sunny pantry arch recedes behind the sorted shelf.
  causal_inference:
    visual_paradox: >
      The excess weight of 2+15 and 2+11 can pull only the right jaw inward;
      the bolted left jaw cannot move. At 2+7 the beam rests level.
    constraint_question: Why must the right jaw move left when the sum is too large?
    invariant_rule: >
      Sorted order makes every value left of the right jaw no larger. When
      numbers[l]+numbers[r] > target, increasing l cannot help, so decrement r.
    code_mapping: >
      if s == target: return [l + 1, r + 1]
      if s > target: r -= 1
      else: l += 1
    counterfactual:
      scenario: What if the target were 18 instead of 9?
      consequence: >
        The initial 2+15 is too small, so the left jaw moves right first;
        after 7+15 is too large, the right jaw moves left to find 7+11.
  anchor:
    technique: opposing-two-pointers
    performer: ness
    action: >
      Ness watches the single right jaw finish its inward slide. Her original
      dark curls, black detective suit, brass badge, and boots remain recognizable.
    apparatus: fixed left jaw, sliding right jaw, and linked balance beam
    expression: focused skepticism resolving into relief at the level beam
  witness: null
  data:
    representation: four ascending numbered preserve jars and a target weight
    input_sample: "numbers = [2, 7, 11, 15], target = 9"
    solution_target: "[1, 2] in one-based positions"
  event_effects:
    - event: the right jaw reaches 7
      evidence: the jaws grip 2 and 7 while the beam is level
      effect: positions 1 and 2 can be returned
  visible_motion: the right caliper jaw only
  sensory_tells:
    - Brass resonance visibly blurs the level beam.
    - Dust hangs above the scored rail.
  trap: null
```

The version-2 plate is `room-human-inference-v2-2026-10-24.png` beside the existing room
variants. The old long-arms image remains another valid, more surreal cue.
