# Longest Path With Different Adjacent Characters — a physical invariant in the Trees wing

The learner watches dex act in beadmaker atelier with a seven-bead branching mobile, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-longest-path-with-different-adjacent-characters
  id: trees-longest-different-path-depth-v3-2026-10-27
  source_room_id: prep-trees-longest-path-with-different-adjacent-characters
  grammar: v3.1
  asset_version: "v5"
  reviewed_preview_asset: /assets/memory-scene-previews/trees-longest-different-path-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n)
    space: O(n) adjacency and recursion
    friction_model: Ignore equal-letter child edges; combine the two longest remaining downward chains at each node, returning only the longest upward.
  setting: beadmaker atelier with a seven-bead branching mobile
  setting_line: beadmaker atelier with a seven-bead branching mobile
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which child chains may be joined through one bead without equal adjacent letters?
    domain_question: Which child chains may be joined through one bead without equal adjacent letters?
    physical_evidence: Branches through a2 and b5 cannot join the longest thread because they repeat their parent letters.
    reveal: Longest Path With Different Adjacent Characters — Two best compatible child chains
  depth_layout:
    foreground: Node0=a has children1=b,2=a,3=c; node1 has4=a,5=b; node4 has6=c.
    midground: Dex pulls pink thread taut through c6–a4–b1–a0–c3.
    background: Branches through a2 and b5 cannot join the longest thread because they repeat their parent letters.
  code_stages:
    - zone: foreground
      code_mapping: children := make([][]int, len(parent)); for i := 1; i < len(parent); i++ { children[parent[i]] = append(children[parent[i]], i) }
      visible_proof: parent [-1,0,0,0,1,1,4], s "abacabc" → 5. Node0=a has children1=b,2=a,3=c; node1 has4=a,5=b; node4 has6=c.
      handoff: c6→a4→b1→a0→c3 has five beads; a0–a2 and b1–b5 are invalid equal-letter links.
    - zone: midground
      code_mapping: if s[child] == s[node] { continue }; length := dfs(child)
      visible_proof: Reject a0→a2 and b1→b5; keep compatible downward chains.
      handoff: Ignore equal-letter child edges; combine the two longest remaining downward chains at each node, returning only the longest upward.
    - zone: background
      code_mapping: best = max(best, first+second+1); return first+1
      visible_proof: Chains of length3 through b1 and1 through c3 combine with a0 into5 beads.
      handoff: c6→a4→b1→a0→c3 has five beads; a0–a2 and b1–b5 are invalid equal-letter links.
  causal_inference:
    visual_paradox: Branches through a2 and b5 cannot join the longest thread because they repeat their parent letters.
    constraint_question: Which child chains may be joined through one bead without equal adjacent letters?
    invariant_rule: Ignore equal-letter child edges; combine the two longest remaining downward chains at each node, returning only the longest upward.
    code_mapping: if s[child] == s[node] { continue }; length := dfs(child); best = max(best, first+second+1); return first+1
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Including an equal-letter edge creates an invalid longer-looking path.
  anchor:
    technique: Two best compatible child chains
    performer: dex
    action: Dex pulls pink thread taut through c6–a4–b1–a0–c3.
    apparatus: beadmaker atelier with a seven-bead branching mobile
    expression: Branches through a2 and b5 cannot join the longest thread because they repeat their parent letters.
  witness:
    performer: "badger"
    reaction: "Badger holds the far end of the compatible pink path yarn as Dex joins two child chains."
    target_of_gaze: "the pink c6 to c3 path and blocked same-letter edges"
  data:
    representation: beadmaker atelier with a seven-bead branching mobile
    input_sample: parent [-1,0,0,0,1,1,4], s "abacabc"
    worked_trace: c6→a4→b1→a0→c3 has five beads; a0–a2 and b1–b5 are invalid equal-letter links.
    solution_target: "5"
  visible_motion: Dex pulls pink thread taut through c6–a4–b1–a0–c3.
  sensory_tells:
    - The pink yarn becomes taut at the fifth bead.
    - A wax seal taps against a forbidden link.
  texture_details:
    - frayed pink thread
    - scuffed bead paint
    - brass hook patina
    - powdery chalk
    - folded velvet nap
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
