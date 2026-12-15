# Word break — memory room

> Medium · Strings / Strings · pattern: DP reachability · O(n²) cut checks (up to O(n³) with copied substrings)
> Folder: `problems/compositor-bench/big-head/prep-strings-word-break/` · legacy plate: `memory-scenes/problems/strings/word-break.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Find the word break.
- **Idea:** dp[i] true if some cut j leaves dp[j] reachable and s[j:i] is a word.
- **Recipe:** dp[0]=true; dp[i]|=dp[j] && dict[s[j:i]]
- **Tags:** string · **Shared code:** window-slide, visited-mark, memo-hit

## The turn (five words)
**Reachable cut plus dictionary word**

## Room spec (grammar v2.7)
```json
{
  "id": "prep-strings-word-break",
  "setting": "compositor-bench",
  "kit": "big-head",
  "settingLine": "Library-alcove compositor's bench, book-lined walls, a row of small jars above the tile rail, the key-cabinet pegboard nested at its end",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "dex",
    "action": "Head twice canon, one finger resting on the pebbled jar above cut four, the other hand dropping a pebble into the jar above cut eight",
    "face": "Calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted to the earlier jar, finger resting on it, weight even"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "lifting the four tiles c o d e off the rail as one strip toward the cabinet hook where an identical word rail hangs — the dictionary hit",
      "face": "Unbothered serenity: half-lidded eyes, tiny smile, head tilted to the hook, the tile strip held level in both hands, weight even"
    }
  ],
  "cast": [
    "dex",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace inside on the side wall, a pouch of pebbles in one hand, flinching from the bridging tiles",
    "face": "Wince: shoulders up, teeth showing, head turned to the pebble sitting in two jars, flinching lean-back"
  },
  "null_marker": null,
  "data": "Rail l e e t c o d e with a jar above each cut; pebbles in jars zero and four; dictionary rails leet and code hung on the cabinet hooks",
  "modifiers": [],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "a SET — the dictionary word rails hang alone on their hooks, nothing beneath"
    }
  ],
  "turn": "Reachable cut plus dictionary word",
  "oddity": "Dex's dropping pebble still sits in jar four under his finger — one pebble in both jars, the four tiles between stood up on edge as a bridge",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even reading-lamp wash along the rail and jars, the alcove quiet, paper-dust in the air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n²)"
  },
  "trap": "Recurse on every split with no table — the exponential retry of the same suffixes.",
  "probe": {
    "room": "the library alcove bench with jars above the rail",
    "who": "a big-headed wizard boy with a finger on an earlier jar dropping a pebble into a later one, a tortoise holding a strip of tiles to a hook, a goggled boy wincing",
    "impossible": "one pebble sitting in two jars at once, tiles standing up as a bridge between them",
    "means": "dp[0] true; dp[i] true if some j has dp[j] true and s[j:i] in the word set"
  },
  "notes": "Techniques from the code: bottom-up DP (big-head fires), hash-set membership (key cabinet nested, a SET), strings (Buffer fires). Two rules → Big Idea 'a cut works if the prefix before it was reachable' → big-head anchors (paradigm over substrate); Buffer support carrying the slice to its hook. Dex cast for variety. State beacon never replaced; causal oddity → Link witness. Element count 7."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²) cut checks
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_451 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Library-alcove compositor's bench, book-lined walls, a row of small jars above the tile rail, the key-cabinet pegboard nested at its end

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:big-head performed by DEX] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Head twice canon, one finger resting on the pebbled jar above cut four, the other hand dropping a pebble into the jar above cut eight; Calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted to the earlier jar, finger resting on it, weight even

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — lifting the four tiles c o d e off the rail as one strip toward the cabinet hook where an identical word rail hangs — the dictionary hit; Unbothered serenity: half-lidded eyes, tiny smile, head tilted to the hook, the tile strip held level in both hands, weight even

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace inside on the side wall, a pouch of pebbles in one hand, flinching from the bridging tiles; Wince: shoulders up, teeth showing, head turned to the pebble sitting in two jars, flinching lean-back

[MODIFIERS] map-bare-tag-vs-keyed-tag: a SET — the dictionary word rails hang alone on their hooks, nothing beneath

[DATA] Rail l e e t c o d e with a jar above each cut; pebbles in jars zero and four; dictionary rails leet and code hung on the cabinet hooks

[ODDITY] Dex's dropping pebble still sits in jar four under his finger — one pebble in both jars, the four tiles between stood up on edge as a bridge

[TONE] steady craft, medium: Warm even reading-lamp wash along the rail and jars, the alcove quiet, paper-dust in the air. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral, with each side as long as the first run (O(n²) cut checks). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Recurse on every split with no table — the exponential retry of the same suffixes.)
```

## Recall probe (§15)
1. **Which room?** the library alcove bench with jars above the rail
2. **Who is in it, doing what?** a big-headed wizard boy with a finger on an earlier jar dropping a pebble into a later one, a tortoise holding a strip of tiles to a hook, a goggled boy wincing
3. **What is impossible?** one pebble sitting in two jars at once, tiles standing up as a bridge between them
4. **What does it mean?** dp[0] true; dp[i] true if some j has dp[j] true and s[j:i] in the word set

## Encoder notes
Techniques from the code: bottom-up DP (big-head fires), hash-set membership (key cabinet nested, a SET), strings (Buffer fires). Two rules → Big Idea 'a cut works if the prefix before it was reachable' → big-head anchors (paradigm over substrate); Buffer support carrying the slice to its hook. Dex cast for variety. State beacon never replaced; causal oddity → Link witness. Element count 7.
