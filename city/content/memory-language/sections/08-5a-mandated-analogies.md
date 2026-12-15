## 5a. Mandated Analogies — figures that ride along with a technique

A handful of techniques are bound to **one fixed figure**. Where the technique appears, the
figure appears: in the room, in the spec notes, in lesson copy, in narration, in the render
prompt. These override the §5 lexicon and are never traded for a fresher image — the point
is that every learner meets the same picture every time. **Beacons are binding the same
way** (§3.2): the enlarged head is top-down memoization and the enlarged lower body is
bottom-up tabulation in every medium, the booking board is the sweep,
the hot-and-cold midpoint is binary search — no rival picture, ever.

### Topological sort → **building a bicycle from the ground up**

> **Find your wheel first, take care of it, then the next level.**

That sentence is the canonical phrasing. Whenever we refer to topological sort — anywhere,
in any medium, however briefly — the bicycle build comes with it.

**Setting.** A **bike assembly stand**: a half-built bicycle clamped in a repair stand, its
finished parts already mounted, its unbuilt parts laid out on the floor around it, each
loose part strung to the parts it cannot be built without (taut string + paper arrowheads,
the graph's direction cue from §5). The bike stand replaces the detective case room for
these rooms; photos and pinned string become parts and cables.

**Why it teaches the algorithm.** You cannot mount anything onto a part that isn't finished
yet, so you start on the ground: you find the **wheel** — the one piece waiting on nothing —
you true it, tension it, take care of it _completely_, and only when it is done does the
next level become buildable. Wheel → hub and fork → frame → drivetrain → handlebars. Each
part is a course, each string a prerequisite, and the ground-up build order **is** the
topological order.

**Bindings** (use these exact mappings):

| Algorithm                | Bike                                                                                       |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| In-degree 0              | A part with no string still pulling on it — the only thing your hands may pick up          |
| Processing a node        | Finishing that part and mounting it; its strings go slack                                  |
| Freeing a dependent      | The slack string letting the next part off the floor                                       |
| Kahn's layer / BFS round | One tier of parts becoming mountable at once — a whole level of the bike                   |
| DFS post-order variant   | Chasing one part down to the wheel, then mounting on the way back up                       |
| Cycle (no valid order)   | Parts strung in a closed loop, each waiting on the next — the bike that can never be built |
| The answer               | The build sequence itself, ground up                                                       |

**Prose rule.** In room notes, lesson text, transcripts, video narration, and the prompt's
`[SETTING]` line, say the bicycle — never "the dependency order" alone. Do not substitute a
different analogy (no assembly line, no recipe, no course catalog, no morning routine): a
second picture for the same idea costs the learner the locus.

**Cast & interference.** §3–§4 still decide the anchor — **Gigabyte** for Kahn's / BFS
layers (his ripple lifting one tier of parts at a time), **Badger** for the DFS post-order
variant (tunneling down to the wheel, mounting on the way back) — consistent with the
owners. The bike is furniture, never a vehicle: it stays clamped in the stand, half-built,
unridden, with no skid marks.

---
