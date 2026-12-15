# LRU Cache — a family-sized physical invariant

Canonical link acts alone in the family jam pantry with a direct key-tag rack, linked jars, front clasp, and tail bin. The learner first sees the concrete event, then infers the problem and its domain from physical evidence before revealing implementation steps.

```yaml
room:
  problem: "prep-design-lru-cache"
  id: "design-lru-cache-depth-v3-2026-10-27"
  source_room_id: "prep-design-lru-cache"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/design-lru-cache-depth-v6-2026-10-29.png"
  publication_state: "test"
  plate_review: "full-and-card-reviewed"
  difficulty: "Medium"
  complexity:
    time: "O(1) per get or put"
    space: "O(capacity)"
    friction_model: "The brass key tag locates a jar with zero shelf travel; a single clasp move refreshes recency."
  setting: "sunlit-linear-pantry-linked-cache-alcove"
  setting_line: "the family jam pantry with a direct key-tag rack, linked jars, front clasp, and tail bin"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "What pantry admits a new jar by ejecting only the longest untouched old one?"
    domain_question: "What storage domain uses direct tags and a changing use-order chain?"
    physical_evidence: "Matching key tags, a linked chain of jars, one touched jar moving to the front, and a tail jar beside the exit bin."
    reveal: "LRU Cache — Caching"
  depth_layout:
    foreground: "Matching brass tags point straight to their jars without walking the chain."
    midground: "Link shifts the strawberry jar-node to the head of the recency chain."
    background: "Only two jars occupy the capacity-two chain; the untouched blueberry tail waits by an empty exit bin while a pear jar queues outside."
  implementation_sequence:
    performer: "link"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "n,ok:=c.cache[key]; if !ok { return -1 }"
        visible_proof: "Matching brass tags point straight to their jars without walking the chain."
        handoff: "A get miss returns -1 and leaves both map and recency order unchanged."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "c.moveHead(n); return n.val"
        visible_proof: "Link shifts the strawberry jar-node to the head of the recency chain."
        handoff: "Unlink the existing node and reinsert it immediately behind the head sentinel."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if n,ok:=c.cache[key];ok { n.val=value; c.moveHead(n); return }; if len(c.cache)>=c.cap { lru:=c.tail.prev; c.remove(lru); delete(c.cache,lru.key) }; n:=&node{key:key,val:value}; c.cache[key]=n; c.addHead(n)"
        visible_proof: "The empty exit bin and queued pear jar make the blueberry tail the next eviction target; eviction has not happened in this frozen instant."
        handoff: "For capacity two, updating key one before inserting three preserves one and evicts two."
  causal_inference:
    visual_paradox: "one touch immediately relocates a jar to the front while a new arrival later ejects only the untouched tail jar"
    constraint_question: "Which jar may leave when a new one arrives to a full shelf?"
    invariant_rule: "The map and linked list contain the same keys; list order is most to least recently used, and tail.prev is always the eviction target."
    code_mapping: "c.moveHead(n); return n.val"
    counterfactual:
      scenario: "What if Link updated a jar’s value without moving its clasp to the front?"
      consequence: "A freshly updated key could remain at the tail and be evicted next, violating recency."
  anchor:
    technique: "hash map plus doubly linked recency list"
    performer: "link"
    action: "Link moves one used jar-node directly behind the front clasp."
    apparatus: "the family jam pantry with a direct key-tag rack, linked jars, front clasp, and tail bin"
    expression: "Link touches a jam jar and its clasp moves to the pantry chain’s front; the longest untouched jar waits at the tail beside the exit bin."
  witness: null
  data:
    representation: "Matching key tags, a linked chain of jars, one touched jar moving to the front, and a tail jar beside the exit bin."
    input_sample: "capacity=2; put(1,1), put(2,2), put(1,9), put(3,3), get(2), get(1)"
    solution_target: "get(2)=-1; get(1)=9"
  visible_motion: "Link moves one used jar-node directly behind the front clasp."
  sensory_tells:
    - "A faint metal vibration marks the jar clasp being rehung."
    - "Pantry dust is disturbed at the poised tail exit bin."
  event_effects:
    - event: "Link uses a jar already in the chain."
      evidence: "Its clasp is moving directly behind the head ring."
      effect: "That jar becomes most recent and the untouched tail remains the next eviction candidate."
  trap: "A missing key points to a bare hook; Destiny invites a recency move for a jar that does not exist, while get returns minus one without touching the chain."
```

The painting was reviewed at full and card size against the sample trace; its only performer is the established LinearBits character. Code cues are Go implementation steps; this candidate remains a local test preview.
