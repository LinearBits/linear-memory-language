# Race Car — BFS

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "imp-80-race-car"
  id: "dp-race-car-depth-v3-2026-10-27"
  source_room_id: "imp-80-race-car"
  grammar: v3.1
  asset_version: v7
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-race-car-depth-v7-2026-10-29.png"
  publication_state: test
  difficulty: Hard
  plate_review: full-and-card-reviewed
  setting: arched-bridge-catacombs
  setting_line: "a family toy-car track spanning an arched aqueduct bridge above teal water"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  depth_layout:
    foreground: "Position zero starts a bridge trace of five physical controls, A A A R A."
    midground: "The first three accelerations mark positions one, three, and seven; Gigabyte's frontier rings group equal-press-count states."
    background: "The fifth press moves the reversed car from seven to target six; Destiny's boarded door tempts an extra move."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "The A A A R A control trail reaches position seven before the reversed final step lands at six. Gigabyte's rings group equal-press-count states, and Destiny's extra-move trap stays unopened."
    reveal_problem: "Race Car"
    reveal_domain: "BFS"
  causal_inference:
    visual_paradox: "The quickest route to a nearby flag may overshoot and reverse instead of braking."
    constraint_question: "Which position-and-speed states can one button press create?"
    invariant_rule: "BFS visits (position,speed) states by button-press count; acceleration doubles speed after moving, reversal changes speed to ±1 at the same position."
    code_mapping: "np, ns := pos+speed, speed*2; rs := -1; if speed < 0 { rs = 1 }"
    counterfactual:
      scenario: "If visited states were keyed by position alone?"
      consequence: "Two arrivals with different speeds would be collapsed, possibly discarding the shortest future route."
  anchor:
    technique: "breadth-first search over position and signed speed"
    performer: "tya"
    action: "Tya touches the fifth control and smiles as the reversed toy car reaches the target-six plate."
    apparatus: "One pressed control"
    expression: "Delighted relief at reaching the target on the earliest queue layer."
  witness:
    performer: gigabyte
    reaction: Gigabyte raises a physical frontier ring beside the toy-car track for the current button-press layer.
    target_of_gaze: The car reaches target six on the earliest queue layer.
  visible_motion: "Tya touches the fifth A control as the reversed toy car reaches target six."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family toy-car track spanning an arched aqueduct bridge above teal water"
    input_sample: "Target position six takes five button presses: A A A R A."
    solution_target: "The first accelerated state whose position equals target returns steps."
  code_recovery:
    - zone: foreground
      code_mapping: "vis := map[[2]int]bool{{0, 1}: true}; q := [][2]int{{0, 1}}"
      visible_proof: "The start of the single track is distinct from the car's current target state."
    - zone: midground
      code_mapping: "steps++; sz := len(q); np, ns := pos+speed, speed*2"
      visible_proof: "Gigabyte's physical frontier rings mark the breadth-first press layer."
    - zone: background
      code_mapping: "if np == target { return steps }; rs := -1; if speed < 0 { rs = 1 }"
      visible_proof: "The reversed toy car rests at the target-six plate while Tya stops pressing; Destiny's door remains unopened."
  trap: "After A A A R A first lands the car at target six in five presses, Destiny peers from a boarded cobwebbed trap door and tempts another press. The guard if np == target returns steps immediately instead of exploring a longer route."
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
