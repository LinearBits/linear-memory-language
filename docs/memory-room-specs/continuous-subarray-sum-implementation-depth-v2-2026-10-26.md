# Continuous Subarray Sum — earliest matching remainder

Three growing echoes of canonical Dex Spellman in his purple patterned coat
work along one five-tile modular arithmetic rail. His canonical glasses,
hair, coat, and boots remain recognizable.

```yaml
room:
  problem: prep-prefix-sum-continuous-subarray-sum
  id: continuous-subarray-sum-implementation-depth-v2
  source_room_id: prep-prefix-sum-continuous-subarray-sum
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: '/assets/memory-scene-previews/continuous-subarray-sum-everyday-v6-rug-2026-10-29.png'
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(min(n,k))
    friction_model: one continuous five-tile sweep with a bounded set of remainder hooks
  setting: sunlit-linear-pantry-modulus-hall
  setting_line: >
    A pantry packing bench holds one uninterrupted row of weighed grocery
    parcels. A circular portioning wheel records the leftover amount after
    each prefix is packed, while a first-seen hook keeps the earliest parcel
    boundary for each leftover. A ribbon can enclose only neighboring parcels,
    making the continuous-array condition visible.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Dex pins an empty-prefix hook before the first grocery parcel and
      records the first leftover from the initial parcel. The row is unbroken,
      with no arbitrary parcel picking.
    midground: >
      Medium Dex follows the next neighboring parcels. The portioning wheel
      returns to a leftover already hanging on its earliest hook; a ribbon
      stretches across the parcels between those two boundaries.
    background: >
      Full-size Dex closes the ribbon around the two adjacent parcels in the
      witnessed span. They make whole portions with nothing left over. A
      physical check token rests beside the completed ribbon, and tiny Destiny
      opens an exit hatch under its two parcels at the immediate true return.
  implementation_sequence:
    performer: dex
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: 'modMap := map[int]int{0: -1}; prefix := 0'
        visible_proof: >
          An empty-prefix hook waits before the unbroken row and a first
          leftover is filed at its earliest boundary.
        handoff: Preserve the earliest index for each remainder.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: 'prefix = (prefix + num) % k; if prefix < 0 { prefix += k }; if prev, ok := modMap[prefix]; ok { if i-prev >= 2 { return true } } else { modMap[prefix] = i }'
        visible_proof: >
          A later leftover returns to the same first-seen hook, enclosing
          neighboring parcels rather than scattered picks.
        handoff: Normalize a negative remainder and check the distance before accepting a match.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'if i-prev >= 2 { return true }; return false'
        visible_proof: >
          The enclosed pair fills whole portions and meets the minimum
          two-parcel span.
        handoff: Return true for a span of at least two, otherwise finish the sweep.
  causal_inference:
    visual_paradox: >
      The portioning wheel lands on the same leftover twice, yet the parcels
      between those visits fit whole portions exactly. The early hook stays
      put so the continuous span remains long enough.
    constraint_question: Why does repeating the same remainder prove the enclosed span is a multiple of k?
    invariant_rule: >
      Equal prefix remainders differ by a multiple of k. The ledger
      stores the earliest index of each remainder, maximizing the
      available span; accept only if current index minus earliest index
      is at least two.
    code_mapping: 'if prefix < 0 { prefix += k }; if prev, ok := modMap[prefix]; ok { if i-prev >= 2 { return true } } else { modMap[prefix] = i }'
    counterfactual:
      scenario: What if Dex overwrote the first index of remainder five with its later occurrence?
      consequence: A future matching remainder could lose a valid length-two-or-longer witness.
  anchor:
    technique: prefix remainder with earliest-index map
    performer: dex
    action: >
      close the ribbon around the adjacent parcels between equal-leftover
      boundaries
    apparatus: >
      unbroken grocery parcel row, portioning wheel, first-seen leftover
      hooks, span ribbon
    expression: surprised at the repeat and pleased by the enclosed six
  witness: null
  data:
    representation: >
      neighboring grocery parcels and a first-seen leftover wheel; exact
      weights and divisor remain in the trace
    input_sample: 'nums=[23,2,4,6,7], k=6'
    solution_target: 'true; subarray [2,4] at indices 1..2 has sum 6'
  visible_motion: >
    only full-size Dex tightens the span ribbon; the portioning wheel and
    earlier hook remain still
  sensory_tells:
    - >
        The portioning wheel's brass pawl retains one short frozen vibration line.
    - >
        The ribbon creases sharply around the two parcel edges under tension.
  event_effects:
    - event: remainder five repeats at index two
      evidence: '23 mod 6 = 5 and (23+2+4) mod 6 = 5; 2-0 = 2'
      effect: the ribbon encloses the adjacent 2 and 4 parcels and a check token rests beside it
  trap: 'Destiny opens the exit hatch beneath [2,4] when remainder five repeats at least two indices later; return true immediately.'
```

The reference implementation seeds `0:-1`, normalizes negative remainders,
never overwrites an earlier remainder index, and requires a span of two.
