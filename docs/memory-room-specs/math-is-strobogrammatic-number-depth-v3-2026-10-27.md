# Is Strobogrammatic Number — a physical invariant in the Math wing

The learner watches dex act in stationery shop with pivoting number card, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-math-is-strobogrammatic-number
  id: math-is-strobogrammatic-number-depth-v3-2026-10-27
  source_room_id: prep-math-is-strobogrammatic-number
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/math-is-strobogrammatic-number-depth-v6-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(n)
    space: O(1)
    friction_model: Compare inward pairs using only valid 180-degree digit mappings
      0↔0,1↔1,6↔9,8↔8,9↔6.
  setting: stationery shop with pivoting number card
  setting_line: stationery shop with pivoting number card
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which facing digit should each edge digit become after turning the card?
    domain_question: Which facing digit should each edge digit become after turning the card?
    physical_evidence: The digits change orientation and order, yet the whole card
      still reads the same.
    reveal: Is Strobogrammatic Number — Rotate paired digits by 180 degrees
  depth_layout:
    foreground: s="16891" → true
    midground: Dex rotates the brass-pivoted card and finds the same five digits
      facing back.
    background: The digits change orientation and order, yet the whole card still
      reads the same.
  code_stages:
    - zone: foreground
      code_mapping: pairs:=map[byte]byte{'0':'0','1':'1','6':'9','8':'8','9':'6'};
        lo,hi:=0,len(s)-1
      visible_proof: s="16891" → true. The complete sample remains visible.
      handoff: The digits change orientation and order, yet the whole card still reads
        the same.
    - zone: midground
      code_mapping: mapped,ok:=pairs[s[lo]]; if !ok || mapped!=s[hi] { return false };
        lo++;hi--
      visible_proof: Outer 1 maps to1; inner 6 maps to9; center 8 maps to8. Rotating
        the reversed card still reads 16891.
      handoff: Compare inward pairs using only valid 180-degree digit mappings
        0↔0,1↔1,6↔9,8↔8,9↔6.
    - zone: background
      code_mapping: for lo<=hi { /* compare rotating pair */ }; return true
      visible_proof: 16891 remains unchanged under half-turn.
      handoff: Outer 1 maps to1; inner 6 maps to9; center 8 maps to8. Rotating the
        reversed card still reads 16891.
  causal_inference:
    visual_paradox: The digits change orientation and order, yet the whole card
      still reads the same.
    constraint_question: Which facing digit should each edge digit become after turning the card?
    invariant_rule: Compare inward pairs using only valid 180-degree digit mappings
      0↔0,1↔1,6↔9,8↔8,9↔6.
    code_mapping: mapped,ok:=pairs[s[lo]]; if !ok || mapped!=s[hi] { return false };
      lo++;hi--; for lo<=hi { /* compare rotating pair */ }; return true
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Treating 6 as fixed under rotation would incorrectly accept 16691.
  anchor:
    technique: Rotate paired digits by 180 degrees
    performer: dex
    action: Dex rotates the brass-pivoted card and finds the same five digits facing
      back.
    apparatus: stationery shop with pivoting number card
    expression: The digits change orientation and order, yet the whole card still
      reads the same.
  witness: null
  data:
    representation: stationery shop with pivoting number card
    input_sample: s="16891"
    worked_trace: Outer 1 maps to1; inner 6 maps to9; center 8 maps to8. Rotating
      the reversed card still reads 16891.
    solution_target: "true"
  visible_motion: Dex rotates the brass-pivoted card and finds the same five
    digits facing back.
  sensory_tells:
    - The card pivots with a soft brass click.
    - Ivory edges brush the felt pad.
  texture_details:
    - ivory card edge
    - brass pivot wear
    - ink spread
    - felt pad lint
    - paper corner bend
  event_effects: []
  trap: "Destiny peeks from a small bookcase hatch marked s=12 → false. The 1/2 pair fails the rotation map and returns false before Dex completes the valid 16891 turn."
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
