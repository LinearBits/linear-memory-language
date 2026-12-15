# The Memory Room Grammar — v2.19

The encoding standard for every problem memory room. A room is a **realistic, walkable,
human-scale interior** that silently tells you _how the problem is solved_. A learner who
mentally walks through the room recovers the big ideas of the implementation — BFS here,
a DP table there, a hash map on the wall — without a single written word.

**A memory room exists so a student can look at it and infer the code** — the core
implementation idea they already know how to write. Every cue maps to exactly one
implementation idea; a picture that cannot be turned back into code is decoration and
fails. Rooms _stick_ because of **human body language and facial emotion**: the
algorithm's state — success, failure, comparison, invalidity, yielding, remembering — is
carried by what people's bodies and faces are doing, never by symbols.

For each event pictured in a new or revised room, show its side effect when the
reference solution or worked trace supports one. Show the actual resulting state;
never invent a second outcome, a harmed person, or a happy/sad contrast to fill space
(§1.8).

This document is the contract between the problem, the room author (human or model), and
the image pipeline. If a room can't be produced by following this grammar, either the room
is wrong or the grammar needs a versioned amendment — never a silent exception.

Four layers make a room's meaning, and the document is organised around them:

- **Owners** (§3.1) — the four non-human characters who are bound to a technique and must
  appear when it fires: Badger, Gigabyte, Buffer, Mr. Null.
- **Beacons** (§3.2) — owner-free scene or body archetypes with one stable meaning each,
  performed by any human from the free cast or built into the room.
- **Modifiers** (§3.3) — natural cues for the small implementation moves (sorting, counting,
  visited, partitioning, reversal, accumulation, duplicates) that ride under a larger idea.
- **Inference cues** (§3.7) — a visible relationship whose consequence takes one or two
  short mental steps: elapsed work, saved and shared results, deferred work, object
  identity, state restoration, bounded resources, validity, ordering and coordination.
  They support the solution only when its reference code actually uses that relationship.

The **free cast** (§3.4) — the nine humans — owns nothing. They are cast into rooms for
emotion, physical fit, and variety, and their faces are how state becomes memory (§8a).

**Authoring route for the next room.** Verify the problem statement, exact input and
target, index convention, designated reference code, complexity, existing approved
plates, and character sheets first. Apply the prime rules (§1); select only cues that
the reference actually fires (§§3–6); choose the rug and verified danger (§§7–7a),
one turn and its faces (§§8–8a), and a trap only for a canonical wrong turn (§8b).
Compose a walkable, legible scene with at least five distinct, subordinate textures (§9), emit the
room spec (§10), assemble the prompt (§12), and pass the QA and recall tests (§§13, 15).
The spec is the handoff, not an image prompt improvised from an older plate. Keep a new
image as a local candidate until its visual and semantic review is approved (§12).

---
