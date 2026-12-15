## 10. The Encoder — problem → room spec

**Encoder inputs** (provided, never inferred): the catalog slug, catalog difficulty, the
course's **designated reference solution**, its exact time bound and any expected/amortized
qualification and assumptions, and its small
example. Alternative solutions are out of scope — no owner or beacon may appear for a
technique the reference solution does not use; if a sibling problem should showcase the
alternative, that is a course-level choice recorded in its own spec.
An inference cue additionally requires the reference operation or trace that supports its
consequence. In particular, an age gap cannot supply a missing complexity or benchmark.

Twelve steps:

1. **List techniques** actually used by the reference solution (not the problem's tag),
   and the helper steps (§3.3 modifiers).
2. **Fire the owner & beacon rules** (§3.1–3.2): mark every MUST-appear owner and every
   beacon that fires, with its id (two-pointer selector, §3.2). Note Mr. Null if a
   positional constraint check rejects candidates.
3. **Pick the anchor** by §4 (design course → the open machine, §4.4; zero rules → the
   magnifying glass, §4.3). Displaced must-appears become support — never cut.
4. **Cast the humans** (§3.4): for each performed beacon choose a performer by variety
   (the hallway neighbors' `cast:` and the beacon → performer history — spread law),
   physical fit, and emotion; add a beacon-free `witness:` whenever the reaction needs one
   and density allows (mandatory under cap, §8a rule 3). Record `cast:`. Place Mr. Null
   only if an invalid choice is part of the idea (`null_marker:`).
5. **Choose the setting**: the invariant-carrying structure's room (§5) — unless a
   mandated analogy (§5a) claims the technique, which wins; nest delivery structures as
   furniture; apply the locus rule.
6. **Stage the data** (§6): one group, countable where possible — objects, or people when
   values are compared; stage the modifiers on it. Select at most one §3.7 inference cue
   if the reference operation justifies it; record the observation, one/two-step inference,
   participants and extra elements, then check its guard against every fired cue. A
   missing relationship stays absent rather than being invented from the problem's tag.
7. **Find the oddity** (§8): five-word turn → one impossible, anchor-entangled detail.
8. **Stage supported event effects** (§1.8): for each depicted event, record its trace
   evidence and visible resulting state when one exists. Use `event_effects: []` when
   none adds useful evidence. Never invent an opposite outcome or extra person. Mark a
   wrong or omitted-move effect as a counterfactual and keep it visibly separate from
   the correct reference path. Preserve the target, full input, index base, answer, and
   density ledger.
9. **Score it** (§8a): assign every visible face — working faces from the beacon/owner
   recipes, state faces for the algorithm events in frame, the one reaction face by the
   who-takes-it rule (or a named exemption) — and pick the one register the turn deserves.
10. **Lay the neutral rug** (§7) with the catalog difficulty's stripe count, and
   **score the whole room's danger** (§7a) from the reference solution's verified bound,
   recording its variables, scope and any expected/amortized qualification in the notes.
11. **Place it in the house** (§5b): claim the next `locus`, record `from` / `to`, and
    check the neighbor contract (architecture, register-or-intensity, starring human,
    reaction family, beacon `variant:`) and the §13 two-cue test (`distinct_from:`).
12. **Write the probe** (§15): the four recall questions this room must answer, plus the
    one-sentence `trap` if the problem has a canonical wrong turn (§8b).

Emit the spec:

```yaml
room:
  problem: two-sum # catalog slug
  grammar: v2.19
  reference: one-pass hash map # designated reference solution
  setting: entry-hall-key-cabinet # from §5
  anchor:
    beacon: magnifying-glass # structure-star room (§4.3) — or `owner: badger`
    performer: prof-quest # the cast human performing it — `none` for owner and furniture anchors; both names for `two-walkers`
    variant: key-cabinet-hooks # the beacon's host in this room (§5b variant rotation)
    action: holding a magnifying glass over stored tag 2 as arriving tag 7 swings toward its hook
    face: flustered scramble — knees bent, arms juggling, mouth open, eyes and goggles turned to the tapping tags # reaction (§8a) — the tap is direct contact interrupting his verb
  support: [] # [{ owner|beacon, performer, doing, face }]
  witness: null # optional — a beacon-free human carrying the reaction: { human, doing, face }
  cast: [prof-quest] # every human in frame — performers and witness alike — most prominent first
  modifiers: [] # §3.3 cues staged on the data
  inferences: [] # §3.7: [{ id, evidence, consequence, participants: [canonical-human-id] }], at most one
  props: [] # §5 implementation props in play, by id, and where each is drawn (e.g. bare-hook: the empty hook under the lens)
  null_marker: null # optional — { doorway: diagonal, from: <the candidate tile> }
  data:
    - group: target 9 above unsorted input tiles [11,2,15,7] with zero-based positions [0,1,2,3]; stored 2 at index 1 meets arriving 7 at index 3
  event_effects:
    - { event: arriving 7 finds stored 2, evidence: 2 hangs on its hook before 7 reaches the lens, effect: the matched tags reveal zero-based answer [1,3] }
  oddity: the arriving 7 tag swings itself toward stored 2 and taps the lens — the only moving thing in the room
  tone: { register: quiet-suspense, intensity: medium, shape: single-pool } # §8a
  rug: { material: neutral-wool, stripes: 1 }
  danger: { complexity: O(n), bound: expected, assumptions: ordinary-hash-table, signature: continuous-green-growth-route } # §7a room state; worst case is not linear
  locus: arrays/hashing/3 # frozen address in the house (§5b) — never renumbered
  route: { from: arrays/hashing/2, to: arrays/hashing/4 }
  distinct_from: # §13 two-cue test — the neighbours and the axes that differ
    - { locus: arrays/hashing/2, axes: [anchor, setting, human, oddity] }
    - { locus: arrays/hashing/4, axes: [anchor, human, reaction-family] }
  trap: Destiny peeks from the boarded side door; repeated two-tag trials recede into its passage, inviting brute-force pair testing # §8b, optional
  probe: # §15 — what recall must return
    room: the entry hall with the key cabinet
    who: a human with a magnifying glass on one hook (Quest, as cast)
    impossible: arriving 7 swings toward stored 2 and taps the lens on its own
    means: one pass, and the complement is already on its hook
  notes: hash-map lookup IS the cabinet; zero technique rules fire, so the magnifying glass investigates (Quest cast by personality). Direct-contact rule fired — solo cast, so the performer takes the reaction (§8a). Complexity O(n) is expected under expected-constant hash lookup, not an unconditional worst-case claim. Element count 6: Quest, DATA tags, oddity, rug, environmental danger, optional trap.
```

`performer:` is always present, so validators can check it: owner-anchored rooms use
`anchor: { owner: badger, performer: none, action: ..., face: ... }` (owners perform
themselves), furniture-beacon rooms `performer: none`, performed-beacon rooms
`anchor: { beacon: sliding-window, performer: tya, action: ..., face: ... }`, and the
two-body beacon `two-walkers` names both performers, slow walker first
(`performer: [ness, tya]`). Co-anchors
use the `pair:` shape, two entries sharing one action, each with a face:
`anchor: { pair: [{ owner: buffer, performer: none }, { owner: buffer, performer: none }], action: ..., faces: [..., ...] }`
(faces in pair order; a beacon entry carries its performer) — each wears their working or
state face, and if the oddity touches the shared action at most one of the pair may take
the reaction face, counting against the room's one-reaction budget. Support entries are
`{ owner|beacon, performer, doing, face }` — state-face carriers with their state recipe,
a support human who witnesses with their reaction recipe; a **beacon-free witness** goes in
`witness: { human, doing, face }` instead (§3.4 rule 6), never in `support:`. `modifiers:`
lists the §3.3 cues in play and where each is drawn; `props:` lists the §5 implementation
props by id the same way (a prop not in `props:` is decoration and fails §8). `cast:` lists every human in frame,
performers and witness alike, so hallway neighbors can check the starring rule. Every spec
declares the grammar version it encodes against (`grammar:`). `inferences` is an array
of zero or one §3.7 entries: `id` selects the canonical contract, `evidence` names only
visible facts, `consequence` states its one/two-step inference, and `participants` lists
canonical human ids. The special participant id `cache-carrier-dog` is permitted only
for `cache-carrier`. Notes identify the supporting reference operation or supplied trace
and the additive element count after reusing existing data and furniture. An
inference-only human remains in `cast`; the dog does not. Absence of this
field in a pre-v2.3 spec means no inference cue, not permission to guess one.
Every new or revised v2.19 spec records
`event_effects: [{ event, evidence, effect, counterfactual? }]`, or an empty array when
no depicted event has a useful supported side effect. Each entry names one pictured
event, its reference or trace evidence, and only its actual visible after-state.
`counterfactual: true` is reserved for an explicitly staged wrong or omitted move and
its separate route; it must not read as the reference algorithm's output. The old
v2.18 `consequence_pair` field is historical and must not be used to force a pair in a
new room. Effects add no owner, beacon, oddity, or exempt density slot.
The spec is the reviewable
artifact; prompts (§12) are generated _from_ specs, never freehand.

---
