#!/usr/bin/env python3
"""Generate additional problem paintings with Vertex AI, preserving the authored room."""

import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import sys
import time


ROOT = Path(__file__).resolve().parents[1]
MODEL = "gemini-3.1-flash-image"
ENHANCEMENT = """SECOND STILL, same room and code meaning. Shift the eye-level doorway camera
sideways for a three-quarter view; change pose and depth, never trace the reference image.
Preserve [BEACON], [ODDITY], cast, one action, and one primary light. Follow the v2.4
[DATA], [RUG], and [DANGER] blocks literally. Show the action and its visible consequence.
Keep all named data objects distinct and countable; no other numbered props or people.
No stair picture, complexity diagram, or tree as a runtime symbol.

AUTHORED RENDER PROMPT (every block remains binding):
"""


def render_prompt(source: str, brief: str = "") -> str:
    marker = "## Render prompt — paste-ready"
    start = source.find(marker)
    if start == -1:
        raise ValueError("missing authored render prompt")
    fenced = source.find("```", start)
    end = source.find("```", fenced + 3)
    if fenced == -1 or end == -1:
        raise ValueError("incomplete authored render prompt")
    original = source[fenced + 3 : end].strip()
    if original.startswith("text\n"):
        original = original[5:]
    variant_marker = "## Render prompt — v2.4"
    direction = brief.strip()
    if variant_marker in brief:
        variant_start = brief.index(variant_marker)
        variant_fence = brief.find("```", variant_start)
        variant_end = brief.find("```", variant_fence + 3)
        if variant_fence == -1 or variant_end == -1:
            raise ValueError("incomplete v2.4 variant prompt")
        original = brief[variant_fence + 3 : variant_end].strip()
        if original.startswith("text\n"):
            original = original[5:]
        direction = brief.split("## Review focus", 1)[1].strip() if "## Review focus" in brief else ""
    if "[SETTING]" not in original or "[ODDITY]" not in original:
        raise ValueError("authored prompt is missing required scene blocks")
    if "[DANGER]" not in original or "[CLIMB]" in original:
        raise ValueError("v2.4 room needs [DANGER] and must retire [CLIMB]")
    return ENHANCEMENT + original + ("\n\nSECOND-STILL DIRECTION:\n" + direction if direction else "")


def reference_sheets(prompt: str) -> list[tuple[str, Path]]:
    names = {"mr-null": "mr-null", "prof-quest": "prof-quest"}
    sheets = []
    for _, label in re.findall(r"(?m)^\[(OWNER|CAST|WITNESS):([^\]]+)\]", prompt):
        key = re.sub(r"[^a-z0-9]+", "-", label.split("×")[0].strip().lower()).strip("-")
        key = names.get(key, key)
        sheet = ROOT / "memory-language" / "characters" / key / "sheet.png"
        if not sheet.is_file():
            raise FileNotFoundError(f"missing canonical character sheet: {sheet}")
        if key not in [name for name, _ in sheets]:
            sheets.append((key, sheet))
    return sheets


def room_source(room: dict) -> Path:
    if not all(isinstance(room.get(key), str) for key in ("setting", "kit", "id")):
        raise ValueError("invalid room identity")
    return ROOT / "problems" / room["setting"] / room["kit"] / room["id"]


def generate(client, room: dict, *, project: str, model: str, force: bool, edit_only: bool) -> str:
    from google.genai import types

    source = room_source(room)
    original = source / "room.png"
    if not original.is_file():
        raise FileNotFoundError(f"missing visual reference: {original}")
    source_prompt_file = source / "prompt.md"
    brief_file = source / "variants" / "brief-google-enhanced.md"
    brief = brief_file.read_text() if brief_file.exists() else ""
    source_prompt = source_prompt_file.read_text()
    prompt = render_prompt(source_prompt, brief)
    sheets = reference_sheets(prompt)
    output = source / "variants" / "room-google-enhanced.png"
    prompt_output = source / "variants" / "prompt-google-enhanced.md"
    record_output = source / "variants" / "google-enhanced.json"
    if output.exists() and not force:
        return "already generated"

    edit_reference = source / "variants" / "reference-google-enhanced.png"
    edit_instruction = None
    if edit_only:
        marker = "## Focused Google edit"
        if marker not in brief or not edit_reference.is_file():
            raise ValueError("focused edit needs a brief instruction and saved reference PNG")
        start = brief.index(marker)
        fenced = brief.find("```", start)
        end = brief.find("```", fenced + 3)
        if fenced == -1 or end == -1:
            raise ValueError("incomplete focused edit instruction")
        edit_instruction = brief[fenced + 3 : end].strip()
        prompt += "\n\nFOCUSED GOOGLE EDIT (only this instruction and reference PNG sent to model):\n" + edit_instruction
    previous = output.read_bytes() if output.exists() and force and not edit_only else None
    contents = (
        [types.Part.from_text(text=edit_instruction),
         types.Part.from_bytes(data=edit_reference.read_bytes(), mime_type="image/png")]
        if edit_only else [
            types.Part.from_text(text=prompt),
            types.Part.from_text(text="Existing room: visual identity reference only; do not copy its composition."),
            types.Part.from_bytes(data=original.read_bytes(), mime_type="image/png"),
            *([types.Part.from_text(text="Current pilot draft: preserve the entry hall, cabinet, and Quest identity while repainting the scene to obey the new v2.4 prompt."),
               types.Part.from_bytes(data=previous, mime_type="image/png")] if previous else []),
            *[
                part
                for name, sheet in sheets
                for part in (
                    types.Part.from_text(text=f"Canonical {name} character sheet; use only for identity and costume."),
                    types.Part.from_bytes(data=sheet.read_bytes(), mime_type="image/png"),
                )
            ],
        ]
    )
    response = client.models.generate_content(
        model=model,
        contents=contents,
        config=types.GenerateContentConfig(
            response_modalities=["TEXT", "IMAGE"],
            image_config=types.ImageConfig(aspect_ratio="16:9"),
        ),
    )
    parts = [part for candidate in (response.candidates or []) for part in (candidate.content.parts or [])]
    images = [part.inline_data for part in parts if part.inline_data and part.inline_data.mime_type.startswith("image/")]
    if not images or not images[-1].data:
        raise RuntimeError("Vertex AI returned no image; source painting was preserved")
    from io import BytesIO
    from PIL import Image

    with Image.open(BytesIO(images[-1].data)) as rendered:
        if rendered.width < 512 or rendered.height < 288:
            raise RuntimeError("Vertex AI returned an image too small for a room")
        normalized = BytesIO()
        rendered.convert("RGB").save(normalized, format="PNG")
        data = normalized.getvalue()
    output.parent.mkdir(parents=True, exist_ok=True)
    temporary = output.with_suffix(".png.tmp")
    temporary.write_bytes(data)
    temporary.replace(output)
    prompt_output.write_text("# Google enhanced Memory Room\n\n" + prompt + "\n")
    record_output.write_text(json.dumps({
        "itemId": room["id"], "project": project,
        "model": model, "referenceSha256": hashlib.sha256(original.read_bytes()).hexdigest(),
        "editReferenceSha256": hashlib.sha256(edit_reference.read_bytes()).hexdigest() if edit_only else None,
        "modelInputTextSha256": hashlib.sha256((edit_instruction if edit_only else prompt).encode()).hexdigest(),
        "sourcePromptSha256": hashlib.sha256(source_prompt.encode()).hexdigest(),
        "briefSha256": hashlib.sha256(brief.encode()).hexdigest(),
        "characterSheetSha256": {name: hashlib.sha256(sheet.read_bytes()).hexdigest() for name, sheet in sheets},
        "imageSha256": hashlib.sha256(data).hexdigest(),
        "promptSha256": hashlib.sha256(prompt.encode()).hexdigest(),
        "publication": "pending visual and semantic review",
    }, indent=2) + "\n")
    return str(output.relative_to(ROOT))


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    scope = parser.add_mutually_exclusive_group(required=True)
    scope.add_argument("--item-id", help="generate one catalog problem")
    scope.add_argument("--all", action="store_true", help="resume generation for every authored problem")
    parser.add_argument("--project", default=os.environ.get("GOOGLE_CLOUD_PROJECT"), required=not os.environ.get("GOOGLE_CLOUD_PROJECT"))
    parser.add_argument("--location", default="global")
    parser.add_argument("--model", default=MODEL)
    parser.add_argument("--limit", type=int, help="maximum new images in this run")
    parser.add_argument("--force", action="store_true", help="replace an existing Google draft")
    parser.add_argument("--edit-only", action="store_true", help="refine a saved draft with the brief's focused edit")
    parser.add_argument("--dry-run", action="store_true", help="validate and display the prompt without calling Google")
    args = parser.parse_args()
    if args.limit is not None and args.limit < 1:
        parser.error("--limit must be positive")
    rooms = json.loads((ROOT / "problems" / "rooms.json").read_text())
    selected = rooms if args.all else [room for room in rooms if room["id"] == args.item_id]
    if not selected:
        parser.error(f"unknown authored problem: {args.item_id}")
    if args.dry_run:
        for room in selected[: args.limit]:
            source = room_source(room)
            brief_file = source / "variants" / "brief-google-enhanced.md"
            prompt = render_prompt((source / "prompt.md").read_text(), brief_file.read_text() if brief_file.exists() else "")
            sheets = reference_sheets(prompt)
            if not (source / "room.png").is_file():
                raise FileNotFoundError(source / "room.png")
            print(f"{room['id']}: {len(prompt.split())} prompt words; {len(sheets)} character sheets; reference present")
        return 0

    from google import genai

    client = genai.Client(vertexai=True, project=args.project, location=args.location)
    generated = 0
    failed = 0
    try:
        for room in selected:
            if args.limit is not None and generated >= args.limit:
                break
            try:
                result = generate(client, room, project=args.project, model=args.model, force=args.force, edit_only=args.edit_only)
                print(f"{room['id']}: {result}", flush=True)
                if result != "already generated":
                    generated += 1
            except Exception as exc:
                failed += 1
                print(f"{room['id']}: {type(exc).__name__}: {exc}", file=sys.stderr, flush=True)
                if not args.all or failed >= 3:
                    return 1
                time.sleep(2)
    finally:
        client.close()
    print(f"Generated {generated}, failed {failed}; originals untouched.")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
