# Climbing Stairs — 1-D DP

A test-only, blind-first Dynamic Programming course Memory Room. The learner first infers the problem and the exact method from the everyday physical event.

```yaml
room:
  problem: "climbing-stairs"
  id: "dp-climbing-stairs-depth-v3-2026-10-27"
  source_room_id: "climbing-stairs"
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: "/assets/memory-scene-previews/dp-climbing-stairs-depth-v6-2026-10-29.png"
  publication_state: test
  difficulty: Easy
  plate_review: full-and-card-reviewed
  setting: subterranean-stone-vault
  setting_line: "a family stairwell entering an amber subterranean stone vault"
  temporal_mode: three-zone-depth
  style_mode: hybrid-lore
  texture_details:
    - frayed paper scraps beside the stair pail
    - wood-grain scratches on the two hinged bridge leaves
    - fine dust between the stone tread chips
    - warm soot inside the hanging lantern cage
    - worn brass edges on the n=4 and n=6 count plaques
  depth_layout:
    foreground: "The first tread has one route; the second has two."
    midground: "Every route into a landing ends with a short or long stride."
    background: "The finished landing becomes a predecessor for the next."
  name_domain_inference:
    ask_problem: "What coding problem would cause this everyday scene?"
    ask_domain: "Which algorithmic domain and exact technique explain the constraint?"
    physical_evidence: "Two lower treads feed every route into one upper tread without replaying the climbs. Its two feet rest on exactly the two predecessor treads."
    reveal_problem: "Climbing Stairs"
    reveal_domain: "1-D DP"
  causal_inference:
    visual_paradox: "Two lower treads feed every route into one upper tread without replaying the climbs."
    constraint_question: "Which last stride could have reached this landing?"
    invariant_rule: "Ways to reach a stair equal the ways to reach either of its two predecessors."
    code_mapping: "prev, cur = cur, prev+cur"
    counterfactual:
      scenario: "If Leo could leap three treads at once?"
      consequence: "The two-state recurrence would miss those new routes; a third predecessor is needed."
  anchor:
    technique: "rolling two-state recurrence"
    performer: "leo"
    action: "Leo makes one final stride toward the bedroom door."
    apparatus: "Hinged double-reach bridge"
    expression: "Focused on the single constrained decision."
  witness: null
  visible_motion: "Leo makes one final stride toward the bedroom door."
  sensory_tells:
    - "Suspended dust makes the single moving prop legible."
    - "Fine vibration around the brass mechanism implies a small click."
  event_effects: []
  data:
    representation: "a family stairwell entering an amber subterranean stone vault"
    input_sample: "Six stairs admit thirteen distinct one- or two-step climbs."
    solution_target: "For n=6 the rolling counts end at 13; space stays O(1)."
  trap: "A small separate Destiny hatch shows n=1 and two crossed-out pebbles. The guard if n<=2 returns 1 immediately; ignoring it would fall through to the rolling state initialized at 2. The main n=6→13 trace stays unchanged."
```

The trace and Go snippets are the technical source. The painting uses physical props rather than printed problem labels.
