# Max rectangle in histogram — the short bar closes the span

One Dex Spellman is matched to
`linear-asset/Designed-Asset/memory-language/characters/dex/sheet.png`:
round glasses, dark purple hair, patterned purple coat, cyan chest emblem,
and purple shoes. The published `[2,1,2]` watch-out exposes the correct
width when the stack empties. Dex operates the ticket machine beside a
continuous row of crates; paper tickets retain the earlier scan states.

```yaml
room:
  problem: prep-arrays-max-rectangle-in-histogram
  id: histogram-max-rectangle-implementation-depth-v2
  source_room_id: prep-arrays-max-rectangle-in-histogram
  grammar: v3.1
  asset_version: v7
  reviewed_preview_asset: '/assets/memory-scene-previews/histogram-max-rectangle-everyday-v7-rug-2026-10-29.png'
  publication_state: published
  difficulty: Hard
  complexity:
    time: O(n)
    space: O(n)
    friction_model: one full walk along the bars; each index ticket enters and leaves the stack at most once
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: sunlit-linear-pantry-clockwork-alcove
  setting_line: >
    A market pantry has three neighboring stacks of equal-width produce
    crates, low in the middle and taller at each side. A canvas sheet must
    cover the largest rectangle that fits beneath their shared top profile. A
    brass spring-stack machine waits in a clockwork alcove; a separate
    end-of-row stop releases widths left unresolved by the crates.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  learner_inference:
    problem_name_question: Which neighboring crate span supports the largest rectangular canvas?
    domain_question: Why do increasing-height index tickets wait in a spring stack until a shorter bar arrives?
    physical_evidence: A short center crate supports a canvas across all three positions when the end stop releases its ticket.
    reveal: Max Rectangle in Histogram — monotonic increasing stack with a zero sentinel
  depth_layout:
    foreground: >
      Three crate stacks of heights 2,1,2 occupy one continuous shelf. Paper
      index tickets record the earlier scan; the closing stop stands beyond
      the produce and is not a fourth input stack.
    midground: >
      The brass machine holds unresolved shelf-position tickets. A taller
      stack waits behind the short middle stack, because neither has met a
      right boundary shorter than itself yet.
    background: >
      Dex pulls the separate end stop and releases the short middle stack's
      ticket through the spring ejector. With no shorter stack left on
      its other side, a still amber canvas spans the entire shelf at that low
      height. The broad rectangle, not a multiplication plaque, shows the best
      area.
  implementation_sequence:
    performer: dex
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: >
          stack := []int{}; best := 0;
          for i := 0; i <= len(heights); i++ {
          h := 0; if i < len(heights) { h = heights[i] }
        visible_proof: >
          Three adjacent equal-width crate stacks form one input row; the
          closing stop is physically outside it.
        handoff: >
          Scan every bar and include one artificial zero to close
          rectangles that remain open at the end.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.72
        code_mapping: >
          for len(stack) > 0 && h < heights[stack[len(stack)-1]] {
          top := stack[len(stack)-1]; stack = stack[:len(stack)-1]
        visible_proof: >
          The short middle stack stays unresolved beneath a taller stack until
          a lower right boundary arrives.
        handoff: >
          A shorter arrival closes each taller bar, so pop until
          the monotonic order is restored.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          width := i; if len(stack) > 0 {
          width = i - stack[len(stack)-1] - 1 };
          if heights[top]*width > best {
          best = heights[top]*width }
        visible_proof: >
          After the middle ticket leaves an empty stack, the still canvas
          spans all three crate positions at its supported height.
        handoff: >
          The current i is the exclusive right boundary. The
          remaining stack top, when present, is the left boundary;
          if empty, width is i.
  causal_inference:
    visual_paradox: >
      The low middle crate stack seems unpromising, yet its height supports a
      canvas across the whole shelf. The end stop reveals the missing right
      boundary, and the emptied stack reveals there is no shorter left
      boundary.
    constraint_question: >
      Why does popping the center height-one ticket at the i=3
      sentinel measure width three instead of just the distance
      from its own index 1?
    invariant_rule: >
      The stack holds increasing-height indices whose right boundary
      is unknown. On a shorter arrival, the popped bar ends at i-1;
      the new stack top is its nearest strictly shorter bar on the
      left. Width is i - stackTop - 1, or i when the stack is empty.
    code_mapping: >
      for len(stack) > 0 && h < heights[stack[len(stack)-1]] {
      top := stack[len(stack)-1]; stack = stack[:len(stack)-1];
      width := i; if len(stack) > 0 {
      width = i - stack[len(stack)-1] - 1 };
      if heights[top]*width > best {
      best = heights[top]*width } }
    counterfactual:
      scenario: What if Dex measured from popped index 1 instead of the remaining left boundary?
      consequence: >
        The middle bar would get width 3-1=2, overlooking the
        first column it can also cover. The answer would be 2
        instead of the correct 3.
  anchor:
    technique: monotonic increasing stack with a closing zero sentinel
    performer: dex
    action: >
      release the short middle stack's ticket with the separate end stop
    apparatus: >
      three equal-width produce-crate stacks, spring ticket machine, separate
      end stop, amber canvas
    expression: startled then delighted when the short bar spans the whole row
  witness: null
  data:
    representation: >
      three neighboring produce-crate stacks with exact heights in the trace
      and one largest fitting canvas
    input_sample: 'heights=[2,1,2]'
    solution_target: 'area 3'
  visible_motion: >
    only the middle ticket springs from the machine after the end stop
    engages; canvas, crates and earlier scan tickets remain still
  sensory_tells:
    - >
        The brass spring holds a frozen vibration line where it ejects the middle
        ticket.
    - >
        Cedar dust rests across the full-width canvas edge where it meets the
        crates.
  event_effects:
    - event: the i=3 sentinel arrives shorter than the open bars
      evidence: its artificial height is zero while open heights are two and one
      effect: the remaining stack tickets are popped and measured
    - event: the height-one ticket leaves an empty stack
      evidence: it is the shortest of [2,1,2] and spans slots 0..2
      effect: its width is i=3 and area 3 becomes the best result
  trap: null
```

The Go reference's final `i <= len(heights)` iteration supplies the sentinel.
The room keeps that closing step separate from the three actual input bars.
