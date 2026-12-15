# Load Balancer — a family-sized physical invariant

Canonical h acts alone in the family serving turntable beside a skyway relay window. The learner first sees the concrete event, then infers the problem and its domain from physical evidence before revealing implementation steps.

```yaml
room:
  problem: "prep-design-load-balancer"
  id: "design-load-balancer-depth-v3-2026-10-27"
  source_room_id: "prep-design-load-balancer"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/design-load-balancer-depth-v5-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(1) next; O(n) add or remove"
    space: "O(n)"
    friction_model: "The fixed pointer serves in arm’s reach; removing one tray shifts only the indexed row around it."
  setting: "skyway-relay-tower-family-turntable"
  setting_line: "the family serving turntable beside a skyway relay window"
  temporal_mode: "kinetic-vector"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "What household dispatch table gives each surviving tray its turn?"
    domain_question: "What routing pattern is signaled by the circular trays and one next pointer?"
    physical_evidence: "Arriving request tickets, a ring of server trays, a fixed pointer, and the gap where one tray was lifted."
    reveal: "Load Balancer — Round Robin"
  depth_layout:
    foreground: "The pointer marks the next tray, rather than the tray just served."
    midground: "New work trays join behind the current turn rather than jumping ahead."
    background: "H removes a tray and the next surviving server stays under the pointer."
  implementation_sequence:
    performer: "h"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "if len(lb.servers)==0 { return \"\",false }; server:=lb.servers[lb.index]; lb.index=(lb.index+1)%len(lb.servers); return server,true"
        visible_proof: "The pointer marks the next tray, rather than the tray just served."
        handoff: "For A and B, three next calls return A, B, A."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "for _,s:=range lb.servers { if s==server { return } }; lb.servers=append(lb.servers,server)"
        visible_proof: "New work trays join behind the current turn rather than jumping ahead."
        handoff: "Ignore a name already in the list; append a distinct name without moving the cursor."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "lb.servers=append(lb.servers[:i],lb.servers[i+1:]...); if i<lb.index { lb.index-- }; if lb.index>=len(lb.servers) { lb.index=0 }"
        visible_proof: "H removes a tray and the next surviving server stays under the pointer."
        handoff: "If a removed position precedes cursor, decrement cursor; wrap to zero after the last tray or an empty pool."
  causal_inference:
    visual_paradox: "one tray is removed yet the next waiting tray is served without being skipped"
    constraint_question: "How can the same next tray remain due when an earlier tray disappears?"
    invariant_rule: "The cursor names the server for the next call; next reads before advancing modulo current pool size, and removal before cursor decrements it."
    code_mapping: "for _,s:=range lb.servers { if s==server { return } }; lb.servers=append(lb.servers,server)"
    counterfactual:
      scenario: "What if H advanced the pointer before serving the first request?"
      consequence: "For A and B, the first response would be B instead of A, shifting every turn."
  anchor:
    technique: "mutable round-robin list with cursor repair after removal"
    performer: "h"
    action: "H lifts one server tray just before the fixed brass pointer."
    apparatus: "the family serving turntable beside a skyway relay window"
    expression: "H lifts one empty work tray from a family turntable; the next waiting tray still sits under the fixed serving pointer."
  witness: null
  data:
    representation: "Arriving request tickets, a ring of server trays, a fixed pointer, and the gap where one tray was lifted."
    input_sample: "add A, add B; route three requests"
    solution_target: "A, B, A"
  visible_motion: "H lifts one server tray just before the fixed brass pointer."
  sensory_tells:
    - "A faint ring of vibration surrounds the turntable spindle."
    - "Wood dust settles in the newly closed tray gap."
  event_effects:
    - event: "A tray before the current cursor is removed."
      evidence: "The neighboring tray closes the gap toward the anchored pointer."
      effect: "Decrementing the stored cursor prevents that surviving tray from losing its turn."
  trap: "When the server pool is empty, Destiny tempts H to rotate the pointer over a bare turntable; the guard returns no server and false before modulo by zero."
```

The painting was reviewed at full and card size against the sample trace; its only performer is the established LinearBits character. Code cues are Go implementation steps; this candidate remains a local test preview.
