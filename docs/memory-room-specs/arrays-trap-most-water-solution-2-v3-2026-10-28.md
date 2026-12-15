# prep-arrays-trap-most-water — 2nd solution (All-pairs area scan)

This published room uses the [1st solution room](arrays-trap-most-water-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-trap-most-water
  id: arrays-trap-most-water-solution-2-v3-2026-10-28
  source_room_id: arrays-trap-most-water-depth-v3-2026-10-27
  source_problem_id: prep-arrays-trap-most-water
  source_solution_approach_id: all-pairs-area-scan
  grammar: v3.1
  asset_version: v3
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-trap-most-water-solution-2-v3-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n\u00b2)"
    space: "O(1) auxiliary"
    friction_model: "For each of eight left posts, a cross-grid ruler engages every later right post; the repeated pairwise span forms quadratic drag."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-workshop
  setting_line: the family garden gutter workshop with two selected fence posts and a taut water sling
  temporal_mode: continuous-narrative
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which two garden posts can hold the most water?
    domain_question: Which Arrays method do these physical clues encode?
    physical_evidence: Every left post meets every later right post, but the shorter of the two walls limits each water sling.
    reveal: prep-arrays-trap-most-water — All-pairs area scan
  depth_layout:
    foreground: Each first post starts a new row of possible partners.
    midground: A physical cross-grid engages each later partner once.
    background: Only a larger measured area changes the best cup.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Choose every left post
        code_mapping: best := 0; for left := 0; left < len(height); left++ {
        visible_proof: Each first post starts a new row of possible partners.
        handoff: "Fix left=1 at height 8 after recording the first row of pairs; only right>left can form a new distinct container."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Test later right posts
        code_mapping: for right := left+1; right < len(height); right++ { wall := height[left]; if height[right] < wall { wall = height[right] }; area := (right-left) * wall
        visible_proof: A physical cross-grid engages each later partner once.
        handoff: "Pair left=1 and right=6 has width 5 and limiting height 8, so area 40 enters the best cup."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Keep the largest sling
        code_mapping: if area > best { best = area } } }; return best
        visible_proof: Only a larger measured area changes the best cup.
        handoff: "After every i<j pair has been tested, no area exceeds 40; return best=40."
  causal_inference:
    visual_paradox: Every left post meets every later right post, but the shorter of the two walls limits each water sling.
    constraint_question: "Why must an all-pairs scan test only right posts later than the fixed left post?"
    invariant_rule: Try all i<j pairs; area is min(height[i], height[j]) times (j-i), and keep the largest.
    code_mapping: for right := left+1; right < len(height); right++ { wall := height[left]; if height[right] < wall { wall = height[right] }; area := (right-left) * wall
    counterfactual:
      scenario: Use the taller post as the water height.
      consequence: The shorter wall spills first, so the computed area exceeds what the two posts can hold.
  anchor:
    technique: All-pairs area scan
    performer: tya
    action: Tya measures one selected pair of garden posts on a two-dimensional pair grid.
    apparatus: the family garden gutter workshop with two selected fence posts and a taut water sling
    expression: Every left post meets every later right post, but the shorter of the two walls limits each water sling.
  witness: null
  data:
    representation: "Eight ranked garden posts on a two-dimensional pair grid with a single best-area cup."
    input_sample: heights=[1,8,6,2,5,4,8,3]
    solution_target: maximum area 40
  worked_trace:
    input: heights=[1,8,6,2,5,4,8,3]
    three_stages:
      - "Eight posts have heights [1,8,6,2,5,4,8,3]; choose left indices one by one."
      - "At pair (1,6), width=5 and min(8,8)=8, giving area=40."
      - "The best cup remains 40 after the final pair; return 40."
    expected_result: maximum area 40
  visible_motion: Tya measures one selected pair of garden posts on a two-dimensional pair grid.
  sensory_tells:
    - Rain droplets ring on the taut sling.
    - The brass pointer scrapes dusty stone.
  event_effects: []
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
