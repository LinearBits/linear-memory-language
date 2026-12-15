# Inference cues

These optional cues use one or two visible reasoning steps to recover a precise code idea. The canonical source is `web/content/big-o-city-release/grammar.md` §3.7 (v2.19); this isolated family is generated with `npm --prefix web run build-memory-language-inference-assets`.

| Cue | Meaning | Hops | Complete brief | Machine spec |
| --- | --- | ---: | --- | --- |
| Aged wait | a large elapsed interval during the pictured work or wait | 2 | [prompt](aged-wait/prompt.md) | [spec](aged-wait/spec.json) |
| Cache carrier | retrieval of a completed saved answer for the same request instead of computing it again | 2 | [prompt](cache-carrier/prompt.md) | [spec](cache-carrier/spec.json) |
| Shared result | coalescing matching simultaneous requests into one in-progress computation | 2 | [prompt](shared-result/prompt.md) | [spec](shared-result/spec.json) |
| Lazy work | computation begun only when its value is first requested | 1 | [prompt](lazy-work/prompt.md) | [spec](lazy-work/spec.json) |
| Shared handle | two references aliasing one mutable object, so a mutation is visible through both | 2 | [prompt](shared-handle/prompt.md) | [spec](shared-handle/spec.json) |
| Undo checkpoint | restoration of the recorded state that existed before a trial change | 2 | [prompt](undo-checkpoint/prompt.md) | [spec](undo-checkpoint/spec.json) |
| Stale answer | a previously saved answer invalidated by a changed dependency or request state | 2 | [prompt](stale-answer/prompt.md) | [spec](stale-answer/spec.json) |
| Circular wait | deadlock caused by each blocked worker holding a resource that the other needs | 2 | [prompt](circular-wait/prompt.md) | [spec](circular-wait/spec.json) |
| Producer backpressure | a producer pauses when bounded capacity is full until a consumer frees space | 2 | [prompt](producer-backpressure/prompt.md) | [spec](producer-backpressure/spec.json) |
| Idempotent press | repeating the same operation leaves the state unchanged after its first successful application | 2 | [prompt](idempotent-press/prompt.md) | [spec](idempotent-press/spec.json) |
| Independent copy | changing one independently stored object leaves its separate copy unchanged | 2 | [prompt](independent-copy/prompt.md) | [spec](independent-copy/spec.json) |
| Consumed token | a permission that becomes unusable after one successful redemption | 2 | [prompt](consumed-token/prompt.md) | [spec](consumed-token/spec.json) |
| Pigeonhole overflow | more items than exclusive slots make a one-item-per-slot placement impossible | 2 | [prompt](pigeonhole-overflow/prompt.md) | [spec](pigeonhole-overflow/spec.json) |
| Signature collision | equal lookup signatures do not establish equality of the underlying keys | 2 | [prompt](signature-collision/prompt.md) | [spec](signature-collision/spec.json) |
| Local recompute | recomputing the affected part while preserving unaffected valid results | 2 | [prompt](local-recompute/prompt.md) | [spec](local-recompute/spec.json) |
| Dangling handle | a surviving reference no longer identifies a live usable target | 2 | [prompt](dangling-handle/prompt.md) | [spec](dangling-handle/spec.json) |
| Saturated bound | a result stays at a defined bound when further input would exceed it | 2 | [prompt](saturated-bound/prompt.md) | [spec](saturated-bound/spec.json) |
| Partial batch | a nonempty remainder needs one additional capacity-limited group | 2 | [prompt](partial-batch/prompt.md) | [spec](partial-batch/spec.json) |
| Overlap correction | subtracting the shared intersection once when combining two totals | 2 | [prompt](overlap-correction/prompt.md) | [spec](overlap-correction/spec.json) |
| Conserved transfer | a transfer redistributes a quantity while preserving its total | 2 | [prompt](conserved-transfer/prompt.md) | [spec](conserved-transfer/spec.json) |
| All-results join | waiting for every required distinct task before consuming their combined results | 2 | [prompt](all-results-join/prompt.md) | [spec](all-results-join/spec.json) |
| Exclusive access | only one participant may use a protected shared resource at a time | 2 | [prompt](exclusive-access/prompt.md) | [spec](exclusive-access/spec.json) |
| Order matters | exchanging the order of two operations can change the result | 2 | [prompt](order-matters/prompt.md) | [spec](order-matters/spec.json) |
| Fallback tool | switching to an available alternative when the preferred operation fails | 2 | [prompt](fallback-tool/prompt.md) | [spec](fallback-tool/spec.json) |
| Deadline stop | unfinished work stops when its allotted deadline is reached | 2 | [prompt](deadline-stop/prompt.md) | [spec](deadline-stop/spec.json) |
| Propagation lag | asynchronous update delivery temporarily leaves another replica on an older state | 2 | [prompt](propagation-lag/prompt.md) | [spec](propagation-lag/spec.json) |

Every rule requires its own `sheet.png`, canonical character references, observable evidence, collision guard, scene budget, worked code idea, retrieval question, hint, and near-miss explanation. Artwork is indexed as `inference/<id>` in Learn's authored crop registry; exported source-art paths are in `index.json`.

Run `npm --prefix web run check-memory-language-inference-assets` to check source/mirror/bundle consistency and PNG availability, then `npm --prefix web run check-memory-language-cipher-art` to check cropped app artwork. Inspect the image itself to judge its inference: file validation cannot prove that a learner reads the intended idea.
