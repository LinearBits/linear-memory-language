# Find and Replace in String — a physical invariant in the Tile Weaver’s Gallery

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals its Go code mapping. The trace was verified against the local problem brief and the stated example.

```yaml
room:
  problem: prep-strings-find-and-replace-in-string
  id: strings-find-and-replace-depth-v3-2026-10-27
  source_room_id: prep-strings-find-and-replace-in-string
  source_problem_id: prep-strings-find-and-replace-in-string
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/strings-find-and-replace-depth-v4-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(length of original + total source lengths + total target lengths)
    space: O(number of operations + output length)
    friction_model: The sealed original is scanned once; valid replacements are written once into a separate rail.
  setting: tile-weavers-gallery
  setting_line: the tile weaver’s gallery with a sealed original rail and separate output rail
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How can two replacements expand a string while their original start indices stay fixed?
    domain_question: Which indexed scan applies non-overlapping replacements simultaneously?
    physical_evidence: Two replacements expand the result, yet the second keeps its original index.
    reveal: Find and Replace in String — Validate original then rebuild
  depth_layout:
    foreground: The original A-B-C-D rail remains untouched behind glass.
    midground: The new rail already holds E-E-E-B while the glass still protects A-B-C-D.
    background: The grouped FFFF bundle fills the last four slots after E-E-E-B.
  implementation_sequence:
    performer: buffer
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: if idx >= 0 && idx <= len(s) && strings.HasPrefix(s[idx:], sources[j]) { valid[idx] = j }
        visible_proof: The original A-B-C-D rail remains untouched behind glass.
        handoff: 'Full sample: s="abcd", indices=[0,2], sources=["a","cd"], targets=["eee","ffff"]. Both sources match the original at their indexed starts.'
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: if j, ok := valid[i]; ok { out.WriteString(targets[j]); i += len(sources[j]) } else { out.WriteByte(s[i]); i++ }
        visible_proof: The new rail already holds E-E-E-B while the glass still protects A-B-C-D.
        handoff: At a valid start, write its target and jump over the original source length; otherwise copy one original byte.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: return out.String()
        visible_proof: The grouped FFFF bundle fills the last four slots after E-E-E-B.
        handoff: The verified output is "eeebffff". Later operation indices never shift because each was checked against original s.
  causal_inference:
    visual_paradox: Two replacements expand the result, yet the second keeps its original index.
    constraint_question: Why does the second operation still start at original C after A grows into EEE?
    invariant_rule: Validate all sources against the unchanged original, then scan original positions to build a separate output.
    code_mapping: if j, ok := valid[i]; ok { out.WriteString(targets[j]); i += len(sources[j]) } else { out.WriteByte(s[i]); i++ }
    counterfactual:
      scenario: What if Buffer changed the original A into EEE before checking the CD operation?
      consequence: Later indices would shift and could test the wrong source slice.
  anchor:
    technique: Validate original then rebuild
    performer: buffer
    action: Buffer places one FFFF bundle into the final empty output slots.
    apparatus: the tile weaver’s gallery with a sealed original rail and separate output rail
    expression: Two replacements expand the result, yet the second keeps its original index.
  witness: null
  data:
    representation: the tile weaver’s gallery with a sealed original rail and separate output rail
    input_sample: s="abcd", indices=[0,2], sources=["a","cd"], targets=["eee","ffff"]
    solution_target: '"eeebffff"'
  visible_motion: Buffer lowers the grouped FFFF replacement into the new output rail while the original ABCD stays sealed.
  sensory_tells:
    - The grouped FFFF tile makes one wooden clack in the final slots.
    - A faint glass vibration leaves the original row untouched.
  event_effects: []
  subordinate_texture_details:
    - Polished glass edge
    - Brass hinges
    - Cedar grain
    - Woven blue rug
    - Dust beam
    - Tiny linen seam
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
