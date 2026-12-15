# Find Median from Data Stream — the parcel counter's middle weight

This unpublished room follows Studio's two-heap `MedianFinder`. Each newly
arriving parcel must update the middle weight without sorting all prior parcels.

```yaml
room:
  problem: prep-design-find-median-from-data-stream
  id: median-data-stream-everyday-depth-v3
  source_room_id: prep-design-find-median-from-data-stream
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/median-data-stream-four-parcels-canonical-v4-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: 'AddNum: O(log n); FindMedian: O(1)'
    space: O(n)
    friction_model: each insertion climbs one tiered heap; reading either exposed top is arm's-reach
  setting: brass-clockwork-parcel-workshop
  setting_line: >
    A walkable neighborhood parcel counter receives one sealed box at a time.
    Two spring-tensioned parcel baskets flank a level brass balance: the
    left basket exposes the heaviest box in the lighter half, the right basket
    exposes the lightest box in the heavier half. Box weights are felt through
    their size and sagging handles, never printed on the room.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Bruno receives the first boxes from the door-side delivery chute.
      An earlier echo stands at the neighborhood delivery door after each
      arriving box entered the lighter-half basket; its heaviest exposed box
      has been handed across to the heavier-half basket.
    midground: >
      Taller Bruno steadies the right basket after its lightest exposed box
      moved back whenever that basket grew larger. The left basket has either
      the same number of boxes or one extra; every left box is no heavier
      than every right box.
    background: >
      Full-size Bruno rests a single pointer at the gap between the two
      exposed boxes. On this even arrival, the balance bridge stops halfway
      between them: these are the two middle weights, despite the boxes
      below remaining unsorted. For an odd arrival, the left exposed box
      alone would determine the answer.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          heap.Push(&m.lo, num); heap.Push(&m.hi, heap.Pop(&m.lo))
        visible_proof: >
          The delivery door feeds the left basket first, then its greatest
          exposed box moves across the balance bridge to the right.
        handoff: The left-half boxes remain no heavier than the right-half boxes.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          if m.hi.Len() > m.lo.Len() {
            heap.Push(&m.lo, heap.Pop(&m.hi))
          }
        visible_proof: >
          The two basket capacities are balanced; the left can hold one more
          box, and the returning bridge has already carried the right minimum.
        handoff: Both halves retain their ordering and differ in size by at most one.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          if m.lo.Len() > m.hi.Len() { return float64(m.lo[0]) };
          return float64(m.lo[0]+m.hi[0]) / 2.0
        visible_proof: >
          Equal basket counts leave two exposed middle boxes, so the bridge
          balances halfway between their weights without unpacking the piles.
        handoff: Read one exposed top for odd count or average both for even count.
  causal_inference:
    visual_paradox: >
      The parcel clerk can announce the exact middle weight while most boxes
      remain disordered inside two baskets; only their opposite extreme boxes
      touch the balance bridge.
    constraint_question: >
      Why are the two exposed boxes sufficient after every new delivery?
    invariant_rule: >
      The max-heap holds the lighter half and the min-heap the heavier half.
      All left values are at most all right values; the left heap has the same
      size as the right or one extra. Thus the median is the left top or the
      average of the two tops.
    code_mapping: >
      heap.Push(&m.lo, num);
      heap.Push(&m.hi, heap.Pop(&m.lo));
      if m.hi.Len() > m.lo.Len() { heap.Push(&m.lo, heap.Pop(&m.hi)) };
      if m.lo.Len() > m.hi.Len() { return float64(m.lo[0]) };
      return float64(m.lo[0]+m.hi[0]) / 2.0
    counterfactual:
      scenario: What if the right basket kept an extra parcel after the transfer?
      consequence: >
        The left top would no longer be the single middle box on odd counts;
        moving the right minimum back restores the size invariant.
  anchor:
    technique: balanced max-heap and min-heap for a streaming median
    performer: bruno
    action: rest one pointer at the gap between the two exposed middle parcels
    apparatus: delivery door, paired heap baskets, transfer bridge, balance
    expression: calm relief at reading a fair middle without unpacking every box
  witness: null
  data:
    representation: parcels with tactile weight and opposite-extreme basket mouths; numeric readings stay in the study trace
    input_sample: 'addNum sequence [5,2,8,3]'
    solution_target: 'medians after each add: [5,3.5,5,4]'
  visible_motion: only full-size Bruno's pointer settles between the two exposed parcels
  sensory_tells:
    - tension bends the brass bridge beneath the paired parcel handles
    - a fine vibration ring around the balance pivot shows its settling click
  event_effects:
    - event: the final parcel joins the two-heap balance
      evidence: after [5,2,8,3], the lower half is [2,3] and upper half [5,8]
      effect: the bridge reads halfway between the exposed three and five parcels
  trap: null
```
