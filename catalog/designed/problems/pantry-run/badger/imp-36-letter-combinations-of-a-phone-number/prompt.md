# Letter Combinations of a Phone Number — memory room

> Medium · Backtracking / Reference problems · pattern: Phone keypad letter combinations · O(s · 4^s)
> Folder: `problems/pantry-run/badger/imp-36-letter-combinations-of-a-phone-number/` · legacy plate: `memory-scenes/problems/backtracking/phone-combinations.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string digits made of the characters '2'–'9', return every letter string it could spell on a phone keypad (2 → abc, 3 → def, 4 → ghi, 5 → jkl, 6 → mno, 7 → pqrs, 8 → tuv, 9 → wxyz), in any order; if digits is empty, return an empty list.
- **Idea:** Map each digit to letters; branch for every letter at every digit.
- **Recipe:** Phone keypad letter combinations; Map each digit to letters; branch for every letter at every digit
- **Tags:** backtracking, string · **Shared code:** guard-empty

## The turn (five words)
**one letter per digit, branch**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-36-letter-combinations-of-a-phone-number",
  "setting": "pantry-run",
  "kit": "badger",
  "settingLine": "Locker wall: numbered lockers holding letter tiles, one locker per keypad digit, a branching tunnel under the floor.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Tunneling the fork under locker 3, pickaxe mid-swing into the next fork, the tunnel ahead open, unheld two-tile baskets at finished ends.",
    "face": "determination: brows down and in, lids narrowed, lower lip over set jaw, head low, shoulders forward, weight on the front paw"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "kneeling at a finished tunnel end, laying that basket's two tiles flat in order on the tray, tile footprints behind him",
      "face": "unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying one tile straight"
    }
  ],
  "cast": [
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "mid-depth beside the locker wall, stance widened, chest turned to the letters hanging in the air over the tunnel mouths",
    "face": "protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the hovering letters",
    "human_note": null
  },
  "null_marker": null,
  "data": "Digits 23: key 2 has a,b,c and key 3 has d,e,f. Nine outputs: ad,ae,af,bd,be,bf,cd,ce,cf.",
  "modifiers": [],
  "props": [
    {
      "id": "output-bench",
      "where": "a flat tray at the light end of the locker run holding the finished two-tile words in arrival order"
    }
  ],
  "turn": "one letter per digit, branch",
  "oddity": "The letters rise out of locker 2 and hang over every fork Badger opens, one letter settling into each tunnel mouth as it is cut.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "late golden light down the locker faces, motes drifting over the tunnel mouths, warm air, chins lifted",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(s * 4^s)"
  },
  "trap": "Nesting one loop per digit — the digit count is only known at run time, so the recursion has to be the loop nest.",
  "probe": {
    "room": "the locker wall whose numbered lockers each hold their keypad letters",
    "who": "a miner badger tunneling a branching tunnel under the lockers, a tortoise laying a finished word out on the tray, a big bearded man watching",
    "impossible": "letters rising out of a locker to hang over the forks, one dropping into each tunnel mouth as it is cut",
    "means": "look up the current digit's letters, branch once per letter, recurse on the next digit, and record the path when the digits run out"
  },
  "notes": "Rules fired: Badger (DFS over the decision tree — one fork per letter, no failing branch) and Buffer (string owner, support). Setting is the pantry run because the keypad table is an array indexed by digit; the lockers carry painted numerals because the digit IS the index (§5 array row). Empty input returns before the walk and rides in the probe, not in the room. Oddity is Badger-caused but hangs over the forks rather than touching him, so he keeps the owner face and Bruno is the beacon-free witness, cast for variety and frame. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_400 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Locker wall: numbered lockers holding letter tiles, one locker per keypad digit, a branching tunnel under the floor.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Tunneling the fork under locker 3, pickaxe mid-swing into the next fork, the tunnel ahead open, unheld two-tile baskets at finished ends.; determination: brows down and in, lids narrowed, lower lip over set jaw, head low, shoulders forward, weight on the front paw

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — kneeling at a finished tunnel end, laying that basket's two tiles flat in order on the tray, tile footprints behind him; unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying one tile straight

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — mid-depth beside the locker wall, stance widened, chest turned to the letters hanging in the air over the tunnel mouths; protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the hovering letters

[MODIFIERS] output-bench: a flat tray at the light end of the locker run holding the finished two-tile words in arrival order

[DATA] Digits 23: key 2 has a,b,c and key 3 has d,e,f. Nine outputs: ad,ae,af,bd,be,bf,cd,ce,cf.

[ODDITY] The letters rise out of locker 2 and hang over every fork Badger opens, one letter settling into each tunnel mouth as it is cut.

[TONE] warm triumph, medium: late golden light down the locker faces, motes drifting over the tunnel mouths, warm air, chins lifted. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Nesting one loop per digit — the digit count is only known at run time, so the recursion has to be the loop nest.)
```

## Recall probe (§15)
1. **Which room?** the locker wall whose numbered lockers each hold their keypad letters
2. **Who is in it, doing what?** a miner badger tunneling a branching tunnel under the lockers, a tortoise laying a finished word out on the tray, a big bearded man watching
3. **What is impossible?** letters rising out of a locker to hang over the forks, one dropping into each tunnel mouth as it is cut
4. **What does it mean?** look up the current digit's letters, branch once per letter, recurse on the next digit, and record the path when the digits run out

## Encoder notes
Rules fired: Badger (DFS over the decision tree — one fork per letter, no failing branch) and Buffer (string owner, support). Setting is the pantry run because the keypad table is an array indexed by digit; the lockers carry painted numerals because the digit IS the index (§5 array row). Empty input returns before the walk and rides in the probe, not in the room. Oddity is Badger-caused but hangs over the forks rather than touching him, so he keeps the owner face and Bruno is the beacon-free witness, cast for variety and frame. Element count 6.
