# Top K Frequent Elements — second solution: bounded min-heap

This published second-solution room reuses the first solution's frequency pouches, then replaces its count buckets with a capacity-`k` min-heap. Dex keeps the weakest surviving candidate at the heap root so a less frequent arrival can be ejected.

```yaml
room:
  problem: prep-hash-maps-find-top-k-frequent-elements
  id: top-k-frequent-min-heap-second-solution-v1-2026-11-08
  source_room_id: top-k-frequent-shared-cabinet-v1-2026-11-08
  source_problem_id: prep-hash-maps-find-top-k-frequent-elements
  source_solution_approach_id: bounded-min-heap-by-frequency
  grammar: v3.1
  asset_version: v1
  reviewed_preview_asset: web/public/assets/scene-book/top-k-frequent-min-heap-second-solution-v1.webp
  publication_state: published
  difficulty: Medium
  complexity:
    time: O(n + m log k + k log k) for m distinct values
    space: O(m + k)
    friction_model: Count n input tiles, offer m distinct value-count pairs to a heap of capacity k, then sort its k survivors for the returned order.
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: shared-count-cabinet-with-bounded-min-heap
  setting_line: The timber counting hall keeps its value-key pouches, while a small brass min-heap cradle replaces the first solution's count drawers.
  temporal_mode: three-zone-depth
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why does value 3 leave the apparatus even though it is a valid input value?
    domain_question: Why does the smaller retained count sit at the root of a heap that returns the largest counts?
    physical_evidence: Pouches have counts 1→3, 2→2, 3→1. The capacity-two heap keeps root 2×2 and child 1×3 while 3×1 drops into the reject chute; output is [1,2].
    reveal: Top K Frequent Elements — keep only k strongest value-count pairs in a bounded min-heap.
  depth_layout:
    foreground: The six-tile rail reads 1,1,1,2,2,3 and the ordered output tray holds 1,2 under k=2.
    midground: A two-place brass min-heap has 2×2 at its root and 1×3 below; rejected 3×1 rests in the outside chute.
    background: The familiar cabinet pouches show three, two, and one beads; Quest watches as Dex lifts the root latch.
  implementation_sequence:
    performer: dex
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: 'frequencies[value]++ for each input value'
        visible_proof: Value hooks 1,2,3 retain bead counts 3,2,1 from the shared Frequency Table state.
        handoff: Offer one value-count item per distinct value.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: 'heap.Push(item); if heap.Len() > k { heap.Pop() }'
        visible_proof: The min-heap root is the smaller retained count 2×2; the lesser 3×1 has fallen into the reject chute.
        handoff: After each offer, keep no more than two best candidates.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'sort selected by descending count, then ascending value; return values'
        visible_proof: The two survivors appear in output order 1,2.
        handoff: The heap selects candidates; final ordering produces the returned array.
  causal_inference:
    visual_paradox: A min-heap puts the smaller surviving count on top, yet it returns the most frequent values.
    constraint_question: Why is the weakest survivor exposed at the root instead of the strongest?
    invariant_rule: After processing each distinct value, the heap holds at most k best candidates. Its root is the least-preferred survivor and is the one to remove if capacity is exceeded.
    code_mapping: 'count values; push(value,count); if size>k pop minimum; sort survivors descending; return values'
    counterfactual:
      scenario: Pop the largest count whenever the heap exceeds capacity.
      consequence: Value 1 with three occurrences could be discarded in favor of value 3 with one.
  anchor:
    technique: frequency map plus bounded min-heap
    performer: dex
    action: Dex lifts the heap's exposed low-count root while the 3×1 tile falls into the reject chute.
    apparatus: shared bead pouches, two-place min-heap cradle, reject chute, and ordered output tray
    expression: pleased surprise that a minimum root protects the maximum-frequency answer
  witness:
    performer: prof-quest
    reaction: Quest pauses his magnifier over the small rejected candidate.
    target_of_gaze: the 3×1 tile outside the heap
  data:
    representation: six input tiles, three count pouches, a two-item heap, and two output slots; tiny attached plates identify the hash map and min-heap
    input_sample: 'nums=[1,1,1,2,2,3], k=2'
    solution_target: 'values [1,2]'
  worked_trace:
    input: 'nums=[1,1,1,2,2,3], k=2'
    three_stages:
      - 'The frequency map records 1→3, 2→2, 3→1.'
      - 'Offering all three distinct candidates to a capacity-two min-heap ejects 3×1; root 2×2 and child 1×3 survive.'
      - 'Sorting the survivors by descending count returns [1,2].'
    expected_result: 'values [1,2]'
  visible_motion: The reject chute receives only 3×1 while the heap root latch stays exposed.
  sensory_tells:
    - The heap root latch gives one small brass click.
    - The rejected tile lands softly outside the capacity-two cradle.
  event_effects:
    - event: A third distinct candidate exceeds heap capacity two.
      evidence: Counts are 3,2,1; the weakest 3×1 is outside while 1×3 and 2×2 remain.
      effect: The two survivors fill the output tray in descending-frequency order.
  trap: null
```

The actual second code solution is `bounded-min-heap-by-frequency` in `alternativeApproaches.hashmaps2.ts`. It still counts with a map, but uses a priority queue instead of count-indexed bucket lists for selection.
