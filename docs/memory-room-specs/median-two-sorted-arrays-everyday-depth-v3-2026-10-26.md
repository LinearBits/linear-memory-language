# Median of Two Sorted Arrays — two grocery lines, one middle basket

Unpublished standalone room for the [LeetCode problem](https://leetcode.com/problems/median-of-two-sorted-arrays/). The plate follows binary search over the shorter sorted array, rather than merging both lines.

```yaml
room:
  problem: lc-4-median-of-two-sorted-arrays
  id: median-two-sorted-arrays-everyday-depth-v3
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/median-two-sorted-arrays-everyday-depth-v5-2026-10-28.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(log(min(m,n)))
    space: O(1)
    friction_model: one bisecting caliper halves the shorter grocery queue at each adjustment
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-with-bisecting-alcove
  setting_line: >
    A neighborhood grocery has two independently sorted checkout lines of
    baskets, light to heavy, and one joined pickup counter. A short-lane
    brass caliper divides the combined shoppers into equal left and right
    groups without physically merging their two queues.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Tya confirms that each checkout line already runs from lighter
      baskets at the entrance to heavier baskets at the pickup counter. She
      chooses the shorter line for the moving caliper.
    midground: >
      Taller Tya sets a tentative partition on the short line and an
      automatically paired partition on the long line so the left group
      contains the combined middle count. One boundary basket is too heavy
      for the opposite right side, so the short-line search interval halves.
    background: >
      Full-size Tya holds the now-valid partition. Every basket left of
      either caliper is no heavier than every basket right of them. In the
      pictured odd case the heaviest left basket is the one middle basket;
      an even count would use the two touching boundary baskets.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: 'if len(a)>len(b) { a,b=b,a }; lo,hi:=0,len(a)'
        visible_proof: the moving caliper is attached only to the shorter grocery line
        handoff: Search only the short line's partition positions.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          i:=(lo+hi)/2; j:=(len(a)+len(b)+1)/2-i;
          if aLeft>bRight { hi=i-1 } else if bLeft>aRight { lo=i+1 }
        visible_proof: >
          The two dividers leave the required combined count to their left;
          an out-of-order boundary basket physically blocks the attempted handoff.
        handoff: Halve away the partition positions ruled out by the offending boundary.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          if total%2==1 { return max(aLeft,bLeft) };
          return (max(aLeft,bLeft)+min(aRight,bRight))/2
        visible_proof: >
          Both cross-boundary comparisons now pass; the middle basket sits
          at the left boundary in the odd sample.
        handoff: Read the one middle basket or average the two middle boundary baskets.
  causal_inference:
    visual_paradox: >
      Tya finds the single middle grocery basket without joining the two
      checkout lines; only a divider on the shorter line ever needs searching.
    constraint_question: >
      How can two separate sorted queues expose the global middle without a merge?
    invariant_rule: >
      The paired partitions keep half the combined baskets on the left.
      A partition is valid exactly when each left boundary is no greater
      than the opposite right boundary. Monotonic sorted order tells which
      half of short-line partition positions to discard after a failure.
    code_mapping: >
      i=(lo+hi)//2; j=(m+n+1)//2-i;
      if aLeft>bRight: hi=i-1
      elif bLeft>aRight: lo=i+1
      else: return max(aLeft,bLeft) if (m+n)%2 else
      (max(aLeft,bLeft)+min(aRight,bRight))/2
    counterfactual:
      scenario: What if the heaviest basket on the left exceeded the lightest basket on the right?
      consequence: >
        The partition would not be globally sorted, so its boundary could
        not identify the median; the short-line divider must move.
  anchor:
    technique: binary-search partition of the shorter sorted array
    performer: tya
    action: set the shorter-line caliper at the valid boundary
    apparatus: two sorted grocery queues and paired dividing calipers
    expression: relieved that the middle basket is exposed without moving the queues
  witness: null
  data:
    representation: basket heft stands for values; exact values stay in the study trace
    input_sample: 'a=[1,3], b=[2]'
    solution_target: '2'
  visible_motion: only Tya's shorter-line caliper settles into its final partition
  sensory_tells:
    - fine brass vibration at the settling short-line caliper suggests its click
    - bent basket handles show the relative weight at both partition edges
  event_effects:
    - event: the valid partition is found for the odd sample
      evidence: the left baskets are one and two, and the only right basket is three
      effect: the heaviest left basket gives median two
  trap: "For sorted lines [1,3] and [2], Destiny offers a phantom fourth basket and an even-total average; the odd-total guard returns the middle 2."
```

## Recognition check

- **Scene-only question:** What problem and domain do the two ordered produce lines and Tya’s short-line caliper reveal?
- **Answer:** Median of Two Sorted Arrays — binary search on a partition of the shorter sorted array.
- **Implementation hinge:** Move one partition boundary until both left baskets are no heavier than the opposite right baskets; then read the middle from the exposed edges.
