# Remove duplicate contacts — memory room

> Medium · Hash Maps / Hash maps · pattern: Union-find via email index · O(n·e·log n)
> Folder: `problems/key-cabinet/family-table/prep-hash-maps-remove-duplicate-contacts/` · legacy plate: `memory-scenes/problems/hash-maps/remove-duplicate-contacts.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a list of contacts, each with a unique ID and a list of emails, where two contacts are the same person if they share an email directly or through a chain of shared emails, return one contact per person: for each group, in the order of its first contact, return the group's last contact in input order, unchanged.
- **Idea:** Any shared email unions two contacts into one group.
- **Recipe:** emailOwner seen -> union; else claim; emit one per root
- **Tags:** hash-map · **Shared code:** dequeue, enqueue, running-best, visited-mark

## The turn (five words)
**One shared email, one family**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-hash-maps-remove-duplicate-contacts",
  "setting": "key-cabinet",
  "kit": "family-table",
  "settingLine": "Mailroom hall: pegboard of email tags with pouches; two unlike tables butted at a seam on the floor, a third apart.",
  "anchor": {
    "owner": null,
    "beacon": "family-table",
    "performer": "bruno",
    "action": "Bruno joins the ID1/ID2 family through b@x and ID3/ID4 through c@x, then displays only canonical contacts ID2 and ID4.",
    "face": "Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the cord hauling under his hands."
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Contacts ID1:[a@x,b@x], ID2:[b@x], ID3:[c@x], ID4:[c@x,d@x]. Shared b@x unions 1 with 2, shared c@x unions 3 with 4. Two canonical output contacts are ID2:[b@x] and ID4:[c@x,d@x].",
  "modifiers": [],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "MAP: email tag with a pouch of owner pebbles beneath — email_owner"
    },
    {
      "id": "output-bench",
      "where": "a low bench at the light end with one representative mug per finished family, in arrival order"
    }
  ],
  "turn": "One shared email, one family",
  "oddity": "Only the two shared-email cords tighten: b@x draws tables 1 and 2 together, and c@x draws tables 3 and 4 together.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden wash from a high mailroom skylight over the joined tables, dust motes, warm wood.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n·e·log n)"
  },
  "trap": "Compare every pair of contacts for a shared email.",
  "probe": {
    "room": "the mailroom hall with tables butted at a seam",
    "who": "a bald bearded strongman, a hand flat on each of two tables",
    "impossible": "an email tag's cord hauling the two tables together",
    "means": "email seen before → union(contact, owner); else claim it; emit one contact per root"
  },
  "notes": "Union-find over contacts via the email→owner map: family-table fires and anchors; path compression = chairs dragged up (find); no union by size so no drag-scuffs. The email map is the hall's key cabinet (setting; no union-find room exists), the tables the beacon's furniture, the two merged tables the only components. The seen-root skip rides in notes. Bruno cast for the arms-wide big frame and variety (Link neighbour). Direct contact (the cord hauls under his palms; family-table is not a state beacon): Bruno takes the reaction, solo cast. Warm triumph, medium. Element count 6. Worked-example audit: There are exactly two connected components, not a third untouched table. Four Learn contacts collapse to output ID2:[b@x] and ID4:[c@x,d@x]."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`family-table`](../../../../assets/beacons/family-table/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_298 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Mailroom hall: pegboard of email tags with pouches; two unlike tables butted at a seam on the floor, a third apart.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:family-table performed by BRUNO] two visibly different tables butted with a seam, one cluster of objects per table, a single larger chair at the head, no one seated; one hand flat on each table — Bruno joins the ID1/ID2 family through b@x and ID3/ID4 through c@x, then displays only canonical contacts ID2 and ID4.; Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the cord hauling under his hands.

[MODIFIERS] map-bare-tag-vs-keyed-tag: MAP: email tag with a pouch of owner pebbles beneath — email_owner · output-bench: a low bench at the light end with one representative mug per finished family, in arrival order

[DATA] Contacts ID1:[a@x,b@x], ID2:[b@x], ID3:[c@x], ID4:[c@x,d@x]. Shared b@x unions 1 with 2, shared c@x unions 3 with 4. Two canonical output contacts are ID2:[b@x] and ID4:[c@x,d@x].

[ODDITY] Only the two shared-email cords tighten: b@x draws tables 1 and 2 together, and c@x draws tables 3 and 4 together.

[TONE] warm triumph, medium: Golden wash from a high mailroom skylight over the joined tables, dust motes, warm wood.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Compare every pair of contacts for a shared email.)
```

## Recall probe (§15)
1. **Which room?** the mailroom hall with tables butted at a seam
2. **Who is in it, doing what?** a bald bearded strongman, a hand flat on each of two tables
3. **What is impossible?** an email tag's cord hauling the two tables together
4. **What does it mean?** email seen before → union(contact, owner); else claim it; emit one contact per root

## Encoder notes
Union-find over contacts via the email→owner map: family-table fires and anchors; path compression = chairs dragged up (find); no union by size so no drag-scuffs. The email map is the hall's key cabinet (setting; no union-find room exists), the tables the beacon's furniture, the two merged tables the only components. The seen-root skip rides in notes. Bruno cast for the arms-wide big frame and variety (Link neighbour). Direct contact (the cord hauls under his palms; family-table is not a state beacon): Bruno takes the reaction, solo cast. Warm triumph, medium. Element count 6. Worked-example audit: There are exactly two connected components, not a third untouched table. Four Learn contacts collapse to output ID2:[b@x] and ID4:[c@x,d@x].
