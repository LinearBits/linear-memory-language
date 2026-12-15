# Expression Add Operators — memory room

> Hard · Backtracking / Reference problems · pattern: Backtracking with prevVal for * precedence · O(n * 4^n)
> Folder: `problems/compositor-bench/badger/imp-31-expression-add-operators/` · legacy plate: `memory-scenes/problems/backtracking/expression-add-operators.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string num of digits and an integer target, return every expression made by putting '+', '-' or '*' (or nothing, which joins digits into one operand) between the digits that evaluates to target with the usual precedence; no operand may have a leading zero. Return them in any order.
- **Idea:** At each position try all splits of remaining digits as the next operand.
- **Recipe:** Backtracking with prevVal for * precedence; At each position try all splits of remaining digits as the next operand
- **Tags:** backtracking, string · **Shared code:** prefix-sum

## The turn (five words)
**multiply undoes the last add**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-31-expression-add-operators",
  "setting": "compositor-bench",
  "kit": "badger",
  "settingLine": "Compositor's bench: a trestle rail of digit tiles, an operator tray, a wall scale, branching tunnel beneath the boards.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Pickaxe mid-swing into the times fork under the trestles, the fork ahead open, one unheld basket of a finished expression behind him.",
    "face": "startle: brows shot up, mouth open, recoil half-step, weight back, pickaxe paw frozen mid-swing, free paw thrown up, ears back"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "on the bench above, laying an operator tile into the gap between two digit tiles, tile footprints behind him along the rail",
      "face": "unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying one tile straight"
    },
    {
      "owner": null,
      "beacon": "sad-return",
      "performer": "prof-quest",
      "doing": "trudging back empty-handed along his own out-and-back prints from the fork whose finished expression left the scale unbalanced, palms out",
      "face": "failure: brows in and up, lids heavy, mouth flat, head down, shoulders dropped, palms out, weight back on the heels"
    }
  ],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Digits 123 and target 6. The two valid expressions are 1+2+3=6 and 1*2*3=6.",
  "modifiers": [],
  "props": [
    {
      "id": "output-bench",
      "where": "a flat tray of set tiles at the bench's light end holding the two expressions that balanced the scale"
    }
  ],
  "turn": "multiply undoes the last add",
  "oddity": "The pebbles the last addition dropped fly back out of the scale pan into Badger's paw and return multiplied when he swings at the times fork.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "hard raking light from a swinging shop lamp, dust jolting off the trestles, shadows lurching across the rail",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n * 4^n)"
  },
  "trap": "Building each finished expression as text and evaluating it afterwards — carry the running value and the last operand so the times case can undo it.",
  "probe": {
    "room": "the compositor's bench with a digit rail, an operator tray and a wall scale",
    "who": "a miner badger recoiling mid-swing under the bench, a tortoise setting an operator tile, an explorer trudging back empty-handed",
    "impossible": "pebbles flying back out of the scale pan into the badger's paw and returning multiplied",
    "means": "at each index take every prefix as the next operand, recurse on plus, minus and times, and for times subtract the previous operand before adding its product; keep the path when the running value equals the target at the end"
  },
  "notes": "Rules fired: Badger (DFS drives the enumeration of splits and operators), sad-return (a completed path whose value misses the target is a failed branch) and Buffer (string owner). Action-beats-moment fired: the state beacon is a moment, so Badger anchors and the sad return is support. The leading-zero break is a value rule, not positional, so no Mr. Null (same call as Restore IP Addresses). Direct contact: the oddity is in Badger's paw and he is not a state beacon, so his owner reaction replaces his working face; Quest keeps the failure state face, Buffer his serenity, so no fourth character is needed. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support beacon: [`sad-return`](../../../../assets/beacons/sad-return/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(2ⁿ)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_429 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Compositor's bench: a trestle rail of digit tiles, an operator tray, a wall scale, branching tunnel beneath the boards.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Pickaxe mid-swing into the times fork under the trestles, the fork ahead open, one unheld basket of a finished expression behind him.; startle: brows shot up, mouth open, recoil half-step, weight back, pickaxe paw frozen mid-swing, free paw thrown up, ears back

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — on the bench above, laying an operator tile into the gap between two digit tiles, tile footprints behind him along the rail; unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying one tile straight

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:sad-return performed by PROF. QUEST] a single figure walking back along a straight out-and-back pair of footprints, both palms turned out and empty, head down — trudging back empty-handed along his own out-and-back prints from the fork whose finished expression left the scale unbalanced, palms out; failure: brows in and up, lids heavy, mouth flat, head down, shoulders dropped, palms out, weight back on the heels

[MODIFIERS] output-bench: a flat tray of set tiles at the bench's light end holding the two expressions that balanced the scale

[DATA] Digits 123 and target 6. The two valid expressions are 1+2+3=6 and 1*2*3=6.

[ODDITY] The pebbles the last addition dropped fly back out of the scale pan into Badger's paw and return multiplied when he swings at the times fork.

[TONE] comic chaos, theatrical: hard raking light from a swinging shop lamp, dust jolting off the trestles, shadows lurching across the rail.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of outdoor flights forking two-by-two three levels deep across a hillside (O(2ⁿ)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Building each finished expression as text and evaluating it afterwards — carry the running value and the last operand so the times case can undo it.)
```

## Recall probe (§15)
1. **Which room?** the compositor's bench with a digit rail, an operator tray and a wall scale
2. **Who is in it, doing what?** a miner badger recoiling mid-swing under the bench, a tortoise setting an operator tile, an explorer trudging back empty-handed
3. **What is impossible?** pebbles flying back out of the scale pan into the badger's paw and returning multiplied
4. **What does it mean?** at each index take every prefix as the next operand, recurse on plus, minus and times, and for times subtract the previous operand before adding its product; keep the path when the running value equals the target at the end

## Encoder notes
Rules fired: Badger (DFS drives the enumeration of splits and operators), sad-return (a completed path whose value misses the target is a failed branch) and Buffer (string owner). Action-beats-moment fired: the state beacon is a moment, so Badger anchors and the sad return is support. The leading-zero break is a value rule, not positional, so no Mr. Null (same call as Restore IP Addresses). Direct contact: the oddity is in Badger's paw and he is not a state beacon, so his owner reaction replaces his working face; Quest keeps the failure state face, Buffer his serenity, so no fourth character is needed. Element count 6.
