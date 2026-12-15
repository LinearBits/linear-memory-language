# Sequentially Ordinal Rank Tracker — insert into a ranked slice

Three size-graded canonical Detective H echoes retain his dark hair, navy rolled-sleeve shirt, gold badge, black trousers, and brown boots. Single-letter destination tiles keep the interleaved Go trace easy to see without room signage.

```yaml
room:
  problem: prep-design-sequentially-ordinal-rank-tracker
  id: sor-tracker-implementation-depth-v2
  source_room_id: prep-design-sequentially-ordinal-rank-tracker
  grammar: v3.1
  asset_version: v3
  reviewed_preview_asset: /assets/memory-scene-previews/sor-tracker-everyday-v3-2026-10-26.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n) per Add due to slice shifts; O(1) per Get
    space: O(n)
    friction_model: binary-search insertion followed by a physical rightward card shift
  setting: sunlit-linear-pantry-ranked-archive
  setting_line: >
    A travel planner uses one cedar shelf for three destination postcards.
    Each postcard bears one alphabet tile for its name and a small luggage
    badge for score. A brass divider and fixed reading cursor serve the shelf.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small H receives B with score two. An earlier completed B travel slip
      sits beside the shelf. B remains on the shelf after this first Get;
      the reading cursor has moved past its first slot.
    midground: >
      Taller H receives C and then A, both with score three. The brass
      binary-search divider opens the earlier equal-score slot for A and
      neighboring postcards shift right. Final rank order is A, C, B.
    background: >
      Full-size H alone advances the cursor over the second ranked slot.
      A new C travel slip joins the earlier B slip. All three postcards
      remain on the same shelf in rank order.
  implementation_sequence:
    performer: h
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: 'res:=t.locs[t.idx].name; t.idx++; return res'
        visible_proof: 'After Add(B,2), the first Get reads B but leaves B on the shelf while idx becomes one.'
        handoff: Keep the persistent reading index for the next Get.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: 'i:=sort.Search(len(t.locs), comparator); t.locs=append(t.locs,loc{}); copy(t.locs[i+1:],t.locs[i:]); t.locs[i]=l'
        visible_proof: 'A and C both score three; A sorts before C, leaving the shelf A, C, B.'
        handoff: Binary-search the insertion slot and shift the ranked suffix right.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'res:=t.locs[t.idx].name; t.idx++; return res'
        visible_proof: 'The second Get reads rank index one, C, while A, C and B remain on the shelf.'
        handoff: Advance the cursor without removing any postcard.
  causal_inference:
    visual_paradox: 'B was returned first, yet later A and C move ahead of B without consuming B.'
    constraint_question: Why does the second Get return C after A is inserted before equal-score C?
    invariant_rule: >
      The slice stays sorted by descending score and ascending name on ties.
      Add binary-searches the insertion point and shifts the suffix right.
      Get reads the persistent idx and increments it without removing cards.
      Thus the first read is B and the second is C.
    code_mapping: 'i:=sort.Search(len(t.locs), comparator); copy(t.locs[i+1:],t.locs[i:]); t.locs[i]=l; res:=t.locs[t.idx].name; t.idx++'
    counterfactual:
      scenario: What if H appended A instead of inserting it before equal-score C?
      consequence: The shelf would break its alphabetical tie rule, corrupting the ranked read.
  anchor:
    technique: sorted slice with binary-search insertion and advancing Get index
    performer: h
    action: advance the fixed reading cursor to the second ranked postcard
    apparatus: cedar travel shelf, three single-letter postcards, brass divider and cursor
    expression: concentration as an equal-score arrival changes the rank order
  witness: null
  data:
    representation: three single-letter destination cards in one score-ranked slice
    input_sample: 'Add(B,2), Get(), Add(C,3), Add(A,3), Get()'
    solution_target: '[B,C]'
  visible_motion: full-size H advances only the reading cursor to the second ranked postcard
  sensory_tells:
    - the cedar cards click when the suffix shifts
    - the brass reading cursor vibrates as it clicks forward
  event_effects:
    - event: A is inserted after equal-score C arrives
      evidence: 'Both score three and A is alphabetically earlier than C'
      effect: the final shelf reads A, C, B
    - event: the second Get follows the first B slip
      evidence: 'idx is one and C occupies final rank index one'
      effect: the new slip carries C while all postcards stay on the shelf
  trap: null
```

The published Go reference uses a sorted slice and persistent Get index. This smaller sample is a valid execution of that code.
