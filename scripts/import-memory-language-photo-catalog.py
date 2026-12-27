#!/usr/bin/env python3
"""Import a source-checked 2D picture audit into the private review catalog."""

import argparse
import csv
import hashlib
import json
import os
import shutil
import subprocess
from collections import defaultdict
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "catalog/designed/assets"
_REVIEW_REL = Path("backend/private/memory-language/review-2026-10-24")


def _resolve_private_review() -> Path:
    env_root = os.environ.get("LINEARBITS_PRIVATE_ROOT", "").strip()
    if env_root:
        return Path(env_root) / "linear-bits" / _REVIEW_REL
    # The same order as check-memory-language-photo-catalog.py, which reads what this script writes.
    for host in ("linear-bits", "linear-private/linear-bits"):
        candidate = ROOT.parent / host / _REVIEW_REL
        if candidate.is_dir():
            return candidate
    return ROOT.parent / "linear-bits" / _REVIEW_REL


PRIVATE = _resolve_private_review()
PHOTO_DIR = PRIVATE / "assets"
MANIFEST_DIR = PRIVATE / "manifest"


def rows(audit: Path, name: str) -> list[dict[str, str]]:
    with (audit / name).open(newline="") as source:
        return list(csv.DictReader(source))


def ids(value: str) -> list[str]:
    return [part.strip() for part in value.split(";") if part.strip()]


def image(path: str, label: str, status: str, photo_id: str) -> dict[str, str]:
    source = Path(path.strip())
    if not source.is_file():
        raise FileNotFoundError(source)
    source_hash = hashlib.sha256(source.read_bytes()).hexdigest()
    destination = PHOTO_DIR / f"photo-{source_hash[:20]}.webp"
    if not destination.exists():
        if source.suffix.lower() == ".webp":
            shutil.copy2(source, destination)
        else:
            subprocess.run(
                ["cwebp", "-quiet", "-q", "82", str(source), "-o", str(destination)],
                check=True,
            )
    return {
        "id": photo_id,
        "label": label,
        "status": status,
        "file": destination.name,
        "sourceSha256": source_hash,
    }


def selected(url: str, sha: str) -> dict[str, str]:
    return {
        "id": "selected",
        "label": "Current selected picture",
        "status": "selected",
        "url": url,
        "sourceSha256": sha,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--audit-root", type=Path, required=True)
    args = parser.parse_args()
    audit = args.audit_root.resolve()
    PHOTO_DIR.mkdir(parents=True, exist_ok=True)
    MANIFEST_DIR.mkdir(parents=True, exist_ok=True)

    index_path = CATALOG / "asset-index.json"
    index = json.loads(index_path.read_text())
    vocabulary_rows = rows(audit, "asset-inventory.csv")
    review_rows = rows(audit, "visual-review-inventory.csv")
    repairs = {
        (row["category"], row["asset_id"]): row["candidate_image"]
        for row in review_rows
        if row["candidate_image"] and row["category"] != "alternate method picture"
    }
    categories = {
        "setting": "settings",
        "beacon": "beacons",
        "prop": "props",
        "character": "characters",
        "inference cue": "inferenceCues",
        "channel": "channels",
        "music signature": "musicSignatures",
    }
    vocab_by_id = {
        (category, entry["id"]): entry
        for category, key in categories.items()
        for entry in index[key]
    }
    assets: list[dict] = []
    for row in vocabulary_rows:
        category, asset_id = row["category"], row["asset_id"]
        entry = vocab_by_id[(category, asset_id)]
        photos = []
        if row["reference_image_status"] != "not expected":
            photos.append(image(row["reference_image"], "Current asset sheet", "current", "current"))
        if repair := repairs.get((category, asset_id)):
            photos.append(image(repair, "Corrected picture option", "repair candidate", "repair"))
        entry["photos"] = photos
        assets.append(
            {
                "id": f"vocabulary:{category}:{asset_id}",
                "kind": "vocabulary",
                "category": category,
                "title": row["name"],
                "meaning": row["meaning_or_structure"],
                "assetIds": [asset_id],
                "roomReferenceCount": int(row["room_reference_count"] or 0),
                "reviewStatus": "audio definition" if category == "music signature" else (
                    "repair option available" if repair else "current reference"
                ),
                "photos": photos,
            }
        )
    index_path.write_text(json.dumps(index, ensure_ascii=False, indent=2) + "\n")

    for row in rows(audit, "logical-shape-crosswalk.csv"):
        shape_id = row["logical_structure_id"]
        photos = []
        for number, source in enumerate(ids(row["indexed_reference_pictures"]), 1):
            photos.append(image(source, "Existing vocabulary reference", "context", f"reference-{number}"))
        if source := row["room_specific_picture"]:
            photos.append(image(source, "Existing room-specific picture", "current", "room-reference"))
        for letter in ("A", "B"):
            if source := row[f"candidate_{letter}"]:
                photos.append(image(source, f"Option {letter}", "candidate", letter.lower()))
        assets.append(
            {
                "id": f"shape:{shape_id}",
                "kind": "working-shape",
                "category": "data structure",
                "title": row["logical_structure"],
                "meaning": row["physical_rule"],
                "assetIds": ids(row["indexed_asset_ids"]),
                "shapeIds": [shape_id],
                "exampleProblemId": row["example_problem_id"],
                "exampleApproachId": row["example_approach_id"],
                "sourceSha256": row["example_source_sha256"],
                "reviewStatus": row["picture_status"],
                "photos": photos,
            }
        )

    for row in rows(audit, "approach-cue-choice-crosswalk.csv"):
        photos = [
            image(row[f"candidate_{letter}"], f"Option {letter}", "candidate", letter.lower())
            for letter in ("A", "B")
        ]
        assets.append(
            {
                "id": f"approach-cue:{row['approach_cue_id']}",
                "kind": "approach-cue",
                "category": "approach",
                "title": row["approach_cue"],
                "meaning": row["physical_rule"],
                "assetIds": [],
                "cueIds": [row["approach_cue_id"]],
                "methodCount": int(row["affected_method_count"]),
                "exampleProblemId": row["example_problem_id"],
                "exampleApproachId": row["example_approach_id"],
                "sourceSha256": row["example_source_sha256"],
                "reviewStatus": row["picture_status"],
                "photos": photos,
            }
        )

    query_pairs: dict[str, dict[str, dict[str, str]]] = defaultdict(dict)
    query_names: dict[str, str] = {}
    for row in review_rows:
        if row["category"] != "candidate query prop":
            continue
        operator_id, letter = row["asset_id"].removeprefix("sql-").rsplit("-", 1)
        query_pairs[operator_id][letter] = image(
            row["reference_image"], f"Option {letter}", "candidate", letter.lower()
        )
        query_names[operator_id] = row["name"].rsplit(" option ", 1)[0]
    for operator_id, pair in sorted(query_pairs.items()):
        if set(pair) != {"A", "B"}:
            raise ValueError(f"incomplete SQL picture pair: {operator_id}")
        assets.append(
            {
                "id": f"query-operation:{operator_id}",
                "kind": "query-operation",
                "category": "SQL operation",
                "title": query_names[operator_id],
                "meaning": operator_id.replace("-", " "),
                "assetIds": [],
                "operationIds": [operator_id],
                "reviewStatus": "two unselected picture candidates",
                "photos": [pair["A"], pair["B"]],
            }
        )

    design = {
        row["catalog_item_id"]: row for row in rows(audit, "design-picture-comparisons.csv")
    }
    min_stack_options = next(
        asset["photos"] for asset in assets if asset["id"] == "shape:min-tracking-node-stack"
    )
    pictured_problems = set()
    for row in rows(audit, "problem-picture-selection-audit.csv"):
        pictured_problems.add(row["catalog_item_id"])
        photos = []
        if row["selected_public_url"]:
            photos.append(selected(row["selected_public_url"], row["expected_sha256"]))
        if row["catalog_item_id"] in design:
            comparison = design[row["catalog_item_id"]]
            photos.append(
                image(comparison["local_candidate_path"], "Local Design picture option", "candidate", "local")
            )
        if not photos:
            photos.append(image(row["local_picture_path"], "Pending primary picture", "candidate", "local"))
        review_status = row["selection_status"]
        if row["catalog_item_id"] == "prep-stacks-queues-implement-stack-with-min":
            photos.extend(
                {**photo, "id": f"linked-node-{photo['id']}", "label": f"Linked-node primary {photo['label']}"}
                for photo in min_stack_options if photo["status"] == "candidate"
            )
            review_status = "selected picture depicts the parallel-stack alternate; choose a linked-node primary option"
        assets.append(
            {
                "id": f"problem:{row['catalog_item_id']}",
                "kind": "problem",
                "category": row["course"],
                "title": row["title"],
                "meaning": "Primary problem picture",
                "problemId": row["catalog_item_id"],
                "shapeIds": ids(row["primary_logical_shape_proposal"]),
                "assetIds": [
                    value for value in [row["setting_asset_id"], row["primary_anchor_asset_id"]] if value
                ] + ids(row["primary_prop_asset_ids"]),
                "reviewStatus": review_status,
                "photos": photos,
            }
        )

    for row in rows(audit, "alternate-picture-source-audit.csv"):
        photos = [image(row["local_picture_path"], "Current alternate picture", "current", "current")]
        if row["repair_candidate_path"]:
            photos.append(
                image(row["repair_candidate_path"], "Corrected alternate option", "repair candidate", "repair")
            )
        assets.append(
            {
                "id": f"alternate:{row['problem_id']}::{row['approach_id']}",
                "kind": "alternate-method",
                "category": "dedicated alternate picture",
                "title": f"{row['title']} · {row['authored_approach_label']}",
                "meaning": row["visual_observation"],
                "problemId": row["problem_id"],
                "approachId": row["approach_id"],
                "shapeIds": ids(row["proposed_working_shape_ids"]),
                "assetIds": [],
                "sourceSha256": row["go_source_sha256"],
                "reviewStatus": row["code_to_picture_verdict"],
                "photos": photos,
            }
        )

    methods = []
    method_evidence = {
        (row["catalog_item_id"], row["approach_id"]): row
        for row in rows(audit, "all-language-method-evidence.csv")
    }
    source_paths = {
        (row["catalog_item_id"], row["approach_id"]): row
        for row in rows(audit, "approach-asset-map.csv")
    }
    corrections = {
        ("heap-operations", "sorted-array-priority-queue"): {
            "removeShapes": {"heap-priority-queue", "queue"},
            "removeAssets": {"shelf-rank", "ticket-hallway", "trophy-shelf"},
            "removeCues": {"shelf-rank"},
            "reason": "The alternative stores priority order in a sorted array; priority queue is its API, not a heap or FIFO queue.",
        },
        ("prep-strings-longest-happy-string", "priority-queue"): {
            "removeShapes": {"queue"},
            "removeAssets": {"ticket-hallway"},
            "removeCues": set(),
            "reason": "The priority queue is a heap, not a FIFO queue.",
        },
        ("prep-strings-minimum-time-to-make-rope-colorful", "pairwise-cheaper-removal"): {
            "removeShapes": {"heap-priority-queue"},
            "removeAssets": {"shelf-rank", "trophy-shelf"},
            "removeCues": {"shelf-rank"},
            "reason": "The word cheaper matched the heap detector; the method compares adjacent removal costs.",
        },
    }
    for row in rows(audit, "method-picture-review-map.csv"):
        key = (row["catalog_item_id"], row["approach_id"])
        evidence = method_evidence[key]
        source = source_paths[key]
        correction = corrections.get(key, {})
        shape_ids = [v for v in ids(row["proposed_working_shape_ids"]) if v not in correction.get("removeShapes", set())]
        asset_ids = [v for v in ids(row["reusable_asset_ids"]) if v not in correction.get("removeAssets", set())]
        cue_ids = [v for v in ids(row["approach_cue_asset_ids"]) if v not in correction.get("removeCues", set())]
        method = {
            "problemId": row["catalog_item_id"],
            "title": row["title"],
            "course": row["course"],
            "approachId": row["approach_id"],
            "approachLabel": row["approach_label"],
            "language": row["language"],
            "shapeIds": shape_ids,
            "assetIds": asset_ids,
            "cueAssetIds": cue_ids,
            "candidateShapeIds": ids(row["unselected_shape_choices"]),
            "candidateCueIds": ids(row["unselected_cue_choices"]),
            "queryOperationIds": ids(row["query_operation_shape_ids"]),
            "pictureAssetId": (
                f"alternate:{row['plugin_problem_id']}::{key[1]}"
                if row["picture_decision_status"].startswith("dedicated alternate picture")
                else f"problem:{key[0]}" if row["approach_id"] == "primary" and key[0] in pictured_problems else ""
            ),
            "pictureStatus": row["picture_decision_status"],
            "sourceSha256": row["source_sha256"],
            "sourceFile": source["source_file"],
            "codeTypes": {
                "go": ids(evidence["go_declared_type_expressions"]),
                "python": ids(evidence["python_explicit_annotation_expressions"]),
                "java": ids(evidence["java_declared_type_expressions"]),
                "typescript": ids(evidence["typescript_declared_type_expressions"]),
            },
            "mappingNote": correction.get("reason", ""),
        }
        methods.append(method)

    grouped: dict[tuple[str, str], list[dict]] = defaultdict(list)
    for method in methods:
        grouped[(method["approachId"], method["approachLabel"])].append(method)
    approaches = []
    for (approach_id, label), group in sorted(grouped.items()):
        approaches.append(
            {
                "id": approach_id,
                "label": label,
                "methodCount": len(group),
                "problemCount": len({method["problemId"] for method in group}),
                "shapeIds": sorted({v for method in group for v in method["shapeIds"]}),
                "assetIds": sorted({v for method in group for v in method["assetIds"]}),
                "exampleProblemId": group[0]["problemId"],
            }
        )

    type_expressions = []
    for row in rows(audit, "distinct-source-type-usage.csv"):
        type_expressions.append(
            {
                "language": row["language"],
                "expression": row["declared_type_expression"],
                "syntaxFamily": row["syntax_family"],
                "methodCount": int(row["method_count"]),
                "exampleProblemId": row["example_problem_id"],
                "exampleApproachId": row["example_approach_id"],
            }
        )

    if len(assets) != 627 or len(methods) != 795 or len(type_expressions) != 918:
        raise ValueError((len(assets), len(methods), len(type_expressions)))
    if len(approaches) != 733:
        raise ValueError(f"unexpected approach count: {len(approaches)}")
    manifest = {
        "schemaVersion": 1,
        "revision": "2026-11-12",
        "scope": "static 2D picture choices and code-backed working shapes",
        "assets": assets,
        "methods": methods,
        "approaches": approaches,
        "typeExpressions": type_expressions,
    }
    payload_lines = ["{"]
    for key in ("schemaVersion", "revision", "scope"):
        payload_lines.append(
            f"  {json.dumps(key)}: {json.dumps(manifest[key], ensure_ascii=False)},"
        )
    for position, key in enumerate(("assets", "methods", "approaches", "typeExpressions")):
        payload_lines.append(f"  {json.dumps(key)}: [")
        values = manifest[key]
        for item_position, item in enumerate(values):
            suffix = "," if item_position < len(values) - 1 else ""
            payload_lines.append(
                f"    {json.dumps(item, ensure_ascii=False, separators=(',', ':'))}{suffix}"
            )
        payload_lines.append("  ]" + ("," if position < 3 else ""))
    payload = "\n".join([*payload_lines, "}", ""])
    (CATALOG / "photo-catalog.json").write_text(payload)
    (MANIFEST_DIR / "photo-catalog.json").write_text(payload)
    print(
        f"{len(assets)} assets, {len(methods)} methods, {len(approaches)} approaches, "
        f"{len(type_expressions)} types, {len(list(PHOTO_DIR.glob('photo-*.webp')))} review photos"
    )


if __name__ == "__main__":
    main()
