# RLE Iterator — the still-rolled ribbon packs

A daily-life Design room. The visible objects cue the mechanism before the name or domain is revealed.

```yaml
room:
  problem: prep-design-rle-iterator
  id: rle-iterator-depth-v3-2026-10-27
  source_room_id: prep-design-rle-iterator
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/design-rle-iterator-depth-v5-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: "amortized O(number of run pairs crossed) across calls"
    space: "O(1) additional beyond stored encoding"
    friction_model: "the finger crosses each compact run at most once, never unrolling the whole ribbon"
  setting: tile-weavers-gallery-ribbon-counter
  setting_line: "A family craft counter holds compact ribbon boxes with quantity pegs and one empty collapsed box between two colored runs."
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  inference_prompts:
    problem_name: "What iterator problem lets Buffer answer requests while leaving long ribbons rolled up?"
    domain: "Which run-length encoding state lets a forward cursor skip an empty pack and return the next value?"
    visible_evidence: "Rolled spools, count pegs, an exhausted collapsed box, and one finger jumping forward without expanding the sequence."
  depth_layout:
    foreground: "Little Buffer keeps the first blue ribbon rolled up in a compact counted box, with fewer count pegs after a prior request."
    midground: "Medium Buffer's one finger skips the collapsed empty middle box to the next pair."
    background: "Full-size Buffer presents a green value swatch; the end stop after the last pack makes exhaustion visible."
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "type RLEIterator struct { enc []int; idx int }"
        visible_proof: "Little Buffer keeps the first blue ribbon rolled up in a compact counted box, with fewer count pegs after a prior request."
        handoff: "The compact count and value pairs remain stored."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "n -= it.enc[it.idx]; it.idx += 2"
        visible_proof: "Medium Buffer's one finger skips the collapsed empty middle box to the next pair."
        handoff: "A request consumes entire insufficient runs and moves only forward."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "func (it *RLEIterator) Next(n int) int { for it.idx < len(it.enc) { if it.enc[it.idx] >= n { it.enc[it.idx] -= n; return it.enc[it.idx+1] }; n -= it.enc[it.idx]; it.idx += 2 }; return -1 }"
        visible_proof: "Full-size Buffer presents a green value swatch; the end stop after the last pack makes exhaustion visible."
        handoff: "The surviving run supplies its value or the cursor reaches the end."
  causal_inference:
    visual_paradox: "Buffer reaches a later colored swatch by skipping a box without unwinding any intervening ribbon."
    constraint_question: "Which small state proves how much of each rolled pack remains?"
    invariant_rule: "The cursor points to a run pair; its stored count is the remaining quantity, and every exhausted run is skipped exactly once."
    code_mapping: "func (it *RLEIterator) Next(n int) int { for it.idx < len(it.enc) { if it.enc[it.idx] >= n { it.enc[it.idx] -= n; return it.enc[it.idx+1] }; n -= it.enc[it.idx]; it.idx += 2 }; return -1 }"
    counterfactual:
      scenario: "What if Buffer returned the color of a zero-count pack?"
      consequence: "An absent value would appear in the output and later requests would be shifted."
  anchor:
    technique: "run-length pair cursor with in-place remaining counts"
    performer: buffer
    action: "Only Buffer's finger jumps over the empty middle box."
    apparatus: "compact rolled ribbon boxes, quantity pegs, collapsed empty box, returned swatch and end stop"
    expression: "surprised but certain at the skipped empty pack"
  witness: null
  data:
    representation: "each rolled ribbon pack carries a quantity and value without expanding the full sequence"
    input_sample: "encoding [3,8,0,9,2,5]; next(2), next(1), next(1), next(2)"
    solution_target: "8, 8, 5, -1"
  visible_motion: "Only Buffer's finger jumps over the empty middle box."
  sensory_tells:
    - "the brass quantity pegs click as a count is spent"
    - "tension remains in the still-rolled ribbon fibers"
  event_effects:
    - event: "the current request reaches a zero-count middle run"
      evidence: "that box is visibly collapsed with no ribbon to supply"
      effect: "Buffer skips it and returns the next nonempty run's value"
  trap: "The last next(2) request runs beyond the final green ribbon pack and returns minus one; Destiny offers a phantom spool past the exhausted encoding."
```

The question about the problem name is held until after the learner inspects the painting. The technical trace and code are revealed in the room’s implementation steps.
