# Design In-Memory File System — approved Design memory room

> Hard · System Design / Design · O(p + k log k) ls · O(p) mkdir · O(p + L) add/read · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review-v2.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20. The drawer nesting remains visually ambiguous in the accepted v2 painting; `/a/b/c` is explicit in the problem and memory card.

## Teaching and art direction

### Teaching contract

- The published operations create `/a/b`, append `hello` then ` world` to `/a/b/c`, list `/a/b` as `[c]`, and read `/a/b/c` as `hello world`.
- The open machine is a nested path cabinet: root contains `a`, `a` contains `b`, and `b` contains the file `c`. One path segment means one descent.
- The `c` leaf holds a blue five-mark content strip followed by an amber six-mark strip. The joined strips depict append order and the second content's leading space without placing forbidden prose on the image. A separate single `c` file slip on the output lip depicts the file's own name returned by `ls`.
- The near-left trap door exposes a flat, unsorted wall of file slips that must be searched repeatedly, in contrast to the cabinet's direct child walk. Tiny Destiny peeks from behind its ajar boarded leaf.

### Room direction

Ness, the dark-curled teen detective in a black jacket and gold badge, presses two fixed catches inside a single open cabinet while focusing on the appended amber strip. The drawers and content remain miniature internals. A warm task lamp is the primary light in a deep, walkable timber workshop. The plain rug has three narrow stripes for the current Learn catalog's Hard difficulty. Subordinate details include chipped plaster, scratched catches, splintered cabinet base, a frayed rug corner, cracked ceramic inkwell, and scuffed floorboards.

### Review checks

- Confirm the nested `a → b → c` path and blue-then-amber append order remain readable at room scale.
- Known visual limitation accepted in the approved v2 painting: the `a`, `b`, and `c` fronts can read as sibling drawers even though the teaching contract is a nested path. The problem text and memory card supply the exact `/a/b/c` hierarchy.
- Confirm both working forearms belong to Ness and touch cabinet controls rather than miniature content.
- Confirm the `c` output slip, three rug stripes, five or more small surface textures, and Destiny peeking from behind the subordinate trap leaf.
- Exact string content lives in the problem UI and this brief; room lettering stays within the grammar's single-letter allowance.
- The implementation must keep a separate file marker so a file created with empty content still lists its own name.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-design-in-memory-file-system",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a nested path cabinet with a file leaf and append strips inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "ness",
    "action": "Ness, the dark-curled teen detective in a black jacket and gold badge, presses two fixed catches inside a single open cabinet while focusing on the appended amber strip.",
    "face": "Ness focuses on the amber strip appended after the blue strip."
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"ops\": [     {\"kind\": \"mkdir\", \"path\": \"/a/b\"},     {\"kind\": \"add\", \"path\": \"/a/b/c\", \"content\": \"hello\"},     {\"kind\": \"add\", \"path\": \"/a/b/c\", \"content\": \" world\"},     {\"kind\": \"ls\", \"path\": \"/a/b\"},     {\"kind\": \"read\", \"path\": \"/a/b/c\"}   ] }; output: [   [\"c\"],   \"hello world\" ].",
  "modifiers": [],
  "props": [],
  "turn": "Nested drawers append file contents",
  "oddity": "The c leaf holds a blue five-mark content strip followed by an amber six-mark strip. The joined strips depict append order and the second content's leading space without placing forbidden prose on the image. A separate single c file slip on the output lip depicts the file's own name returned by ls.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(p + k log k) ls · O(p) mkdir · O(p + L) add/read"
  },
  "trap": "Keep one flat map from full path string to content — every mkdir and ls then rescans every key.",
  "probe": {
    "room": "the deep design workshop with its nested path cabinet with a file leaf and append strips",
    "who": "Ness, the dark-curled teen detective in a black jacket and gold badge, presses two fixed catches inside a single open cabinet while focusing on the appended amber strip.",
    "impossible": "The c leaf holds a blue five-mark content strip followed by an amber six-mark strip. The joined strips depict append order and the second content's leading space without placing forbidden prose on the image. A separate single c file slip on the output lip depicts the file's own name returned by ls.",
    "means": "split the path on slash; walk or setdefault a child node per part; a file node holds appended content, a directory lists its children sorted"
  },
  "notes": "Approved v2.15 painting: The published operations create /a/b, append hello then  world to /a/b/c, list /a/b as [c], and read /a/b/c as hello world. Known accepted visual limitation: the a, b, and c fronts can read as sibling drawers; the path hierarchy remains explicit in the problem and memory card."
}
```
