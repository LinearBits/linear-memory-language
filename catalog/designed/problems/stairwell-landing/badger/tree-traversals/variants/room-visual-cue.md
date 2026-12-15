# Tree traversals — v2.5 visual-cue review variant

Output: `room-visual-cue.png` (16:9). Preserve `room.png` and `room-extended.png`.

References: `../room.png`, `../../../../../memory-language/characters/badger/sheet.png`, `../../../../../memory-language/characters/gigabyte/sheet.png`, `../../../../../memory-language/characters/ness/sheet.png`.

## Room spec

- **Reference:** `tree-traversals`; preorder, inorder, postorder DFS or level-order BFS over a binary tree. Every node is visited once: time `O(n)`, where `n` is the number of nodes; output and traversal storage `O(n)`.
- **Preserved identity:** split stairwell; Badger dives one branch before another, Gigabyte reaches a whole depth tier, and Ness measures tree depth on a middle landing. Preserve their canonical faces, clothing, proportions and colors.
- **Anchor and support:** Badger's pickaxe is entering the next lower flight, with a finished branch behind and an untouched sibling visible. Gigabyte's jump sends one raised floor ripple across both equal-depth child landings. Ness is the full-height depth-scale witness: boot on a first tread, palm on its rail, a full flight above and below her.
- **Data and base case:** one pebble group in each visible chest-height landing niche represents `node.val`; a short rounded rail end with bare floor beyond represents a missing child. No numeric visit-order labels or ticket-hall rope queue.
- **Impossible turn:** Gigabyte's one ripple lifts the pebbles at sibling landings simultaneously, while the niche lower on Badger's chosen branch stays still. Ness alone reacts to the lifting pebbles. This contrasts level order with deep-first order in one frozen instant.
- **Tone and channels:** hushed wonder, one cool primary light deep in the well; Badger's headlamp illuminates only his work and Gigabyte's belly casts no light. Neutral undyed rug with one complete border stripe (Easy). `O(n)` is broad green growth tracing one continuous walkable route behind the cast, not a framed complexity picture. No optional inference cue or trap door.
- **Density:** Badger 1, Gigabyte 1, Ness 1, landing pebbles as one DATA group 1, oddity 1, rug 1, environmental danger 1 = **7**. The stairwell and its niches are the primary room structure, not extra nested furniture.
- **Recall:** choose when to take the current niche value relative to the left and right child calls (before/between/after); for level order, drain a queue a tier at a time. The still shows the shared traversal distinction; the three DFS visit timings belong in the revealed explanation.

## Render prompt

```text
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and §3b, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable split stairwell with three visible landings, branching flights and a chest-height pebble niche at each landing.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Pickaxe mid-swing into one descending flight; its previous landing is finished, an untouched sibling flight remains open, and the next lower step is still unmarked. Brows down and in, narrowed lids, lower lip over a set jaw, head low, weight forward.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Just landed below the fork: one raised floor ripple reaches both sibling landings at the same depth, with the inner ring passed and the lower branch untouched. Wide grin, crescent eyes, belly forward, claws spread.

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — Full height on the middle landing, boot on its first tread and palm on its rail, with one flight above her head and one below her feet; eyes and shoulders snapped toward the two lifting niches, brows high, mouth open.

[MODIFIERS] One lower landing has a short rounded rail cap with plain lit floor beyond: the absent child and recursion base case.
[DATA] One small pebble group in each visible landing niche; the same tree values are reached by either walk.
[ODDITY] Gigabyte's single ripple lifts the sibling-niche pebbles into the air together, while the lower niche beside Badger stays still.
[TONE] Hushed wonder, medium: one cool primary light deep in the well, soft air. Deep-source exception. Only Ness reacts, mouth open; Badger's mouth stays set and Gigabyte keeps his grin. The helmet lamp lights only Badger's immediate work; Gigabyte's belly lights nothing.
[RUG] Neutral undyed rug underfoot with one complete, clear border stripe; no difficulty color.
[DANGER] Verified `O(n)` in the `n` tree nodes: broad green moss and foliage trace one continuous route along the back rail, with a few drifting leaves near the floor. Keep all flights and niches clear; no framed chart or climb.
```
