# Merge Intervals — the shared hotel peg

Link's three sequential echoes work at a family hotel's long booking rail in the Sunlit Linear Pantry wing. Two closed reservation ribbons that meet at one peg become one span; a later ribbon after a gap stays separate.

```yaml
room:
  problem: "merge-intervals-core"
  id: "free-merge-intervals-depth-v3-2026-10-27"
  source_room_id: "prep-intervals-merge-intervals"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/free-merge-intervals-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n log n)"
    space: "O(n) for the merged output"
    friction_model: "Loose ribbons pass through one sorting rack, then Link touches only the current output tail for each arriving ribbon."
  setting: "sunlit-linear-pantry-family-hotel-booking-desk"
  setting_line: "a family hotel desk with start-sorted pegs 1, 4, 5, 8, 10, a shorter and farther booking end, and a separate later booking"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "faded pencil marks on the hotel counter"
    - "frayed edges on reservation paper"
    - "tiny brass pegs along the day rail"
    - "visible stitches on Link’s green jacket"
    - "dust caught beneath the joining clasp"
  learner_inference:
    problem_name_question: "Why do reservations meeting at one brass peg become a single longer ribbon?"
    domain_question: "What interval operation combines every overlapping closed span?"
    physical_evidence: "Start-sorted pegs, the shorter end at 4, Link's relieved choice of the farther red end at 5, a fused span, and a distant separate green ribbon."
    reveal: "Merge Intervals — Intervals"
  depth_layout:
    foreground: "The first Link echo orders loose ribbons by their start peg."
    midground: "The middle echo finds a ribbon starting at the exact end peg of the previous one."
    background: "The last echo visibly chooses the farther valid red end at peg 5 over peg 4, then leaves the green booking after a gap separate."
  implementation_sequence:
    performer: "link"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "sort.Slice(intervals,func(i,j int)bool{ if intervals[i][0]!=intervals[j][0] { return intervals[i][0]<intervals[j][0] }; return intervals[i][1]<intervals[j][1] })"
        visible_proof: "Loose bookings are arranged by each ribbon's beginning peg."
        handoff: "Begin the answer with the first interval and compare arrivals only with the last merged span."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if iv[0]<=last[1] { last[1]=max(last[1],iv[1]) }"
        visible_proof: "A joining clasp spans two paper ribbons touching at peg 4; Link reacts with relief and secures the farther red endpoint 5."
        handoff: "The <= includes a shared endpoint, and max chooses the farther valid reach: [1,4] and [4,5] become [1,5]."
      - zone: "background"
        height_ratio: 1.0
        width_ratio: 1.0
        code_mapping: "if iv[0]>last[1] { ans=append(ans,iv) }"
        visible_proof: "A green booking ribbon remains apart beyond the longer fused span."
        handoff: "A positive gap starts a new result interval; [[1,4],[4,5],[8,10]] becomes [[1,5],[8,10]]."
  causal_inference:
    visual_paradox: "two paper reservations touch at peg 4, yet Link chooses the farther red end peg 5 to make one longer ribbon while the green booking stays separate"
    constraint_question: "When does a new reservation extend the current merged span, and when does it begin a new span?"
    invariant_rule: "After sorting by start, the output contains disjoint merged intervals; an incoming start <= the last end extends that last span to max of ends."
    code_mapping: "if iv[0]<=last[1] { last[1]=max(last[1],iv[1]) } else { ans=append(ans,iv) }"
    counterfactual:
      scenario: "What if Link treated a reservation starting exactly at the current end peg as separate?"
      consequence: "Two closed intervals sharing that endpoint would remain unmerged, contradicting the overlap rule."
  anchor:
    technique: "sort by start and extend last merged interval"
    performer: "link"
    action: "Link reacts with relief and snaps two touching booking ribbons into one span ending at the farther peg 5."
    apparatus: "start-sorted booking rail, shared-endpoint clasp, and output rail"
    expression: "Eyes widen and brows lift as Link picks the farther valid reach; the clasp eliminates the shared seam and leaves the later gap open."
  witness: null
  data:
    representation: "A paper reservation ribbon covers a closed start-to-end interval."
    input_sample: "[[1,4],[4,5],[8,10]]"
    solution_target: "[[1,5],[8,10]]"
  visible_motion: "Only Link's clasp hand moves to secure the farther red end at peg 5; the earlier and later echoes remain frozen."
  sensory_tells:
    - "The shared brass peg still shivers from its sharp clasp click."
    - "Loose paper fibers flutter at the snapped seam."
  event_effects:
    - event: "A new ribbon begins at the last merged ribbon's end peg 4."
      evidence: "The brass clasp can grip both closed endpoints and the new red ribbon reaches farther to peg 5."
      effect: "Choose the farther end 5 and extend the current merged interval instead of appending a second one."
  trap: null
```

The generated 1536×1024 plate was checked at full and card size as a local test candidate. The equality condition is explicit in the room's interactive code and trace.
