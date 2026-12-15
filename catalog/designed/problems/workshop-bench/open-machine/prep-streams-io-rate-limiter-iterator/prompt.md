# Rate limiter iterator — memory room

> Medium · Streams & I/O / Streams & I/O · pattern: Token bucket rate limiter · O(1) per item
> Folder: `problems/workshop-bench/open-machine/prep-streams-io-rate-limiter-iterator/` · legacy plate: `memory-scenes/problems/streams-io/rate-limiter-iterator.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a list of values, a refill rate r (tokens per second) and a burst capacity b, implement an iterator: hasNext() reports whether values remain, and next() returns the next value in order, first waiting as long as needed so that a token bucket is never overdrawn. The bucket starts full with b tokens, gains r tokens per elapsed second up to b, and each returned value spends one token.
- **Idea:** Bucket refills tokens by elapsed time; spend one per item.
- **Recipe:** tokens=min(burst, tokens+elapsed*rate); wait until tokens>=1
- **Equation:** tokens = min(burst, tokens + elapsed * rate)
- **Tags:** design · **Shared code:** guard-empty, running-best

## The turn (five words)
**Time refills tokens; spend one.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-streams-io-rate-limiter-iterator",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "Machine workshop with a two-token bucket, a source crate, a permit gate, and a timed output conveyor.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "prof-quest",
    "action": "Quest monitors the refill gate while Ben feeds source items at half-second request steps.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "prof-quest",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "Quest monitors the refill gate while Ben feeds source items at half-second request steps.",
    "face": "Attentive reaction directed toward the checked output."
  },
  "null_marker": null,
  "data": "Five source items 1,2,3,4,5 are released at t=0s,0.5s,1s,2s,3s respectively.",
  "modifiers": [],
  "props": [],
  "turn": "Time refills tokens; spend one.",
  "oddity": "The initial two tokens support the burst, then later items wait until one full token refills; the output timeline skips 1.5s and 2.5s.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1) per item"
  },
  "trap": "Sleep a fixed gap between items — bursts are thrown away and the true rate drifts.",
  "probe": {
    "room": "Machine workshop with a two-token bucket, a source crate, a permit gate, and a timed output conveyor.",
    "who": "Quest monitors the refill gate while Ben feeds source items at half-second request steps.",
    "impossible": "The initial two tokens support the burst, then later items wait until one full token refills; the output timeline skips 1.5s and 2.5s.",
    "means": "tokens=min(2,tokens+elapsed*1); wait for >=1 token, spend one, release the next item at 0,0.5,1,2,3 seconds"
  },
  "notes": "Worked-example audit: The prior machine scene had no token or timing data. Both reviewed bitmaps show the published burst, rate, source sequence, and five release times."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`workshop-bench`](../../../../assets/settings/workshop-bench/prompt.md) — Workshop bench
- Anchor beacon: [`open-machine`](../../../../assets/beacons/open-machine/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_308 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Machine workshop with a two-token bucket, a source crate, a permit gate, and a timed output conveyor.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:open-machine performed by PROF. QUEST] a workshop bench with a machine on it, panel off, miniature hooks, a plate tower, a rope-line, bins, or a miniature chain inside; both wrists deep in the opening; no gears — Quest monitors the refill gate while Ben feeds source items at half-second request steps.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — Quest monitors the refill gate while Ben feeds source items at half-second request steps.; Attentive reaction directed toward the checked output.

[DATA] Five source items 1,2,3,4,5 are released at t=0s,0.5s,1s,2s,3s respectively.

[ODDITY] The initial two tokens support the burst, then later items wait until one full token refills; the output timeline skips 1.5s and 2.5s.

[TONE] quiet suspense, subtle: Warm room light with the input, active state, and output legible at thumbnail scale. Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sleep a fixed gap between items — bursts are thrown away and the true rate drifts.)
```

## Recall probe (§15)
1. **Which room?** Machine workshop with a two-token bucket, a source crate, a permit gate, and a timed output conveyor.
2. **Who is in it, doing what?** Quest monitors the refill gate while Ben feeds source items at half-second request steps.
3. **What is impossible?** The initial two tokens support the burst, then later items wait until one full token refills; the output timeline skips 1.5s and 2.5s.
4. **What does it mean?** tokens=min(2,tokens+elapsed*1); wait for >=1 token, spend one, release the next item at 0,0.5,1,2,3 seconds

## Encoder notes
Worked-example audit: The prior machine scene had no token or timing data. Both reviewed bitmaps show the published burst, rate, source sequence, and five release times.
