# Two Sum — human inference test, asset version 2

This additive test keeps the published Two Sum plates and their grammar intact. The
one-pass reference returns zero-based indices; the pictured lookup must happen before
the current value is inserted, so the same element cannot pair with itself.

```yaml
room:
  problem: two-sum
  id: prep-arrays-two-sum-human-inference-v2
  source_room_id: prep-arrays-two-sum
  grammar: v3.1
  asset_version: v2
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n) expected
    space: O(n)
    friction_model: one full input aisle; one direct cabinet lookup per arrival
  setting: key-cabinet
  setting_line: >
    A walkable sunlit array pantry has a straight input aisle and a key-cabinet
    alcove for the secondary hash-map technique. Hooks hold values and index pouches.
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Quest holds arriving tag 7 and its zero-based index pouch 3 beside the
      cabinet. The fixed target weight 9 hangs above the hooks.
    midground: >
      Earlier values 11, 2, and 15 occupy direct cabinet hooks. The matching
      2 carries visible zero-based index pouch 1; only its hook lifts.
    background: >
      A sunlit garden arch keeps the cabinet room walkable without adding a
      second active mechanism.
  causal_inference:
    visual_paradox: >
      One tensioned cord lifts stored tag 2 toward arriving 7 while the other
      hooks stay still; their contact visibly completes the target weight 9.
    constraint_question: Why does only the hook for 2 answer the arrival of 7?
    invariant_rule: >
      The arriving value v asks for target - v among previously seen values.
      For v=7 and target=9, the required stored key is 2, with prior index 1.
    code_mapping: >
      complement = target - v
      if complement in seen: return [seen[complement], i]
      seen[v] = i
    counterfactual:
      scenario: What if the next value were 4 and there were no stored key 5?
      consequence: >
        No prior complement answers, so 4 is stored with its current index
        and the scan continues; it cannot be returned as a pair by itself.
  anchor:
    technique: one-pass-hash-map
    performer: prof-quest
    action: >
      Quest holds 7 still and recoils at the single moving 2-hook. His existing
      explorer face, white hair, forehead goggles, tan clothes, and pack stay recognizable.
    apparatus: numbered direct-access cabinet hooks with index pouches
    expression: one visible full-body surprised recoil aimed at the matching tags
  witness: null
  data:
    representation: carved numbered tags, one target weight, and index pouches
    input_sample: "nums = [11, 2, 15, 7], target = 9"
    solution_target: "[1, 3] because nums[1] + nums[3] = 2 + 7 = 9"
  event_effects:
    - event: stored 2 answers arriving 7
      evidence: the two tags meet at the cabinet while 11 and 15 stay inert
      effect: the prior index 1 and current index 3 form the returned pair
  visible_motion: the stored 2-hook and its one tensioned cord
  sensory_tells:
    - Brass chime vibration blurs the struck hook.
    - Wood dust hangs around the lifted hook.
  trap: null
```

The version-2 plate is `room-human-inference-v2-2026-10-24.png` beside the existing room
variants. The Memory Language gallery displays both versions as test evidence.
