# Memory Language Web Suite

Mounted into Learn as the `@memory/*` sibling suite (`memory-language`). See
[docs/README.md](../../../docs/README.md) and [AGENTS.md](../../../AGENTS.md) for grammar rules,
host-import boundaries, and verification (`make web-arch`, `make web-test`).

## Sub-surfaces

- `chrome/` — Shared suite shell, navigation chrome, and cross-surface UI primitives.
- `city/` — Big O City map, districts, and progression views.
- `house/` — Memory House foyer, room directory, comparison views, and `signs/` overlays.
- `palaces/` — Interactive Memory Palaces catalog, canvas game loop, and hallway/room renderers.
- `reader/` — Memory Language book reader and quiz dialogs.
- `rooms/` — Individual room study surfaces, drills, and authoring previews.
- `similar/` — Problem-similarity lookup and cross-room matching dialogs.
