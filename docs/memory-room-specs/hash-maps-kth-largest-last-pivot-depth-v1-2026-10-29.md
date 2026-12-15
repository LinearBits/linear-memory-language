# Find Kth Largest — the last pivot closes the wrong side

Tya uses a physical weight rack to show why a settled pivot can discard an entire side while preserving the target rank.

```yaml
room:
  problem: prep-hash-maps-find-kth-largest
  id: hash-maps-kth-largest-last-pivot-depth-v1-2026-10-29
  source_room_id: prep-hash-maps-find-kth-largest
  source_problem_id: prep-hash-maps-find-kth-largest
  grammar: v3.1
  asset_version: v1
  reviewed_preview_asset: /assets/memory-scene-previews/hash-maps-kth-largest-last-pivot-depth-v1-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n) average; O(n²) worst case
    space: O(1) auxiliary
    friction_model: Each last-element pivot partitions the active slice in place; only the side containing target index n-k remains active.
  setting: sunlit-linear-pantry
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting_line: the Sunlit Linear Pantry three-rack weight bench with input, first partition, and selected result
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does Tya leave only the right-hand weights available after settling pivot 4?
    domain_question: How does target index four identify the second largest of six weights without sorting every weight?
    physical_evidence: The input rack ends in 4, the next rack has 4 settled at index 3, the rank-four marker stands to its right, and the result cup holds 5.
    reveal: Find Kth Largest — iterative quickselect around the last element
  depth_layout:
    foreground: Six input weights read 3,2,1,5,6,4 in indexed sockets 0 through 5; the rightmost 4 is the first pivot.
    midground: The first partition reads 3,2,1,4 on the closed left side and 6,5 on the open right; pivot 4 is settled at index 3.
    background: The target index-four marker remains on the right, where the next pivot 5 settles and enters the result cup.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "target := len(a) - k; lo, hi := 0, len(a)-1"
        visible_proof: Six input weights read 3,2,1,5,6,4; the second-largest target is zero-based ascending rank 4.
        handoff: "Full verified input: a=[3,2,1,5,6,4], k=2. Target value: 5 at rank 4."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "pivot := a[hi]; store := lo; for i := lo; i < hi; i++ { if a[i] <= pivot { a[i], a[store] = a[store], a[i]; store++ } }; a[store], a[hi] = a[hi], a[store]; return store"
        visible_proof: The last input weight 4 settles at index 3, leaving [3,2,1,4 | 6,5] and an index-four marker on the right.
        handoff: The partition returns p=3; target=4 lies to the right, so the left side can close.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for lo < hi { p := partitionKth(a, lo, hi); if p == target { return a[p] }; if p < target { lo = p + 1 } else { hi = p - 1 } }; return a[lo]"
        visible_proof: The next pivot 5 settles at index 4 and the result cup contains 5.
        handoff: After p=3, lo becomes 4; the next partition returns p=4=target, so return 5.
  causal_inference:
    visual_paradox: Pivot 4 closes the left side at index 3 while the second-largest answer 5 is still on the right.
    constraint_question: Why can Tya close the entire left side after pivot 4 settles?
    invariant_rule: Partitioning around the last element fixes its final rank; when p<target, every index through p is too small to be the answer, so move lo to p+1.
    code_mapping: "target := len(a) - k; pivot := a[hi]; a[store], a[hi] = a[hi], a[store]; if p < target { lo = p + 1 } else { hi = p - 1 }"
    counterfactual:
      scenario: What if Tya followed Destiny's left arrow after p=3 while target=4?
      consequence: The rack would exclude index 4 and miss the second-largest weight 5.
  anchor:
    technique: iterative last-pivot quickselect at zero-based target n-k
    performer: tya
    action: Tya carries the last weight 4 to its settled socket at index three.
    apparatus: three indexed iron-weight racks, a pivot divider, a closing shutter, and a felt result cup
    expression: Tya stays focused on the target index-four marker while the left rack closes.
  witness: null
  data:
    representation: Iron weights occupy indexed sockets; a movable pivot divider marks a final rank and a shutter blocks the discarded side.
    input_sample: "a=[3,2,1,5,6,4], k=2"
    solution_target: "5"
  visible_motion: Tya moves the rightmost input weight 4 into the settled index-three socket.
  sensory_tells:
    - The iron 4 weight lands with a short click beside its brass pivot divider.
    - The left rack shutter scrapes shut while the target marker stays visible to its right.
  event_effects:
    - event: Tya moves last-element pivot 4 to its settled rank-three socket.
      evidence: The partition rack reads [3,2,1,4 | 6,5], and the target marker still points to index 4 on the open right side.
      effect: The next search starts at index 4; pivot 5 reaches that index and becomes the answer.
  difficulty_rug: One neutral jute rug below the weight bench has two complete countable dark border stripes for Medium.
  subordinate_texture_details:
    - Scratched brass index plaques
    - Chipped black iron weight paint
    - Frayed felt inside the result cup
    - Cedar rack grain
    - Powdery chalk on the partition board
    - Worn rug fibers around both dark stripes
  trap: At p=3, tiny Destiny points left from a floor hatch even though target index 4 is on the right; Tya narrows right.
```

The 1536×1024 test plate was checked at full size and at 480 px card width for its last-pivot trace, selected weight, trap, and two rug stripes.
