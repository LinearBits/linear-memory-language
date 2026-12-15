## 3a. The Gear Law — how the gearworks read

**Recursion is never one gear:** it is a cog turning a smaller cog turning a smaller cog,
so the gearworks are only ever drawn with **more than one cog visible** — inside a real
functioning clock, lift, press, or machine (the `gear-nest` beacon, §3.2).

Wherever recursion appears, these hold:

1. **Gears are exposed, never housed.** The machine is real and working — a clock tower, a
   lift's winding drum, a printing press — but its panel is off: teeth are visible and
   **meshed**, and you can see which wheel drives which. A gear that touches nothing is a
   decoration and fails the room.
2. **Nesting is the picture.** Same shape, half the size, three levels deep is the readable
   maximum (a fourth reads as texture). Each level must be recognizably _the same job_, not
   a different mechanism. **A wheel drives one or two smaller wheels — the count is the
   number of recursive calls per frame:** one smaller wheel per level is linear recursion
   (`f(n-1)`); a wheel meshing two visibly smaller identical wheels at once, each of those
   two smaller again, is tree recursion (`f(n-1) + f(n-2)`, `dfs(left); dfs(right)`). A
   forking nest stays ≤3 levels (≤7 wheels), all meshed, one turn direction, every smallest
   wheel solid and stamped `1`.
3. **The base case is stamped `1`.** The smallest gear is solid, toothless, and turns
   nothing further — the one place the nest stops. It is the only numeral the gearworks may
   carry (§1.3).
4. **Turn direction carries call vs return.** Driving inward (outer wheel turning the
   smaller one) is the call; the little gear finishing and turning its parent back out is
   the return. Freeze on one of the two — a room that shows both directions at once shows
   neither (§9 freeze rule).
5. **The gearworks work unmanned.** The nest is furniture first, so recursion renders
   with no character at all: an open clock doing the nesting by itself. **A human at the
   works is a watcher, never the drive** — they wear the `gear-nest` hushed-wonder recipe
   (§3.2), hands still, and the gears carry the meaning, not the hand.
6. **The machine must be real.** The host — clock, lift, press, mill, music box — is a
   believable object with a believable purpose in the room (§1.1, §1.4); gears floating on
   a wall are a diagram and fail. Drive weights hang on **plain machine cable, never rope or chain** —
   chains are the linked-list room's (§5).
7. **Never the design machine.** The gearworks are never on a bench, never touched, and
   host no other furniture inside (top-down memo jars stand on the housing ledge _outside_
   the works, §6); the open-panel machine of the design course
   (`open-machine`, §3.2) shows structure furniture and never a gear.
