# Subarray Sum Equals K — second solution: prefix-pair scan

This published second-solution room keeps Tya and the three grocery bags, but closes the prefix-frequency cabinet. A prefix array and two movable boundary calipers test every nonempty contiguous span directly.

```yaml
room:
  problem: subarray-sum-k-core
  id: subarray-sum-prefix-pair-second-solution-v1-2026-11-08
  source_room_id: subarray-sum-k-shared-cabinet-v1-2026-11-08
  source_problem_id: prep-prefix-sum-subarray-sum-equals-k
  source_solution_approach_id: prefix-pair-scan
  grammar: v3.1
  asset_version: v1
  reviewed_preview_asset: web/public/assets/scene-book/subarray-sum-prefix-pair-second-solution-v1.webp
  publication_state: published
  difficulty: Medium
  complexity:
    time: O(n²)
    space: O(n)
    friction_model: Build one prefix array, then test every ordered pair of distinct prefix boundaries with nested left and right scans.
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: prefix-array-pair-caliper-hall
  setting_line: The familiar amber timber hall holds an indexed bag rail and a second rail of cumulative totals; its key cabinet is closed.
  temporal_mode: three-zone-depth
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Why do two overlapping bag spans both add one result bead?
    domain_question: Which pair of prefix boundaries encloses each contiguous span?
    physical_evidence: Three bags read 1,1,1; prefix boundaries read 0,1,2,3. Red caliper joins 0 to 2 and green joins 1 to 3, each a difference of 2; the tally holds two beads.
    reveal: Subarray Sum Equals K — scan prefix-boundary pairs and count those whose difference equals k.
  depth_layout:
    foreground: Exactly three adjacent 1 bags sit at indices 0,1,2; red and green cloth handles cover bags 0..1 and 1..2.
    midground: Four prefix-array plaques read 0,1,2,3 with calipers across boundary pairs (0,2) and (1,3).
    background: Target k=2 hangs above two result beads; Tya slides the right caliper while Quest watches beside a closed cabinet.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: 'prefix := make([]int,len(nums)+1); for i,value := range nums { prefix[i+1]=prefix[i]+value }'
        visible_proof: Three one-value bags produce four cumulative boundary plaques 0,1,2,3.
        handoff: Any contiguous span is the difference of two stored boundary totals.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: 'for left := 0; left < len(nums); left++ { for right := left+1; right <= len(nums); right++'
        visible_proof: One caliper fixes a left boundary and its partner moves only to later boundaries; colored final pairs are 0→2 and 1→3.
        handoff: Scan every nonempty prefix-boundary pair.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'if prefix[right]-prefix[left] == k { count++ }; return count'
        visible_proof: Both differences are 2, and the result tray holds exactly two beads.
        handoff: Count both overlapping valid spans and return two.
  causal_inference:
    visual_paradox: Two handles share the middle bag, yet both boundary pairs subtract to the same target and both count.
    constraint_question: Why does subtracting the earlier prefix leave exactly the bags between its boundary and the later one?
    invariant_rule: Prefix[right]-prefix[left] equals the sum of contiguous input positions left through right-1. Scanning right>left considers every nonempty span once.
    code_mapping: 'build prefix array; for left: for right>left: if prefix[right]-prefix[left]==k count++'
    counterfactual:
      scenario: Allow right to equal left.
      consequence: An empty span could be counted when k=0, contrary to the problem's nonempty requirement.
  anchor:
    technique: prefix array plus nested boundary-pair scan
    performer: tya
    action: Tya slides the right endpoint of the green caliper to prefix boundary 3 while its left endpoint stays at 1.
    apparatus: three-bag rail, four-slot prefix array, two colored calipers, and two-bead tally
    expression: surprised that the second valid span shares a bag with the first
  witness:
    performer: prof-quest
    reaction: Quest leans toward the second pair of boundary plaques with his magnifier.
    target_of_gaze: the green 1-to-3 caliper
  data:
    representation: three adjacent bags and four cumulative-prefix plaques; tiny attached plates identify the prefix array and input array
    input_sample: 'nums=[1,1,1], k=2'
    solution_target: '2 spans: input indices 0..1 and 1..2'
  worked_trace:
    input: 'nums=[1,1,1], k=2'
    three_stages:
      - 'Build prefix array [0,1,2,3] from the three bags.'
      - 'Boundary pair (0,2) gives 2-0=2 for input span 0..1.'
      - 'Boundary pair (1,3) gives 3-1=2 for span 1..2; total count is 2.'
    expected_result: 'count 2'
  visible_motion: Only the right caliper endpoint slides toward later prefix boundaries.
  sensory_tells:
    - The green cloth handle draws taut across exactly the last two bags.
    - The second tally bead gives a small brass click.
  event_effects:
    - event: Prefix pair 1 and 3 is tested after pair 0 and 2.
      evidence: 'prefix[3]-prefix[1]=3-1=2; prefix[2]-prefix[0]=2-0=2.'
      effect: Two overlapping contiguous spans produce two result beads.
  trap: null
```

The actual second code solution is `prefix-pair-scan` in `alternativeApproaches.arrays3.ts`. Its working structure is a prefix array instead of the first solution's prefix-frequency hash map.
