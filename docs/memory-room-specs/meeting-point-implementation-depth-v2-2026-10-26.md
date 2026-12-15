# Min distance of meeting point — two independent medians

Three graduated echoes of canonical Tya turn a neighborhood walk
into two independent street choices. The empty central crossing
minimizes the total walk; the exact sample is retained below for
code recovery, not painted onto the room.

```yaml
room:
  problem: prep-matrices-min-distance-of-meeting-point
  id: meeting-point-implementation-depth-v2
  source_room_id: prep-matrices-min-distance-of-meeting-point
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/meeting-point-implementation-depth-canonical-v5-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(m*n*log(m*n))
    space: O(m*n)
  setting: sunlit-linear-pantry-workshop
  setting_line: >
    A small neighborhood of walkable orthogonal streets fills the sunlit
    workshop floor. Three model homes sit on separate blocks, with a shared
    mail pick-up pin, two crossing straightedge calipers and no printed map
    coordinates.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Tya gathers one row and one column position from each of the
      three real homes. The homes occupy the near corner, a far-side block,
      and a block on the opposite side; the central street crossing remains
      empty.
    midground: >
      Taller Tya sorts the home positions separately along the two street
      directions. Each caliper stops at the middle home position on its own
      axis. Their intersection falls on the empty central crossing, even
      though no household has to live there.
    background: >
      Full-size Tya plants one shared meeting pin where the crossing
      calipers meet. Thin walking cords from all three doorsteps turn only
      at right angles and end at the pin; moving the pin one street farther
      would lengthen the combined walk.
  implementation_sequence:
    performer: tya
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: "var rows, cols []int; for r := range grid { for c, v := range grid[r] { if v == 1 { rows = append(rows, r); cols = append(cols, c) } } }"
        visible_proof: >
          Each occupied doorstep drops one wooden marker onto
          each of the two perpendicular street rails.
        handoff: >
          Collect occupied row and column coordinates
          independently from the grid.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: "sort.Ints(a); lo, hi := 0, len(a)-1; dist := 0"
        visible_proof: >
          Separate sewn street ledgers and bead rails visibly read rows 0,1,2
          and columns 0,1,2; each middle position is 1, and their sight lines
          cross at the empty shared intersection.
        handoff: >
          Sort each axis and pair its extremes; the middle position
          stays fixed while the outer pairs account for the travel.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for lo < hi { dist += a[hi] - a[lo]; lo++; hi-- }; return minDist1D(rows) + minDist1D(cols)"
        visible_proof: >
          Three taut right-angle walking cords end at the
          empty central pin. An alternative near-corner pin
          would require visibly more cord in this sample.
        handoff: >
          Sum high-minus-low gaps for paired row and column positions;
          this equals the total walk to the two median lines.
  causal_inference:
    visual_paradox: >
      Two independent street-direction medians choose a single empty
      intersection as the fairest gathering place for three households.
    constraint_question: >
      Why can Tya choose the meeting row without knowing the
      meeting column, and why do middle sorted coordinates win?
    invariant_rule: >
      Manhattan distance splits into a sum over rows plus a
      sum over columns. For any sorted one-dimensional list,
      each extreme pair contributes its high-minus-low gap to a
      median meeting line. The Go helper sorts each axis and sums
      those paired gaps independently.
    code_mapping: "var rows, cols []int; for r := range grid { for c, v := range grid[r] { if v == 1 { rows = append(rows, r); cols = append(cols, c) } } }; sort.Ints(a); lo, hi := 0, len(a)-1; dist := 0; for lo < hi { dist += a[hi] - a[lo]; lo++; hi-- }; return minDist1D(rows) + minDist1D(cols)"
    counterfactual:
      scenario: >
        What if Tya moved the pictured meeting pin from the central crossing
        to the near-corner home?
      consequence: >
        In this exact three-home block, the combined orthogonal walk grows
        from four street segments to six; the calipers no longer meet at a
        minimum.
  anchor:
    technique: separate row and column medians for Manhattan-distance minimization
    performer: tya
    action: >
      plant the shared meeting pin at the empty intersection chosen by both
      settled calipers
    apparatus: >
      three model homes, orthogonal street grid, two independent calipers,
      one shared pin
    expression: happy realization that an empty cell can be the best meeting place
  witness: null
  data:
    representation: >
      model homes and physical street segments; exact coordinates and
      distance arithmetic stay in data
    input_sample: '100 / 001 / 010'
    solution_target: 'meeting cell (1,1), distances 2+1+1=4'
  visible_motion: >
    only Tya plants the meeting pin; both calipers and the completed walking
    cords remain still
  sensory_tells:
    - fine vibration marks surround the caliper detents after their clicks
    - the taut walking cords bend their tiny brass pins and lift cedar dust
  event_effects:
    - event: both coordinate rails are sorted
      evidence: homes occupy rows 0,1,2 and columns 0,2,1
      effect: both calipers settle at the central street crossing
    - event: the three routes are measured to (1,1)
      evidence: Manhattan lengths are 2 from (0,0) and 1 from each other home
      effect: the three physical cords total four street segments at the shared pin
  trap: null
```

The center pin marks a meeting place, not a fourth home.
The pictured coordinate rail pairs follow the correct alternate
Go method that sorts and sums absolute differences.
