# Schedule Meetings — a physical invariant in the Brass Sunbeam Chronometer

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-intervals-schedule-meetings
  id: intervals-schedule-meetings-depth-v3-2026-10-27
  source_room_id: prep-intervals-schedule-meetings
  source_problem_id: prep-intervals-schedule-meetings
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/intervals-schedule-meetings-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n log n)
    space: O(1) extra after in-place sort
    friction_model: Sort by start, then compare each next start to the previous meeting end.
  setting: brass-sunbeam-chronometer
  setting_line: the Brass Sunbeam Chronometer meeting-rail with three felt booking cards
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is bruno solving with the Brass Sunbeam
      Chronometer meeting-rail with three felt booking cards?
    domain_question: Why does the 5-minute booking conflict with a booking that
      already began at 0?
    physical_evidence: A short meeting card begins while the long room booking still
      covers that time.
    reveal: Schedule Meetings — compare each sorted start with the previous end
  depth_layout:
    foreground: The rail carries [0,30], [5,10], and [15,20].
    midground: The blue [5,10] starts at 5 while red [0,30] remains active until 30.
    background: The conflict lamp and FALSE seal reject Destiny's duplicate
      [5,10] card at the trap door.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "sorted := make([]Interval, len(ins)); copy(sorted, ins); sort.Slice(sorted, func(i, j int) bool { return sorted[i].Start < sorted[j].Start })"
        visible_proof: The rail carries [0,30], [5,10], and [15,20].
        handoff: "Full verified input: meetings=[[0,30],[5,10],[15,20]]. Target: false,
          because one person cannot attend all."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "for i := 1; i < len(sorted); i++ { if sorted[i].Start < sorted[i-1].End { return false } }"
        visible_proof: The blue [5,10] starts at 5 while red [0,30] remains active until 30.
        handoff: A strict start<previous.End means real overlap. A start exactly equal
          to the prior end is allowed.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if sorted[i].Start < sorted[i-1].End { return false }"
        visible_proof: The conflict lamp and FALSE seal reject Destiny's duplicate
          [5,10] card at the trap door.
        handoff: Return false for [0,30],[5,10],[15,20]; the first two already overlap.
  causal_inference:
    visual_paradox: A short meeting card begins while the long room booking still
      covers that time.
    constraint_question: Why does the 5-minute booking conflict with a booking that
      already began at 0?
    invariant_rule: A next start strictly before the prior end means overlap;
      equality at the end is allowed.
    code_mapping: "sorted := make([]Interval, len(ins)); copy(sorted, ins); sort.Slice(sorted, func(i, j int) bool { return sorted[i].Start < sorted[j].Start }); for i := 1; i < len(sorted); i++ { if sorted[i].Start < sorted[i-1].End { return false } }; return true"
    counterfactual:
      scenario: What if Bruno passed the time-5 conflict rather than returning false?
      consequence: The occupied [0,30] room would receive a second [5,10] booking,
        double-booking the same minutes.
  anchor:
    technique: compare each sorted start with the previous end
    performer: bruno
    action: Bruno points the brass cursor at 5 as the conflict lamp lights.
    apparatus: the Brass Sunbeam Chronometer meeting-rail with three felt booking cards
    expression: A short meeting card begins while the long room booking still covers
      that time.
  witness: null
  data:
    representation: the Brass Sunbeam Chronometer meeting-rail with three felt booking cards
    input_sample: "Full verified input: meetings=[[0,30],[5,10],[15,20]]. Target:
      false, because one person cannot attend all."
    solution_target: Return false for [0,30],[5,10],[15,20]; the first two already overlap.
  visible_motion: Bruno points the brass cursor at 5 as the conflict lamp lights.
  sensory_tells:
    - The cursor stops with a sharp brass click.
    - The small red conflict lamp gives a quiet buzz.
  event_effects:
    - event: Bruno points to time 5 on the meeting rail.
      evidence: The [0,30] Team Sync strip still spans that time as the [5,10] Design Review begins, and the conflict lamp is lit.
      effect: One person cannot attend both meetings, so the FALSE seal is shown.
  difficulty_rug: One neutral jute rug on the foreground worktable has one complete dark border stripe for Easy.
  subordinate_texture_details:
    - Felt card edges
    - Brass cursor notches
    - Cedar rail grain
    - Tiny pinheads
    - Paper label wear
    - Sunlit dust
  trap: A small lower-left floor door holds horned Destiny and a duplicate [5,10]
    card. Carrying it past Bruno's time-5 conflict would double-book the room
    already occupied by [0,30]; the return false guard closes that wrong route.
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
