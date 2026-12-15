# 3Sum — human inference test, asset version 2

The tested input is already sorted so that all five values fit legibly in one
plate. The algorithm still sorts arbitrary input before the outer pivot loop.
Only unique value triplets are returned; these are values, not array indices.

```yaml
room:
  problem: three-sum
  id: three-sum-core-human-inference-v2
  source_room_id: three-sum-core
  grammar: v3.1
  asset_version: v2
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n^2)
    space: O(1) auxiliary beyond the sorting implementation and result
    friction_model: one full two-pointer rail sweep for each fixed pivot station
  setting: pantry-run
  setting_line: >
    A walkable sunlit cedar workshop runway holds sorted iron cubes, a pivot
    clamp, two pointer jaws, passive duplicate stops, and one three-pan balance.
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      The ascending iron cubes [-2, 0, 0, 2, 2] enter one straight runway;
      grooves under the rail show repeated sweeps for different pivot settings.
    midground: >
      The -2 pivot is fixed. The first 0 and far-right 2 rest under pointer
      jaws. A single balance needle settles at zero; duplicate 0 and 2 cubes
      remain behind passive stops, not kicked in a second motion.
    background: a far arch displays one [-2, 0, 2] result triplet
  causal_inference:
    visual_paradox: >
      Three different iron cubes hold a single three-pan balance perfectly
      level while identical unused 0 and 2 cubes cannot pass their stops.
    constraint_question: >
      Why does the clamped pivot stay fixed, and why may only one of each
      repeated pointer value reach the result tray?
    invariant_rule: >
      After sorting, fix nums[i] and seek -nums[i] with left and right jaws.
      On a match, record one value triplet and skip equal neighbors before
      the next search; skip repeated pivot values between sweeps.
    code_mapping: >
      nums.sort()
      for i in range(len(nums) - 2):
          if i and nums[i] == nums[i - 1]: continue
          l, r = i + 1, len(nums) - 1
          while l < r:
              s = nums[i] + nums[l] + nums[r]
              if s < 0: l += 1
              elif s > 0: r -= 1
              else:
                  answer.append([nums[i], nums[l], nums[r]])
                  left_value, right_value = nums[l], nums[r]
                  while l < r and nums[l] == left_value: l += 1
                  while l < r and nums[r] == right_value: r -= 1
    counterfactual:
      scenario: What if the passive duplicate stops were removed after a match?
      consequence: >
        The same 0 or 2 could form the same value triplet again. The result
        would contain duplicate [-2, 0, 2] entries instead of one unique set.
  anchor:
    technique: sort-fixed-pivot-and-two-pointers
    performer: ness
    action: >
      Ness watches the one balance needle settle while the pivot and both
      jaws are still. Her original dark curls, black detective suit, brass
      badge, and boots remain recognizable.
    apparatus: fixed pivot clamp, two jaws, passive duplicate stops, balance
    expression: a small evidence-based aha at the level beam
  witness: null
  data:
    representation: five sorted numbered iron cubes with duplicate neighbors
    input_sample: "nums = [-2, 0, 0, 2, 2]"
    solution_target: "[[-2, 0, 2]] as unique value triplets"
  event_effects:
    - event: the three selected cubes level the balance
      evidence: -2, 0, and 2 occupy the three pans while the needle reaches zero
      effect: one unique value triplet appears in the result display
  visible_motion: the balance needle only
  sensory_tells:
    - Brass resonance visibly blurs the balance needle at zero.
    - Iron dust hangs around the heavy cubes.
  trap: null
```

The version-2 plate is `room-human-inference-v2-2026-10-24.png` beside the existing room
variants. The older long-arms interpretation remains in the gallery.
