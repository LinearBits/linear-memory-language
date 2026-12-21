# Authoring a room specification

This guide takes one room from a chosen problem to a linted v3.1 specification that a reviewer can check. It uses the finished [Two Sum II specification](memory-room-specs/two-sum-sorted-v2.md) as the example. The [v3.1 grammar](memory-room-grammar-v3-human-inference.md) and the [v2.19 grammar](memory-room-grammar.md) hold the rules; this page links to them instead of repeating them.

- [Before you start](#before-you-start)
- [1. Work out the trace](#1-work-out-the-trace)
- [2. Create the file](#2-create-the-file)
- [3. Fill in the specification](#3-fill-in-the-specification)
- [4. Write the render prompt](#4-write-the-render-prompt)
- [5. Lint it](#5-lint-it)
- [6. Add artwork](#6-add-artwork)
- [7. Review and publish](#7-review-and-publish)
- [What the linter checks](#what-the-linter-checks)
- [Common errors](#common-errors)
- [Editing a catalog problem room](#editing-a-catalog-problem-room)

## Before you start

You can write a specification with a text editor and this repository. To lint it you also need:

- [`linear-bits`](https://github.com/LinearBits/linear-bits) checked out beside this repository. In it, run `node scripts/release/prepare-courses.mjs`, which fetches the two course repositories it needs, then `npm ci`
- Node.js 24.19 or newer

A few terms the schema uses:

| Term | Meaning |
| --- | --- |
| Plate | One rendered picture of a room |
| Anchor | The performer and action the eye should land on first |
| Witness | A second character whose reaction points at the anchor |
| Owner | One of the four non-human characters bound to a technique: Badger, Gigabyte, Buffer or Mr. Null |
| Palace wing | The architectural style for a problem category |
| Trap | A specific wrong approach, shown behind a side door |

Read [section 0](memory-room-grammar-v3-human-inference.md#0-revision-map-and-precedence--2026-10-24) of the v3.1 grammar for the order of precedence when two documents disagree. The verified algorithm always comes first.

Do not copy a problem statement from another site. Describe the input, the rule and the result in your own words.

## 1. Work out the trace

Write down the facts the picture has to get right before you invent a scene.

| Fact | In the example |
| --- | --- |
| Reference algorithm | Two pointers from opposite ends of a sorted array |
| Input | `numbers = [2, 7, 11, 15]`, `target = 9` |
| Decisive steps | 2 + 15 = 17 is too large, 2 + 11 = 13 is too large, 2 + 7 = 9 matches |
| Result and index convention | `[1, 2]`, counted from 1 |
| Complexity | `O(n)` time, `O(1)` space |
| Nearest wrong approach | Building a hash table, which ignores the sorted order |

## 2. Create the file

Add one Markdown file to [`docs/memory-room-specs/`](memory-room-specs). Recent files are named `<problem>-<kind>-v<version>-<date>.md`, for example `two-sum-sorted-human-inference-v2-2026-10-24.md`. The filename is an identifier: Learn's index uses it as a key, so do not rename a file that is already in use.

The file holds a short introduction and one fenced `yaml` block with a single `room:` mapping. The tools read only the first `yaml` block. Everything else is for people.

Start from an existing file:

| Start from | When |
| --- | --- |
| [`two-sum-sorted-v2.md`](memory-room-specs/two-sum-sorted-v2.md) | A room that stands on its own |
| [`two-sum-sorted-human-inference-v2-2026-10-24.md`](memory-room-specs/two-sum-sorted-human-inference-v2-2026-10-24.md) | Another version of an existing room, named in `source_room_id` |
| [`arrays-two-sum-sorted-depth-v3-2026-10-27.md`](memory-room-specs/arrays-two-sum-sorted-depth-v3-2026-10-27.md) | A room that stages two or three phases of the code at different depths |

The template on the site's Extend page is an illustration for other subjects. It does not follow this schema and does not pass the linter.

## 3. Fill in the specification

The complete schema is in [section 7](memory-room-grammar-v3-human-inference.md#7-the-v31-additive-spec-schema) of the v3.1 grammar. The excerpts below are shortened from the example.

### Identity and state

```yaml
room:
  problem: two-sum-sorted
  id: two-sum-sorted
  grammar: v3.1
  asset_version: v2
  publication_state: published
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(1)
    friction_model: "two converging caliper hands on a sorted shelf; zero auxiliary allocation"
```

- Set `publication_state: test` for new work. `published` is a claim that a reviewer has approved the plate.
- `friction_model` says how the room makes the cost physical. See [section 4.1](memory-room-grammar-v3-human-inference.md#41-time-complexity-o1-to-on-via-architectural-friction--energy).
- For another version of a room, add `source_room_id` and give the file its own `id`. For a second solution, also add `source_solution_approach_id` and its own `complexity`.

### Place and modes

```yaml
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: pantry-run
  setting_line: >
    Bright whitewashed pantry corridor with an unbroken straight cedar counter ...
  temporal_mode: kinetic-vector
  style_mode: hybrid-lore
  depth_layout:
    foreground: ...
    midground: ...
    background: ...
```

- `palace_wing` must match one of the ten titles in [section 12.1](memory-room-grammar-v3-human-inference.md#121-detailed-wing-specifications) exactly. "The Tile Weaver’s Gallery" uses a curly apostrophe.
- Choose `setting` from the [settings list](../catalog/designed/assets/README.md) where one fits, so readers recognize the data structure.
- `temporal_mode` decides how one still picture shows time. [Section 2](memory-room-grammar-v3-human-inference.md#2-the-four-temporal-staging-modes) describes the four modes. Two pointers and sliding windows usually use `kinetic-vector`.
- `style_mode` is one of the four in [section 3](memory-room-grammar-v3-human-inference.md#3-style--archetype-modes). The grammar recommends `hybrid-lore`.
- `depth_layout` places the input in front, the decision in the middle and the result at the back.

### The causal chain

This block is the reason the room exists. Write it before the cast and the props.

```yaml
  causal_inference:
    visual_paradox: >
      The overhead balance yoke ... plunges down sharply whenever her hands touch
      a sum greater than 9, physically dragging her right hand inward ...
    constraint_question: >
      Why did the right hand step inward toward smaller numbers instead of the left hand moving?
    invariant_rule: >
      In a sorted array, if numbers[left] + numbers[right] > target ... decrementing right
      is the only valid move that can decrease the sum toward target.
    code_mapping: >
      elif current_sum > target:
          r -= 1
    counterfactual:
      scenario: What if the target sum were 18 instead of 9?
      consequence: >
        At the start, 2 + 15 = 17 < 18 (too small). The yoke would dip on the left ...
```

| Field | Test for a good answer |
| --- | --- |
| `visual_paradox` | You can point at it in the picture. It is an event, not a mood |
| `constraint_question` | The answer is the rule, not a description of the scene |
| `invariant_rule` | It holds at every step of the trace, not only in the frozen one |
| `code_mapping` | It is a line or two of the reference solution |
| `counterfactual` | Changing one input changes what the mechanism does |

### Action, data and evidence

| Field | What to write | In the example |
| --- | --- | --- |
| `anchor` | `technique`, `performer` and `action`, plus the apparatus and expression | Ness holds jars 2 and 7 with a level balance across her shoulders |
| `witness` | `performer`, `reaction` and `target_of_gaze`, or `null` | Leo grins, looking at the balance |
| `data` | `representation`, `input_sample` and `solution_target` | Four jars, the exact input, and positions `[1, 2]` |
| `visible_motion` | The one thing that moves in the frozen moment | The balance drags the right hand from 15 to 7 |
| `sensory_tells` | At least two different physical details that can be seen | The beam clicks level; flour puffs up from the counter |
| `event_effects` | A list of `event`, `evidence` and `effect`, or `[]` | The heavy side tips the balance, so the right hand moves |
| `trap` | A specific wrong approach and how it is shown. Optional | Destiny hammers pegs for a needless hash table |

Add an effect only when the trace supports it. [Section 15.3](memory-room-grammar-v3-human-inference.md#153-show-only-supported-effects-and-one-active-motion) covers effects and the one-motion rule. Use the [cast sheets](../catalog/designed/memory-language/characters/README.md) for each character's fixed appearance and meaning.

### Several phases in one room

Add `implementation_sequence` when the code has two or three phases worth showing. The same performer appears once per phase, larger each time, from `foreground` to `background`. Each stage names its code, its visible proof and the condition that hands over to the next stage. The [depth example](memory-room-specs/arrays-two-sum-sorted-depth-v3-2026-10-27.md) shows a complete one.

## 4. Write the render prompt

Under the YAML block, add the prompt for the picture. Build it from the specification, so every value and character in the prompt also appears in the YAML. [Section 8](memory-room-grammar-v3-human-inference.md#8-automated-prompt-generation-engine) of the v3.1 grammar and [section 12](memory-room-grammar.md#12-prompt-assembly) of the v2.19 grammar set the block order. When you change one, change the other in the same commit.

## 5. Lint it

From the root of this repository, pass the absolute path of your file:

```sh
npm --prefix ../linear-bits/web run lint-memory-room-inferences -- "$PWD/docs/memory-room-specs/<your-room>.md" --verbose
```

A passing run ends like this:

```text
Checked 1 Memory Room specification(s).
------------------------------------------------------------
🎉 All v3.0 / v3.1 Human Inference specifications passed validation!
```

Then run the whole set, together with the other grammar checks:

```sh
make grammar-check
```

With no path, the linter reads every file in the folder and picks out v3.0 and v3.1 files by their `grammar` field, whatever they are called.

## 6. Add artwork

Skip this step if you are proposing a specification without a picture.

1. Save the PNG in `assets/memory-scene-previews/` with a versioned, dated name. Git LFS stores it, so run `git lfs install` first.
2. Point the specification at it with `reviewed_preview_asset` or `draft_preview_asset`, written as `/assets/memory-scene-previews/<file>.png`.
3. Record who made the image, how, and under what rights in the pull request. Do not submit artwork whose publication rights are unclear.

Keep earlier versions. A new picture is an additional candidate, not a replacement.

## 7. Review and publish

The linter checks structure. It cannot tell whether the picture teaches the right rule. Before a room moves from `test` to `published`, a reviewer works through the [section 9 checklist](memory-room-grammar-v3-human-inference.md#9-qa--verification-checklist-for-human-inference) and the [section 15.4 review gate](memory-room-grammar-v3-human-inference.md#154-practical-v2-spec-and-review-gate) with the image open at full size and at card size.

Once a specification is merged, a maintainer:

1. Adds the selected image and its SHA-256 hash to `catalog/designed/depth-room-preview-sources.json`.
2. Adds or updates the room's steps and code under `../linear-bits/web/src/surfaces/learning/learn/memory-room/`.
3. Runs `npm --prefix ../linear-bits/web run build:depth-room-summaries` and `npm --prefix ../linear-bits/web run export-depth-rooms`, and commits the output there.

The export joins each room Learn serves to its specification by room id, filename or image name. It fails when a served room has no v3.1 specification or an incomplete causal chain. Learn labels a room as verified only when its specification is `published`; a `test` specification is served as unreviewed.

## What the linter checks

These rules come from [`lint-memory-room-inferences.mts`](https://github.com/LinearBits/linear-bits/blob/main/web/scripts/generators/lint-memory-room-inferences.mts).

| Area | Rule |
| --- | --- |
| Version | `grammar` is `v3.1`. Files in older grammars must be `archived` |
| State | `publication_state` is `test` or `published`, and `asset_version` is set |
| Place | `setting` is set. `palace_wing` is one of the ten titles, unless `source_room_id` is set |
| Standalone rooms | `setting_line`, `difficulty` (`Easy`, `Medium` or `Hard`) and all three `complexity` fields are set, unless `source_room_id` is set |
| Modes | `temporal_mode` and `style_mode` use one of the four allowed values each |
| Depth | `foreground`, `midground` and `background` are not empty |
| Causal chain | All four fields and both `counterfactual` fields are not empty |
| Action | `anchor` has `technique`, `performer` and `action`. A `witness`, if present, has all three of its fields |
| Data | `representation`, `input_sample` and `solution_target` are not empty |
| Motion and senses | `visible_motion` is set, with at least two different `sensory_tells` |
| Effects | `event_effects` is a list, and each entry has `event`, `evidence` and `effect` |
| Phases | Two or three stages by the anchor's performer, growing in height and width, ending at 1 |
| Second solutions | Its own complexity. When the room has an `implementation_sequence`, also a `worked_trace` with an input and three concrete states |

## Common errors

| Message | Fix |
| --- | --- |
| ``No ```yaml code block found in markdown.`` | Open the block with exactly three backticks and `yaml` |
| ``Spec does not contain root `room:` property.`` | Indent every field under `room:` |
| `Parse Error: ENOENT: no such file or directory` | Pass an absolute path. npm runs the linter inside `linear-bits/web` |
| `` `palace_wing` must name one of the ten canonical Palace Wings. `` | Copy the title from section 12.1, including its apostrophe |
| `` `event_effects` must be an array `` | Write `event_effects: []` when there are none |
| ``mark it `publication_state: archived` or upgrade it to v3.1.`` | The file declares an older grammar. New files use `grammar: v3.1` |
| `is claimed by both` from `export-depth-rooms` | Two specifications share an `id` or an image. Give the new one its own `id` |

## Editing a catalog problem room

The 381 rooms in `catalog/designed/problems/rooms.json` use the v2 room sentence, not this schema. Edit the entry in that file, then check it and rebuild its prompt from the repository root:

```sh
node catalog/designed/tools/validate-rooms.mjs
node catalog/designed/tools/assemble-rooms.mjs --only-ids=<problem-id>
git diff catalog/designed/problems
```

- `validate-rooms.mjs` prints each finding with the room id and exits with an error when any finding is a blocker. It also checks held-back revisions, marked `(pending)`, so look for your own room id in the list.
- `assemble-rooms.mjs` overwrites the room's `prompt.md`. Many committed prompts carry reviewed wording that `rooms.json` does not hold. Read the diff and keep that wording. Without `--only-ids` the script rewrites all 381 prompts.

When the entry is right, run `npm --prefix ../linear-bits/web run build-memory-room-specs` and commit the generated modules in `linear-bits`. `make specs-check` fails until you do. The [workstation guide](../catalog/designed/README.md) describes the folders, the prompt format and the word budget.
