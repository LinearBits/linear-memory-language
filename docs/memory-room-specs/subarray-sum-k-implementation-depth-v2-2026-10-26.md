# Subarray Sum Equals K — count earlier complementary prefixes

Three growing canonical Tya echoes retain pink hoodies, white red-T shirts,
jeans, sneakers, and ponytails. A deep counting hall frames two overlapping
but distinct length-two subarrays of one [1,1,1] rail.

```yaml
room:
  problem: subarray-sum-k-core
  id: subarray-sum-k-implementation-depth-v2
  source_room_id: subarray-sum-k-core
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/subarray-sum-k-everyday-v4-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(n)
    friction_model: one full rail traversal with a growing frequency ledger of prior prefix sums
  setting: sunlit-linear-pantry-counting-hall
  setting_line: >
    A sunlit grocery-packing counter holds three identical one-item
    paper bags in a single checkout line. Two reusable carrier handles
    can each cover neighboring bags, while a hook ledger stores the
    weight already passed and a bead tray counts qualifying carriers.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Tya leaves one empty hook before the first grocery bag.
      That hook is a real earlier boundary, so a carrier beginning
      at the start of the line can still be counted.
    midground: >
      Taller Tya holds the current weight bead at the far end of
      the checkout line and matches it to the earlier hook whose
      difference fills a two-bag carrier. The current bead has not
      yet been filed among earlier hooks.
    background: >
      Full-size Tya sees two carrier handles over the first pair
      and last pair of bags. They share the middle bag but are
      different contiguous selections; two beads rest in the tray.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: 'prefixMap := map[int]int{0: 1}; sum, cnt := 0, 0'
        visible_proof: 'An empty-prefix hook starts with one occurrence of sum zero.'
        handoff: Empty prefix makes a qualifying span beginning at index zero countable.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: 'sum += num; if c, ok := prefixMap[sum-k]; ok { cnt += c }; prefixMap[sum]++'
        visible_proof: 'At prefix 2, needed prior 0 gives one span; at prefix 3, needed prior 1 gives another.'
        handoff: Count all earlier matching prefixes before adding the current prefix.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'return cnt'
        visible_proof: 'Blue arch covers positions 0..1 and orange arch covers 1..2; both sum to two.'
        handoff: Return the accumulated two qualifying subarrays.
  causal_inference:
    visual_paradox: 'A single middle tile belongs to two different qualifying arches, yet neither arch is counted twice.'
    constraint_question: Why can a current prefix create as many valid subarrays as the frequency of one earlier prefix sum?
    invariant_rule: >
      For each endpoint, every earlier prefix equal to currentSum-k
      starts a distinct contiguous subarray summing to k. The map
      stores frequencies, not mere membership, and the current prefix
      is recorded only after counting earlier ones.
    code_mapping: 'sum += num; cnt += prefixMap[sum-k]; prefixMap[sum]++'
    counterfactual:
      scenario: What if Tya recorded the current prefix before looking up the needed earlier sum?
      consequence: For k zero, the current prefix could count itself as an empty subarray.
  anchor:
    technique: prefix-sum frequency map
    performer: tya
    action: hook the current checkout weight to the matching earlier boundary
    apparatus: one three-bag checkout rail, counted weight hooks, two carrier handles
    expression: intent while matching the hook, delighted by the second count
  witness: null
  data:
    representation: three consecutive one-item grocery bags and one prefix-frequency hook ledger
    input_sample: 'nums=[1,1,1], k=2'
    solution_target: '2 subarrays, indices 0..1 and 1..2'
  visible_motion: only the current weight bead clips to the matching earlier hook
  sensory_tells:
    - the brass matching hook rings softly
    - chalk dust shakes from the frequency ledger
  event_effects:
    - event: prefix two needs earlier sum zero
      evidence: '2-2=0 and the seed ledger stores sum zero once'
      effect: the first qualifying arch covers indices zero and one
    - event: prefix three needs earlier sum one
      evidence: '3-2=1 and the ledger stores sum one once'
      effect: the second arch covers indices one and two and the tally reads two
  trap: null
```

The reference implementation adds `prefixMap[sum-k]` to the count before
incrementing `prefixMap[sum]`, which also handles negative array values.
