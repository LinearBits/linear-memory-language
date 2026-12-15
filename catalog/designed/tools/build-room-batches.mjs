import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import { createHash } from "node:crypto";

const designedAssetRoot = new URL("../", import.meta.url).pathname;
const problemsRoot = join(designedAssetRoot, "problems");
const extendedMode = process.argv.includes("--extended");
const outputRoot = join(
  designedAssetRoot,
  "batch-prompts",
  extendedMode ? "extended-rooms" : "rooms",
);
const sceneIndexPath = join(problemsRoot, "BY-SCENE.md");
const batchSize = 20;
const requestedBatchNumber = Number(process.argv.find((arg) => /^\d+$/.test(arg)) ?? 1);

function sha256(filePath) {
  return createHash("sha256").update(readFileSync(filePath)).digest("hex");
}

function orderedRoomPromptPaths() {
  const sceneIndex = readFileSync(sceneIndexPath, "utf8");
  const kitRows = [...sceneIndex.matchAll(
    /^\| \[`[^`]+` \/ `[^`]+`\]\(\.\/([^\n)]+\/README\.md)\) \| \d+ \|/gm,
  )];
  const roomPaths = [];

  for (const row of kitRows) {
    const kitReadmePath = join(problemsRoot, row[1]);
    const kitReadme = readFileSync(kitReadmePath, "utf8");
    const roomsSection = kitReadme.slice(kitReadme.indexOf("## Rooms"));
    for (const room of roomsSection.matchAll(/^- \[[^\]]+\]\(\.\/([^\n)]+\/prompt\.md)\)/gm)) {
      roomPaths.push(resolve(dirname(kitReadmePath), room[1]));
    }
  }

  const uniquePaths = [...new Set(roomPaths)];
  if (roomPaths.length !== 381 || uniquePaths.length !== 381) {
    throw new Error(`Expected 381 unique room prompts, found ${roomPaths.length}/${uniquePaths.length}`);
  }
  for (const promptPath of uniquePaths) {
    if (!existsSync(promptPath)) throw new Error(`Missing room prompt: ${promptPath}`);
  }
  return uniquePaths;
}

function extractSection(source, startHeading, endHeading, sourcePath) {
  const start = source.indexOf(startHeading);
  const end = source.indexOf(endHeading, start);
  if (start < 0 || end < 0) throw new Error(`Missing section in ${sourcePath}`);
  return source.slice(start, end);
}

function roomReferences(source, promptPath) {
  const section = extractSection(
    source,
    "## Assets this room uses",
    "## Render prompt",
    promptPath,
  );
  const references = new Map();

  for (const link of section.matchAll(/\]\(([^)]+)\)/g)) {
    const linkedPath = resolve(dirname(promptPath), link[1]);
    const normalized = linkedPath.split(sep).join("/");
    let category;
    let sheetPath;

    if (normalized.includes("/assets/")) {
      category = basename(dirname(dirname(linkedPath)));
      sheetPath = join(dirname(linkedPath), "sheet.png");
    } else if (normalized.includes("/memory-language/characters/")) {
      category = "characters";
      sheetPath = join(dirname(linkedPath), "sheet.png");
    } else {
      continue;
    }

    const id = basename(dirname(linkedPath));
    if (!existsSync(sheetPath)) throw new Error(`Missing @${id} reference sheet: ${sheetPath}`);
    const existing = references.get(id);
    if (existing && existing.sheetPath !== sheetPath) {
      throw new Error(`Reference ID collision for @${id}`);
    }
    references.set(id, { id, category, sheetPath });
  }

  if (!references.size) throw new Error(`No upload references found in ${promptPath}`);
  return [...references.values()];
}

function renderPrompt(source, promptPath) {
  const section = extractSection(source, "## Render prompt", "## Recall probe", promptPath);
  const match = section.match(/```\s*\n([\s\S]*?)\n```/);
  if (!match) throw new Error(`Missing fenced render prompt in ${promptPath}`);
  return match[1].trim();
}

function referenceBlock(references) {
  const labels = {
    parents: "PARENT ROOM — EDIT TARGET",
    settings: "SETTING",
    beacons: "BEACONS",
    props: "PROPS",
    channels: "CHANNELS",
    characters: "CHARACTERS",
  };
  const order = ["parents", "settings", "beacons", "props", "characters", "channels"];
  const lines = order.flatMap((category) => {
    const names = references
      .filter((reference) => reference.category === category)
      .map((reference) => `@${reference.id}`);
    return names.length ? [`${labels[category]}: ${names.join(" ")}`] : [];
  });
  return `[UPLOADED REFERENCES — EXACT CANON]\n${lines.join("\n")}\nUse every @ reference as the immutable visual source of truth. Match its identity, silhouette, materials, proportions, costume, and colors exactly; do not redesign or rename it.`;
}

function annotateAssetNames(prompt, references) {
  return references
    .filter((reference) => reference.category !== "characters")
    .sort((a, b) => b.id.length - a.id.length)
    .reduce((annotated, reference) => {
      const escapedId = reference.id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return annotated.replace(
        new RegExp(`(?<!@)\\b${escapedId}\\b`, "g"),
        `@${reference.id}`,
      );
    }, prompt);
}

function roomSpec(source, promptPath) {
  const section = extractSection(source, "## Room spec", "## Assets this room uses", promptPath);
  const match = section.match(/```json\s*\n([\s\S]*?)\n```/);
  if (!match) throw new Error(`Missing room spec JSON in ${promptPath}`);
  return JSON.parse(match[1]);
}

function completeReferenceInstructions(prompt, spec, references) {
  const additions = references
    .filter((reference) => reference.category === "props" && !prompt.includes(reference.id))
    .map((reference) => {
      const prop = spec.props?.find(({ id }) => id === reference.id);
      if (!prop?.where) throw new Error(`Missing placement for @${reference.id} in ${spec.id}`);
      return `[REFERENCE:@${reference.id}] @${reference.id}: ${prop.where}`;
    });

  let completed = prompt;
  if (additions.length) {
    const dataIndex = completed.indexOf("[DATA]");
    if (dataIndex < 0) throw new Error(`Missing [DATA] block in ${spec.id}`);
    completed = `${completed.slice(0, dataIndex)}${additions.join("\n\n")}\n\n${completed.slice(dataIndex)}`;
  }

  const channelIds = new Set(
    references.filter(({ category }) => category === "channels").map(({ id }) => id),
  );
  if (channelIds.has("difficulty-rug") && !completed.includes("[RUG]")) {
    completed += "\n\n[RUG] Place @difficulty-rug underfoot exactly as shown in its uploaded reference, neutral and understated, partly beneath the furniture.";
  }
  if (channelIds.has("difficulty-rug") && !/\[RUG\][^\n]*@difficulty-rug/.test(completed)) {
    completed = completed.replace("[RUG]", "[RUG] Match @difficulty-rug exactly.");
  }
  if (channelIds.has("climb-picture") && !completed.includes("[CLIMB]")) {
    completed += `\n\n[CLIMB] Place @climb-picture modestly on a side wall as unlit hallway art representing ${spec.climb?.complexity ?? "the stated complexity"}; nothing in the room refers to it.`;
  }
  if (channelIds.has("climb-picture") && !/\[CLIMB\][^\n]*@climb-picture/.test(completed)) {
    completed = completed.replace("[CLIMB]", "[CLIMB] Match @climb-picture exactly.");
  }
  if (channelIds.has("trap-door") && !completed.includes("[TRAP]")) {
    if (!spec.trap) throw new Error(`Missing trap meaning in ${spec.id}`);
    completed += `\n\n[TRAP] In the flanking wall beside the entry, half-caught at one near edge of the frame: one @trap-door, still, dull, and background-only. (${spec.trap})`;
  }
  if (channelIds.has("trap-door") && !/\[TRAP\][^\n]*@trap-door/.test(completed)) {
    completed = completed.replace("[TRAP]", "[TRAP] Match @trap-door exactly.");
  }
  return completed;
}

function safetyNormalizePrompt(prompt) {
  return prompt
    .replace(
      /both wrists deep in the opening/gi,
      "both hands safely working above a fully opened, powered-off demonstration tray; wrists outside the machine",
    )
    .replace(
      /Frozen with both wrists inside the ([^,;.—]+)/g,
      "Working calmly with both hands safely above the fully opened, powered-off $1",
    )
    .replace(
      /Both wrists (?:deep in|inside|in) the ([^,;.—]+)/g,
      "Both hands safely arranging pieces above the fully opened, powered-off $1",
    )
    .replace(
      /Wrists (?:deep in|inside|in) the ([^,;.—]+)/g,
      "Hands safely arranging pieces above the fully opened, powered-off $1",
    )
    .replace(/head tilted into it/gi, "gaze directed into it")
    .replace(/head tilted into the panel as if listening/gi, "gaze directed toward the panel")
    .replace(/powered-off open panel/gi, "powered-off demonstration tray")
    .replace(/weight on the elbows/gi, "weight balanced at the bench")
    .replace(/head and chest snapped toward/gi, "head and chest turned quickly toward")
    .replace(/chest snapped toward/gi, "chest turned quickly toward")
    .replace(
      /arms at least three times canon length, elbows locked/gi,
      "painless magical telescoping sleeve-and-glove extensions reaching at least three times canon length; the character's normal arms remain relaxed",
    )
    .replace(/elbows locked/gi, "extensions held straight and comfortable")
    .replace(/elbow-locked/gi, "held straight and comfortable")
    .replace(
      /child-sized, child-shaped flat cut-out silhouette/gi,
      "small stylized flat cut-out mascot silhouette",
    )
    .replace(/pickaxe mid-swing at/gi, "pickaxe working safely against the inanimate stone at")
    .replace(/pickaxe mid-swing into/gi, "pickaxe working safely against")
    .replace(/a tunnel mouth broken through the floor/gi, "a safely railed tabletop tunnel diorama beside the bench")
    .replace(/standing upright under his wrist/gi, "standing upright at the panel's far side, clear of his hands")
    .replace(/The c-a drawer around his wrists/gi, "The c-a drawer in front of him")
    .replace(/right under his wrists/gi, "inside the clear panel after his hands withdraw")
    .replace(/the whole rack re-grades itself around his wrists/gi, "the enclosed rack gently re-grades after his hands withdraw")
    .replace(/Under his wrists/gi, "Behind the clear panel after his hands withdraw")
    .replace(/tied by a short cord/gi, "paired by a short colored guide line")
    .replace(/on a short cord/gi, "linked by a short colored guide line")
    .replace(/beneath it on a cord/gi, "beneath it linked by a colored guide line")
    .replace(/lashed with one short slack cord/gi, "paired by one short colored guide line")
    .replace(/short-cord pouch/gi, "pouch linked by a short colored guide line")
    .replace(/a cord still runs both ways/gi, "a colored guide line still runs both ways")
    .replace(/Three lashed pairs/gi, "Three paired sets")
    .replace(/spring taut on their cords/gi, "align as their colored guide lines straighten")
    .replace(/drags the whole miniature chain/gi, "slides the whole miniature chain")
    .replace(/swings shut like a gate arm across/gi, "folds upright as a stationary no-space marker beside")
    .replace(/swing together and fuse into one heavier tag in her palm/gi, "glide together and settle as one heavier tag on a tray clear of her hands")
    .replace(/Every disc he feeds splits cleanly in two in his fingers/gi, "Every disc remains whole and glides onto one mirrored shelf after his hands withdraw")
    .replace(/rails erasing themselves under his palm/gi, "nonmatching rails fading to bare wood in their rack after his hands withdraw")
    .replace(/pair sliding off the bench edge/gi, "pair sliding into a padded catch tray")
    .replace(/shatters at its blank spacers/gi, "separates cleanly at its blank spacers above a catch tray")
    .replace(/loose tiles flying/gi, "loose tiles gliding gently")
    .replace(/springs back into her palm/gi, "slides gently back into the input tray, clear of her hands")
    .replace(/fuse into one long hook under his fingers/gi, "align into one long hook on the covered panel after his hands withdraw")
    .replace(/splits the drawer under her hands/gi, "splits the drawer on the covered panel after her hands withdraw")
    .replace(/laid bare under his hands/gi, "visible in front of him")
    .replace(/under her reaching hand/gi, "after her hands withdraw")
    .replace(/slides itself under his hands/gi, "glides along a covered track after his hands withdraw")
    .replace(/each time her fingers reach past them/gi, "after her hands withdraw")
    .replace(/arms juggling in the panel/gi, "hands sorting lightweight parts above the tray")
    .replace(/steam or frost on it; one bare hand on it/gi, "a harmless blue or orange indicator glow behind clear glass; one gloved hand points without touching")
    .replace(/one hand flat on the middle jar/gi, "one gloved hand pointing to the middle jar")
    .replace(/frosted partition/gi, "blue-lit partition")
    .replace(/Too cold: leaning in/gi, "Curious focus: leaning in slightly")
    .replace(/the steaming half/gi, "the orange-lit half")
    .replace(/Too hot: head jerked back/gi, "Curious focus: head tilted back slightly")
    .replace(/frost-rimed to steaming/gi, "blue-lit to orange-lit");
}

function sceneSafetyBlock() {
  return `[SCENE SAFETY]
Friendly educational fantasy. All devices are powered-off teaching displays. All magical prop motion is slow, weightless, and harmless; posed contact never traps, pulls, heats, or injures. Tools touch only inanimate materials. Extended arms are painless sleeve-and-glove magic with normal relaxed anatomy. Mild comic surprise is allowed; no pain, panic, restraint, threat, fighting, or danger.`;
}

function extensionContract(parentId) {
  return `[EXTENSION CONTRACT — EDIT THE PARENT, DO NOT REDESIGN IT]
Treat @${parentId} as the parent room and edit target. The new room must be a believable architectural extension of that exact place, not a fresh alternate scene.

Preserve the parent room's correct setting identity, central algorithm mnemonic, character identities and costumes, material palette, lighting direction, exact input/output data, oddity, rug difficulty, climb picture, and trap-door state. If a visible detail in the parent contradicts the supplied room spec, repair that detail so the code idea becomes inferable; the supplied spec wins.

Make the room feel wider and deeper while keeping a 16:9 plate: move the doorway camera farther back with a wider field of view, reveal more of both side walls and the floor threshold, and build a clear foreground, midground, and background. Keep the original mnemonic cluster large and readable in the midground. Extend existing architecture and furniture naturally; never replace the room type.

Add only useful detail: restore any supplied canon prop, character, data state, implementation cue, or safety element that is missing or unclear in the parent. A supplied support character may be added only when their body action materially improves recall; never add a decorative crowd, duplicate a character, invent a new technique, or introduce an unreferenced character.

The result must contain one coherent scene, not a collage, split screen, reference sheet, before/after pair, or inset. No labels, captions, filename, watermark, explanatory text, or extra symbols. Keep every @ reference exact. The finished image should look like the same room after a careful architectural expansion and mnemonic enrichment.`;
}

function roomIdentity(promptPath) {
  const parts = relative(problemsRoot, promptPath).split(sep);
  if (parts.length !== 4 || parts[3] !== "prompt.md") {
    throw new Error(`Unexpected room prompt path: ${promptPath}`);
  }
  const [setting, kit, roomId] = parts;
  return {
    setting,
    kit,
    roomId,
    outputName: `${setting}__${kit}__${roomId}${extendedMode ? "__extended" : ""}.png`,
    destination: extendedMode
      ? join("problems", setting, kit, roomId, "variants", "room-extended.png")
      : join("problems", setting, kit, roomId, "room.png"),
    parentImage: join("problems", setting, kit, roomId, "room.png"),
  };
}

const roomPaths = orderedRoomPromptPaths();
const batches = Array.from(
  { length: Math.ceil(roomPaths.length / batchSize) },
  (_, index) => roomPaths.slice(index * batchSize, (index + 1) * batchSize),
);

if (!Number.isInteger(requestedBatchNumber) || requestedBatchNumber < 1 || requestedBatchNumber > batches.length) {
  throw new Error(`Batch number must be between 1 and ${batches.length}`);
}

mkdirSync(outputRoot, { recursive: true });

for (const [batchIndex, promptPaths] of batches.entries()) {
  if (batchIndex + 1 !== requestedBatchNumber) continue;
  const batchNumber = String(batchIndex + 1).padStart(2, "0");
  const batchRoot = join(outputRoot, `batch-${batchNumber}`);
  const uploadsRoot = join(batchRoot, "uploads");
  rmSync(uploadsRoot, { recursive: true, force: true });
  mkdirSync(uploadsRoot, { recursive: true });
  const jobs = [];
  const batchReferences = new Map();

  for (const promptPath of promptPaths) {
    const source = readFileSync(promptPath, "utf8");
    const identity = roomIdentity(promptPath);
    const references = roomReferences(source, promptPath);
    const spec = roomSpec(source, promptPath);
    if (extendedMode) {
      const parentPath = join(dirname(promptPath), "room.png");
      if (!existsSync(parentPath)) throw new Error(`Missing parent room image: ${parentPath}`);
      identity.parentSha256 = sha256(parentPath);
      references.unshift({
        id: `parent-${identity.roomId}`,
        category: "parents",
        sheetPath: parentPath,
      });
    }
    for (const reference of references) batchReferences.set(reference.id, reference);
    jobs.push({
      ...identity,
      sourcePrompt: relative(designedAssetRoot, promptPath),
      references,
      prompt: safetyNormalizePrompt(annotateAssetNames(
        completeReferenceInstructions(renderPrompt(source, promptPath), spec, references),
        references,
      )),
    });
  }

  for (const reference of batchReferences.values()) {
    copyFileSync(reference.sheetPath, join(uploadsRoot, `${reference.id}.png`));
  }

  const promptJobs = jobs.map((job, index) => `## IMAGE ${String(index + 1).padStart(2, "0")}/${String(jobs.length).padStart(2, "0")} — ${job.roomId}

FILE NAME: ${job.outputName}
DESTINATION: ${job.destination}

\`\`\`text
Generate an image of a Big O City memory room and name it ${job.outputName}.
The name is download metadata only. Save the result with this exact name; never draw the name inside the image.

${referenceBlock(job.references)}

${sceneSafetyBlock()}

${extendedMode ? extensionContract(`parent-${job.roomId}`) : ""}

${job.prompt}
\`\`\``).join("\n\n---\n\n");

  const batchPrompt = `# ${extendedMode ? "Extended room" : "Room image"} batch ${batchIndex + 1} of ${batches.length}

Upload every PNG from \`uploads/\` before submitting this prompt, following \`upload-order.txt\`, and confirm the full reference count is attached. The uploaded filenames are exact canonical IDs, and every \`@name\` below refers to the matching file.

Generate exactly ${jobs.length} separate 16:9 ${extendedMode ? "parent-preserving extended room" : "room"} images, one per numbered job, in order. Never merge jobs into a collage or contact sheet. Return every result as a separately downloadable PNG using its exact FILE NAME. Continue automatically until the batch is complete. If one job cannot be generated, report that IMAGE number, continue with every remaining job, and never repeat completed images.

${promptJobs}
`;
  writeFileSync(join(batchRoot, "batch-prompt.md"), batchPrompt);

  const orderedReferences = [...batchReferences.values()]
    .sort((a, b) => a.id.localeCompare(b.id));
  const uploadManifest = orderedReferences
    .map((reference) => `${reference.id}.png -> @${reference.id}`)
    .join("\n");
  writeFileSync(join(batchRoot, "upload-manifest.txt"), `${uploadManifest}\n`);
  writeFileSync(
    join(batchRoot, "upload-order.txt"),
    `Upload all ${orderedReferences.length} references before pasting batch-prompt.md:\n${orderedReferences
      .map((reference, index) => `${index + 1}. ${reference.id}.png -> @${reference.id}`)
      .join("\n")}\n`,
  );
  writeFileSync(
    join(batchRoot, "manifest.json"),
    `${JSON.stringify({
      batch: batchIndex + 1,
      mode: extendedMode ? "extended" : "canonical",
      images: jobs.length,
      jobs: jobs.map(({ prompt, references, ...job }) => ({
        ...job,
        references: references.map(({ id, category }) => ({ id, category })),
      })),
    }, null, 2)}\n`,
  );
}

const indexRows = batches.map((batch, index) => {
  const first = roomIdentity(batch[0]);
  const last = roomIdentity(batch.at(-1));
  return `| ${index + 1} | ${batch.length} | \`batch-${String(index + 1).padStart(2, "0")}/batch-prompt.md\` | ${first.setting}/${first.kit}/${first.roomId} | ${last.setting}/${last.kit}/${last.roomId} |`;
}).join("\n");
writeFileSync(
  join(outputRoot, "README.md"),
  `# ${extendedMode ? "Extended room" : "Room generation"} batches\n\nRooms are ordered by scene-kit reuse priority from \`problems/BY-SCENE.md\`, 20 images per batch. Each materialized batch contains its own deduplicated \`uploads/\` folder with exact canonical filenames and matching \`@name\` prompt references.${extendedMode ? " Every extended job includes its existing room.png as the edit target and writes non-destructively to variants/room-extended.png." : ""}\n\nBuild the next batch with \`node catalog/designed/tools/build-room-batches.mjs <batch-number>${extendedMode ? " --extended" : ""}\`.\n\n| Batch | Images | Prompt | First room | Last room |\n| ---: | ---: | --- | --- | --- |\n${indexRows}\n`,
);

console.log(JSON.stringify({
  rooms: roomPaths.length,
  batches: batches.map((batch) => batch.length),
  materializedBatch: requestedBatchNumber,
  mode: extendedMode ? "extended" : "canonical",
  outputRoot,
}));
