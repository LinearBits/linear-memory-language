# Merge K Sorted Streams — one head from each source

Three growing canonical Link echoes keep blue goggles, green hoodie,
backpack, gloves, and boots. They work in a deep three-channel merge shop.

```yaml
room:
  problem: prep-streams-io-merge-k-sorted-streams-in-one
  id: merge-k-streams-implementation-depth-v2
  source_room_id: prep-streams-io-merge-k-sorted-streams-in-one
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/merge-k-streams-implementation-depth-v4-daily-life-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(total log k)
    space: O(k)
    friction_model: a min-heap holding only one tile for each unexhausted stream
  setting: sunlit-linear-pantry-merge-confluence
  setting_line: >
    Three neighborhood delivery lanes run through the pantry workshop, each
    lined with parcels already arranged from light to heavy. One reachable
    front parcel from each lane rests at a shared brass sorting scale; a
    single conveyor carries the combined delivery away.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Link presents only the front parcel of each pre-sorted delivery
      lane to the shared scale. Every parcel behind a front one stays
      physically trapped by the lane lip.
    midground: >
      Taller Link has already sent the lightest front parcel to the output
      conveyor. The next parcel from that same lane now takes its vacated
      scale cup, while the other two lane fronts remain eligible.
    background: >
      Full-size Link places the final remaining parcel after all earlier,
      lighter parcels on the long merged conveyor. The finished row
      preserves both the weight order and the original order inside each
      delivery lane.
  implementation_sequence:
    performer: link
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: 'for si,s:=range streams { if len(s)>0 { h.push(streamItem{val:s[0],stream:si,idx:0}) } }'
        visible_proof: >
          Only the nearest parcel of each already ordered delivery lane
          reaches the shared scale.
        handoff: The heap holds exactly one current head from every unexhausted stream.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: 'it:=h.popMin(); out=append(out,it.val); next:=it.idx+1; if next<len(streams[it.stream]) { h.push(streamItem{val:streams[it.stream][next],stream:it.stream,idx:next}) }'
        visible_proof: >
          After a light front parcel leaves, the next parcel from that same
          lane becomes its new exposed head.
        handoff: Refill only the source stream whose head was popped.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'for len(h.items)>0 { pop minimum; append it; push the next from its stream if present }; return out'
        visible_proof: >
          The far conveyor holds every parcel in increasing physical weight,
          preserving the order of each lane.
        handoff: Stop when the heap is empty because no stream has an unconsumed head.
  causal_inference:
    visual_paradox: >
      A parcel deeper in one delivery lane cannot be considered, even when
      the sorting scale has an empty cup; only that lane's newly exposed
      front parcel may replace the one just sent away.
    constraint_question: Why is comparing only three front tiles enough to choose the next global minimum?
    invariant_rule: >
      Because each stream is sorted, its first unconsumed tile is smaller
      than every later tile in that stream. Keeping one such head per
      stream in a min-heap makes the root the smallest unconsumed value
      globally. Refill from the popped head's own stream.
    code_mapping: 'it:=h.popMin(); out=append(out,it.val); next:=it.idx+1; if next<len(streams[it.stream]) { h.push(streamItem{val:streams[it.stream][next],stream:it.stream,idx:next}) }'
    counterfactual:
      scenario: What if Link popped the first three heads and never refilled their source chutes?
      consequence: The output would stop after one, two, three and omit the six remaining values.
  anchor:
    technique: K-way min-heap merge with one current head per stream
    performer: link
    action: >
      place the final exposed parcel on the merged output conveyor after all
      lighter parcel heads
    apparatus: >
      three pre-sorted parcel lanes, one shared front-head scale, one merged
      conveyor
    expression: curious at the three heads, delighted as all nine tiles align
  witness: null
  data:
    representation: >
      three ordered delivery lanes of physical parcel weights; exact values
      remain in the trace
    input_sample: '[[1,4,7],[2,5,8],[3,6,9]]'
    solution_target: '[1,2,3,4,5,6,7,8,9]'
  visible_motion: >
    only Link places the final remaining parcel on the merged conveyor; all
    lane lips and cups are still
  sensory_tells:
    - a single brass scale cup vibrates after the last head leaves it
    - felt lint trails the final parcel onto the output conveyor
  event_effects:
    - event: red one is popped
      evidence: 'One is the minimum of the initial heads one, two, three'
      effect: one reaches output and red four becomes the red current head
    - event: the three streams exhaust
      evidence: 'Every one of their nine values has been popped and no next tile remains'
      effect: the output conveyor holds exactly nine sorted tiles
  trap: null
```

The published Go reference implements its own min-heap and stores the stream
index and position alongside every current head.
