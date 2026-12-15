# Power X of Y — a physical invariant in the Math wing

Dex folds paper bundles in a 1:12 workshop. The 13 dial, selected 2-, 16-, and 256-layer bundles, and untouched 4 and 64 let the learner infer the exponent split before the Go cue appears.

```yaml
room:
  problem: prep-math-power-x-of-y
  id: math-power-x-of-y-depth-v3-2026-10-27
  source_room_id: prep-math-power-x-of-y
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/math-power-x-of-y-depth-v6-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Easy
  complexity:
    time: O(log exp)
    space: O(1)
    friction_model: Square the base each turn and halve the exponent; multiply the
      running result only when the current exponent bit is one.
  setting: paper-folding workshop with layer bundles
  setting_line: paper-folding workshop with layer bundles
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can Dex make the thirteenth power of two using only a few bundle joins?
    domain_question: Why does the 13 dial select the 2-, 16-, and 256-layer bundles while skipping 4 and 64?
    physical_evidence: The brass input dial reads 13; the two smaller Dex echoes hold 2 and 16, the active Dex slides 256 into the press, 4 and 64 lie unused, and the result window reads 8192.
    reveal: Power X of Y — Exponentiation by squaring
  depth_layout:
    foreground: The input dial reads exponent 13 beside the first 2-layer paper bundle; 4 and 64 wait unused on the floor.
    midground: The active Dex slides the 256-layer bundle into the brass press while two smaller echoes carry 2 and 16.
    background: The counting window reads 8192, Destiny's -1 token stays behind a peripheral trap hatch, and one dark stripe crosses the neutral underfoot rug.
  code_stages:
    - zone: foreground
      code_mapping: 'if exp < 0 { return 0 }; result := 1'
      visible_proof: The brass exponent dial reads 13 while Dex begins with a base-2 paper bundle.
      handoff: The sample starts at base=2 and exponent=13; the negative case stays in Destiny's side hatch.
    - zone: midground
      code_mapping: if exp&1==1 { result*=base }; base*=base; exp>>=1
      visible_proof: Dex combines 2 and 16, then slides 256 into the press; the 4 and 64 bundles remain untouched.
      handoff: The selected factors are 2×16×256, corresponding to set bits 1, 4, and 8 of exponent 13.
    - zone: background
      code_mapping: 'return result'
      visible_proof: The brass result window reads 8192 after the 256 bundle enters.
      handoff: The three selected bundles multiply to 8192, the answer for 2^13.
  causal_inference:
    visual_paradox: A dial set to 13 makes an 8192-layer result while only three bundle joins occur and two intermediate bundles are skipped.
    constraint_question: Which folded bundles correspond to the set bits of thirteen?
    invariant_rule: Square the base each turn and halve the exponent; multiply the
      running result only when the current exponent bit is one.
    code_mapping: 'if exp&1 == 1 { result *= base }; base *= base; exp >>= 1'
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Multiplying base thirteen times ignores the binary decomposition
        that saves work.
  anchor:
    technique: Exponentiation by squaring
    performer: dex
    action: Dex slides the 256-layer bundle into the press beside the earlier 2 and 16 bundles.
    apparatus: paper-folding workshop with layer bundles
    expression: The 13 dial selects only the 2-, 16-, and 256-layer bundles; 4 and 64 remain unused while the result window reads 8192.
  witness: null
  data:
    representation: paper-folding workshop with layer bundles
    input_sample: base=2, exp=13
    worked_trace: "Exponent 13 has bits 1101: result2 after bit1; square base4 skip
      bit0; multiply16 gives32; multiply256 gives8192."
    solution_target: "8192"
  visible_motion: Only the active Dex slides the 256-layer bundle into the press; the two smaller echoes and all other characters stay frozen.
  sensory_tells:
    - A paper fold crackles under Dex’s thumbs.
    - The brass 13 dial clicks under Dex's hand.
  texture_details:
    - paper fiber tear
    - bone-folder scratch
    - linen mat weave
    - brass clip dent
    - graphite mark
    - one complete dark stripe on the neutral woven floor rug
  event_effects:
    - event: Dex slides the 256-layer bundle into the brass press.
      evidence: The earlier 2 and 16 bundles are in place, while 4 and 64 still rest unused on the floor.
      effect: The result window displays 8192 for the selected factors.
  trap: "Destiny peeks from a separate bookcase hatch marked exp=-1 → 0. The negative-exponent guard exits before the valid base=2, exp=13 bit-and-square trace."
```

The handcrafted 1:12 candidate was reviewed at full and 480px card size for cast identity, the 13 dial, exact 2×16×256→8192 trace, Destiny's negative-exponent hatch, one active motion, and the complete Easy rug stripe. It remains a local test preview.
