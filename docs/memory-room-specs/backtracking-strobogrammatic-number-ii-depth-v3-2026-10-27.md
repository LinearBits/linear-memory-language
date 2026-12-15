# Strobogrammatic Number II — a physical invariant

Strobogrammatic Number II uses Badger as the scene owner. A 69 plaque survives a half-turn while an outer 00 plaque is rejected.

```yaml
room:
  problem: "imp-33-strobogrammatic-number-ii"
  id: "backtracking-strobogrammatic-number-ii-depth-v3-2026-10-27"
  source_room_id: "imp-33-strobogrammatic-number-ii"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/backtracking-strobogrammatic-number-ii-buffer-v6-2026-10-29.png"
  publication_state: "test"
  plate_review: "full-and-card-reviewed"
  difficulty: "Medium"
  complexity:
    time: "O(5^(n/2)·n)"
    space: "O(n) auxiliary, excluding output"
    friction_model: "Fill both ends with 00,11,88,69,96 mirror pairs; reject outer 00 for n>1, and allow 0,1,8 at an odd center."
  setting: "catacomb-maze-rotating-mirror-crypt"
  setting_line: "an obsidian-mirror side alcove inside the catacomb tunnels with paired digit tiles, a 180-degree brass turntable, and four two-digit mirror-safe plaques"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "fingerprints in the obsidian mirror"
    - "brass turntable gear teeth"
    - "chalk dust suspended at the turntable rim"
    - "cracked white glaze on digit plaques"
    - "rough slate chips around the alcove arch"
  learner_inference:
    problem_name_question: "What task collects every length-two digit plaque that reads the same after a half-turn?"
    domain_question: "Which two-ended recursive construction and outer-position guard explain the four accepted plaques?"
    physical_evidence: "The 69 pair sits on a rotating table, four legal plaques occupy the far wheel, and Destiny holds only the excluded 00."
    reveal: "Strobogrammatic Number II — DFS and Backtracking"
  depth_layout:
    foreground: "The first Badger sees a blank two-slot place and the rejected 00 in Destiny's boarded flank recess; Buffer holds a 6 tile."
    midground: "The active Badger turns a 69 pair on the brass table after filling both outer positions."
    background: "The mirror wheel holds exactly 11, 69, 88, and 96."
  implementation_sequence:
    performer: "badger"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "res := make([]string, 0); if n == 0 { return res }; path := make([]byte, n); btStrobo(path, 0, n-1, &res)"
        visible_proof: "The first Badger faces a two-slot work place while the 00 pair remains separated in the flank recess."
        handoff: "For n=2, a single outer pair fills the whole number."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "pairs := [][2]byte{{'0','0'},{'1','1'},{'8','8'},{'6','9'},{'9','6'}}; for _, pair := range pairs { if low == 0 && pair[0] == '0' { continue }; path[low] = pair[0]; path[high] = pair[1]; btStrobo(path, low+1, high-1, res) }"
        visible_proof: "Badger sets a 69 pair at opposite ends and rotates the plaque halfway."
        handoff: "For n=2, 11, 88, 69, and 96 pass the outer gate."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if low > high { *res = append(*res, string(path)); return }; if low == high { for _, c := range []byte{'0','1','8'} { path[low] = c; *res = append(*res, string(path)) }; return }"
        visible_proof: "Four two-digit plaques 11, 69, 88, 96 survive on the far wheel."
        handoff: "Return 11, 88, 69, and 96 for n=2; n=1 alone may include 0."
  causal_inference:
    visual_paradox: "a 69 tile plaque turns upside down into itself while a 00 plaque is rejected from the outer rim"
    constraint_question: "Which digit pairs survive a half-turn, and why is leading zero excluded only at the outside?"
    invariant_rule: "Fill both ends with 00,11,88,69,96 mirror pairs; reject outer 00 for n>1, and allow 0,1,8 at an odd center."
    code_mapping: "if low == 0 && pair[0] == '0' { continue }; path[low] = pair[0]; path[high] = pair[1]; btStrobo(path, low+1, high-1, res)"
    counterfactual:
      scenario: "What if Badger placed 00 on the outer rim of a two-digit plaque?"
      consequence: "It would form 00, a leading-zero string that is not a valid length-two number."
  anchor:
    technique: "two-ended DFS with rotation-safe digit pairs"
    performer: "badger"
    action: "Badger rotates a paired-digit plaque exactly half a turn to test its mirror identity."
    apparatus: "an obsidian-mirror side alcove inside the catacomb tunnels with paired digit tiles, a 180-degree brass turntable, and four two-digit mirror-safe plaques"
    expression: "a 69 tile plaque turns upside down into itself while a 00 plaque is rejected from the outer rim"
  support:
    - owner: buffer
      performer: buffer
      doing: "Holding a 6 tile beside the rotation-safe pair tray."
      face: "Eyes on the half-turn test."
  witness: null
  data:
    representation: "Each tile pair fills mirrored outer positions; the 180-degree turntable tests whether the complete number reads the same after rotation."
    input_sample: "n=2"
    solution_target: "[\"11\",\"88\",\"69\",\"96\"] (any order)"
  visible_motion: "Only the middle Badger turns the 69 plaque on the brass table; the other echoes, Buffer, Destiny, and result wheel remain fixed."
  sensory_tells:
    - "The brass turntable carries a tight vibration trace at its rim."
    - "A small chalk dust puff hangs above its gear teeth."
  event_effects:
    - event: "Both outer slots are filled by a legal rotation pair."
      evidence: "For n=2, pairs 11, 88, 69, and 96 pass; the outer 00 pair hits low==0 and is skipped."
      effect: "Save the four legal length-two plaques and leave 00 outside the result."
  trap:
    wrong_approach: "Place 00 in the two outer positions despite the leading-zero guard."
    manifestation: "Destiny holds the rejected 00 plaque inside a boarded flank door while the four legal plaques remain on the mirror wheel."
```

The reviewed 1536×1024 plate remains a local test candidate. The four valid plaques, excluded 00, and two complete Medium rug stripes were checked at full and card size.
