# Snapshot Array — the sealed family photo

A daily-life Design room. The visible objects cue the mechanism before the name or domain is revealed.

```yaml
room:
  problem: prep-design-snapshot-array
  id: snapshot-array-depth-v3-2026-10-27
  source_room_id: prep-design-snapshot-array
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/design-snapshot-array-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: "Set O(1), Snap O(1), Get O(log changes at one index)"
    space: "O(total distinct index-version changes)"
    friction_model: "each cubby touches its latest sticker only; searching an older photo halves one cubby's ordered sticker history"
  setting: subterranean-stone-vault-family-photo-archive
  setting_line: "A family toy archive has one photo history strip per cubby, a brass shutter, sealed old photos and the live rearranged shelf."
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  inference_prompts:
    problem_name: "What data structure keeps an old view of a toy cubby after the live shelf changes?"
    domain: "Why is this versioned data with per-index histories rather than copying the whole shelf at each shutter click?"
    visible_evidence: "Ness finds an old dog on a sealed photo while the current cubby holds a bear; sticker histories hang per cubby."
  depth_layout:
    foreground: "Little Ness adds a toy to the current page for one cubby; every cubby began with an empty photo."
    midground: "A brass shutter seals the current photo; another change within one open photo replaces its latest sticker."
    background: "Full-size Ness opens an earlier sealed photo, where the old toy remains despite the current shelf's different toy."
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "for i := range s { s[i] = [][2]int{{0, 0}} }"
        visible_proof: "Little Ness adds a toy to the current page for one cubby; every cubby began with an empty photo."
        handoff: "Each index owns a version-ordered change list."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "arr := s.snaps[index]; if arr[len(arr)-1][0] == s.sid { arr[len(arr)-1][1] = val } else { s.snaps[index] = append(arr, [2]int{s.sid, val}) }"
        visible_proof: "A brass shutter seals the current photo; another change within one open photo replaces its latest sticker."
        handoff: "Repeated changes during one open snapshot coalesce into its latest sticker."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "arr := s.snaps[index]; i := sort.Search(len(arr), func(i int) bool { return arr[i][0] > snapId }) - 1; return arr[i][1]"
        visible_proof: "Full-size Ness opens an earlier sealed photo, where the old toy remains despite the current shelf's different toy."
        handoff: "Find the newest sticker no later than the requested sealed photo."
  causal_inference:
    visual_paradox: "An old photo still records the earlier toy even though the live cubby has been rearranged."
    constraint_question: "Which cubby-specific record remains sealed when the shutter advances?"
    invariant_rule: "Each index holds chronological (snapId,value) changes; Set coalesces within the current id, and Get returns the latest change id at most the requested snapshot."
    code_mapping: "arr := s.snaps[index]; i := sort.Search(len(arr), func(i int) bool { return arr[i][0] > snapId }) - 1; return arr[i][1]"
    counterfactual:
      scenario: "What if Ness replaced the old sealed sticker rather than appending a new version?"
      consequence: "A query for the earlier photo would return the new toy and erase the past."
  anchor:
    technique: "per-index version history with upper-bound search"
    performer: ness
    action: "Only Ness turns one sealed older photo page."
    apparatus: "toy cubbies, per-cubby sticker strips, brass shutter and bound photo album"
    expression: "alert surprise at the unchanged old photo"
  witness: null
  data:
    representation: "toy photos and per-cubby stickers encode values at sealed snapshot ids"
    input_sample: "SnapshotArray(3); set(0,4); snap->0; set(0,7); set(0,9); set(1,3); snap->1"
    solution_target: "get(0,1)=9; get(1,0)=0"
  visible_motion: "Only Ness turns one sealed older photo page."
  sensory_tells:
    - "the shutter rim retains a frozen brass click vibration"
    - "thick album paper bends under Ness's hand"
  event_effects:
    - event: "Ness seals a photo before rearranging the live cubby"
      evidence: "the earlier page is under glass and has an independent sticker"
      effect: "a later Get for that snapshot returns the old value"
  trap: null
```

The question about the problem name is held until after the learner inspects the painting. The technical trace and code are revealed in the room’s implementation steps.
