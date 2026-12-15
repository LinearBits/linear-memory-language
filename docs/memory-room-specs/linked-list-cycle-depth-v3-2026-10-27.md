# Linked List Cycle — a physical invariant

Linked List Cycle uses canonical Link Lincoln as the scene owner: a boy with goggles raised on his dark hair, a green mechanic jacket, and short chains at his belt. The chain looks finite when counted by fobs, but following its links never reaches an end; the faster marker must lap the slower one.

```yaml
room:
  problem: "linked-list-cycle"
  id: "linked-list-cycle-depth-v3-2026-10-27"
  source_room_id: "linked-list-cycle"
  grammar: "v3.1"
  asset_version: v5
  reviewed_preview_asset: "/assets/memory-scene-previews/linked-list-cycle-link-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "Move slow one link and fast two links; if they meet at the same node, a cycle exists; if fast reaches nil, no cycle exists."
  setting: "family-chain-workshop-linked-list-cycle"
  setting_line: "a cedar workshop necklace of four physical fobs 3→2→0→-4, where the last brass link curves back to the same 2 fob, plus two distinct pace markers"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "cedar fob wood grain"
    - "brass link scratches"
    - "green felt runner fringe"
    - "orange thread runner fuzz"
    - "workbench pencil arrows"
  learner_inference:
    problem_name_question: "How can Link tell whether a chain loops without storing every visited fob?"
    domain_question: "How can Link tell whether a chain loops without storing every visited fob?"
    physical_evidence: "a cedar workshop necklace of four physical fobs 3→2→0→-4, where the last brass link curves back to the same 2 fob, plus two distinct pace markers"
    reveal: "Linked List Cycle — Floyd slow and fast cycle detection"
  depth_layout:
    foreground: "The brass necklace visibly returns from -4 to the same 2 fob."
    midground: "Slow and fast markers take one and two links; after three beats both stand on -4."
    background: "The two markers meet on one physical fob; a separate straight chain 1→2→3→4→nil would return false."
  implementation_sequence:
    performer: "link"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "slow,fast:=head,head"
        visible_proof: "Link places both markers on fob 3."
        handoff: "The sample links 3→2→0→-4→2."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for fast!=nil && fast.Next!=nil { slow=slow.Next; fast=fast.Next.Next; if slow==fast { return true } }"
        visible_proof: "Link moves green one link and orange two."
        handoff: "Beat 1 slow 2/fast 0; beat 2 slow 0/fast 2; beat 3 both -4."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return false"
        visible_proof: "Link points to the two markers meeting at -4."
        handoff: "The looped chain returns true; 1→2→3→4→nil returns false."
  causal_inference:
    visual_paradox: "the chain looks finite when counted by fobs but walking its links never reaches an end; the faster marker must lap the slower one"
    constraint_question: "How can Link tell whether a chain loops without storing every visited fob?"
    invariant_rule: "Move slow one link and fast two links; if they meet at the same node, a cycle exists; if fast reaches nil, no cycle exists."
    code_mapping: "slow=slow.Next; fast=fast.Next.Next; if slow==fast { return true }"
    counterfactual:
      scenario: "What if Link compared fob values rather than node identity?"
      consequence: "Two different nodes with the same printed value could falsely appear to be a meeting."
  anchor:
    technique: "Floyd slow and fast cycle detection"
    performer: "link"
    action: "Link moves one green marker one step and an orange marker two steps on each beat."
    apparatus: "a cedar workshop necklace of four physical fobs 3→2→0→-4, where the last brass link curves back to the same 2 fob, plus two distinct pace markers"
    expression: "the chain looks finite when counted by fobs but walking its links never reaches an end; the faster marker must lap the slower one"
  witness: null
  data:
    representation: "a cedar workshop necklace of four physical fobs 3→2→0→-4, where the last brass link curves back to the same 2 fob, plus two distinct pace markers"
    input_sample: "3→2→0→-4→2 (loopAt=1)"
    solution_target: "true"
  visible_motion: "Only the middle Link echo performs the active step: Link moves one green marker one step and an orange marker two steps on each beat. The earlier and final echoes remain frozen."
  sensory_tells:
    - "The two pace markers click along separate link lengths."
    - "Their final shared fob rings when both arrive."
  event_effects:
    - event: "Distinguish meeting from nil"
      evidence: "Link points to the two markers meeting at -4."
      effect: "Move slow one link and fast two links; if they meet at the same node, a cycle exists; if fast reaches nil, no cycle exists."
  trap: "A small boarded door on the right flank holds recognizable horned Destiny beside a recess of repeating brass links: ignoring slow==fast would keep the two markers walking the loop after their shared -4 fob proves the required true return."
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
