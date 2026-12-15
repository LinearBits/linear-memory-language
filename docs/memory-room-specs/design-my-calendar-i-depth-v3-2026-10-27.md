# My Calendar I — a family-sized physical invariant

Canonical bruno acts alone in the neighborhood hall booking desk with paper appointment strips and strict spring overlap gate. The learner first sees the concrete event, then infers the problem and its domain from physical evidence before revealing implementation steps.

```yaml
room:
  problem: "prep-design-my-calendar-i"
  id: "design-my-calendar-i-depth-v3-2026-10-27"
  source_room_id: "prep-design-my-calendar-i"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/design-my-calendar-i-depth-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n) per booking"
    space: "O(n)"
    friction_model: "Every incoming strip must be compared across the existing rail; the spring gate stops at the first interior overlap."
  setting: "sunlit-linear-pantry-community-booking-desk"
  setting_line: "the neighborhood hall booking desk with paper appointment strips and strict spring overlap gate"
  temporal_mode: "kinetic-vector"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "What household booking board accepts edge-touching appointments but refuses overlap?"
    domain_question: "What overlap reasoning is embodied by the strict spring gate?"
    physical_evidence: "Half-open paper appointment strips, a safe pair touching at one edge, and a new strip blocked where interiors cross."
    reveal: "My Calendar I — Intervals"
  depth_layout:
    foreground: "The accepted strips remain on their separate brass rails."
    midground: "The red strip overlaps the blue strip’s interior, so the brass gate stays shut."
    background: "Two accepted strips touch ends exactly without sharing any middle."
  implementation_sequence:
    performer: "bruno"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "func Constructor() MyCalendar { return MyCalendar{} }"
        visible_proof: "The accepted strips remain on their separate brass rails."
        handoff: "Accepted half-open intervals never share an interior point."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "for _,e:=range c.events { if start<e[1] && end>e[0] { return false } }"
        visible_proof: "The red strip overlaps the blue strip’s interior, so the brass gate stays shut."
        handoff: "Touching endpoints are safe; the strict condition is start<old.end && old.start<end."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "c.events=append(c.events,[2]int{start,end}); return true"
        visible_proof: "Two accepted strips touch ends exactly without sharing any middle."
        handoff: "For [5,10), [10,15), [9,12), the results are true, true, false."
  causal_inference:
    visual_paradox: "two strips that kiss at an edge both stay pinned, while one that shares a hair-width of middle is refused"
    constraint_question: "Why is endpoint contact safe while a shared sliver of middle shuts the gate?"
    invariant_rule: "Previously accepted bookings remain pairwise disjoint; a new [start,end) overlaps stored [s,e) exactly when start<e && s<end."
    code_mapping: "for _,e:=range c.events { if start<e[1] && end>e[0] { return false } }"
    counterfactual:
      scenario: "What if Bruno used ≤ instead of < for the overlap comparison?"
      consequence: "[10,20) and [20,30) would be wrongly treated as conflicting though they merely touch."
  anchor:
    technique: "half-open interval insertion with pairwise overlap check"
    performer: "bruno"
    action: "Bruno pushes one new appointment strip against the overlap gate."
    apparatus: "the neighborhood hall booking desk with paper appointment strips and strict spring overlap gate"
    expression: "Bruno slides one booking strip toward the family hall board; a spring gate stops it where two strips share a sliver of time."
  witness: null
  data:
    representation: "Half-open paper appointment strips, a safe pair touching at one edge, and a new strip blocked where interiors cross."
    input_sample: "book(5,10), book(10,15), book(9,12)"
    solution_target: "true, true, false"
  visible_motion: "Bruno pushes one new appointment strip against the overlap gate."
  sensory_tells:
    - "The locked gate’s spring still shivers at the overlap."
    - "Chalk dust marks the accepted strips’ touching endpoint."
  event_effects:
    - event: "A new appointment strip shares an interior sliver with an accepted strip."
      evidence: "The red strip crosses the blue strip inside the spring gate."
      effect: "The new booking is refused and never pinned to the board."
  trap: "Booking [9,12) overlaps the accepted [5,10) strip; Destiny offers pinning both across a shared interior while the overlap guard returns false."
```

The painting was reviewed at full and card size against the sample trace; its only performer is the established LinearBits character. Code cues are Go implementation steps; this candidate remains a local test preview.
