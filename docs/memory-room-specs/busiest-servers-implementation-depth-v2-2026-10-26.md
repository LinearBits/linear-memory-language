# Busiest Servers — ranked free IDs with one wrap

Three canonical Bruno echoes grow from foreground to background, keeping
his bald head, beard, black UNO shirt, jeans, and boots. A deep server room
turns time and free-server ranks into physical mechanisms.

```yaml
room:
  problem: prep-design-find-servers-that-handled-most-number-of-requests
  id: busiest-servers-implementation-depth-v2
  source_room_id: prep-design-find-servers-that-handled-most-number-of-requests
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: '/assets/memory-scene-previews/busiest-servers-everyday-v4-2026-10-29.png'
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(k + n log k)
    space: O(k)
    friction_model: a busy finish-time clock and Fenwick rank abacus for next-free-id searches
  setting: sunlit-linear-pantry-server-workshop
  setting_line: >
    A neighborhood parcel counter has three service windows and a line of
    arriving packages. Each window has a busy-until clock and a tally of
    handled parcels. A ranked-free abacus offers the next open window from the
    request's preferred place, wrapping around the counter; the service desks
    make the busiest-server task recognizable.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Bruno has returned one window's bead to the available rack exactly
      when its clock reaches the end of a job. The other windows remain
      occupied; the numbered assignment trace stays on the work ticket, not
      across the room.
    midground: >
      Taller Bruno holds the ranked free rack beside the parcel line. Four
      parcels have reached open windows under cyclic preference; the final
      parcel rests in a closed overflow tray because every clock is still busy
      at its arrival.
    background: >
      Full-size Bruno lifts one tally ribbon above the middle service window.
      Its two handled parcels outweigh the one-parcel ribbons at the other
      windows. This visible comparison identifies the busiest window.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.38
        code_mapping: 'for busy.Len()>0 && (*busy)[0].freeTime<=arr { server:=heap.Pop(busy).(srvItem); available.add(server.id,1) }'
        visible_proof: >
          The middle window's completed short job returns its bead to the free
          rack at the arrival boundary.
        handoff: Releasing at equality permits immediate reuse.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: 'beforeTarget:=available.prefix(i%k); order:=beforeTarget+1; if beforeTarget==total { order=1 }; server:=available.kth(order); available.add(server,-1)'
        visible_proof: >
          Four parcels occupy the windows in cyclic preference order; the last
          cannot enter any busy window.
        handoff: Fenwick prefix counts select the first free ID at or after i modulo k, wrapping once.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: 'handled[server]++; heap.Push(busy,srvItem{arr+load[i],server}); return all server IDs whose handled count equals best'
        visible_proof: >
          The middle window's tally has two marks while each other window has
          one.
        handoff: Count only assigned jobs and retain every server tied for the maximum.
  causal_inference:
    visual_paradox: >
      One service window handles a second parcel while an earlier window
      remains busy; a later parcel is turned away despite visible workers.
      Their clocks and ranked-free rack explain both outcomes.
    constraint_question: Why does the routing pointer skip busy IDs yet wrap to a lower free ID?
    invariant_rule: >
      Before request i, all servers with freeTime at or before arrival[i]
      are marked free. The Fenwick tree counts exactly those free IDs;
      select the first free rank at or after i modulo k, or rank one if
      the suffix is empty. An empty free set drops the request.
    code_mapping: 'total:=available.prefix(k); if total==0 { continue }; beforeTarget:=available.prefix(i%k); order:=beforeTarget+1; if beforeTarget==total { order=1 }; server:=available.kth(order)'
    counterfactual:
      scenario: What if Bruno released a server only when freeTime was less than arrival?
      consequence: A request arriving exactly at the server's finish time would be incorrectly dropped or routed elsewhere.
  anchor:
    technique: busy heap plus Fenwick ranked free set
    performer: bruno
    action: >
      lift the middle service window's winning tally ribbon
    apparatus: >
      three parcel service windows, busy clocks, ranked-free abacus, parcel
      tickets
    expression: concentrated at the rank search, delighted by server one's second tally
  witness: null
  data:
    representation: >
      five parcel tickets, three service windows and handled-work tally
      ribbons; exact times remain in the trace
    input_sample: 'k=3, arrival=[1,2,3,4,5], load=[5,1,4,3,2]'
    solution_target: '[1] from handled counts [1,2,1]'
  visible_motion: >
    only full-size Bruno lifts the middle window's tally ribbon; the release
    bead and rejected parcel are earlier frozen states
  sensory_tells:
    - >
        A frozen vibration line at the release clock shows its last brass click.
    - >
        Creased paper and a scuffed closed-tray rim show the weight of the
        rejected parcel.
  event_effects:
    - event: server one finishes at time three
      evidence: 'Its first request starts at two with load one'
      effect: its free bead returns before the request arriving at three is routed
    - event: fifth request arrives at time five
      evidence: 'Server zero is busy to six, and servers one and two are busy to seven'
      effect: the ticket is dropped without increasing any handled count
  trap: null
```

The published Go reference uses a busy min-heap and a Fenwick tree for
available server ranks, then returns all IDs with the maximum tally.
