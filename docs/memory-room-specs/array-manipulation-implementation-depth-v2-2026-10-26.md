# Array Manipulation — sparse boundary changes, one prefix sweep

Three growing echoes of canonical Link Lincoln keep his green hoodie,
blue goggles, backpack, tool belt, gloves, and heavy boots. A deep workshop
turns range updates into physical start and stop clips.

```yaml
room:
  problem: prep-prefix-sum-array-manipulation
  id: array-manipulation-implementation-depth-v2
  source_room_id: prep-prefix-sum-array-manipulation
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: '/assets/memory-scene-previews/array-manipulation-everyday-v4-2026-10-29.png'
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n+m)
    space: O(n)
    friction_model: two arm's-reach clips per query, followed by one full five-position corridor sweep
  setting: sunlit-linear-pantry-chain-workshop
  setting_line: >
    A sunlit neighborhood garden has one straight row of raised beds. Families
    lay colored shade cloth across inclusive stretches; each cloth has a start
    clip and a stop clip just beyond its last covered bed. A narrow brass rail
    carries those few edge changes while the beds show accumulated layers.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Link has already clipped three colored cloths at their starts and
      just past their ends. The overlaps are real stacked fabric, and the
      boundary clips occupy one rail instead of separate additions in every
      bed.
    midground: >
      Medium Link holds the running-value bead over the garden row. Each brass
      edge clip raises or lowers the carried height as he passes; the middle
      beds receive the deepest overlap without individual updates.
    background: >
      Full-size Link lowers a measuring rod onto the highest cloth stack. The
      middle beds tie at the peak; the answer is the greatest resulting
      height, not the last update.
  implementation_sequence:
    performer: link
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: 'diff := make([]int64, n+2); diff[a] += k; diff[b+1] -= k'
        visible_proof: >
          Each cloth has a start clip and a stop clip immediately beyond its
          last covered bed.
        handoff: Store a change at boundaries instead of updating every covered cell.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: 'for i := int32(1); i <= n; i++ { cur += diff[i] }'
        visible_proof: >
          The running bead carries the cumulative cloth height across the
          whole row.
        handoff: A left-to-right prefix sum recovers the value at each position.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'if cur > res { res = cur }; return res'
        visible_proof: >
          The middle beds hold the highest equal stacks, which the measuring
          rod can touch directly.
        handoff: Retain the largest reconstructed value.
  causal_inference:
    visual_paradox: >
      The middle beds gain several layers although Link placed clips only at
      the ends of each family's cloth. One carried height reconstructs the
      whole changed row.
    constraint_question: How can two boundary edits stand in for adding k at every position in a range?
    invariant_rule: >
      A +k at a makes all later prefix sums k larger until a -k
      at b+1 cancels it. Summing all query boundary events once
      reconstructs every final value, and the running maximum is
      the answer.
    code_mapping: 'diff[a] += k; diff[b+1] -= k; cur += diff[i]; if cur > res { res = cur }'
    counterfactual:
      scenario: What if Link put the -k stop at b instead of b+1?
      consequence: The inclusive right endpoint would lose the query's addition and the reconstructed result could be too small.
  anchor:
    technique: difference array followed by a prefix maximum
    performer: link
    action: >
      lower the measuring rod onto a tallest covered bed after the boundary
      scan
    apparatus: >
      one garden-bed row, three colored cloths, sparse signed clips, measuring
      rod
    expression: focused at the boundaries, pleased by the recovered peak
  witness: null
  data:
    representation: >
      one garden-bed row with three inclusive cloth stretches and edge clips;
      exact values and indices remain in the trace
    input_sample: 'n=5; queries=[[1,2,100],[2,5,100],[3,4,100]]'
    solution_target: 'maximum 200 from final [100,200,200,200,100]'
  visible_motion: >
    only full-size Link lowers his measuring rod onto a tallest bed; earlier
    clips and the scan bead remain still
  sensory_tells:
    - >
        A short brass vibration line remains at the last boundary clip.
    - >
        Pressed fabric creases and disturbed soil show the weight of overlapping
        cloths.
  event_effects:
    - event: the three query bands contribute at their boundaries
      evidence: 'summing their inclusive coverage gives final values [100,200,200,200,100]'
      effect: the middle three beds hold equal tallest cloth stacks
    - event: the prefix scan reaches its largest reconstructed value
      evidence: '200 is greater than the other reconstructed value 100'
      effect: the measuring rod rests on a tallest middle stack
  trap: null
```

The reference Go implementation uses `n+2` difference storage so a query
ending at n can still place its cancellation at `b+1`.
