# Simplify Path — a physical invariant

Simplify Path uses Buffer as the scene owner. the written path enters pics, backs out through .., then ends inside docs, while extra slashes and . leave no trace

```yaml
room:
  problem: "prep-stacks-queues-simplify-path"
  id: "prep-stacks-queues-simplify-path-depth-v3-2026-10-27"
  source_room_id: "prep-stacks-queues-simplify-path"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/prep-stacks-queues-simplify-path-depth-v4-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(n)"
    friction_model: "Split on '/'; ignore empty and '.', pop one level for '..' when possible, push real names, then join the stack under a leading slash."
  setting: "brass-clockwork-foundry-simplify-path"
  setting_line: "a brass pneumatic directory workshop with slash-separated name plaques moving through a corridor gate and a stack of entered room plaques"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "brass door-name rivets"
    - "scuffed slash rail"
    - "felt plaque sleeves"
    - "chalk parent arrows"
    - "pine corridor floor grain"
  learner_inference:
    problem_name_question: "What do '.', '..', and a real directory name do to Buffer's current stack of rooms?"
    domain_question: "What do '.', '..', and a real directory name do to Buffer's current stack of rooms?"
    physical_evidence: "a brass pneumatic directory workshop with slash-separated name plaques moving through a corridor gate and a stack of entered room plaques"
    reveal: "Simplify Path — directory-segment stack"
  depth_layout:
    foreground: "The slash rail splits the path into empty, .., home, ., pics, .., docs, empty."
    midground: "Buffer ignores ., pushes pics, then .. pops pics while home remains."
    background: "The final room plaques home and docs join to /home/docs."
  implementation_sequence:
    performer: "buffer"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "var stack []string; for _, part := range strings.Split(path, \"/\") { if part == \"\" || part == \".\" { continue } }"
        visible_proof: "Buffer passes empty and current-room plaques without stacking."
        handoff: "The catalog path is /../home/./pics/../docs/."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if part == \"..\" { if len(stack) > 0 { stack = stack[:len(stack)-1] } } else { stack = append(stack, part) }"
        visible_proof: "Buffer lifts pics away as the parent plaque arrives."
        handoff: "home stays; pics is pushed then removed; docs is pushed."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return \"/\" + strings.Join(stack, \"/\")"
        visible_proof: "Buffer mounts the final /home/docs plaque."
        handoff: "The remaining [home,docs] becomes /home/docs."
  causal_inference:
    visual_paradox: "the written path enters pics, backs out through .., then ends inside docs, while extra slashes and . leave no trace"
    constraint_question: "What do '.', '..', and a real directory name do to Buffer's current stack of rooms?"
    invariant_rule: "Split on '/'; ignore empty and '.', pop one level for '..' when possible, push real names, then join the stack under a leading slash."
    code_mapping: "var stack []string; for _, part := range strings.Split(path, \"/\") { if part == \"\" || part == \".\" { continue } }; if part == \"..\" { if len(stack) > 0 { stack = stack[:len(stack)-1] } } else { stack = append(stack, part) }; return \"/\" + strings.Join(stack, \"/\")"
    counterfactual:
      scenario: "What if Buffer let '..' pop above the root?"
      consequence: "The absolute path would escape its root instead of remaining rooted."
  anchor:
    technique: "directory-segment stack"
    performer: "buffer"
    action: "Buffer pushes named door plaques and pops one for each valid parent step."
    apparatus: "a brass pneumatic directory workshop with slash-separated name plaques moving through a corridor gate and a stack of entered room plaques"
    expression: "the written path enters pics, backs out through .., then ends inside docs, while extra slashes and . leave no trace"
  witness: null
  data:
    representation: "a brass pneumatic directory workshop with slash-separated name plaques moving through a corridor gate and a stack of entered room plaques"
    input_sample: "path=\"/../home/./pics/../docs/\""
    solution_target: "\"/home/docs\""
  visible_motion: "Only the middle Buffer echo performs the active step: Buffer pushes named door plaques and pops one for each valid parent step. The earlier and final echoes remain frozen."
  sensory_tells:
    - "A directory plaque clicks onto the stack."
    - "The pics plaque slips out with a dry scrape when .. arrives."
  event_effects:
    - event: "Join remaining directories"
      evidence: "Buffer mounts the final /home/docs plaque."
      effect: "Split on '/'; ignore empty and '.', pop one level for '..' when possible, push real names, then join the stack under a leading slash."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
