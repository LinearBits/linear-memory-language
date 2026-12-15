import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const designedAssetRoot = new URL("../", import.meta.url).pathname;
const assetsRoot = join(designedAssetRoot, "assets");
const outputRoot = join(designedAssetRoot, "batch-prompts", "non-rooms");
const categories = ["settings", "beacons", "props"];
const batchSize = 20;

function extractReferencePrompt(source, promptPath) {
  const sectionStart = source.indexOf("## RENDER PROMPT — reference sheet");
  const sectionEnd = source.indexOf("## RENDER PROMPT — in-situ plate", sectionStart);
  if (sectionStart < 0 || sectionEnd < 0) {
    throw new Error(`Missing reference-sheet section: ${promptPath}`);
  }

  return source
    .slice(sectionStart, sectionEnd)
    .split("\n")
    .slice(1)
    .filter((line) => line.trim() !== "```")
    .join("\n")
    .trim();
}

const jobs = categories.flatMap((category) => {
  const categoryRoot = join(assetsRoot, category);
  return readdirSync(categoryRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const assetRoot = join(categoryRoot, entry.name);
      const promptPath = join(assetRoot, "prompt.md");
      const sheetPath = join(assetRoot, "sheet.png");
      if (!existsSync(promptPath) || existsSync(sheetPath)) return [];

      return [{
        category,
        id: entry.name,
        destination: relative(designedAssetRoot, sheetPath),
        downloadName: `${category}__${entry.name}.png`,
        prompt: extractReferencePrompt(readFileSync(promptPath, "utf8"), promptPath),
      }];
    });
});

const batches = Array.from(
  { length: Math.ceil(jobs.length / batchSize) },
  (_, index) => jobs.slice(index * batchSize, (index + 1) * batchSize),
);

mkdirSync(outputRoot, { recursive: true });

const sharedInstructions = (count) => `You are running a batch of ${count} independent image-generation jobs.

Generate exactly ${count} separate images, one image per numbered job, in the listed order. Never merge jobs into a collage, contact sheet, grid, room, or multi-asset scene. Each job already describes a single reference sheet and may contain multiple views of that one asset; keep those views together in that job's one image.

Output requirements for every job:
- 16:9 landscape, 2K, PNG.
- Preserve the supplied house style, subject, materials, proportions, states, and negative rules.
- Plain neutral studio ground only; these are asset reference sheets, not rooms.
- No title, filename, caption, view label, state label, legend, dimensions, measurement lines, UI, prompt text, border, or watermark.
- Do not invent text. Only intrinsic glyphs explicitly required by the job are allowed.
- Return each result as a separately downloadable image and use its requested DOWNLOAD NAME when supported.
- After each render, continue automatically to the next numbered job until the batch is complete.

If the interface stops early, resume from the first unfinished IMAGE number without repeating completed images.`;

for (const [batchIndex, batch] of batches.entries()) {
  const batchNumber = String(batchIndex + 1).padStart(2, "0");
  const jobsMarkdown = batch.map((job, jobIndex) => {
    const imageNumber = String(jobIndex + 1).padStart(2, "0");
    return `## IMAGE ${imageNumber}/${String(batch.length).padStart(2, "0")} — ${job.category}/${job.id}

DOWNLOAD NAME: \`${job.downloadName}\`
DESTINATION: \`${job.destination}\`

\`\`\`text
Generate an image of an asset reference sheet and name it ${job.downloadName}.
The name is download metadata only. Never draw the name inside the image.

${job.prompt}

[ABSOLUTE OUTPUT RULE] Render only this asset reference sheet. Do not print titles, captions, view names, state names, dimensions, measurements, scale values, legends, filenames, prompt tokens, UI, or watermarks. Keep clean neutral spacing between views.
\`\`\``;
  }).join("\n\n---\n\n");

  const batchPath = join(outputRoot, `batch-${batchNumber}.md`);
  writeFileSync(
    batchPath,
    `# Non-room asset batch ${batchIndex + 1} of ${batches.length}\n\n${sharedInstructions(batch.length)}\n\n---\n\n${jobsMarkdown}\n`,
  );
}

const batchRows = batches.map((batch, index) => {
  const first = batch.at(0);
  const last = batch.at(-1);
  return `| ${index + 1} | ${batch.length} | \`batch-${String(index + 1).padStart(2, "0")}.md\` | ${first.category}/${first.id} | ${last.category}/${last.id} |`;
}).join("\n");

writeFileSync(
  join(outputRoot, "README.md"),
  `# Non-room image-generation batches\n\nThis queue contains only missing unified asset sheets from \`assets/settings\`, \`assets/beacons\`, and \`assets/props\`. It excludes problem rooms and already existing \`sheet.png\` files.\n\n| Batch | Images | Prompt | First asset | Last asset |\n| ---: | ---: | --- | --- | --- |\n${batchRows}\n\nAfter downloading an image, rename it to \`sheet.png\` and place it at the DESTINATION shown above that job. Re-run \`node catalog/designed/tools/build-non-room-batches.mjs\` to rebuild the queue without completed sheets.\n`,
);

console.log(JSON.stringify({ jobs: jobs.length, batches: batches.map((batch) => batch.length), outputRoot }));
