# Longest Valid Parentheses — memory room

> Hard · Dynamic Programming / Reference problems · pattern: Stack · O(n)
> Folder: `problems/plate-tower/buffer/imp-69-longest-valid-parentheses/` · legacy plate: `memory-scenes/problems/dynamic-programming/longest-valid-parentheses.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s made only of '(' and ')', return the length of its longest contiguous substring that is a well-formed parentheses string, or 0 if there is none.
- **Idea:** Stack of indices; pop on ')', update max span from new top.
- **Recipe:** Stack; Stack of indices; pop on ')', update max span from new top
- **Tags:** dynamic-programming, stack · **Shared code:** dequeue, enqueue, running-best

## The turn (five words)
**Span measured from surviving base.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-69-longest-valid-parentheses",
  "setting": "plate-tower",
  "kit": "buffer",
  "settingLine": "Print-shop back room: a plain plate tower on a bare trivet, a long tile rail running past it.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Laying the third bracket tile at the rail's live end — set tiles and his footprints behind, bare rail ahead, the popped index plate lying flat beside the tower.",
    "face": "Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level, weight even, the tile set perfectly straight."
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "watching the tape and plate tower from beside the rail, one hand near his chin",
    "face": "Startled attention — eyes wide, mouth slightly open, head turned toward the self-measuring tape"
  },
  "null_marker": null,
  "data": "Three bracket tiles read ( ( ); indices 1 and 2 form the longest valid span (), length 2, while index 0 remains unmatched.",
  "modifiers": [],
  "props": [
    {
      "id": "plate-and-lid",
      "where": "a compact physical stack of surviving index plates and one popped plate lying flat beside it"
    },
    {
      "id": "high-water-peg",
      "where": "a sliding peg on the door jamb beside the rail, parked at the longest span so far"
    }
  ],
  "turn": "Span measured from surviving base.",
  "oddity": "A brass tape extends from the surviving plate tower and measures only the valid pair on the rail while the earlier open tile stays muted.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One cold pool of lamplight over the tile rail; the rest of the shop in blue shadow, dust hanging still.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Count matched pairs and double it — that fuses spans that are not contiguous.",
  "probe": {
    "room": "the print-shop back room with a plate tower beside a tile rail",
    "who": "a tortoise laying a bracket tile, a boy wincing on the side wall",
    "impossible": "a brass tape measuring only the last two bracket tiles while the unmatched first open remains muted beside the surviving plate tower",
    "means": "push indices, pop on a close, and measure from whatever index survives on top"
  },
  "notes": "Strings fire Buffer (owner) — the only anchor-grade rule, so Buffer anchors; the index stack is a held structure, no technique beacon. Setting is the stack (the invariant-carrying structure: the index below the current valid run), the compositor rail nested at working scale and tied to the anchor by the tape. No floating top plate — the popped plate lies flat, so the tape is the room's one impossibility. Buffer never witnesses (3.5), so Link is cast beacon-free for the reaction; three characters not needed — one human, one owner."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`plate-tower`](../../../../assets/settings/plate-tower/prompt.md) — A plain tower of stacked plates or trays
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`plate-and-lid`](../../../../assets/props/plate-and-lid/prompt.md) — matching pairs on a stack
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_371 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Print-shop back room: a plain plate tower on a bare trivet, a long tile rail running past it.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Laying the third bracket tile at the rail's live end — set tiles and his footprints behind, bare rail ahead, the popped index plate lying flat beside the tower.; Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level, weight even, the tile set perfectly straight.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — watching the tape and plate tower from beside the rail, one hand near his chin; Startled attention — eyes wide, mouth slightly open, head turned toward the self-measuring tape

[MODIFIERS] plate-and-lid: a compact physical stack of surviving index plates and one popped plate lying flat beside it · high-water-peg: a sliding peg on the door jamb beside the rail, parked at the longest span so far

[DATA] Three bracket tiles read ( ( ); indices 1 and 2 form the longest valid span (), length 2, while index 0 remains unmatched.

[ODDITY] A brass tape extends from the surviving plate tower and measures only the valid pair on the rail while the earlier open tile stays muted.

[TONE] quiet suspense, medium: One cold pool of lamplight over the tile rail; the rest of the shop in blue shadow, dust hanging still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LINK reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Count matched pairs and double it — that fuses spans that are not contiguous.)
```

## Recall probe (§15)
1. **Which room?** the print-shop back room with a plate tower beside a tile rail
2. **Who is in it, doing what?** a tortoise laying a bracket tile, a boy wincing on the side wall
3. **What is impossible?** a brass tape measuring only the last two bracket tiles while the unmatched first open remains muted beside the surviving plate tower
4. **What does it mean?** push indices, pop on a close, and measure from whatever index survives on top

## Encoder notes
Strings fire Buffer (owner) — the only anchor-grade rule, so Buffer anchors; the index stack is a held structure, no technique beacon. Setting is the stack (the invariant-carrying structure: the index below the current valid run), the compositor rail nested at working scale and tied to the anchor by the tape. No floating top plate — the popped plate lies flat, so the tape is the room's one impossibility. Buffer never witnesses (3.5), so Link is cast beacon-free for the reaction; three characters not needed — one human, one owner.
