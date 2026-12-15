# Fibonacci Number — a physical invariant in the Math wing

The learner watches ness act in garden nursery with paired seed trays, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-fibonacci-number
  id: math-fibonacci-number-depth-v3-2026-10-27
  source_room_id: prep-math-fibonacci-number
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/math-fibonacci-number-depth-v6-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(1)
    friction_model: Keep only the previous and current counts; each next count is their sum.
  setting: garden nursery with paired seed trays
  setting_line: garden nursery with paired seed trays
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which two adjacent tray counts feed the next tray?
    domain_question: Which two adjacent tray counts feed the next tray?
    physical_evidence: The seventh tray holds thirteen sprouts though no earlier
      tray alone holds thirteen.
    reveal: Fibonacci Number — Two rolling previous counts
  depth_layout:
    foreground: n=7 → 13
    midground: Ness pours seeds from the two latest trays into the seventh tray.
    background: The seventh tray holds thirteen sprouts though no earlier tray alone
      holds thirteen. A separate empty n=0 tray opens a tiny Destiny exit hatch.
  code_stages:
    - zone: foreground
      code_mapping: prev,cur:=0,1; n:=7
      visible_proof: n=7 → 13. The full physical input stays visible.
      handoff: The seventh tray holds thirteen sprouts though no earlier tray alone
        holds thirteen.
    - zone: midground
      code_mapping: for i:=2;i<=n;i++ { prev,cur=cur,prev+cur }
      visible_proof: Begin F0=0,F1=1; rolling pairs after i2..7 are
        (1,1),(1,2),(2,3),(3,5),(5,8),(8,13).
      handoff: Keep only the previous and current counts; each next count is their sum.
    - zone: background
      code_mapping: if n <= 1 { return n }; return cur
      visible_proof: The seventh tray holds 13 sprouts.
      handoff: Begin F0=0,F1=1; rolling pairs after i2..7 are
        (1,1),(1,2),(2,3),(3,5),(5,8),(8,13).
  causal_inference:
    visual_paradox: The seventh tray holds thirteen sprouts though no earlier tray
      alone holds thirteen.
    constraint_question: Which two adjacent tray counts feed the next tray?
    invariant_rule: Keep only the previous and current counts; each next count is their sum.
    code_mapping: for i:=2;i<=n;i++ { prev,cur=cur,prev+cur }; if n <= 1 { return n };
      return cur
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Recomputing the entire branching history is unnecessary when only
        two adjacent counts matter.
  anchor:
    technique: Two rolling previous counts
    performer: ness
    action: Ness pours seeds from the two latest trays into the seventh tray.
    apparatus: garden nursery with paired seed trays
    expression: The seventh tray holds thirteen sprouts though no earlier tray alone
      holds thirteen.
  witness: null
  data:
    representation: garden nursery with paired seed trays
    input_sample: n=7
    worked_trace: Begin F0=0,F1=1; rolling pairs after i2..7 are
      (1,1),(1,2),(2,3),(3,5),(5,8),(8,13).
    solution_target: "13"
  visible_motion: Ness pours seeds from the two latest trays into the seventh tray.
  sensory_tells:
    - Dry seeds patter into the tray.
    - A tiny watering can rings against terracotta.
  texture_details:
    - terracotta chip
    - soil crumb
    - linen apron seam
    - watering-can dent
    - seed packet tear
  event_effects: []
  trap: 'Destiny opens the tiny empty n=0 tray hatch for the top-level if n==0 branch and returns zero before the rolling loop.'
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
