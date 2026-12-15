# Partition Array Into Two Arrays to Minimize Sum Difference — complementary subset counts

Bruno Uno retains his canonical bald head, beard, black UNO shirt, jeans,
and work boots from `linear-asset/Designed-Asset/memory-language/characters/bruno/sheet.png`.
Three increasing echoes of Bruno stage the split, a count-matched binary search,
and the resulting two-pan balance in a deep cellar pantry.

```yaml
room:
  problem: imp-79-partition-array-into-two-arrays-to-minimize-sum-
  id: partition-minimum-difference-implementation-depth-v2
  source_room_id: imp-79-partition-array-into-two-arrays-to-minimize-sum-
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/partition-minimum-difference-implementation-depth-v5-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n * 2^n + n * 2^n * log(2^n))
    space: O(n * 2^n)
    friction_model: two branching subset-staircases feed sorted jars and a brass halving caliper
  setting: deep-sunlit-linear-pantry-cellar
  setting_line: >
    In a family pantry cellar, four grocery parcels must fill two shopping
    bags with the same number of items and nearly equal weight. A split
    sorting bench, count-indexed baskets, halving caliper and two-pan scale
    line one walkable aisle.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Bruno divides the four parcels into left and right shelves. Each
      shelf offers possible handfuls grouped by how many parcels are picked,
      so a one-parcel choice on one shelf can pair only with a one-parcel
      choice on the other.
    midground: >
      Taller Bruno chooses the heavier parcel on the left and searches the
      right-hand one-parcel baskets for the weight that would bring the
      selected bag closest to half the whole delivery. The caliper lands
      near a light right parcel; its neighboring basket is also inspected.
    background: >
      Full-size Bruno settles the halving caliper on the chosen right-hand
      parcel while two completed shopping bags rest on the scale. Each bag
      holds two parcels, and one pan hangs only slightly lower than the
      other; the scale's brass gap marker reads 2.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: 'left, right := nums[:n], nums[n:]; ls, rs := genSubsetSums(left), genSubsetSums(right)'
        visible_proof: >
          Four grocery parcels split across two shelves, each with baskets
          grouped by how many parcels are chosen.
        handoff: Group sums by how many cards were chosen from each half.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: 'rSz := n-sz; t := target-lSum; idx := sort.Search(len(arr), func(i int) bool { return arr[i] >= t })'
        visible_proof: >
          A one-parcel choice on the left searches only one-parcel choices
          on the right, with the nearest two weights bracketing a
          near-balanced bag.
        handoff: Check the insertion point and its predecessor for the closest complement.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'if idx < len(arr) { check absInt(total-2*(lSum+arr[idx])) }; if idx > 0 { check absInt(total-2*(lSum+arr[idx-1])) }; return res'
        visible_proof: >
          Each shopping bag contains two parcels and the pans hang only a
          small distance apart.
        handoff: Return the least difference across all count-matched pairs.
  causal_inference:
    visual_paradox: >
      A grocer chooses a parcel slightly heavier than the target complement,
      yet two shopping bags with unequal total weight achieve the best
      possible near-balance while holding the same number of items.
    constraint_question: 'Why search only right-side jars with the complementary card count, then inspect both neighbors of the target?'
    invariant_rule: >
      Exactly n of the 2n cards must be selected. A left subset of
      size sz therefore pairs only with a right subset of size n-sz.
      The selected sum should be closest to total/2; in each sorted
      right bucket, the insertion point and predecessor bracket its
      closest possible complement.
    code_mapping: 'rSz := n-sz; t := target-lSum; idx := sort.Search(len(arr), func(i int) bool { return arr[i] >= t })'
    counterfactual:
      scenario: What if Bruno searched a right bucket with an arbitrary number of selected cards?
      consequence: The pans could use other than n selected cards, so their gap would not answer this problem.
  anchor:
    technique: meet in the middle with count-matched subset sums and binary search
    performer: bruno
    action: >
      settle the halving caliper on the final count-matched grocery basket
    apparatus: >
      four grocery parcels, count-indexed subset baskets, halving caliper,
      two shopping-bag pans
    expression: intent search followed by relief at the two-point gap
  witness: null
  data:
    representation: >
      four weight-bearing grocery parcels and equal-count bags; sums remain
      in the worked trace
    input_sample: 'nums=[3,9,7,3]'
    solution_target: 'minimum difference 2; selected [9,3] and remaining [3,7]'
  visible_motion: >
    only full-size Bruno settles the search caliper on the chosen right-hand
    basket; the two bag pans and earlier echoes stay still
  sensory_tells:
    - chalk dust sifts from the search caliper detent
    - the nearly level bag pans show faint vibration rings after settling
  event_effects:
    - event: the left one-card choice 9 searches right one-card sums
      evidence: n is 2, so one selected left card requires one selected right card
      effect: the pointer rests at 3, forming selected sum 12
    - event: the selected pair is 9 and 3
      evidence: total is 22, selected sum is 12, and remaining sum is 10
      effect: >
        the two equal-count shopping bags settle with the smallest
        attainable weight gap
  trap: null
```

The reference implementation builds subset sums by cardinality, sorts right
buckets, searches a complement, checks both neighboring candidates, and
minimizes `abs(total - 2*selectedSum)`.
