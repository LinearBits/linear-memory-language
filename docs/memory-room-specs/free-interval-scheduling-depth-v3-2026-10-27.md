# Interval Scheduling — the touching booking rail

Ben's three sequential echoes occupy one miniature booking alcove on the High-Stakes Trading Floor. The learner sees why an overlapping band falls out while a band that starts at the last finish remains eligible.

```yaml
room:
  problem: "interval-scheduling"
  id: "free-interval-scheduling-depth-v3-2026-10-27"
  source_room_id: "interval-scheduling"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/free-interval-scheduling-depth-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n log n)"
    space: "O(n) for the answer; sorting may use additional space"
    friction_model: "The bands pass once through a finish-order rack, then Ben walks along that rack exactly once."
  setting: "high-stakes-trading-floor-community-booking-alcove"
  setting_line: "a community booking alcove with a finish-sorted rack, accepted rail, and reject tray"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "pencil scuffs on the booking rack"
    - "pink donut crumbs near Ben’s sleeve"
    - "thread fuzz on the navy hoodie"
    - "tiny brass screw heads along the rail"
    - "rough deckle edges on rejected paper bands"
  learner_inference:
    problem_name_question: "Why does the band that finishes first reserve the next place even if another band looks shorter?"
    domain_question: "What scheduling rule maximizes compatible bookings on one shared rail?"
    physical_evidence: "Finish-ordered bands, one overlap in a reject tray, and accepted bands that touch at their endpoints."
    reveal: "Interval Scheduling — Greedy"
  depth_layout:
    foreground: "The first Ben echo orders paper bands by finish notch, breaking equal finishes by start notch."
    midground: "The second echo weighs [1,4] against longer overlapping [0,6], keeps finish 4 to leave the 4→5 gap open, and rejects [3,5]."
    background: "The final echo places [8,9] directly after accepted [5,7], with the finish and start notches touching."
  implementation_sequence:
    performer: "ben"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "sort.Slice(intervals,func(i,j int)bool{ if intervals[i][1]!=intervals[j][1] { return intervals[i][1]<intervals[j][1] }; return intervals[i][0]<intervals[j][0] })"
        visible_proof: "The left tabletop rack's finish pegs visibly read 4,5,6,7,8,9 from left to right."
        handoff: "Take the earliest finish; do not sort by duration or earliest start."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if iv[0]>=lastEnd { ans=append(ans,iv); lastEnd=iv[1] }"
        visible_proof: "Round Ben holds [0,6] beside accepted [1,4], then smiles broadly at the clear rail space from 4 to 5."
        handoff: "A start before lastEnd is rejected."
      - zone: "background"
        height_ratio: 1.0
        width_ratio: 1.0
        code_mapping: "if iv[0]>=lastEnd { ans=append(ans,iv); lastEnd=iv[1] }"
        visible_proof: "The last band begins exactly at the previous finish peg."
        handoff: "Equality is compatible; for [1,4],[3,5],[0,6],[5,7],[3,8],[8,9], return [[1,4],[5,7],[8,9]]."
  causal_inference:
    visual_paradox: "Ben delights in the open 4→5 gap left by the band ending at 4 while the overlapping band ending at 6 would consume that chance."
    constraint_question: "Which available band leaves the most room for future non-overlapping bookings?"
    invariant_rule: "After each acceptance, lastEnd is the finish of the earliest-ending compatible band seen so far; a later band fits exactly when start >= lastEnd."
    code_mapping: "if iv[0]>=lastEnd { ans=append(ans,iv); lastEnd=iv[1] }"
    counterfactual:
      scenario: "What if Ben picked the shortest-looking band before checking finish order?"
      consequence: "A short late-finishing booking can block more future bookings than an earlier-finishing one."
  anchor:
    technique: "sort by finish, then greedy compatible selection"
    performer: "ben"
    action: "Ben places one band whose start notch is at the last accepted finish or later."
    apparatus: "paper booking bands, finish-order rack, accepted rail, and reject tray"
    expression: "His round face shifts from worried comparison to a wide relieved grin as the earlier finish leaves room for the next booking."
  witness: null
  data:
    representation: "Each physical paper band covers one interval of a shared day rail."
    input_sample: "[[1,4],[3,5],[0,6],[5,7],[3,8],[8,9]]"
    solution_target: "[[1,4],[5,7],[8,9]]"
  visible_motion: "Ben's final hand snaps one compatible band onto the rail; all earlier echoes are frozen."
  sensory_tells:
    - "The touching brass peg retains a faint vibration after the paper notch clicks home."
    - "A small chalk cloud settles over the reject tray where the overlapping band fell."
  event_effects:
    - event: "The next start notch touches lastEnd."
      evidence: "No time rail is covered twice at that peg."
      effect: "The band is accepted and lastEnd becomes its finish."
  trap: null
```

The generated 1536×1024 plate was checked at full and card size as a local test candidate. The plate uses no numeric labels; the exact trace is carried by the interactive stages.
