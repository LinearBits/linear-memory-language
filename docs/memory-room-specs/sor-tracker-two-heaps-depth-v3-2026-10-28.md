# Sequentially Ordinal Rank Tracker — two heap boundary

This local test candidate follows the current Go reference's selected and candidate heaps. The earlier sorted-slice candidate remains in the review history.

```yaml
room:
  problem: prep-design-sequentially-ordinal-rank-tracker
  id: sor-tracker-two-heaps-depth-v3-2026-10-28
  source_room_id: prep-design-sequentially-ordinal-rank-tracker
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/sor-tracker-two-heaps-depth-v5-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Hard
  complexity:
    time: O(log n) per Add or Get
    space: O(n)
    friction_model: Each heap change travels one tier of a ranked hopper; no full shelf shifts.
  setting: foundry-crucible-two-heap-ranking-alcove
  setting_line: >
    In the Foundry Crucible, H tends two separate brass-and-cedar postcard hoppers.
    The selected hopper exposes its worst selected card; the candidate hopper
    exposes its best remaining card. A still chute joins their mouths.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      A small earlier H holds the first B answer slip. A second B slip lies on
      the table without a score badge; the first Get did not consume B.
    midground: >
      After Add(C,3) and Add(A,3), the left selected hopper holds A(3) behind
      C(3) at its accessible mouth. The right candidate hopper holds B(2).
    background: >
      Full-size H touches C at the selected mouth for the second Get. The
      connecting chute remains still until the later promotion of B.
  implementation_sequence:
    performer: h
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: 'name := t.selected[0].name; t.queries++'
        visible_proof: 'The first completed Get returned B, whose answer slip remains in front.'
        handoff: 'The next Add maintains queries+1 best cards in selected.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: 'if betterLoc(entry, t.selected[0]) { displaced := heap.Pop(&t.selected).(loc); heap.Push(&t.selected, entry); heap.Push(&t.candidates, displaced) }'
        visible_proof: 'A(3) and C(3) occupy selected; B(2) has moved to candidates.'
        handoff: 'C is the worst selected card and therefore the second ordinal answer.'
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'name := t.selected[0].name; t.queries++; if t.candidates.Len() > 0 { heap.Push(&t.selected, heap.Pop(&t.candidates).(loc)) }; return name'
        visible_proof: 'H touches only C at the left mouth while B still waits at the right mouth.'
        handoff: 'After C is read, B is promoted to prepare the next query.'
  causal_inference:
    visual_paradox: 'B was the first answer yet later waits in a different hopper while C is the next answer.'
    constraint_question: 'Why must C be read from the selected mouth before B crosses the chute?'
    invariant_rule: >
      Selected contains the best queries+1 locations and exposes their worst
      at its mouth. Candidates contains the rest and exposes their best.
      Better means higher score, then alphabetically smaller name.
    code_mapping: 'name := t.selected[0].name; t.queries++; heap.Push(&t.selected, heap.Pop(&t.candidates).(loc))'
    counterfactual:
      scenario: 'What if H read the candidate mouth B before the selected mouth C?'
      consequence: 'The second Get would return the third-ranked card B instead of C.'
  anchor:
    technique: two heaps around the current ordinal rank
    performer: h
    action: H touches only C at the selected hopper mouth.
    apparatus: two separate ranked postcard hoppers and one still connecting chute
    expression: H pauses at the exact boundary before returning the second answer.
  witness: null
  data:
    representation: A, C and B are physical destination postcards with brass score badges 3, 3 and 2.
    input_sample: 'Add(B,2), Get(), Add(C,3), Add(A,3), Get()'
    solution_target: '[B,C]'
  visible_motion: H touches only C at the selected hopper mouth.
  sensory_tells:
    - Furnace heat softens the distant brick arches behind the still hoppers.
    - Fine dust over the cedar mouths catches the light at the paused card handoff.
  event_effects:
    - event: A(3) arrives after C(3) while B(2) was selected.
      evidence: A ranks above C on the name tie, and both rank above B on score.
      effect: A and C occupy selected while displaced B waits in candidates.
  trap: null
```

The 1536×1024 plate was inspected at full and card size. It remains an unpublished test candidate.
