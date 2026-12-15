# Container With Most Water — a physical invariant in the Arrays wing

The learner first sees tya act in the family garden gutter workshop with two selected fence posts and a taut water sling, then infers the problem and domain before revealing the Go implementation. The sample trace verifies the code cues; the painting keeps numeric detail out of the visual.

```yaml
room:
  problem: "prep-arrays-trap-most-water"
  id: "arrays-trap-most-water-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-trap-most-water"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-trap-most-water-depth-v4-2026-10-28.png"
  publication_state: "published"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "Each comparison retires exactly one limiting fence post, so the two markers together cross the garden row only once."
  setting: "sunlit-linear-pantry-workshop"
  setting_line: "the family garden gutter workshop with two selected fence posts and a taut water sling"
  temporal_mode: "kinetic-vector"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Which two garden posts can hold the most water?"
    domain_question: "Which two-pointer rule moves the shorter boundary?"
    physical_evidence: "A wide water sling is capped by the shorter post, no matter how tall the opposite post rises."
    reveal: "Container With Most Water — Two pointers"
  depth_layout:
    foreground: "Two end markers span the widest available garden gutter."
    midground: "The lower post fixes water height and the rail gap fixes width."
    background: "Tya slides the right marker from index 7 at height 3 to index 6 at height 8 while the left marker stays at index 1."
  implementation_sequence:
    performer: "tya"
    stages:
      -
        zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "l, r := 0, len(height)-1; best := 0"
        visible_proof: "Two end markers span the widest available garden gutter."
        handoff: "Record the current area before discarding either endpoint."
      -
        zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "area := (r-l) * min(height[l], height[r]); if area > best { best = area }"
        visible_proof: "The lower post fixes water height and the rail gap fixes width."
        handoff: "At indices 1 and 7 the width is six and the right height 3 limits area to 18; the next pair at 1 and 6 has width five and area 40."
      -
        zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if height[l] < height[r] { l++ } else { r-- }"
        visible_proof: "Tya slides the right marker from index 7 at height 3 to index 6 at height 8 while the left marker stays at index 1."
        handoff: "Since the right height 3 limited the previous pair, decrement r to index 6; on the next loop both boundaries are height 8 and best becomes 5*8=40."
  causal_inference:
    visual_paradox: "A wide water sling is capped by the shorter post, no matter how tall the opposite post rises."
    constraint_question: "Why can moving the taller boundary never improve the current width when the shorter boundary stays?"
    invariant_rule: "Area is width times min(leftHeight,rightHeight); width always shrinks, so only replacing the shorter side might raise the limiting height."
    code_mapping: "area := (r-l) * min(height[l], height[r]); if area > best { best = area }"
    counterfactual:
      scenario: "What if Tya moved the taller post inward while keeping the shorter one?"
      consequence: "The width would fall while the waterline could not rise, so that move could not improve the area."
  anchor:
    technique: "Two pointers"
    performer: "tya"
    action: "Tya slides the shorter right marker from index 7 to index 6 while the left marker stays at index 1."
    apparatus: "the family garden gutter workshop with two selected fence posts and a taut water sling"
    expression: "A wide water sling is capped by the shorter post, no matter how tall the opposite post rises."
  witness: null
  data:
    representation: "the family garden gutter workshop with two selected fence posts and a taut water sling"
    input_sample: "heights=[1,8,6,2,5,4,8,3]"
    solution_target: "maximum area 40"
  visible_motion: "Tya slides the shorter right marker from index 7 to index 6 while the left marker stays at index 1."
  sensory_tells:
    - "Rain droplets ring on the taut sling."
    - "The brass pointer scrapes dusty stone."
  event_effects: []
  trap: null
```

This 1:12 LinearBits handcrafted miniature was reviewed at full image size for canonical cast, one active motion, and the shown invariant. It is published after gallery-size review.
