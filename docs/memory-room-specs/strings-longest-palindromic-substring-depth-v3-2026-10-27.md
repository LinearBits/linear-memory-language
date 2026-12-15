# Longest Palindromic Substring — a physical invariant in the Tile Weaver’s Gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-strings-longest-palindromic-substring
  id: strings-longest-palindromic-substring-depth-v3-2026-10-27
  source_room_id: prep-strings-longest-palindromic-substring
  source_problem_id: prep-strings-longest-palindromic-substring
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-longest-palindromic-substring-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n^2)
    space: O(1) extra
    friction_model: Every possible center may push its arms across a linear portion of the rail.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with a four-tile rail and hinged mirror caliper
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Which contiguous part of C-B-B-D mirrors itself most widely?
    domain_question: Why must expansion start both on letters and between letters?
    physical_evidence: Two central B tiles mirror one another even though the surrounding C and D prevent any larger mirror.
    reveal: Longest Palindromic Substring — Odd and even center expansion
  depth_layout:
    foreground: The rail reads C-B-B-D, with the center between its two B tiles.
    midground: The two B tiles match around the even center; the next pair C and D does not.
    background: The mirror encloses B-B only; C and D remain outside its matching span.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: for i := 0; i < len(s); i++ { expand(i, i); expand(i, i+1) }
        visible_proof: The rail reads C-B-B-D, with the center between its two B tiles.
        handoff: 'Full verified input: s="cbbd"; target longest palindromic substring is "bb".'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: for l >= 0 && r < len(s) && s[l] == s[r] { l--; r++ }
        visible_proof: The two B tiles match around the even center; the next pair C and D does not.
        handoff: An odd center starts on one tile; an even center starts between two. Keep expanding until bounds or mismatch.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: if r-l-1 > bestLen { start, bestLen = l+1, r-l-1 }; return s[start:start+bestLen]
        visible_proof: The mirror encloses B-B only; C and D remain outside its matching span.
        handoff: The verified answer is "bb". The matched span after expansion is s[l+1:r], excluding the failed outer pair.
  causal_inference:
    visual_paradox: Two central B tiles mirror one another even though the surrounding C and D prevent any larger mirror.
    constraint_question: Where can an even-length mirror begin when no tile sits at the center?
    invariant_rule: Try odd and even centers, expand while the two outer letters match, and keep the longest completed span.
    code_mapping: for l >= 0 && r < len(s) && s[l] == s[r] { l--; r++ }
    counterfactual:
      scenario: What if Buffer tried only centers located on a single tile?
      consequence: The even-length answer BB in cbbd would be missed.
  anchor:
    technique: Odd and even center expansion
    performer: buffer
    action: Buffer extends the hinged mirror arms outward from the B-B center.
    apparatus: the tile weaver’s gallery with a four-tile rail and hinged mirror caliper
    expression: Two central B tiles mirror one another even though the surrounding C and D prevent any larger mirror.
  witness: null
  data:
    representation: the tile weaver’s gallery with a four-tile rail and hinged mirror caliper
    input_sample: s="cbbd"
    solution_target: '"bb"'
  visible_motion: Buffer opens one mirrored caliper from the middle B-B pair until the outer C and D stop it.
  sensory_tells:
    - The hinged arms scrape outward together once.
    - The glass mirror gives a tiny chime as C and D stop the extension.
  event_effects: []
  subordinate_texture_details:
    - Brass pivot pin
    - Cedar grain
    - Fine glass scratches
    - Woven rug
    - Cloth seam
    - Dusty lamp beam
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
