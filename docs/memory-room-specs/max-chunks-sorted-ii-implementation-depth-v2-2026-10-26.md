# Max Chunks To Make Sorted II — merge only descending chunk maxima

Three growing echoes of H Detective use his canonical
`linear-asset/Designed-Asset/memory-language/characters/h/sheet.png`:
navy rolled-sleeve shirt, gold badge, black work pants, brown boots,
square face and dark hair. One hinged boundary moves as incoming 1
joins 2; the separate equal 4 tiles remain distinct chunks.
Bruno and Tya form a small grounded lineup at the back-left of the bench, taller Bruno to screen-left and shorter Tya to screen-right, while H remains the sorting owner.

```yaml
room:
  problem: prep-sorting-max-chunks-to-make-sorted-ii
  id: max-chunks-sorted-ii-implementation-depth-v2
  source_room_id: prep-sorting-max-chunks-to-make-sorted-ii
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/max-chunks-sorted-ii-implementation-depth-v5-rug-2026-10-29.png
  difficulty_rug: One neutral jute rug has three countable dark border stripes for Hard.
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n)
    space: O(n)
    friction_model: one full pass along the five lockers; each chunk-max ticket enters and leaves the stack at most once
  setting: sunlit-linear-pantry-boot-room
  setting_line: >
    In a family boot-room along the sunlit workshop runway, footwear of
    visibly increasing size waits on one cedar sorting bench. Hinged
    dividers mark piles that may be sorted separately before the shoes are
    returned to the same shelf.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small H sees a larger child's boot before a smaller slipper. The
      divider between them folds away: if the two piles were sorted
      separately, the large boot would still precede the slipper.
    midground: >
      Taller H watches the merged pile keep the larger boot as its height
      marker. The next two pieces of footwear each start a valid new pile
      because neither is smaller than the marker before it.
    background: >
      Full-size H finds a second boot matching the previous tallest size.
      Their divider stays upright; equal footwear can belong to separate
      valid chunks. The far rack holds four sortable piles, with no written
      count plaque.
  implementation_sequence:
    performer: h
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          var stack []int; for _, val := range arr { mx := val
        visible_proof: >
          A larger shoe precedes a smaller one, so H folds their divider and
          keeps the larger shoe as the merged pile marker.
        handoff: >
          Pop every earlier candidate chunk whose maximum exceeds
          the incoming value; keep the largest popped maximum.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          for len(stack) > 0 && stack[len(stack)-1] > val {
          top := stack[len(stack)-1]; stack = stack[:len(stack)-1];
          if top > mx { mx = top } }
        visible_proof: >
          Upright dividers separate later shoes that can each be sorted
          without crossing the size of the prior pile.
        handoff: >
          Push one maximum for the merged or still-separate chunk.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          stack = append(stack, mx) }; return len(stack)
        visible_proof: >
          Two equally tall final boots keep their own dividers, leaving four
          valid sorting piles on the far rack.
        handoff: >
          The comparison is strictly greater, not greater-or-equal;
          return the number of surviving chunk maxima.
  causal_inference:
    visual_paradox: >
      One boot-room divider collapses when a smaller shoe follows a larger
      one, while the divider between matching boots stands firm.
    constraint_question: >
      Why does a smaller incoming value destroy earlier chunk
      boundaries, while an equal incoming value can start a new one?
    invariant_rule: >
      The stack stores maxima of candidate chunks in nondecreasing
      order. A new value smaller than the top maximum would cross a
      proposed sorted boundary, so merge chunks until the maxima
      are ordered, carrying forward their greatest maximum.
      Equality preserves a valid boundary.
    code_mapping: >
      mx := val; for len(stack) > 0 && stack[len(stack)-1] > val {
      top := stack[len(stack)-1]; stack = stack[:len(stack)-1];
      if top > mx { mx = top } }; stack = append(stack, mx)
    counterfactual:
      scenario: What if H popped when the prior chunk maximum equaled the new value?
      consequence: >
        The two final 4 lockers would merge even though their
        independent sorted chunks are valid, reducing the answer
        from four to three.
  anchor:
    technique: monotonic stack of chunk maxima
    performer: h
    action: clamp the final divider upright between equal boots after the earlier invalid divider folded
    apparatus: >
      five shoes in sample order with two equal-sized final boots, hinged pile dividers, a
      sorted-pile rack
    expression: focused as a boundary collapses, satisfied when four partitions survive
  witness: null
  data:
    representation: >
      shoe sizes carried by physical height and fit, not painted values;
      exact values stay in the worked trace
    input_sample: 'arr=[2,1,3,4,4]'
    solution_target: '4 chunks: [2,1] | [3] | [4] | [4]'
  visible_motion: only full-size H clamps the last divider between equal boots; the earlier folded divider is still
  sensory_tells:
    - one hinge rattles as the invalid divider falls
    - a small puff of chalk and cedar dust rises where the two lockers meet
  event_effects:
    - event: value 1 arrives after chunk maximum 2
      evidence: 2 is greater than 1, so sorting separate chunks would put 2 before 1
      effect: the divider folds and their merged chunk keeps maximum 2
    - event: the final value 4 arrives after chunk maximum 4
      evidence: equality does not violate nondecreasing chunk maxima
      effect: both 4 lockers retain separate dividers and the count remains four
  trap: null
```

The Go reference uses a strict `stack[len(stack)-1] > val` comparison and
returns the final stack length. The repeated final 4 proves why equality
must not merge.
