# Number of Matching Subsequences — a physical invariant in the tile weavers gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-number-of-matching-subsequences
  id: strings-matching-subsequences-depth-v3-2026-10-27
  source_room_id: prep-strings-number-of-matching-subsequences
  source_problem_id: prep-strings-number-of-matching-subsequences
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-matching-subsequences-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(length of s + total word lengths)
    space: O(number of words + alphabet buckets)
    friction_model: Each source letter opens one waiting cubby; each cursor advances once per character of its own word.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery mailroom with a master letter rail and waiting-ticket cubbies
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which word tickets can finish along ABCDE without reusing a letter position?
    domain_question: How can waiting-character buckets advance many words in one scan?
    physical_evidence: The ACE ticket reaches E by passing over D, while BB cannot use the same B twice.
    reveal: Number of Matching Subsequences — Bucketed next-character cursors
  depth_layout:
    foreground: The master rail is A-B-C-D-E; four tickets read A, BB, ACD, ACE.
    midground: Only cursors waiting for the current master letter move; ACE skips D while waiting for E.
    background: A, ACD, and ACE finish; BB cannot because the master rail supplies only one B.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "for _, word := range words { buckets[word[0]] = append(buckets[word[0]], Cursor{word: word, pos: 0}) }"
        visible_proof: The master rail is A-B-C-D-E; four tickets read A, BB, ACD, ACE.
        handoff: 'Full verified input: s="abcde", words=["a","bb","acd","ace"]. Count duplicate input words separately if they occur.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: waiting := buckets[s[i]]; buckets[s[i]] = nil; for _, cursor := range waiting { cursor.pos++ }
        visible_proof: Only cursors waiting for the current master letter move; ACE skips D while waiting for E.
        handoff: When scanning each byte of s, detach its waiting bucket and advance each cursor exactly one character.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: if cursor.pos == len(cursor.word) { matched++ } else { next := cursor.word[cursor.pos]; buckets[next] = append(buckets[next], cursor) }; return matched
        visible_proof: A, ACD, and ACE finish; BB cannot because the master rail supplies only one B.
        handoff: The verified answer is 3 matching words out of 4. Requeue unfinished cursors under their next required byte.
  causal_inference:
    visual_paradox: The ACE ticket reaches E by passing over D, while BB cannot use the same B twice.
    constraint_question: Why may ACE skip D but BB cannot repeat the single B position?
    invariant_rule: A word cursor advances only when the scanned source byte equals its next needed byte; source positions are consumed in order.
    code_mapping: waiting := buckets[s[i]]; buckets[s[i]] = nil; for _, cursor := range waiting { cursor.pos++ }
    counterfactual:
      scenario: What if Buffer advanced a BB cursor twice when scanning the one B on the master rail?
      consequence: BB would be falsely counted as a subsequence despite needing two source positions.
  anchor:
    technique: Bucketed next-character cursors
    performer: buffer
    action: Buffer slides one waiting ACE cursor to its next needed letter.
    apparatus: the tile weaver’s gallery mailroom with a master letter rail and waiting-ticket cubbies
    expression: The ACE ticket reaches E by passing over D, while BB cannot use the same B twice.
  witness: null
  data:
    representation: the tile weaver’s gallery mailroom with a master letter rail and waiting-ticket cubbies
    input_sample: s="abcde", words=["a","bb","acd","ace"]
    solution_target: "3 matching tickets: a, acd, ace"
  visible_motion: Buffer advances the ACE ticket from its C peg toward E while the BB ticket remains stuck.
  sensory_tells:
    - The ACE cursor gives one brass click as it advances.
    - Paper tickets whisper against the felt-lined cubby.
  event_effects: []
  subordinate_texture_details:
    - Paper fibers
    - Brass pins
    - Cedar cubby grain
    - Felt lining
    - Dust beam
    - Woven rug
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
