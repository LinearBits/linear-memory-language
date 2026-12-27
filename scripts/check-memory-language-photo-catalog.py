#!/usr/bin/env python3
"""Check the private 2D picture review against its canonical asset catalog."""

import json
import os
from collections import Counter
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "catalog/designed/assets/photo-catalog.json"
INDEX = ROOT / "catalog/designed/assets/asset-index.json"
_REVIEW_REL = Path("backend/private/memory-language/review-2026-10-24")


def _resolve_private_review() -> Path:
    env_root = os.environ.get("LINEARBITS_PRIVATE_ROOT", "").strip()
    if env_root:
        return Path(env_root) / "linear-bits" / _REVIEW_REL
    # Keep the same order as import-memory-language-photo-catalog.py, which writes this review.
    for host in ("linear-bits", "linear-private/linear-bits"):
        candidate = ROOT.parent / host / _REVIEW_REL
        if candidate.is_dir():
            return candidate
    return ROOT.parent / "linear-bits" / _REVIEW_REL


PRIVATE = _resolve_private_review()
MANIFEST = PRIVATE / "manifest/photo-catalog.json"


def check(condition: bool, message: str) -> None:
    if not condition:
        raise ValueError(message)


def main() -> None:
    check(CATALOG.read_bytes() == MANIFEST.read_bytes(), "private and canonical photo catalogs differ")
    catalog = json.loads(CATALOG.read_text())
    index = json.loads(INDEX.read_text())
    assets = catalog["assets"]
    methods = catalog["methods"]
    asset_ids = [asset["id"] for asset in assets]
    check(len(asset_ids) == len(set(asset_ids)), "duplicate asset IDs")
    by_id = {asset["id"]: asset for asset in assets}
    check(Counter(asset["kind"] for asset in assets) == {
        "vocabulary": 162,
        "working-shape": 53,
        "approach-cue": 2,
        "query-operation": 8,
        "problem": 381,
        "alternate-method": 21,
    }, "asset family coverage changed")
    check(len(methods) == 795, "method coverage changed")
    check(len(catalog["approaches"]) == 733, "distinct approach coverage changed")
    check(len(catalog["typeExpressions"]) == 918, "distinct type coverage changed")
    check(len({(method["problemId"], method["approachId"]) for method in methods}) == len(methods), "duplicate method mappings")
    check(len({(item["language"], item["expression"]) for item in catalog["typeExpressions"]}) == 918, "duplicate type expressions")
    shape_ids = {asset["shapeIds"][0] for asset in assets if asset["kind"] == "working-shape"}
    operation_ids = {asset["operationIds"][0] for asset in assets if asset["kind"] == "query-operation"}
    indexed_ids = {
        entry["id"]
        for family in ("settings", "beacons", "props", "channels", "characters", "inferenceCues")
        for entry in index[family]
    }
    for family, category in (
        ("settings", "setting"), ("beacons", "beacon"), ("props", "prop"),
        ("characters", "character"), ("inferenceCues", "inference cue"),
        ("channels", "channel"), ("musicSignatures", "music signature"),
    ):
        for entry in index[family]:
            vocabulary = by_id[f"vocabulary:{category}:{entry['id']}"]
            check(entry["photos"] == vocabulary["photos"], f"vocabulary photos differ: {entry['id']}")
            check(bool(entry["photos"]) == (family != "musicSignatures"), f"unexpected photo gap: {entry['id']}")
    referenced_files = set()
    choices = repairs = 0
    for asset in assets:
        photos = asset["photos"]
        check(len({photo["id"] for photo in photos}) == len(photos), f"duplicate photo ID: {asset['id']}")
        candidates = [photo for photo in photos if photo["status"] == "candidate"]
        if asset["kind"] in ("working-shape", "approach-cue", "query-operation") and len(candidates) == 2:
            choices += 1
        if any(photo["status"] == "repair candidate" for photo in photos):
            repairs += 1
        for photo in photos:
            check(bool(photo.get("file")) != bool(photo.get("url")), f"invalid photo source: {asset['id']}")
            if filename := photo.get("file"):
                check(filename.startswith("photo-") and filename.endswith(".webp") and "/" not in filename, f"invalid photo filename: {filename}")
                path = PRIVATE / "assets" / filename
                check(path.is_file() and path.read_bytes()[:4] == b"RIFF", f"missing or invalid photo: {filename}")
                referenced_files.add(filename)
            else:
                check(photo["url"].startswith("https://assets.linearbits.com/catalog/"), f"unexpected picture URL: {asset['id']}")
    check(choices == 26 and repairs == 8, "choice or repair coverage changed")
    min_stack = by_id["problem:prep-stacks-queues-implement-stack-with-min"]
    check(len(min_stack["photos"]) == 3 and "parallel-stack alternate" in min_stack["reviewStatus"], "Min Stack correction is missing")
    stored_files = {path.name for path in (PRIVATE / "assets").glob("photo-*.webp")}
    check(stored_files == referenced_files, "orphaned or missing private review photo")
    for method in methods:
        check(set(method["shapeIds"] + method["candidateShapeIds"]) <= shape_ids, f"unknown method shape: {method['problemId']}")
        check(set(method["assetIds"] + method["cueAssetIds"]) <= indexed_ids, f"unknown indexed asset: {method['problemId']}")
        check(set(method["queryOperationIds"]) <= operation_ids, f"unknown SQL operation: {method['problemId']}")
        if method["pictureAssetId"]:
            check(method["pictureAssetId"] in by_id, f"unknown method picture: {method['problemId']}")
    print(f"photo catalog verified: {len(assets)} assets, {len(methods)} methods, {choices} A/B choices, {repairs} repairs, {len(stored_files)} photos")


if __name__ == "__main__":
    main()
