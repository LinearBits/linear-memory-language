# Valid palindrome — memory room

> Medium · Strings / Foundation · pattern: Two pointers · O(n)
> Folder: `problems/compositor-bench/buffer/valid-palindrome-core/` · legacy plate: `memory-scenes/problems/strings/valid-palindrome.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s, return true if it reads the same forward and backward after every non-alphanumeric character is removed and every uppercase letter is lowercased, and false otherwise.
- **Idea:** l and r march inward, skipping junk, comparing lowercased.
- **Recipe:** skip non-alnum both ends; toLower compare; l++ r--
- **Tags:** string · **Shared code:** —

## The turn (five words)
**Ends match, step both inward**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "valid-palindrome-core",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Long warm gallery compositor bench with five exact Ab_a! tiles and a true answer plaque.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Near-end Buffer points to uppercase A while the far Buffer points to lowercase a, skipping the trailing exclamation and central underscore.",
    "face": "Unbothered serenity: half-lidded gaze along the shortened rail, tiny closed smile, tile held up in deliberate hands, weight even"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Far-end Buffer checks the lowercase a against the uppercase A after passing the exclamation tile.",
      "face": "Unbothered serenity: half-lidded gaze along the rail, tiny smile, tile held up in both hands, weight even"
    }
  ],
  "cast": [
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "one pace inside on the side wall, one hand flat on the bench top where the rail's end is vanishing",
    "face": "Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the vanishing rail end"
  },
  "null_marker": null,
  "data": "Published input s=\"Ab_a!\" gives true: skip _ and !, lowercase A, then compare a-b-a from both ends.",
  "modifiers": [],
  "props": [
    {
      "id": "spacer-blanks",
      "where": "the lower underscore and exclamation tiles skipped as non-alphanumeric characters"
    }
  ],
  "turn": "Ends match, step both inward",
  "oddity": "The rail shortens from both ends — each Buffer's prints run on into empty air where rail was, the end vanishing under Bruno's flat hand",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm even wash the length of the gallery, sleeves-rolled calm, still air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Build the cleaned string and compare it with its reverse — a second copy for a check two pointers do in place.",
  "probe": {
    "room": "the warm gallery bench with exactly five Ab_a! tiles and a true plaque",
    "who": "two Buffers comparing A and a while Bruno watches",
    "impossible": "the two matching end letters aligning as the punctuation tiles sink to be skipped",
    "means": "l and r from the ends, skip non-alphanumeric characters, compare lowercased, step both in"
  },
  "notes": "The prep-strings-is-palindrome problem aliases this core room. Both views now show its published Ab_a! input, skip punctuation, ignore case, and output true."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`spacer-blanks`](../../../../assets/props/spacer-blanks/prompt.md) — delimiters
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_361 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Long warm gallery compositor bench with five exact Ab_a! tiles and a true answer plaque.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Near-end Buffer points to uppercase A while the far Buffer points to lowercase a, skipping the trailing exclamation and central underscore.; Unbothered serenity: half-lidded gaze along the shortened rail, tiny closed smile, tile held up in deliberate hands, weight even

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Far-end Buffer checks the lowercase a against the uppercase A after passing the exclamation tile.; Unbothered serenity: half-lidded gaze along the rail, tiny smile, tile held up in both hands, weight even

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — one pace inside on the side wall, one hand flat on the bench top where the rail's end is vanishing; Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the vanishing rail end

[MODIFIERS] spacer-blanks: the lower underscore and exclamation tiles skipped as non-alphanumeric characters

[DATA] Published input s="Ab_a!" gives true: skip _ and !, lowercase A, then compare a-b-a from both ends.

[ODDITY] The rail shortens from both ends — each Buffer's prints run on into empty air where rail was, the end vanishing under Bruno's flat hand

[TONE] steady craft, subtle: Warm even wash the length of the gallery, sleeves-rolled calm, still air. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Build the cleaned string and compare it with its reverse — a second copy for a check two pointers do in place.)
```

## Recall probe (§15)
1. **Which room?** the warm gallery bench with exactly five Ab_a! tiles and a true plaque
2. **Who is in it, doing what?** two Buffers comparing A and a while Bruno watches
3. **What is impossible?** the two matching end letters aligning as the punctuation tiles sink to be skipped
4. **What does it mean?** l and r from the ends, skip non-alphanumeric characters, compare lowercased, step both in

## Encoder notes
The prep-strings-is-palindrome problem aliases this core room. Both views now show its published Ab_a! input, skip punctuation, ignore case, and output true.
