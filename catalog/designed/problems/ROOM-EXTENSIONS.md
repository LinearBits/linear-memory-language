# Room-extension registry

`room-extensions.json` is the canonical, deterministic ledger for the second-room project. It has one object key per `roomId`; paths and parent hashes are derived from `rooms.json`, while generation and human review state are updated as each room moves through the workflow.

## Record contract

- `decision`: `extend` by default; use `correct-and-extend` when the parent contains a factual or mnemonic error that the second room must repair.
- `parent`: exact canonical `room.png` path and SHA-256.
- `extended`: exact `variants/room-extended.png` path, SHA-256, and `pending` or `complete` generation state.
- `review.state`: `pending`, `needs-correction`, or `approved`.
- `review.mnemonic`: whether the implementation remains inferable, with reviewer notes.
- `review.corrections`: concrete requested changes; every correction must be resolved before approval.
- `review.enrichment`: whether extra depth, props, or characters help without changing the technique.
- `review.qa`: continuity, spatial extension, asset identity, technical-image checks, and final notes.

## Commands

From `Designed-Asset/`:

```sh
node tools/sync-room-extensions.mjs
node tools/update-room-extension.mjs generated <roomId>
node tools/update-room-extension.mjs request-correction <roomId> --note "what must change"
node tools/update-room-extension.mjs resolve-corrections <roomId>
node tools/update-room-extension.mjs approve <roomId> --mnemonic "why it is inferable" --enrichment "why the additions help" --qa "what was visually checked"
node tools/validate-room-extensions.mjs
node tools/validate-room-extensions.mjs --strict
```

Progress validation reports every incomplete room but returns success when all registry and completed-image checks pass. Strict/final validation returns failure until all 381 records are approved.
