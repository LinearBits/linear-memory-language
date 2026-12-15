# Tiny URL — the tiny claim tag

A daily-life Design room. The visible objects cue the mechanism before the name or domain is revealed.

```yaml
room:
  problem: prep-design-tiny-url
  id: tiny-url-depth-v3-2026-10-27
  source_room_id: prep-design-tiny-url
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/design-tiny-url-depth-v5-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: "Encode expected O(length of URL) plus O(log id) encoding; Decode expected O(1) map lookup"
    space: "O(number of distinct long URLs plus stored string lengths)"
    friction_model: "one counter click and two ledger insertions for a new scroll; a repeated scroll stays at arm's reach"
  setting: tile-weavers-gallery-postal-counter
  setting_line: "A neighborhood post office has long address scrolls, small brass claim tokens, a counter wheel and two reciprocal pigeonhole books."
  temporal_mode: three-zone-depth
  style_mode: grounded-physical
  inference_prompts:
    problem_name: "What naming problem lets one pocket token retrieve a long delivery address and reuse the same token for a repeated scroll?"
    domain: "How do a short key and two reciprocal maps preserve encoding and decoding?"
    visible_evidence: "The tiny tag fits one drawer, two matching ledgers join long-to-short and short-to-long, and an identical scroll shares its earlier token."
  depth_layout:
    foreground: "Little Buffer receives one long address scroll that cannot fit in a pocket."
    midground: "A counter wheel stamps a short token; the long scroll and token are registered in two reciprocal books."
    background: "Full-size Buffer inserts the short token and pulls the full scroll from its keyed drawer; a repeated scroll retains the old token."
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "type tinyUrl struct { nextID int; toShort map[string]string; toLong map[string]string; base string }"
        visible_proof: "Little Buffer receives one long address scroll that cannot fit in a pocket."
        handoff: "Two map directions and a monotonic counter hold the contract."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "if short, ok := t.toShort[longURL]; ok { return short }; t.nextID++; short := t.base + \"/\" + tinyUrlEncodeID(t.nextID); t.toShort[longURL] = short; t.toLong[short] = longURL"
        visible_proof: "A counter wheel stamps a short token; the long scroll and token are registered in two reciprocal books."
        handoff: "Reuse an existing code; only a novel long URL consumes a fresh base-62 id."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "longURL, ok := t.toLong[shortURL]; return longURL, ok"
        visible_proof: "Full-size Buffer inserts the short token and pulls the full scroll from its keyed drawer; a repeated scroll retains the old token."
        handoff: "Decode is an exact reverse map lookup, not an attempt to reconstruct the URL."
  causal_inference:
    visual_paradox: "A token smaller than a thumbnail opens a drawer containing an entire long address scroll."
    constraint_question: "Where is the information lost by the short tag actually kept?"
    invariant_rule: "Every distinct long URL has one stable short key, and both long-to-short and short-to-long maps store the same association."
    code_mapping: "longURL, ok := t.toLong[shortURL]; return longURL, ok"
    counterfactual:
      scenario: "What if Buffer stamped a new tag every time the same scroll arrived?"
      consequence: "Encoding would not be stable for repeats and the counter would advance needlessly."
  anchor:
    technique: "unique counter keys encoded in base 62 with two maps"
    performer: buffer
    action: "Only Buffer inserts one short token into its keyed drawer."
    apparatus: "long scroll, brass claim tag, counter wheel and two reciprocal pigeonhole ledgers"
    expression: "pleased surprise as the full scroll appears"
  witness: null
  data:
    representation: "long delivery scrolls represent URLs and pocket tags represent short codes"
    input_sample: "encode(cats)->tiny/1, encode(dogs)->tiny/2, encode(cats)->tiny/1, decode(tiny/2)"
    solution_target: "original dogs URL; repeated cats gets its first code"
  visible_motion: "Only Buffer inserts one short token into its keyed drawer."
  sensory_tells:
    - "the brass counter wheel is still ringing from one click"
    - "the long scroll curls audibly as it leaves the drawer"
  event_effects:
    - event: "an identical long scroll arrives again"
      evidence: "the first ledger already contains that scroll and its token"
      effect: "Buffer returns the existing short tag without turning the counter"
  trap: "After encoding cats and dogs, a repeated cats scroll returns its original token one; Destiny offers a third fresh token that would break stable encoding."
```

The question about the problem name is held until after the learner inspects the painting. The technical trace and code are revealed in the room’s implementation steps.
