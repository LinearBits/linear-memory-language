# Non-room image-generation batches

This queue contains only missing unified asset sheets from `assets/settings`, `assets/beacons`, and `assets/props`. It excludes problem rooms and already existing `sheet.png` files.

| Batch | Images | Prompt | First asset | Last asset |
| ---: | ---: | --- | --- | --- |
| 1 | 20 | `batch-01.md` | settings/key-cabinet | beacons/height-lineup |
| 2 | 20 | `batch-02.md` | beacons/lamp-carrier | beacons/two-walkers |
| 3 | 20 | `batch-03.md` | beacons/two-windows | props/lazy-susan-ring-buffer |
| 4 | 20 | `batch-04.md` | props/lazy-switch | props/trie-closed-box-end-of-word |
| 5 | 4 | `batch-05.md` | props/two-end-vessels | props/under-arm-temp |
| 6 | 4 | `batch-06.md` | beacons/minions replacement | channels/trap-door |

After downloading an image, rename it to `sheet.png` and place it at the DESTINATION shown above that job. Re-run `node catalog/designed/tools/build-non-room-batches.mjs` to rebuild the queue without completed sheets.
