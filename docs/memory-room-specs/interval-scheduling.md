# Memory Room — Interval Scheduling (activity selection)

Encoded per [memory-room-grammar.md](../memory-room-grammar.md) v1.1. **Rev 4**
(rev 3 + the v1.1 emotional score: faces and tone).
Rev 1 failed adversarial QA (size language taught "pick the shortest interval", the
canonical wrong greedy). Rev 2 fixed the language but the freeze math re-created it:
staging "2 kept + 1 in hand" forced the held band to be `[8,9]` — farthest finish AND
shortest band. Rev 3 freezes at the **first acceptance**, where the rule, the freeze
evidence, and the oddity are all simultaneously true.

**Encoder inputs:** slug `interval-scheduling` · difficulty **Medium** · reference =
earliest-finish-time greedy (*sort by end time; accept an interval whose start reaches the
last end; update the last end*) · example `[1,4] [3,5] [0,6] [5,7] [3,8] [8,9] → 3 chosen`.

**Cast resolution (§4):** three rules fire — Ben (greedy), Tya (sorting essential), Link
(intervals). Big Idea: *"always take the meeting that finishes earliest"* → the greedy
choice loop anchors; sorting is prep. **Ben anchors; Tya and Link support.** 3 characters,
at cap.

---

## Room Spec

```yaml
room:
  problem: interval-scheduling
  grammar: v1.1
  publication_state: archived
  reference: earliest-finish-time greedy (sort by end, sweep)
  setting: calendar wall — booking office   # intervals (§5)
  locus: wooden booking office, tall arched window deepest in the room, soft cool
         early-morning dimness; the wall carries ONE shared timeline with a small brass
         sun medallion at the day's-start end, an upper candidate rail and a lower
         kept-track on the same wall unit   # distinct from Merge Intervals' welding bench
  moment: the FIRST acceptance — the sort just completed as the sweep begins
  anchor:
    character: ben
    action: lifting off the upper rail the band whose finish edge sits nearest the
            sun medallion — band [1,4], noticeably LONG yet finishing first
    face: delighted certainty        # working face — greedy's no-regret
  support:
    - character: tya
      mode: sorting
      doing: near the door, hands just lifting off the last band she seated in its
             true position on the timeline (a band's slot IS its true position — finish
             edges thereby line up in sorted order along the rail), whole body twisted
             toward the erupting hooks
      face: shock — O-mouth, gaze locked on the hook eruption
            # the room's one reaction face, aimed at the oddity
    - character: link
      doing: deepest in the room by the window, holding an OPEN carabiner over the
             still-empty kept-track, waiting for Ben's first band — carabiners only,
             NO torch (welding uniquely names Merge Intervals)
      face: craftsman's pride
  data:
    - group: >
        six fabric meeting-bands total, pinned at true positions on the shared
        timeline: one in Ben's hands ([1,4]), five on the upper rail — Tya sliding
        one of those five into place. THREE bands — [3,5], [0,6], [3,8] — visibly
        overhang the held band's finish edge (all doomed); only [5,7] and [8,9] sit
        clear beyond it, and those two are exactly the future acceptances, so
        held(1) + clear(2) = the answer 3 without staging it. A SHORTER band than
        Ben's finishes LATER — length is an explicit red herring. Band palette:
        teal / olive / mustard / plum hues only — no strong red (rug's channel)
  oddity: beyond the finish edge of the band in Ben's hands, the rail erupts with an
          impossible crowd of empty brass hooks — far more than the wall could hold —
          the whole day's room his early finish just freed
  tone: hushed-wonder, theatrical   # the erupting hooks glow — the room's single
        # primary light; cool dim office around it. Chosen over warm-triumph because
        # Merge Intervals (same band-wall family, Link + Tya present) already scores
        # warm-triumph — tone doubles as a sibling discriminator, and this room's
        # turn IS its oddity (§8a hushed wonder: "oddity-forward rooms")
  rug: { color: amber, stripes: 2 }
  notes: >
    CHOICE CUE IS POSITION, NEVER SIZE. The held band [1,4] is mid-size (longer than
    [3,5], [5,7], [8,9]) yet earliest-finishing — no size story survives the frame.
    The shared-timeline origin (sun medallion) makes finish-edge order mirror-safe
    (§9). Ben's greedy reads as "front of the visible gradient" per his §3 row; donut
    parked on the shelf beside him — both hands lifting. One verb: rejection is
    scene-carried (the three overhanging bands), not a gesture. Freeze rule at first
    pick: past = Tya's just-completed ordering, present = [1,4] lifted, future = five
    genuinely unprocessed bands + Link's open carabiner. Faces (§8a): the oddity is
    CAUSED by Ben's action, not direct contact interrupting his verb, so the anchor
    keeps his working face and Tya is the one aimed witness — her reaction is
    undescribable without naming the hooks. The answer count (3) is
    deliberately NOT staged — rev 1/2 showed forcing it corrupts the freeze. Depth
    stations: Tya near door → Ben mid-room → Link at the window light. Density = 6:
    three characters + band group + oddity + rug (wall/tracks are the setting).
    Mute, script, grayscale (2 stripes), passport, mirror: pass.
```

## Render Prompt (§12)

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces,
subsurface-scattered skin, cinematic lighting — chibi "Big O City" character canon,
cozy realistic interior, human-scale furniture, single primary light source (its
temperature set by [TONE]), eye-level camera from the doorway, gentle depth of field,
16:9. No subtitles, no captions, no signage, no readable text anywhere except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A cozy wooden booking office; one long wall is a shared timeline: a small
brass sun medallion marks the day's-start end, an upper rail holds colored fabric
meeting-bands pinned at their true start-and-finish positions (they can overlap), and
an empty lower kept-track runs on the same wall unit; a tall arched window at the far
end.

[CHAR:BEN] Ben — a big-hearted heavyset kid detective, short dark hair, round cheeks,
warm grin, navy zip hoodie with a small gold badge crest, black shorts, black-and-white
sneakers; chibi stop-motion puppet proportions. — Mid-room at the focal point, lifting off the
upper rail a noticeably long band whose finish edge nonetheless sits nearest the sun
medallion of all bands; brows high and relaxed, wide-open grin, chest out, weight
rocked back — delighted certainty; his pink donut waits on a small shelf beside him.

[CHAR:TYA] Tya — a brave 7-year-old girl detective, high curly dark ponytail, pink zip
hoodie over a white tee with a dark-pink T, black pants, pink-and-white high-tops;
chibi stop-motion puppet proportions. — Smaller, near the doorway, hands just lifting off the
last band she seated on the timeline rail; her whole body is twisted toward the
impossible eruption of hooks, eyes round, mouth a shocked little O.

[CHAR:LINK] Link Lincoln — a cheerful boy mechanic, messy brown hair, brass goggles on
his forehead, olive-green hooded jacket, tool belt, fingerless gloves, heavy boots,
chain links clipped at his hip; chibi stop-motion puppet proportions. — Smaller, deepest in
the room under the arched window, holding one open carabiner over the empty lower
kept-track; closed-mouth smile, steady hands, unhurried shoulders — satisfied calm,
ready and waiting (no torch, no welding).

[DATA] Exactly six fabric bands in the whole room: one in Ben's hands, five on the
upper rail (one of those five is the band Tya is sliding into place). Three rail bands
visibly overhang the finish edge of the band in Ben's hands; the other two sit clear
beyond it. One clearly SHORTER band than Ben's sits farther from the medallion — it
finishes later despite being smaller. Band colors are teal, olive, mustard, and plum
hues only — no red band anywhere.

[ODDITY] Beyond the finish edge of the band in Ben's hands, the rail erupts with an
impossible crowd of small empty brass hooks — far more than the wall could hold.

[TONE] Hushed wonder, theatrical: cool dim early-morning office, still air; the
impossible crowd of brass hooks glows softly and is the room's single primary light,
falling on Ben's lifted band. Only Tya reacts; Ben and Link hold their calm working
expressions.

[RUG] Warm amber rug with 2 border stripes, underfoot, partly under furniture,
understated.
```

## Publishing

New hero: place the rendered webp (1672×941, `sharp(...).resize(1672,941,{fit:'cover'})
.webp({quality:82})`) at
`linear-pad/linear-memory/src/assets/memory-scenes/problems/greedy/interval-scheduling.webp`
(same-path bytes replace the current hero), then from `linear-pad/`:
`node scripts/assets-publish.mjs --manifest-only` → `npm run build-problem-memory-rooms`
in `web/` → tests → `node scripts/assets-publish.mjs`. To ADD it as an extra
room instead, use the folder shape
`memory-scenes/problems/greedy/interval-scheduling/<name>.webp`.

## Verification record

- Rev 1: FAILED (QA + decode) — size-greedy encoding, freeze dishonesty, density 8,
  double oddity, Ben canon inversion, Link anti-signature, phantom-band arithmetic.
- Rev 2: decode PASS · QA FAILED — first-acceptance refreeze required (held band was
  forced to be shortest + farthest-finish; oddity at day's end freed no room).
- Rev 3: adopts the verifier-prescribed refreeze + all decode minors (Tya's band is
  one of the five, slot = true position, explicit length red herring).
- Rev 3 confirmation audit: caught [3,8] (start 3 < finish 4) also overhanging at true
  position — three doomed bands, not two; the two clear bands are exactly the future
  acceptances (1+2 = answer 3, unstaged). Plus moment/Tya wording agreement and a
  no-red band-palette constraint protecting the rug's channel.
- Rev 4 (grammar v1.1): emotional score added — Ben delighted-certainty (working,
  recipe form), Tya the one aimed reaction witness (just-completed freeze fixes her
  split-emotion pose), Link satisfied-calm; rescored warm-triumph → **hushed wonder,
  theatrical** so tone discriminates from Merge Intervals (same band-wall family), the
  glowing hook-eruption serving as the room's single primary light; emotion-bleed
  contrast line added; `grammar: v1.1` traceability field. FINAL.
