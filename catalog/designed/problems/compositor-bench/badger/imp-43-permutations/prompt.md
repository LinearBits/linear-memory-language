# Permutations (string) — memory room

> Medium · Backtracking / Reference problems · pattern: Swap-backtracking string permutations · O(s · s!)
> Folder: `problems/compositor-bench/badger/imp-43-permutations/` · legacy plate: `memory-scenes/problems/backtracking/string-permutations.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s of distinct lowercase letters, return all of its permutations, i.e. every string that uses each character of s exactly once (s! strings), in any order.
- **Idea:** Swap on byte slice; collect at low==high; swap back.
- **Recipe:** Swap-backtracking string permutations; Swap on byte slice; collect at low==high; swap back
- **Tags:** backtracking, string · **Shared code:** guard-empty, swap, backtrack-undo

## The turn (five words)
**every leaf is one ordering**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-43-permutations",
  "setting": "compositor-bench",
  "kit": "badger",
  "settingLine": "A compositor's bench: a long tile rail of letter tiles, the floor beneath opening into a branching tunnel.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Mid-tunnel under the bench in the still-open branch, pickaxe mid-swing; the finished forks behind him each hold an unheld basket of tiles.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the rail above the tunnel mouth, laying the next letter tile, tile footprints trailing behind him",
      "face": "Unbothered serenity — half-lidded eyes, tiny closed smile, deliberate hands, head level, shoulders unhurried."
    }
  ],
  "cast": [
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "one pace in on the side wall, a tray of blank tiles under one arm",
    "face": "Sheepish oops — shoulders to ears, half-smile, head and eyes turned down at the tray filling itself, weight back."
  },
  "null_marker": null,
  "data": "Input string abc. Six outputs: abc, acb, bac, bca, cab, cba.",
  "modifiers": [],
  "props": [
    {
      "id": "output-bench",
      "where": "the flat tray of set tiles at the bench's light end, each finished ordering laid in arrival order"
    }
  ],
  "turn": "every leaf is one ordering",
  "oddity": "Buffer's output tray fills itself — a new row of tiles appears the instant Badger's pickaxe strikes each tunnel end below.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "medium",
    "light": "Cool dim shop; the tunnel mouth's glow the single primary source, lifting the rail's underside, still air.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(s * s!)"
  },
  "trap": "Rebuild a fresh string on every call and dedupe a set at the end instead of swapping in place and undoing.",
  "probe": {
    "room": "the compositor's bench with a tunnel forking beneath it",
    "who": "a miner badger tunneling a branching tunnel, a tortoise laying letter tiles on the rail above",
    "impossible": "the output tray setting a new row of tiles by itself at every pickaxe strike below",
    "means": "swap each character into the low position, recurse, collect when low meets high, swap back"
  },
  "notes": "Same swap-backtracking as the array version, but the data is a string, so Buffer MUST appear — he is support and Badger anchors, since DFS over the decision tree drives the enumeration (§4.2, no failing branch: branching tunnel, baskets at finished ends). Distinct from the array permutations room by setting (bench and rail, not a cubby wall), by the owner pair, by register and by an oddity aimed at collection-at-the-leaf rather than at the swap-back. Badger keeps his fixed determination; Buffer may never witness (§3.5), so a cast witness takes the reaction — Dex, cast for variety and a silhouette that reads at thumbnail, his sheepish recipe context-supported by the tray in frame. Three characters."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_398 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A compositor's bench: a long tile rail of letter tiles, the floor beneath opening into a branching tunnel.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Mid-tunnel under the bench in the still-open branch, pickaxe mid-swing; the finished forks behind him each hold an unheld basket of tiles.; Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the rail above the tunnel mouth, laying the next letter tile, tile footprints trailing behind him; Unbothered serenity — half-lidded eyes, tiny closed smile, deliberate hands, head level, shoulders unhurried.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — one pace in on the side wall, a tray of blank tiles under one arm; Sheepish oops — shoulders to ears, half-smile, head and eyes turned down at the tray filling itself, weight back.

[MODIFIERS] output-bench: the flat tray of set tiles at the bench's light end, each finished ordering laid in arrival order

[DATA] Input string abc. Six outputs: abc, acb, bac, bca, cab, cba.

[ODDITY] Buffer's output tray fills itself — a new row of tiles appears the instant Badger's pickaxe strikes each tunnel end below.

[TONE] hushed wonder, medium: Cool dim shop; the tunnel mouth's glow the single primary source, lifting the rail's underside, still air. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only DEX reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Rebuild a fresh string on every call and dedupe a set at the end instead of swapping in place and undoing.)
```

## Recall probe (§15)
1. **Which room?** the compositor's bench with a tunnel forking beneath it
2. **Who is in it, doing what?** a miner badger tunneling a branching tunnel, a tortoise laying letter tiles on the rail above
3. **What is impossible?** the output tray setting a new row of tiles by itself at every pickaxe strike below
4. **What does it mean?** swap each character into the low position, recurse, collect when low meets high, swap back

## Encoder notes
Same swap-backtracking as the array version, but the data is a string, so Buffer MUST appear — he is support and Badger anchors, since DFS over the decision tree drives the enumeration (§4.2, no failing branch: branching tunnel, baskets at finished ends). Distinct from the array permutations room by setting (bench and rail, not a cubby wall), by the owner pair, by register and by an oddity aimed at collection-at-the-leaf rather than at the swap-back. Badger keeps his fixed determination; Buffer may never witness (§3.5), so a cast witness takes the reaction — Dex, cast for variety and a silhouette that reads at thumbnail, his sheepish recipe context-supported by the tray in frame. Three characters.
