# Find the Duplicate Number — a physical array invariant

The learner sees the everyday action before naming the problem or domain. The only performer is a retained LinearBits character; the code cues follow the Go reference solution.

```yaml
room:
  problem: "prep-arrays-find-duplicate-number"
  id: "arrays-find-duplicate-number-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-find-duplicate-number"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-find-duplicate-number-depth-v4-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Cycle detection"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "One linear runway or linked track is traversed once: the family toy train track where index stations point to the next station and one destination begins a loop"
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "the family toy train track where index stations point to the next station and one destination begins a loop"
  temporal_mode: "kinetic-vector"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Which station receives two incoming toy routes?"
    domain_question: "What array-as-linked-graph domain makes one repeated value become a cycle entrance?"
    physical_evidence: "two runners meet inside a loop, then equal walking from the start and meeting place reveals the station with two incoming routes"
    reveal: "Find the Duplicate Number — Arrays · Cycle detection"
  depth_layout:
    foreground: "One starting station sends the two runners into the linked track."
    midground: "The differently paced runners touch on the circular inner track."
    background: "The straight approach and circular track converge at one repeated destination."
  implementation_sequence:
    performer: "link"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        label: "Treat every value as the next station"
        code_mapping: "slow,fast:=nums[0],nums[nums[0]]"
        visible_proof: "One starting station sends the two runners into the linked track."
        handoff: "Start slow at nums[0] and fast at nums[nums[0]] so both are inside the same functional graph."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        label: "Let the faster runner catch the slower one"
        code_mapping: "for slow!=fast { slow=nums[slow]; fast=nums[nums[fast]] }"
        visible_proof: "The differently paced runners touch on the circular inner track."
        handoff: "For [4,2,3,5,3,1], the runners first meet at station 1 inside the cycle; that is not yet the entrance."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        label: "Walk together to the repeated station"
        code_mapping: "slow=0; for slow!=fast { slow=nums[slow]; fast=nums[fast] }; return slow"
        visible_proof: "The straight approach and circular track converge at one repeated destination."
        handoff: "The entrance is station 3 in the reference trace, so return 3."
  causal_inference:
    visual_paradox: "two runners meet inside a loop, then equal walking from the start and meeting place reveals the station with two incoming routes"
    constraint_question: "Which station receives two incoming toy routes?"
    invariant_rule: "Each array value names the next index; Floyd runners meet in the cycle, then equal walking from zero and the meeting point reaches its entrance."
    code_mapping: "for slow!=fast { slow=nums[slow]; fast=nums[nums[fast]] }"
    counterfactual:
      scenario: "Link returns the first fast–slow meeting station without resetting one runner."
      consequence: "An interior meeting station need not be the duplicated entrance."
  anchor:
    technique: "Floyd slow-and-fast cycle entry on index-to-value links"
    performer: "link"
    action: "Link reaches for the reset lever after the fast runner catches the slow runner inside the loop."
    apparatus: "the family toy train track where index stations point to the next station and one destination begins a loop"
    expression: "Link watches two clockwork runners meet on a toy track that loops back to a station with two incoming rails."
  data:
    representation: "Numbered toy train stations connected by destination-pointing track arrows"
    input_sample: "nums=[4,2,3,5,3,1]"
    solution_target: "3"
  visible_motion: "Link reaches for the reset lever after the fast runner catches the slow runner inside the loop."
  sensory_tells:
    - "Clockwork wheels carry a small vibration blur."
    - "Wood shavings linger around the loop entrance."
  event_effects: []
  trap: null
```

Published after full-size and gallery-size review of the cast, physical action, sample trace, and hotspot placement on 2026-10-30.
