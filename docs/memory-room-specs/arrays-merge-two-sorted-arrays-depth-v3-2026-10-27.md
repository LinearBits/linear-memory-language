# Merge Two Sorted Arrays — a physical array invariant

The learner sees the everyday action before naming the problem or domain. The only performer is a retained LinearBits character; the code cues follow the Go reference solution.

```yaml
room:
  problem: "prep-arrays-merge-two-sorted-arrays"
  id: "arrays-merge-two-sorted-arrays-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-merge-two-sorted-arrays"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-merge-two-sorted-arrays-depth-v5-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Backward two-pointer merge"
  difficulty: "Easy"
  complexity:
    time: "O(m+n)"
    space: "O(1) auxiliary"
    friction_model: "One linear runway or linked track is traversed once: the family comic shelf with three sorted books, four empty cubbies, and a second sorted box"
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "the family comic shelf with three sorted books, four empty cubbies, and a second sorted box"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "How can both sorted comic rows fit without overwriting unread books?"
    domain_question: "What in-place array merge domain fills the destination from the back?"
    physical_evidence: "the largest book goes into the far-right hole first without disturbing the unread sorted books at the shelf’s left"
    reveal: "Merge Two Sorted Arrays — Arrays · Backward two-pointer merge"
  depth_layout:
    foreground: "Three increasing books occupy the left; the right cubbies are still empty."
    midground: "Link is placing the tallest box comic at the shelf’s far-right end."
    background: "An upper after-echo shelf shows the final seven-book order 1,3,4,5,6,8,9."
  implementation_sequence:
    performer: "link"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        label: "Reserve the empty tail of the first shelf"
        code_mapping: "i,j,k:=m-1,n-1,m+n-1"
        visible_proof: "Three increasing books occupy the left; the right cubbies are still empty."
        handoff: "Set i=m-1, j=n-1, and k=m+n-1; the box holds the second sorted sequence."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        label: "Place the larger current end at the back"
        code_mapping: "for j>=0 { if i>=0 && a[i]>b[j] { a[k]=a[i]; i-- } else { a[k]=b[j]; j-- }; k-- }"
        visible_proof: "Link is placing the tallest box comic at the shelf’s far-right end."
        handoff: "Compare a[i] with b[j] when i>=0; place the greater at a[k] and move only its source pointer."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        label: "Stop when the second box is empty"
        code_mapping: "for j>=0"
        visible_proof: "The upper after-echo shelf shows the finished order 1,3,4,5,6,8,9."
        handoff: "[3,5,8] with [1,4,6,9] becomes [1,3,4,5,6,8,9] inside the first shelf."
  causal_inference:
    visual_paradox: "the largest book goes into the far-right hole first without disturbing the unread sorted books at the shelf’s left"
    constraint_question: "How can both sorted comic rows fit without overwriting unread books?"
    invariant_rule: "The greater unread source tail belongs in the rightmost output vacancy; once b is exhausted, leftover a books are already placed."
    code_mapping: "for j>=0 { if i>=0 && a[i]>b[j] { a[k]=a[i]; i-- } else { a[k]=b[j]; j-- }; k-- }"
    counterfactual:
      scenario: "Link starts filling at the leftmost destination cubby."
      consequence: "An original unread book is overwritten before comparison."
  anchor:
    technique: "in-place merge from the destination tail"
    performer: "link"
    action: "Link inserts the larger current end book into the last vacant cubby."
    apparatus: "the family comic shelf with three sorted books, four empty cubbies, and a second sorted box"
    expression: "Link places the tallest comic from a sorted box into the far-right empty cubby of a partly filled sorted shelf."
  data:
    representation: "Two sorted groups of comic books, one on a shelf with empty cubbies and one in a box"
    input_sample: "a=[3,5,8,0,0,0,0], m=3; b=[1,4,6,9], n=4"
    solution_target: "a=[1,3,4,5,6,8,9]"
  visible_motion: "Link inserts the larger current end book into the last vacant cubby."
  sensory_tells:
    - "A loose comic page flutters."
    - "The last cubby gives a wooden click."
  event_effects: []
  trap: null
```

Published after full-size and gallery-size review of the cast, physical action, sample trace, and hotspot placement on 2026-10-30.
