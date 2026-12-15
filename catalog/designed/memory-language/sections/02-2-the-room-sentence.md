## 2. The Room Sentence

Every room is one sentence in a fixed grammar:

```
ROOM := SETTING(structure) + ANCHOR(owner | beacon) ! ACTION
        [+ SUPPORT ×0–2] [+ MODIFIER ×0–2] [+ INFERENCE ×0–1] + DATA(props)
        [+ EFFECTS(verified side effects of depicted events)] + TINT(difficulty)
        + ODDITY(the turn) + TONE(register) + DANGER(verified runtime bound)
        [+ NULL(the invalid choice)] [+ TRAP(the wrong turn)]
```

| Slot         | Encodes                                                                                                                                      | Budget                                                        |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| **SETTING**  | The invariant-carrying data structure, as built-in furniture (§5)                                                                            | 1 room type                                                   |
| **ANCHOR**   | The core solving technique — its **owner** (§3.1) or its **beacon** (§3.2), frozen mid-move; a performed beacon is performed by a cast human | 1 (or a co-anchor pair, §4)                                   |
| **ACTION**   | The algorithm's key move — the one verb of the room (§3, freeze rule §9)                                                                     | exactly 1 verb                                                |
| **SUPPORT**  | Secondary techniques in the same solution — their owners or beacons, smaller, feeding the anchor                                             | 0–2 characters                                                |
| **MODIFIER** | Helper steps (sorting, counting, visited, partition, reversal, running total, duplicates) as natural cues (§3.3)                             | 0–2, riding on the data or setting; never a second vocabulary |
| **INFERENCE** | A §3.7 relationship and its single supported consequence | 0–1; explicit evidence and density cost, subordinate to the anchor |
| **DATA**     | The problem's input/target, staged as physical objects or canonical people-as-data (§6)                                                     | 1 staged group (2 only if the values are the insight)         |
| **EFFECTS** | The actual resulting state of each depicted event that has a supported side effect (§1.8) | 0–1 per relevant event; reuse existing props, count additions under §1.6 |
| **TINT**     | Difficulty — **the rug's border stripes** (§7)                                                                                                | exactly 1 striped rug                                         |
| **ODDITY**   | The solution's turning point, entangled with the anchor (§8)                                                                                 | exactly 1                                                     |
| **TONE**     | The scene's emotional register — key light, air, body language (§8a)                                                                         | exactly 1 of 5, at a stated intensity                         |
| **DANGER**   | Verified time-complexity bound — the room's environmental hazard (§7a)                                                                            | exactly 1 graded room state                                   |
| **NULL**     | The invalid placement — Mr. Null through a doorway (§3.1)                                                                                    | 0–1, a marker, never focal                                    |
| **TRAP**     | The canonical wrong approach — the boarded door (§8b)                                                                                        | 0–1, rare                                                     |

**CAST note.** _Who_ performs a beacon — which of the nine free humans stands in the
window frame, wears the big head, carries the lamp — is a **casting choice** (§3.4: cast
for emotion, physical fit, and variety), recorded in the spec's `cast:` and `performer:`
fields and never itself a cue. Owners (Badger, Gigabyte, Buffer, Mr. Null) perform
themselves (`performer: none`). A human cast purely to carry the reaction is the
beacon-free **witness** (§3.4 rule 6), recorded in `witness:` — a character, counted as
one.

The intended first read is **door → anchor → data → oddity**: _what technique → on what
structure → with what twist._ (The rug is deliberately not on this path — it's a
later discovery, §7.)

Some techniques additionally carry a **mandated analogy** (§5a) that fixes their setting
and the words used about them; beacons are binding in the same way — a big head means
memoization in every room, every caption, every narration. Every room also has an address
on a walk (§5b) and a recall probe (§15) — the sentence makes a room; those two make it a
memory.

**Multi-phase solutions** (sort _then_ search; build _then_ pop) stage as **depth
stations**: the earlier phase near the door, the final phase deepest in the room, at the
light source, with a hand-off prop physically connecting them (the sorted boxes feeding
the family table). Depth, not left/right — rooms must survive mirroring (§9), except the
Sorting collection's binding height-lineup direction: shortest at screen-right, rising
toward screen-left.

---
