# Trapping Rain Water — a physical invariant in the Arrays wing

The learner first sees bruno act in the household rooftop gutter with uneven clay blocks and separate trapped puddles, then infers the problem and domain before revealing the Go implementation. The sample trace verifies the code cues; the painting keeps numeric detail out of the visual.

```yaml
room:
  problem: "prep-arrays-trap-rain-water"
  id: "arrays-trap-rain-water-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-trap-rain-water"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-trap-rain-water-depth-v4-2026-10-28.png"
  publication_state: "published"
  difficulty: "Hard"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "Each roof block is visited by one inward marker once; two remembered boundary heights replace full left and right arrays."
  setting: "sunlit-linear-pantry-workshop"
  setting_line: "the household rooftop gutter with uneven clay blocks and separate trapped puddles"
  temporal_mode: "kinetic-vector"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Why do separate valleys between roof blocks hold rain?"
    domain_question: "Which two-pointer scan tracks left and right maxima?"
    physical_evidence: "Four separate roof pockets retain water under the lower stored boundary wall while the current marker advances once."
    reveal: "Trapping Rain Water — Two pointers"
  depth_layout:
    foreground: "Six roof blocks read 4,2,0,3,2,5; boundary pegs begin at heights 4 and 5."
    midground: "Because stored leftMax 4 is below rightMax 5, Bruno advances only the left marker and measures the new lower block."
    background: "Four blue pocket depths are inferable as 2,4,1,2 from the height-four waterline; the still right boundary and brass 9 tally keep the result in the trough."
  implementation_sequence:
    performer: "bruno"
    stages:
      -
        zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "if len(height) == 0 { return 0 }; l, r := 0, len(height)-1; leftMax, rightMax := height[l], height[r]; ans := 0"
        visible_proof: "Two boundary pegs lock onto the outer blocks 4 and 5 before either pointer moves."
        handoff: "With leftMax=4 below rightMax=5, only the left side is safe to advance next."
      -
        zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "for l < r { if leftMax < rightMax { l++; if height[l] > leftMax { leftMax = height[l] } else { ans += leftMax-height[l] }"
        visible_proof: "Bruno advances the left marker first, then the new block sits below the stored four-unit left wall."
        handoff: "The next left block at height 2 adds 4-2=2; repeated left advances fill depths 4,1,2 before the boundaries meet."
      -
        zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "} else { r--; if height[r] > rightMax { rightMax = height[r] } else { ans += rightMax-height[r] } } }; return ans"
        visible_proof: "The right boundary peg stays fixed while four completed blue pockets remain in the trough and the brass tally reads 9."
        handoff: "At l=r the scan stops; the sample pockets contain 2+4+1+2=9 units without any water draining away."
  causal_inference:
    visual_paradox: "Separate low roof pockets fill below the lower accumulated side wall, even though their own blocks are dry above that level."
    constraint_question: "Why is the water over the current shorter-side block already knowable?"
    invariant_rule: "Compare stored boundary maxima, not raw block heights; advance the side with the lower maximum first, then add only the deficit below that side's maximum."
    code_mapping: "if leftMax < rightMax { l++; if height[l] > leftMax { leftMax = height[l] } else { ans += leftMax-height[l] } }"
    counterfactual:
      scenario: "What if Bruno used the taller of the two side maxima as the waterline?"
      consequence: "A low opposite wall could not hold that extra water, so the scene would overcount rainwater."
  anchor:
    technique: "Two pointers"
    performer: "bruno"
    action: "Bruno advances the left marker onto the next clay block while the right marker and all water remain still."
    apparatus: "the household rooftop gutter with uneven clay blocks and separate trapped puddles"
    expression: "Separate low roof pockets fill below the lower accumulated side wall, even though their own blocks are dry above that level."
  witness: null
  data:
    representation: "the household rooftop gutter with uneven clay blocks and separate trapped puddles"
    input_sample: "heights=[4,2,0,3,2,5]"
    solution_target: "9 units trapped"
  visible_motion: "Bruno slides only the left marker one position inward; the right marker and trapped pockets stay fixed."
  sensory_tells:
    - "A vibration line runs along the left brass marker as it slides."
    - "Cool condensation beads on the still water held inside the clay pockets."
  event_effects: []
  trap: null
```

This 1:12 LinearBits handcrafted miniature was reviewed at full image size for canonical cast, one active motion, and the shown invariant. It is published after gallery-size review.
