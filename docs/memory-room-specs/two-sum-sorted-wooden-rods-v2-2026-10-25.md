# Two Sum II — scored wooden rods, human-inference variant

This is an additive candidate based on the published pantry room. Its input is
`numbers = [2, 7, 11, 15]`, `target = 9`; the matching values are `2 + 7 = 9` and
the returned positions are `[1, 2]`, one based. At the opening comparison,
`2 + 15 = 17 > 9`; keeping the left rod fixed and stepping the right jaw inward
gives `2 + 11 = 13 > 9`, then `2 + 7 = 9`.

```yaml
room:
  problem: two-sum-sorted
  id: two-sum-sorted-wooden-rods-v2-2026-10-25
  source_room_id: two-sum-sorted
  grammar: v3.1
  asset_version: v2
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1)
    friction_model: two opposing hands traverse one straight sorted shelf; the gauge holds only the active pair
  setting: pantry-run
  setting_line: >
    A walkable whitewashed pantry has a straight cedar counter, one sunlit far
    arch, four graduated wooden measuring rods, and a brass-lined target channel.
  temporal_mode: kinetic-vector
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Four upright rods occupy consecutive shelf slots from shortest to longest. Each
      rod consists of identical thumb-width wooden units, with deeper seams at
      five and ten units. Separate brass slot plates show one-based positions
      1, 2, 3, 4. A fixed channel is exactly nine of the same units long.
    midground: >
      Ness's left hand locks the two-unit rod at slot 1. Her right hand rides
      the single sliding jaw from the longer rods at slots 4 and 3 inward to
      the seven-unit rod at slot 2. The selected rods cast two contiguous
      length shadows into the nine-unit channel, filling it without a gap or
      overhang; the jaw alone is frozen in the last instant of its slide.
    background: >
      The straight moss-bordered walking route continues toward a sunny pantry
      arch. Nothing in the far room suggests an extra search structure.
  causal_inference:
    visual_paradox: >
      The rods cast solid, additive length shadows into the rigid nine-unit
      channel. An overlong shadow drives only the right jaw leftward while the
      left jaw remains bolted to the two-unit rod. At the seven-unit rod the
      two shadows seat flush.
    constraint_question: Why can the overlong pair push only the right jaw toward shorter rods?
    invariant_rule: >
      Values increase from left to right. If numbers[lo] + numbers[hi] exceeds
      target, moving lo right can only increase the sum, so hi must decrease.
      If the sum is short, only increasing lo can increase it. Discarded pairs
      cannot be the answer.
    code_mapping: >
      lo, hi := 0, len(numbers)-1
      for lo < hi {
        sum := numbers[lo] + numbers[hi]
        if sum == target { return []int{lo + 1, hi + 1} }
        if sum < target { lo++ } else { hi-- }
      }
    counterfactual:
      scenario: What if the target channel were eighteen units instead of nine?
      consequence: >
        The first pair 2 + 15 = 17 would leave a one-unit gap, so only the left
        jaw could advance to a longer rod. Then 7 + 15 = 22 would overhang,
        making the right jaw step to 11; 7 + 11 = 18 would fit exactly.
  anchor:
    technique: opposing-two-pointers
    beacon: long-arms
    performer: ness
    action: >
      Ness spans the one sorted rod shelf with long black-sleeved arms. Her
      left palm pins slot 1; her right palm draws the jaw into slot 2.
    apparatus: fixed left clamp, one sliding right jaw, and one nine-unit target channel
    expression: chin tucked, one brow lifted, eyes on the flush join with doubtful relief
  witness: null
  visible_motion: the right jaw sliding left along its scored cedar rail, and nothing else
  sensory_tells:
    - a fine trail of cedar shavings behind the right jaw suggests its scrape
    - short brass vibration lines at the already seated channel latch suggest its click
  event_effects:
    - event: the right jaw arrives at the seven-unit rod
      evidence: the fixed two-unit rod and selected seven-unit rod project nine units after the longer rods overhung
      effect: the target channel is filled flush and positions 1 and 2 can be returned
  data:
    representation: >
      Four scored cedar rods of exactly 2, 7, 11, and 15 identical units; value
      lives in physical length and countable seams, never in a numeral on the
      rod. The nine-unit target is a brass channel of the same unit scale.
      Numerals 1 through 4 appear only on separate index plates beneath slots.
    input_sample: "numbers = [2, 7, 11, 15], target = 9"
    solution_target: "positions [1, 2] in one-based indexing"
  rug:
    material: neutral-wool
    stripes: 2
  danger:
    complexity: O(n)
    signature: continuous-green-growth-route
  trap: null
```

The seven opposing-pointer cue pictures follow the same rod, channel, and index
conventions: two jaws at the ends; uncrossed search interval; pair length
against the target channel; exact fit; a separate eighteen-unit counterfactual
where the left jaw advances; nine-unit overhang where the right jaw advances;
and the one-based index plates returned without returning the rods. The binary
search alternative, when shown in code, keeps the two-unit rod fixed, leaves a
seven-unit complement gap, and halves only the later sorted slots.

The published jar painting remains the reference. This candidate stays out of
the published catalog until its pixels and code cues pass review at full and
card size.
