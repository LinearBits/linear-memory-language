# Split Array Largest Sum — load the moving vans fairly

Unpublished standalone room for the [LeetCode problem](https://leetcode.com/problems/split-array-largest-sum/). It preserves parcel order and binary-searches the smallest feasible van capacity.

```yaml
room:
  problem: lc-410-split-array-largest-sum
  id: split-array-largest-sum-everyday-depth-v3
  grammar: v3.1
  asset_version: v3
  draft_preview_asset: /assets/memory-scene-previews/split-array-largest-sum-everyday-depth-canonical-v3-2026-10-26.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n log(sum(nums)))
    space: O(1)
    friction_model: each capacity trial walks the whole parcel runway; a bisector halves the capacity rail
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-moving-depot
  setting_line: >
    A family moving depot has a single ordered row of household boxes and
    two vans. The movers may put a divider between boxes, but cannot reorder
    or split one. A spring-loaded van floor visibly sags under its load;
    a brass caliper sets the candidate safe load per van.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Bruno points to the heaviest single box as the unavoidable
      lower capacity bound and to all boxes together as the upper bound.
      The household row remains in its original order.
    midground: >
      Taller Bruno tries one candidate capacity. He fills the current van
      with consecutive boxes until the next box would bow its floor past
      the safety stop, then begins the next van without moving any earlier box.
    background: >
      Full-size Bruno sets the final capacity caliper. The first van carries
      the early consecutive boxes; the second carries the final two heavy
      boxes. A smaller capacity would force a third trip, while this stop
      keeps the heaviest van as light as possible.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: 'lo=max(nums); hi=sum(nums)'
        visible_proof: one box alone sets the lowest possible load and all boxes fit at the highest bound
        handoff: Test a capacity between those physical bounds.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          used:=1; load:=0; for _,box:=range nums {
          if load+box>cap { used++; load=box } else { load+=box } }
        visible_proof: >
          A van takes only a contiguous run; the next box starts a new van
          only when it would cross the candidate load stop.
        handoff: A capacity is feasible when the ordered row needs at most two vans.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          for lo<hi { mid:=(lo+hi)/2;
          if vansNeeded(nums,mid)<=k { hi=mid } else { lo=mid+1 } };
          return lo
        visible_proof: >
          The final caliper is the first capacity that allows both vans;
          all lower positions are ruled out by the extra-trip evidence.
        handoff: Return the smallest feasible maximum load.
  causal_inference:
    visual_paradox: >
      One brass safety stop can make two vans sufficient, while nudging it
      lower forces a third trip even though no box or order changes.
    constraint_question: >
      Why can Bruno discard half the possible load capacities after one packing trial?
    invariant_rule: >
      Greedily fill each van with the longest next contiguous run that fits.
      If a capacity works with at most k vans, every larger capacity also
      works; if it fails, every smaller capacity fails. Binary search finds
      the first feasible maximum load.
    code_mapping: >
      lo=max(nums); hi=sum(nums);
      while lo<hi: mid=(lo+hi)//2;
      if vansNeeded(nums,mid)<=k: hi=mid
      else: lo=mid+1
    counterfactual:
      scenario: What if Bruno moved a heavy late box into the first van out of order?
      consequence: >
        The pictured split would no longer be into contiguous subarrays,
        so it could claim a capacity the problem does not permit.
  anchor:
    technique: binary search on a monotonic capacity predicate with greedy ordered packing
    performer: bruno
    action: set the final van-capacity caliper after the last feasibility trial
    apparatus: ordered household boxes, two vans, sagging floors, brass capacity stop
    expression: relief that neither van needs an unsafe load or another trip
  witness: null
  data:
    representation: household boxes with weight shown by size and spring-floor sag; exact values stay in the study trace
    input_sample: 'nums=[7,2,5,10,8], k=2'
    solution_target: '18 from [7,2,5] | [10,8]'
  visible_motion: only full-size Bruno sets the final capacity caliper
  sensory_tells:
    - tension bends the two van-floor springs beneath their loads
    - a chalk puff at the caliper stop shows its final click
  event_effects:
    - event: the last two boxes share the second van at the chosen capacity
      evidence: their weights sum to eighteen and the first three total fourteen
      effect: two vans suffice while a lower maximum cannot carry the final pair together
  trap: null
```

## Recognition check

- **Scene-only question:** What problem and domain do Bruno’s ordered parcels, vans, and adjustable capacity press reveal?
- **Answer:** Split Array Largest Sum — binary search on a feasible maximum group sum.
- **Implementation hinge:** For each capacity guess, scan parcels in their original order and start a new van only when the next parcel would exceed the guess; narrow toward the smallest feasible capacity.
