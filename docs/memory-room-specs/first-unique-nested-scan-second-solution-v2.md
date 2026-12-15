# First Unique Character in a String — nested-scan second solution

This second-solution room proves uniqueness without allocating a frequency map. Buffer keeps the cabinet closed and compares each candidate against every other rail position. The cabinet plaque reads “map closed”; the lower-right brief reads “nested scan.”

```yaml
room:
  problem: prep-strings-find-first-unique-character
  id: first-unique-nested-scan-second-solution
  source_room_id: first-unique-earliest-singleton
  source_solution_approach_id: nested-byte-scan
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: web/public/assets/scene-book/first-unique-nested-scan-second-solution.webp
  publication_state: published
  complexity:
    time: O(n²)
    space: O(1)
    friction_model: Each candidate can require a full rail comparison; the cabinet remains shut.
  palace_wing: The Tile Weaver’s Gallery
  setting: same-timber-hall-with-two-rail-pointers
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  depth_layout:
    foreground: A locked candidate pointer rests on B at index 2; the inner pointer reaches C.
    midground: The earlier two A tiles carry matching twin seals.
    background: The shared count cabinet is closed and its plaque says the map is unused.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: 'for index := 0; index < len(s); index++ { unique := true'
        visible_proof: The candidate pointer tests original positions left to right.
        handoff: Hold one candidate fixed.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: 'for other := 0; other < len(s); other++ { if index != other && s[index] == s[other] { unique = false; break } }'
        visible_proof: Each A finds its twin; B is compared with all other positions and finds none.
        handoff: Reject a candidate on its first twin.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'if unique { return index }; return -1'
        visible_proof: B's zero-based plate reads 2 and reaches the answer slip.
        handoff: Return the first candidate with no twin.
  causal_inference:
    visual_paradox: The count cabinet stays shut, yet B is still proven to be the first unique tile.
    constraint_question: How can each candidate be checked without storing character counts?
    invariant_rule: For every original index, compare every other index; return the first candidate with no twin.
    code_mapping: 'for index := 0; index < len(s); index++ { for other := 0; other < len(s); other++ { if index != other && s[index] == s[other] { break } } }'
    counterfactual:
      scenario: Compare only positions after the candidate.
      consequence: The second A at index 1 would wrongly appear unique.
  anchor:
    technique: nested byte scan with constant extra space
    performer: buffer
    action: Buffer slides the inner pointer past C while holding the candidate pointer on B.
    apparatus: two rail pointers, twin seals, and a closed count cabinet
  witness: null
  data:
    representation: Indexed AABC tile rail, two brass pointers, and closed cabinet; attached map-closed plaque and lower-right method brief.
    input_sample: 's=AABC'
    solution_target: 'first unique index 2 (B)'
  worked_trace:
    input: 's=AABC'
    three_stages:
      - Candidate A at index 0 finds its twin at index 1 and fails.
      - Candidate A at index 1 finds its twin at index 0 and fails.
      - Candidate B at index 2 finds no twin among A, A, and C, so return 2.
  visible_motion: Only the inner pointer slides to C while the outer pointer remains fixed on B.
  sensory_tells:
    - The brass inner pointer leaves a short rubbed track on the cedar rail.
    - Dust settles beside the untouched cabinet latch.
  event_effects: []
  trap: null
```
