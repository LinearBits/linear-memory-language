# Word Ladder — five words, four edits

Five cedar steps carry the published ladder HIT → HOT → DOT → DOG → COG.
Three graduated echoes of canonical Gigabyte seed the queue, generate one
letter neighbors and lift COG on the fifth BFS level. The vacant HOT hook
shows that a word leaves the dictionary as soon as it is queued.

```yaml
room:
  problem: imp-10-word-ladder
  id: word-ladder-implementation-depth-v2
  source_room_id: imp-10-word-ladder
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/word-ladder-buffer-v6-rug-2026-10-29.png
  publication_state: test
  difficulty: Hard
  complexity:
    time: O(n*L^2*26), with n words of length L
    space: O(n*L)
  setting: compositors-bench
  setting_line: >
    In a courtyard word-game alcove, a staircase of cedar letter
    tiles connects a starting word to a target word. A small
    dictionary hook rack and a single-letter replacement rail
    make each step of the everyday word puzzle tangible.
  texture_details:
    - cedar grain on the five word steps
    - brass wear on the queue rail hooks
    - ivy leaves around the arched courtyard
    - dust in the empty HOT dictionary slot
    - worn stone edges beneath the word tiles
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  depth_layout:
    foreground: >
      The smallest, narrowest Gigabyte places the HIT tile row
      on the first stair. Buffer holds the I tile beside this input
      word row. The target COG already hangs among
      the dictionary rows; a possible stairway through HOT,
      DOT and DOG is laid out with exactly one changed letter
      between adjacent steps. The LOT/LOG branch stays secondary.
    midground: >
      A taller, wider Gigabyte stands still by the replacement
      rail. The middle tile exchanged in HIT creates HOT.
      HOT has already moved to the stair queue, leaving its
      dictionary hook empty so it cannot be enqueued twice.
    background: >
      Full-size Gigabyte alone lifts COG from the last stair.
      The full staircase visibly counts the starting word and
      every replacement, while the alternate branch and all
      earlier steps remain frozen at their BFS levels.
  implementation_sequence:
    performer: gigabyte
    stages:
      - zone: foreground
        height_ratio: 0.35
        width_ratio: 0.37
        code_mapping: >
          wordSet := map[string]bool{};
          for _, w := range wordList { wordSet[w] = true };
          if !wordSet[endWord] { return 0 };
          q := []string{beginWord}
        visible_proof: >
          HIT is the only queue seed; the six dictionary tags include COG.
        handoff: >
          Advance the queue one complete word level at a time.
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.70
        code_mapping: >
          buf := []byte(cur);
          for j := 0; j < len(buf); j++ { orig := buf[j];
          for c := byte('a'); c <= 'z'; c++ {
          buf[j] = c; w := string(buf);
          if wordSet[w] { q = append(q,w); delete(wordSet,w) } };
          buf[j] = orig }
        visible_proof: >
          One letter changes HIT into HOT; the vacant HOT dictionary hook
          and queued HOT tile show visited-on-enqueue, not on dequeue.
        handoff: >
          Continue through the BFS levels until COG leaves the queue.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: >
          for len(q) > 0 { steps++; sz := len(q);
          for i := 0; i < sz; i++ { cur := q[0]; q = q[1:];
          if cur == endWord { return steps } } };
          return 0
        visible_proof: >
          HIT, HOT, DOT, DOG and COG occupy five successive word levels;
          COG's first dequeue makes the answer 5.
        handoff: >
          Return 5 for this example, or 0 when the target is absent or
          no chain reaches it.
  causal_inference:
    visual_paradox: >
      HOT disappears from the dictionary board before its turn on the
      stair, yet it remains present in the queue.
    constraint_question: >
      Why remove a valid dictionary word when it is generated, and why
      does COG's lift click the counter to five rather than four?
    invariant_rule: >
      Each valid one-letter neighbor enters the BFS queue at its shortest
      word level and is removed from the word set immediately. Count the
      initial word as level one; the first dequeued end word gives the
      shortest ladder length in words.
    code_mapping: >
      if wordSet[w] { q = append(q,w); delete(wordSet,w) };
      steps++;
      if cur == endWord { return steps }
    counterfactual:
      scenario: What if HOT stayed on its hook until it left the queue?
      consequence: >
        Multiple parents could enqueue HOT again, breaking the
        once-per-word visited invariant and multiplying work.
  anchor:
    technique: breadth-first search over one-letter word mutations
    performer: gigabyte
    action: lift COG from the final word-game stair while HOT remains unhooked
    apparatus: dictionary hooks, one-letter rail, queue and five-step stair
    expression: relief when the first COG dequeue reaches the target word
  support:
    - owner: buffer
      performer: buffer
      doing: holding the I tile beside HIT while the three Gigabyte echoes advance the queue
      face: eyes on the one-letter replacement rail
  witness: null
  data:
    representation: five cedar word steps and six dictionary tags
    input_sample: 'begin=hit, end=cog, words=[hot,dot,dog,lot,log,cog]'
    solution_target: '5 words: hit→hot→dot→dog→cog'
  visible_motion: full-size Gigabyte lifts only the COG plate
  sensory_tells:
    - fine cedar dust puffs from the lifted final plate
    - the linked five-word counter latch vibrates as it clicks
  event_effects:
    - event: HOT is generated as a one-letter mutation of HIT
      evidence: HOT belongs to the published word list
      effect: HOT enters the queue and its word-set tag leaves the hook
  trap: "Destiny hides COG from the word set; return 0 before BFS if the goal word is absent. In the successful ladder, return the first BFS level that dequeues COG."
```

The alternate HOT → LOT → LOG → COG branch is also five words from HIT.
The room presents one valid shortest chain without claiming that it is unique.
