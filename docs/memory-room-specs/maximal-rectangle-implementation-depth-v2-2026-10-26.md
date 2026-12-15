# Maximal Rectangle — the zero that measures the last bars

Three graduated echoes of canonical Tya carry consecutive-one
heights down a binary floor plan, measure a bounded histogram bar,
then drop a zero sentinel that drains the remaining stack.

```yaml
room:
  problem: imp-70-maximal-rectangle
  id: maximal-rectangle-implementation-depth-v2
  source_room_id: imp-70-maximal-rectangle
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/maximal-rectangle-implementation-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(m*n)
    space: O(n)
  setting: subterranean-stone-vaults
  setting_line: >
    A stone-vault seedling nursery holds a rectangular planting bed of
    occupied and bare plots. Wooden measuring stakes show uninterrupted
    planted depth in each column, beside the brass stack press.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Tya examines each row of the planting bed. A planted plot
      lengthens that column's upright stake; bare soil cuts the stake back
      to the floor. The exact planted and empty pattern stays in the data
      trace, not as a wall of binary digits.
    midground: >
      Taller Tya sees adjacent stakes of different heights. When a shorter
      stake enters the press, each taller stored stake loses its right
      boundary; the previous shorter stake determines the left boundary. The
      visible spans form candidate all-planted mats.
    background: >
      Full-size Tya feeds a blank closing marker into the press after the
      final column. It undercuts the remaining stakes, exposing a contiguous
      mat across two planted rows and three neighboring plots. The mat
      covers the largest all-planted rectangle without an area plaque.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          if matrix[r][c] == '1' { heights[c]++ }
          else { heights[c] = 0 }
        visible_proof: >
          The planted nursery rows lengthen their column stakes; bare plots
          reset their stakes to floor level.
        handoff: >
          Carry each column's consecutive ones across rows;
          reset the counter where the current tile is zero.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          for len(stack)>0 && heights[stack[len(stack)-1]]>h {
          height := heights[stack[len(stack)-1]];
          stack = stack[:len(stack)-1];
          width := i;
          if len(stack)>0 { width=i-stack[len(stack)-1]-1 };
          res = max(res,height*width) }
        visible_proof: >
          A shorter arriving stake closes the right edge of a taller span;
          the previous shorter stake closes its left edge.
        handoff: >
          Pop every taller bar when a smaller one arrives,
          then compute its maximal span and area.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'heights = append(heights, 0)'
        visible_proof: >
          The blank closing marker releases the remaining stakes and exposes
          a contiguous planted mat across two rows and three plots.
        handoff: >
          Append a zero sentinel to flush all remaining bars
          through the same pop logic at row end.
  causal_inference:
    visual_paradox: >
      A blank marker outside the garden makes the largest complete seedling
      mat appear inside it: the empty closing stake reveals widths that the
      final planted bars had hidden.
    constraint_question: >
      Why must Tya close each row with a zero bar, and how does
      a popped bar know the rectangle's width?
    invariant_rule: >
      At each row, height[c] equals consecutive ones ending here.
      The stack stores bars in nondecreasing height order.
      On a lower next bar, the popped height extends from one
      index after the new top to one index before the current
      index; a final zero ensures every bar gets that boundary.
    code_mapping: >
      if matrix[r][c]=='1' { heights[c]++ }
      else { heights[c]=0 };
      heights=append(heights,0);
      while topHeight>h { res=max(res,height*width) }
    counterfactual:
      scenario: What if Tya ended the row without a closing zero?
      consequence: >
        Bars never undercut by a later column would remain in
        the stack unmeasured. In the published example, the
        final 3×2 histogram span could be missed, yielding 4
        instead of the correct area 6.
  anchor:
    technique: per-row histogram with monotonic stack and zero sentinel
    performer: tya
    action: insert the final zero tile into the brass stack press
    apparatus: >
      planted-and-bare nursery bed, consecutive-growth stakes, brass
      monotonic press, closing blank marker
    expression: concentration turning to relief as area six is exposed
  witness: null
  data:
    representation: >
      physical planted plots, bare-soil resets, and upright stakes; binary
      sample remains in data
    input_sample: '10100 / 10111 / 11111 / 10010'
    solution_target: 'largest all-one rectangle area 6, rows 2–3 and columns 3–5'
  visible_motion: full-size Tya inserts only the closing zero tile
  sensory_tells:
    - one dry tile clicks into the zero-height slot
    - the last wood bars fall against the lower brass stop
  event_effects:
    - event: the third board row updates column heights
      evidence: the matrix third row is 11111 above rows 10100 and 10111
      effect: the five histogram heights become 3,1,3,2,2
    - event: the closing zero undercuts remaining histogram bars
      evidence: the last three bars include heights 3,2,2
      effect: their shared height-two span across width three scores area 6
  trap: null
```

The numbered matrix is the input. The stack tiles are working
memory; they do not add a fifth matrix row.
