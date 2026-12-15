# Search in Rotated Sorted Array — discard the sorted impossible half

Three growing echoes of canonical Tya retain her pink hoodie, white red-T
shirt, jeans, sneakers, and ponytail. A single seven-cubby rail recedes into
the search hall and reads [4,5,6,7,0,1,2], target 0.

```yaml
room:
  problem: imp-46-search-in-rotated-sorted-array
  id: rotated-array-search-implementation-depth-v2
  source_room_id: imp-46-search-in-rotated-sorted-array
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/rotated-array-search-implementation-depth-v6-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(log n)
    space: O(1)
    friction_model: each brass bisection shutter discards half of the remaining physical cubbies
  setting: sunlit-linear-pantry-search-hall
  setting_line: >
    A long sunlit pantry holds a circular spice shelf that has been opened
    into one straight row. The jars were originally graded from smallest to
    largest, then rotated; a brass halfway shutter and a single sliding
    search peg inspect the row.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Tya sees that the first part of the opened shelf is still
      ordered from short jar to tall jar. The desired tiny empty jar is
      visibly smaller than every jar in that ordered half.
    midground: >
      Taller Tya discards the ordered half because its size range cannot
      contain the tiny target jar. The only moving object is the search peg
      stepping just beyond the tested midpoint into the retained section.
    background: >
      Full-size Tya finds the tiny jar immediately after the rotation break.
      The remaining jars after it resume increasing size, proving the target
      survived the half-discard. Seven attached value plaques visibly read
      4,5,6,7,0,1,2, and tiny Destiny peeks from the brass exit hatch beneath zero.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: 'low, high := 0, len(a)-1; mid := low+(high-low)/2; if a[low] <= a[mid]'
        visible_proof: >
          The first contiguous run of spice jars is ordered by size; the
          tiny sought jar is outside that run's range.
        handoff: Identify which half is sorted before deciding which half can be discarded.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: 'if a[low] <= key && key < a[mid] { high = mid-1 } else { low = mid+1 }'
        visible_proof: >
          One search peg enters the retained half while the ordered but
          irrelevant jars remain behind a still shutter.
        handoff: Keep the half that can contain target zero.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'if a[mid] == key { return mid }; return -1'
        visible_proof: >
          The tiny target jar waits just beyond the rotation break and
          remains on the retained shelf.
        handoff: Return the matching index when the target reaches mid.
  causal_inference:
    visual_paradox: >
      A once-rotated spice shelf is globally out of order, yet one locally
      ordered half can be shuttered without losing the tiny jar being
      sought.
    constraint_question: How can Tya discard a half without knowing the rotation pivot?
    invariant_rule: >
      With distinct values, at least one side of mid is sorted. Check
      whether the target lies in that sorted side's range; retain it
      if so, otherwise retain the opposite side. The retained interval
      always contains the target if the target exists.
    code_mapping: 'if a[low] <= a[mid] { if a[low] <= key && key < a[mid] { high = mid-1 } else { low = mid+1 } }'
    counterfactual:
      scenario: What if Tya discarded the right side merely because the left side is sorted?
      consequence: Target zero at index four would be lost and the search would falsely return minus one.
  anchor:
    technique: rotated-array binary search
    performer: tya
    action: >
      slide the search peg beyond the midpoint after proving the ordered
      half excludes the tiny jar
    apparatus: >
      seven distinct spice jars graded by size, rotated shelf, halfway
      shutter, one search peg
    expression: puzzled at the rotation, delighted at the single zero
  witness: null
  data:
    representation: >
      physical jar sizes across a rotated shelf; exact array values and
      target remain in data
    input_sample: 'a=[4,5,6,7,0,1,2], key=0'
    solution_target: index 4
  visible_motion: only the low pointer slides past midpoint three to position four
  sensory_tells:
    - chalk dust scatters at the pointer stop
    - the discard shutter rings against its brass latch
  event_effects:
    - event: Tya proves that the sorted left half excludes target zero
      evidence: '4 <= 5 <= 6 <= 7, while target 0 is below its minimum 4'
      effect: the shutter covers the left half and low becomes four
    - event: the retained search reaches value zero
      evidence: 'a[4] is 0'
      effect: >
        the tiny target jar remains reachable immediately after the rotation
        break
  trap: 'Destiny opens the tiny hatch below value zero when a[mid] equals the target; return index four immediately.'
```

The reference code tests the sorted side on each iteration and never assumes
that the pivot must be found first.
