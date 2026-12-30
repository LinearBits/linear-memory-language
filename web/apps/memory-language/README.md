# Memory Language screens for Learn

React screens that LinearBits Learn mounts for the Memory Language: the grammar reader, memory rooms, the Memory House, Big O City and Memory Palaces. This folder has no `package.json`, dev server or build of its own. Learn compiles it, and the code imports Learn's shared modules through `@/`.

If you want the public site at [city.linearbits.com](https://city.linearbits.com/) instead, go to [`city/`](../../../city/README.md).

## Where each folder appears

| Folder     | What it holds                                                                                                          | In Learn                                              |
| ---------- | ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `reader/`  | The grammar reference, chapter pages and picture quizzes                                                               | `/learn/memory` and `/learn/memory/grammar/<chapter>` |
| `rooms/`   | One memory room: the dialog, `decoder/` for the picture and its labeled parts, and `study/` for code, recall and notes | Opened from a problem or from the house               |
| `house/`   | The Memory House: the foyer, walks between rooms, side-by-side comparison and timed drills                             | `/learn/memory/rooms`                                 |
| `similar/` | The dialog that compares a problem with related ones                                                                   | Opened from a problem                                 |
| `city/`    | Big O City: the 3D stage, the room library and the grammar pages                                                       | `/learn/memory/worlds`                                |
| `palaces/` | Memory Palaces: a 2D game with three worlds. Progress is stored under the `lb.erp.palaces.` prefix                     | `/learn/memory/worlds`                                |
| `chrome/`  | The page frame, sections, error boundaries and hooks the other folders share                                           | —                                                     |

Two neighbors complete the suite. `web/memoryPlatform/` holds a review screen for the admin console. `web/modules/learning/` holds the three module manifests, all behind the `memory_language` feature flag.

The admin asset map searches filenames and picture labels, filters by review status and moves between matching assets with Previous asset and Next asset.

The Memory dashboard pairs its catalog and interactive study map with two illustrated quiz entrances. Chapters, cast, palace wings, appliances, crafted rooms and code pillars open in reading sheets. The illustrated quizzes open the corresponding City Decoder spreads and update the same passport as chapter practice.

The chapter picker can order practice by title or clues left and start the first unfinished chapter in the results. In a room with multiple paintings, use Up and Down to cycle through them and Home or End to jump to either end. The House jump palette can show only accessible rooms and compare a selected room or its code. Similar problems can be filtered by progress or access.

In the House, combine a wing with visited or unvisited rooms and search terms. Order by title or
topic. Enter in the search box opens the first result. In a chapter, jump to a clue and hide hints
until you need them. In room notes, hide the room sentence, save immediately with Ctrl+S or
Command+S, or undo a clear before changing the note.

The city guide searches districts by title, metaphor or use case. Test recall hides the cue, use case and complexity until the learner reveals them. In the city library, `?art=painted` limits the results to rooms with paintings. Random room draws from the current results. The palace picker filters by progress and sorts by name or scenes left. Its list totals reflect the visible worlds.

## Run it

Clone [`linear-bits`](https://github.com/LinearBits/linear-bits) beside this repository and start Learn from there, following its [development guide](https://github.com/LinearBits/linear-bits/blob/main/docs/DEVELOPMENT.md). Learn finds this folder on its own and picks up your edits. Without this checkout, Learn uses stubs and hides the Memory Language.

## Test it

Run these from the root of `linear-memory-language`:

```sh
make web-arch
make web-test
```

`make web-arch` needs only the `linear-bits` checkout. `make web-test` also needs its dependencies installed; it runs every `*.test.ts` and `*.test.tsx` file under `web/` with Learn's Vitest setup.

## Import rules

- `reader` may import `chrome`. `rooms` may import `reader`. `house` may import `rooms`, `reader` and `chrome`. `similar` may import `house`, `rooms` and `reader`.
- `city` and `palaces` may import only `chrome`. They do not import each other or the rooms.
- From Learn, import only `@/lib`, `@/platform`, `@/design` and `@/shell`. Older exceptions are frozen, and that list only shrinks.
- In `house/`, import a room through `rooms/house.ts` or `rooms/houseConsole.ts` where you can. The `decoder/` and `study/` barrels pull registry modules and study styles into every page that uses them. `rooms/index.ts` exports types only, so importing it does not load the decoder.
- A module manifest loads pages lazily, and only from `city/pages/` and `palaces/pages/`.
- Keep files under 600 lines.

If you change an export that Learn imports, update its stub in `../linear-bits/web/src/lib/memory/unavailableMemoryLanguage/` in the same change.

## Data

The reader opens the cast at `/learn/memory#cast`. Search by character, role, district or pattern and select With rooms to see only characters with a room preview.

These screens hold no room content. Room specs, the grammar and image manifests are generated into Learn from this repository's sources. The exceptions are the quiz chapters in `reader/memoryLanguageQuiz*.ts` and the palace worlds in `palaces/data/`, which are written here. After changing a quiz chapter, run `build-memory-language-chapters` in `linear-bits`. See [Generators](../../../docs/ARCHITECTURE.md#generators).
