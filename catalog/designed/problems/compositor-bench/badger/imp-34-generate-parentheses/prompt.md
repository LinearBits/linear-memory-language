# Generate Parentheses — memory room

> Medium · Backtracking / Reference problems · pattern: Backtracking valid parentheses · O(n · C_n)
> Folder: `problems/compositor-bench/badger/imp-34-generate-parentheses/` · legacy plate: `memory-scenes/problems/backtracking/generate-parentheses.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n, return every string of n '(' and n ')' characters that is a well-formed (balanced) parentheses sequence, in any order.
- **Idea:** Add '(' while open<n; add ')' while close<open.
- **Recipe:** Backtracking valid parentheses; Add '(' while open<n; add ')' while close<open
- **Tags:** backtracking, string · **Shared code:** —

## The turn (five words)
**close only what is open**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-34-generate-parentheses",
  "setting": "compositor-bench",
  "kit": "badger",
  "settingLine": "Compositor's cellar bench: a low tile rail of blank slots, forked tunnel mouths in the wall behind it.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Choosing an opening or legal closing parenthesis across six slots for three pairs; five finished result doors stand beyond the pruned illegal choices.",
    "face": "startle: brows shot up, mouth open, recoil half-step, weight back, pickaxe paw frozen mid-swing, free paw thrown up, ears back"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the rail, laying a bracket tile into the next blank slot, tile footprints behind him, the finished pair of rows in the tray beyond",
      "face": "unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying one tile straight"
    },
    {
      "owner": null,
      "beacon": "barrier",
      "performer": "h",
      "doing": "lowering a striped sawhorse across the closing-bracket fork where no opening is left unmatched, the sibling fork open beside it, no prints beyond the bar",
      "face": "firm refusal: brows level, mouth closed and firm, chin down, one hand lowering the bar, body already turning away"
    }
  ],
  "cast": [
    "h"
  ],
  "witness": null,
  "null_marker": null,
  "data": "n = 3 pairs. Exactly five valid strings: ((())), (()()), (())(), ()(()), ()()(). The visual cue counts five results without printing candidate strings.",
  "modifiers": [],
  "props": [],
  "turn": "close only what is open",
  "oddity": "A closing tile vanishes before it can be chosen whenever it would outnumber the openings already placed.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "warm even wash across the cellar bench, no single pool, unhurried working light, quiet dry air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n * C_n)"
  },
  "trap": "Generating all two-to-the-2n bracket strings and validating each with a stack — the two counters make an invalid string impossible to build.",
  "probe": {
    "room": "the low cellar bench with a rail of blank slots and forked tunnel mouths behind it",
    "who": "a miner badger recoiling mid-swing at a fork, a tortoise setting a bracket tile, a tall man lowering a striped bar across the other fork",
    "impossible": "closing tiles dissolving in the badger's paw whenever the closes behind him outnumber the opens",
    "means": "add an opening bracket while fewer than n are used, add a closing bracket only while closes trail opens, and keep the path when it reaches 2n tiles"
  },
  "notes": "Rules fired: Badger (DFS drives the two-way choice loop), barrier (the close<open guard cuts the illegal fork before descending) and Buffer (string owner). Loop-beats-prep fired: the guard is pruning, so Badger anchors and the barrier supports. The guard is a count rule, not a positional one, so no Mr. Null and no sad return — an illegal branch is never entered. Direct contact: the oddity is in Badger's paw and he is not a state beacon, so his owner reaction replaces his working face; H keeps the barrier's state face and cannot witness, which keeps the room at three characters. Cellar architecture and warm even light hold it apart from the other bench rooms in this batch. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support beacon: [`barrier`](../../../../assets/beacons/barrier/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_419 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Compositor's cellar bench: a low tile rail of blank slots, forked tunnel mouths in the wall behind it.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Choosing an opening or legal closing parenthesis across six slots for three pairs; five finished result doors stand beyond the pruned illegal choices.; startle: brows shot up, mouth open, recoil half-step, weight back, pickaxe paw frozen mid-swing, free paw thrown up, ears back

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the rail, laying a bracket tile into the next blank slot, tile footprints behind him, the finished pair of rows in the tray beyond; unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying one tile straight

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:barrier performed by H] a striped bar or sawhorse across one branch mouth at floor level at a fork, an open sibling branch beside it, dark unmarked ground beyond — lowering a striped sawhorse across the closing-bracket fork where no opening is left unmatched, the sibling fork open beside it, no prints beyond the bar; firm refusal: brows level, mouth closed and firm, chin down, one hand lowering the bar, body already turning away

[DATA] n = 3 pairs. Exactly five valid strings: ((())), (()()), (())(), ()(()), ()()(). The visual cue counts five results without printing candidate strings.

[ODDITY] A closing tile vanishes before it can be chosen whenever it would outnumber the openings already placed.

[TONE] steady craft, subtle: warm even wash across the cellar bench, no single pool, unhurried working light, quiet dry air.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Generating all two-to-the-2n bracket strings and validating each with a stack — the two counters make an invalid string impossible to build.)
```

## Recall probe (§15)
1. **Which room?** the low cellar bench with a rail of blank slots and forked tunnel mouths behind it
2. **Who is in it, doing what?** a miner badger recoiling mid-swing at a fork, a tortoise setting a bracket tile, a tall man lowering a striped bar across the other fork
3. **What is impossible?** closing tiles dissolving in the badger's paw whenever the closes behind him outnumber the opens
4. **What does it mean?** add an opening bracket while fewer than n are used, add a closing bracket only while closes trail opens, and keep the path when it reaches 2n tiles

## Encoder notes
Rules fired: Badger (DFS drives the two-way choice loop), barrier (the close<open guard cuts the illegal fork before descending) and Buffer (string owner). Loop-beats-prep fired: the guard is pruning, so Badger anchors and the barrier supports. The guard is a count rule, not a positional one, so no Mr. Null and no sad return — an illegal branch is never entered. Direct contact: the oddity is in Badger's paw and he is not a state beacon, so his owner reaction replaces his working face; H keeps the barrier's state face and cannot witness, which keeps the room at three characters. Cellar architecture and warm even light hold it apart from the other bench rooms in this batch. Element count 6.
