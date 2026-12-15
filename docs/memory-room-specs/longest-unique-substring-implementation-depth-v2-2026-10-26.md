# Longest substring without repeats — the wall cannot retreat

One canonical Tya from
`linear-asset/Designed-Asset/memory-language/characters/tya/sheet.png`
stages the published `abba` watch-out. Her high ponytail, open pink hoodie,
white shirt with its red T, black pants, and red high-tops remain recognizable.
The single active motion is the left wall ratcheting past the
second b; its refusal to retreat for the later a makes the guard memorable.

```yaml
room:
  problem: longest-substring
  id: longest-unique-substring-implementation-depth-v2
  source_room_id: longest-substring
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/longest-unique-substring-implementation-depth-v5-2026-10-28.png
  publication_state: published
  palace_wing: The Tile Weaver’s Gallery
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(min(n, alphabet size))
    friction_model: one full walk along the source rail, with each left-wall advance only moving forward
  setting: tile-weavers-gallery
  setting_line: >
    Inside the Tile Weaver's Gallery, a tailor feeds a short monogram ribbon
    through a one-way brass embroidery frame. Last-seen letter tiles sit in
    a nearby card case; small Buffer carries one cloth letter tile along the
    rail, while the cloth and ratchet carry the mechanism without index labels.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  learner_inference:
    problem_name_question: Which longest run of letters keeps every character unique?
    domain_question: Which sliding-window rule prevents a repeated letter from remaining inside the frame?
    physical_evidence: The one-way wall jumps past the older b but refuses to retreat for an a already left behind.
    reveal: Longest Substring Without Repeating Characters — sliding window with last-seen positions
  depth_layout:
    foreground: >
      One abba ribbon and a separate last-seen card case show each letter’s
      latest seat: a at 3 and b at 2 after the scan.
    midground: >
      The second b arrives while the first b is still inside the frame. Tya
      lets the one-way pawl pull the near edge just beyond the older b;
      the other edge is fixed in this instant.
    background: >
      A separate outcome frame holds the final b,a stretch. The
      old a lies on discarded cloth behind the ratchet and cannot drag the
      frame backward. The framed letters are distinct and no longer run can
      remain valid for this sample.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: >
          seen := make(map[byte]int); best, left := 0, 0;
          for right := 0; right < len(s); right++ { c := s[right]
        visible_proof: >
          One monogram ribbon contains the repeated b; the card case records
          the final latest seats a:3 and b:2.
        handoff: >
          Remember the last position of each character while right
          walks once along the rail.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.71
        code_mapping: >
          if i, ok := seen[c]; ok && i >= left { left = i + 1 }
        visible_proof: >
          The pawl pushes the near frame edge beyond the first b when the
          second b enters, while the far edge stays fixed.
        handoff: >
          Move left only when the previous instance remains inside
          the active window.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          seen[c] = right;
          if right-left+1 > best { best = right-left+1 }; return best
        visible_proof: >
          The frame around the final b,a stretch contains distinct patches;
          the older a remains behind the pawl.
        handoff: >
          Update last-seen after handling the repeat and record the
          longest valid window length.
  causal_inference:
    visual_paradox: >
      The embroidery frame leaps past a repeated monogram letter but refuses
      to move backward for another repeat left on discarded cloth.
    constraint_question: >
      Why can the b at index 2 push the wall to 2 while the a at
      index 3 cannot pull it back toward index 1?
    invariant_rule: >
      The active window [left,right] contains no duplicate. A prior
      occurrence changes left only if its index is at least left;
      therefore left never retreats. Its length can then update best.
    code_mapping: >
      if i, ok := seen[c]; ok && i >= left { left = i + 1 };
      seen[c] = right;
      if right-left+1 > best { best = right-left+1 }
    counterfactual:
      scenario: What if the old a at index 0 pulled the wall backward to 1?
      consequence: >
        The apparent window b,b,a would contain two b tiles and falsely
        produce length 3 instead of the correct maximum 2.
  anchor:
    technique: last-seen map with a monotonic left boundary
    performer: tya
    action: lock the final duplicate-free frame after the one-way pawl has excluded the earlier b
    apparatus: >
      one monogram ribbon, last-seen cards, brass window frame and one-way
      pawl
    expression: alert at the duplicate, then relieved when the ratchet holds
  witness: null
  data:
    representation: >
      single-letter stitched cloth tiles and a one-way physical frame;
      positions remain in the trace
    input_sample: 's=abba'
    solution_target: 'length 2'
  visible_motion: only full-size Tya locks the final b,a frame; the earlier one-way wall jump is a still trace
  sensory_tells:
    - a sharp ratchet click and vibration marks the one-way wall jump
    - cedar dust rises from the rail where the wall stops beside the second b
  event_effects:
    - event: the second b enters at index 2
      evidence: b was last seen at index 1 within the active window
      effect: left advances to 2, excluding the earlier b
    - event: the final a enters at index 3
      evidence: a was last seen at index 0, already outside [2,3]
      effect: left stays at 2 and the b,a window keeps valid length 2
  trap: null
```

The canonical Go reference uses `seen[c]` after the guarded jump and records
`best` after each rightward step. The final a in `abba` is the decisive proof
that `i >= left` is necessary.
