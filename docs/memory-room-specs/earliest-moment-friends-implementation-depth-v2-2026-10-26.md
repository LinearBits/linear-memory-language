# Earliest Friends — Bruno stops when one table remains

The published six-person logs become one connected group on
`20190301`, when the friendship between 0 and 3 bridges the two
remaining tables. Three graduated echoes of canonical Bruno Uno
sort the cards, avoid a redundant union, then stop at that date.

```yaml
room:
  problem: imp-14-the-earliest-moment-when-everyone-become-friends
  id: earliest-moment-friends-implementation-depth-v2
  source_room_id: imp-14-the-earliest-moment-when-everyone-become-friends
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: '/assets/memory-scene-previews/earliest-moment-friends-everyday-v5-rug-2026-10-29.png'
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(m log m)
    space: O(n)
  setting: night-duty-case-room
  setting_line: >
    A neighborhood kitchen holds six occupied chairs and two family tables.
    Dated invitation cards slide along one calendar rail in time order; each
    card connects two people, but only a new connection can pull separate
    tables together. The first calendar page on which everyone shares one
    table answers when all became friends.
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      Small Bruno sorts the invitation cards chronologically beside six
      separate chairs. Printed dates are permitted on the card edges for exact
      trace review, but the human story reads from the people and tables
      before the digits.
    midground: >
      A taller Bruno stands behind two tables with three chairs each. One
      invitation joins people already seated together and therefore leaves the
      tables where they are; the later cross-table invitation waits at the
      front of the calendar rail.
    background: >
      Full-size Bruno pushes the second table into the first on that
      cross-table invitation. Every chair now faces one continuous family
      table for the first time, and later invitations remain behind a physical
      stop ribbon. One highlighted calendar page records the exact returned
      date, while tiny Destiny peeks from an exit hatch beside the untouched
      later cards.
  implementation_sequence:
    performer: bruno
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          sort.Sort(logsByTimestamp{logs:logs});
          parent := make([]int,n); size := make([]int,n);
          for i := range parent { parent[i] = i; size[i] = 1 };
          groups := n
        visible_proof: >
          Invitation cards form one chronological rail, beginning with
          separate chairs rather than an already merged group.
        handoff: >
          Process each friendship by timestamp, merging roots that
          are currently separate.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          rx,ry := earliestAcqFind(parent,x),earliestAcqFind(parent,y);
          if rx == ry { return };
          if size[rx] < size[ry] { rx,ry = ry,rx };
          parent[ry] = rx; size[rx] += size[ry]; *groups--
        visible_proof: >
          Two tables remain after earlier joins; an invitation between
          tablemates makes no new connection.
        handoff: >
          Decrement the group count only when two distinct roots
          join; a same-root log does not alter connectivity.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          for _,l := range logs {
          earliestAcqUnion(parent,size,&groups,l[1],l[2]);
          if groups == 1 { return l[0] } }; return -1
        visible_proof: >
          The highlighted cross-table card brings every chair to one table for
          the first time; later cards stay behind the stop ribbon.
        handoff: >
          Stop immediately at the first timestamp with one group;
          later logs cannot make that first moment earlier.
  causal_inference:
    visual_paradox: >
      An invitation between existing tablemates changes nothing, but the next
      invitation pulls the last two tables together. The first moment with one
      shared table is visible in the calendar order.
    constraint_question: >
      Why must Bruno ignore the earlier 2–4 link and stop exactly
      when 0–3 joins the last two groups?
    invariant_rule: >
      After all logs through time t are processed in sorted order,
      DSU components exactly equal friendship groups at t. A
      different-root union reduces the count by one; the first
      count of one is the earliest full-acquaintance time.
    code_mapping: >
      sort.Sort(logsByTimestamp{logs:logs});
      earliestAcqUnion(parent,size,&groups,l[1],l[2]);
      if groups == 1 { return l[0] }
    counterfactual:
      scenario: What if Bruno used the logs' input order without sorting by timestamp?
      consequence: >
        A later connection could be processed before an earlier one,
        making the returned date reflect list order rather than the
        first chronological moment of full connectivity.
  anchor:
    technique: timestamp-ordered union-find with a component counter
    performer: bruno
    action: >
      push the second family table into the first at the first full-connection
      date
    apparatus: >
      six occupied chairs, two family tables, dated invitation rail, one
      highlighted calendar page
    expression: relieved certainty as six people become one group for the first time
  witness: null
  data:
    representation: >
      six friends at family tables and chronologically ordered invitations;
      exact dates and IDs remain in the trace
    input_sample: 'n=6, logs=[[20190101,0,1],[20190104,3,4],[20190107,2,3],[20190211,1,5],[20190224,2,4],[20190301,0,3],[20190312,1,2],[20190322,4,5]]'
    solution_target: 'earliest=20190301, when 0–3 joins {0,1,5} with {2,3,4}'
  visible_motion: >
    full-size Bruno pushes only the second table toward the first; invitation
    cards, chairs and earlier echoes remain still
  sensory_tells:
    - >
        Two table legs scrape across worn parquet, leaving fresh floor dust at the
        join.
    - >
        A brass calendar latch retains one frozen vibration line at the first
        shared-table page.
  event_effects:
    - event: the 20190224 2–4 friendship card is processed
      evidence: nodes 2 and 4 were already joined through node 3
      effect: the card stays beside the same joined table and the count remains two
    - event: the 20190301 0–3 friendship card is processed
      evidence: nodes 0 and 3 head the two distinct remaining groups
      effect: the tables join, the count becomes one, and the date is returned
  trap: 'Destiny opens the small exit hatch when groups becomes one on 20190301; return that timestamp before processing the later cards.'
```

The lower table is the completed state within the same miniature
room; the only active movement is Bruno's table push above it.
