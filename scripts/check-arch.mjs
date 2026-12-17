#!/usr/bin/env node
/**
 * Frontend architecture gate for memory-language/web:
 *  1. Module isolation: web/modules/<domain>/<id>/ imports only the SDK, React and
 *     lucide-react, and never escapes its own folder; a manifest may lazy-load the
 *     pages of the city and palaces app folders (MODULE_PAGE_LOADS).
 *  2. Review console isolation: web/memoryPlatform/ never imports the sealed @admin
 *     app or another sibling suite, and never escapes its folder.
 *  3. Layer order inside web/apps/memory-language/: chrome <- reader <- rooms <- house <- similar,
 *     and chrome <- city, palaces (LAYER_ALLOW below); the app never imports the
 *     review console.
 *  4. Host seams only: `@/` imports stay within @/lib, @/platform, @/design and
 *     @/shell; older imports are frozen in hostImportBaseline.json.
 *
 * Zero circular imports, the shrink-only file-size ratchet and the frozen-import
 * ratchet come from `runSuiteArchGate` in @linearbits/arch-tools, loaded through
 * its package export map in the linear-bits checkout beside this repository.
 * `--prune-frozen-imports` drops baseline entries that are no longer used.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { FILE_SIZE_RATCHET, MAX_PRODUCTION_FILE_LINES } from './fileSizeRatchet.mjs';

const SCRIPTS_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(SCRIPTS_DIR, '..');
const WORKSPACE_DIR = path.dirname(ROOT_DIR);
const WEB_DIR = path.join(ROOT_DIR, 'web');
const APP_DIR = path.join(WEB_DIR, 'apps', 'memory-language');
const PLATFORM_DIR = path.join(WEB_DIR, 'memoryPlatform');
const MODULES_DIR = path.join(WEB_DIR, 'modules');
const ARCH_TOOLS_DIR = fs.existsSync(
  path.join(WORKSPACE_DIR, 'linear-bits', 'packages', 'arch-tools', 'package.json'),
)
  ? path.join(WORKSPACE_DIR, 'linear-bits', 'packages', 'arch-tools')
  : path.join(WORKSPACE_DIR, 'linear-bits', 'packages', 'arch-tools');

async function importArchTools(subpath) {
  const manifest = path.join(ARCH_TOOLS_DIR, 'package.json');
  if (!fs.existsSync(manifest)) {
    console.error(
      `memory-language web arch check needs linear-bits checked out beside linear-memory-language (${ARCH_TOOLS_DIR}).`,
    );
    process.exit(1);
  }
  const entry = JSON.parse(fs.readFileSync(manifest, 'utf8')).exports?.[subpath];
  if (!entry) {
    console.error(
      `@linearbits/arch-tools in ${ARCH_TOOLS_DIR} has no "${subpath}" export; update linear-bits.`,
    );
    process.exit(1);
  }
  return import(pathToFileURL(path.join(ARCH_TOOLS_DIR, entry)).href);
}

const { hostAliasClassifier, runSuiteArchGate } = await importArchTools('./suite-gate');

const ALLOWED_MODULE_EXTERNALS = new Set([
  'react',
  'react/jsx-runtime',
  'lucide-react',
  '@linearbits/sdk',
  '@linearbits/sdk/ui',
]);

/** Page modules a manifest's `load: () => import(...)` may name. */
const MODULE_PAGE_LOADS = /^@memory\/(?:city|palaces)\/pages\/[A-Za-z]+$/;

const OTHER_SUITES = ['@admin', '@erp', '@erp-platform', '@jobs', '@jobs-platform'];

/** The app folders each app folder may import (host `@/` seams are ratcheted separately). */
const LAYER_ALLOW = {
  reader: new Set(['chrome']),
  rooms: new Set(['reader']),
  house: new Set(['chrome', 'rooms', 'reader']),
  similar: new Set(['house', 'rooms', 'reader']),
  chrome: new Set(),
  city: new Set(['chrome']),
  palaces: new Set(['chrome']),
};

const relOf = (file) => path.relative(WEB_DIR, file).replace(/\\/g, '/');
const inside = (dir, target) => target === dir || target.startsWith(dir + path.sep);
const otherSuite = (spec) =>
  OTHER_SUITES.find((alias) => spec === alias || spec.startsWith(`${alias}/`));

function appLayer(absPath) {
  const [first, ...rest] = path.relative(APP_DIR, absPath).split(path.sep);
  return rest.length ? first : 'root';
}

function targetLayer(fromFile, spec) {
  if (spec.startsWith('@memory/')) return spec.slice('@memory/'.length).split('/')[0];
  if (!spec.startsWith('.')) return null;
  const resolved = path.resolve(path.dirname(fromFile), spec);
  // The public scene host ships with the standalone city, including detached exports.
  if (resolved === path.join(ROOT_DIR, 'city/src/RoomSceneHost')) return 'city';
  if (!inside(APP_DIR, resolved)) return 'outside';
  const [first] = path.relative(APP_DIR, resolved).split(path.sep);
  return first;
}

function checkModuleFile(file, rel, specs) {
  const violations = [];
  const [domain, id] = path.relative(MODULES_DIR, file).split(path.sep);
  const moduleDir = path.join(MODULES_DIR, domain, id);
  for (const spec of specs) {
    if (spec.startsWith('.')) {
      if (!inside(moduleDir, path.resolve(path.dirname(file), spec))) {
        violations.push(`module-isolation: ${rel} escapes module directory via "${spec}"`);
      }
    } else if (
      !ALLOWED_MODULE_EXTERNALS.has(spec) &&
      !spec.startsWith('node:') &&
      !MODULE_PAGE_LOADS.test(spec)
    ) {
      violations.push(`module-isolation: ${rel} imports disallowed specifier "${spec}"`);
    }
  }
  return violations;
}

function checkPlatformFile(file, rel, specs) {
  const violations = [];
  for (const spec of specs) {
    const suite = otherSuite(spec);
    if (suite) {
      violations.push(`memory-platform-isolation: ${rel} must not import ${suite} ("${spec}")`);
    } else if (
      spec.startsWith('.') &&
      !inside(PLATFORM_DIR, path.resolve(path.dirname(file), spec))
    ) {
      violations.push(`memory-platform-isolation: ${rel} escapes memoryPlatform via "${spec}"`);
    }
  }
  return violations;
}

function checkAppFile(file, rel, specs) {
  const fromLayer = appLayer(file);
  const allowed = LAYER_ALLOW[fromLayer];
  if (!allowed) return [`layer: ${rel} lives outside the known app folders ("${fromLayer}")`];
  const violations = [];
  for (const spec of specs) {
    const suite =
      otherSuite(spec) ?? (spec.startsWith('@memory-platform/') ? '@memory-platform' : null);
    if (suite) {
      violations.push(`layer: ${rel} must not import ${suite} ("${spec}")`);
      continue;
    }
    const to = targetLayer(file, spec);
    if (!to || to === fromLayer) continue;
    if (!allowed.has(to)) {
      violations.push(`layer: ${rel} (${fromLayer} -> ${to}) disallowed import "${spec}"`);
    }
  }
  return violations;
}

function checkFile({ absPath, specs }) {
  const rel = relOf(absPath);
  if (inside(MODULES_DIR, absPath)) return checkModuleFile(absPath, rel, specs);
  if (inside(PLATFORM_DIR, absPath)) return checkPlatformFile(absPath, rel, specs);
  if (inside(APP_DIR, absPath)) return checkAppFile(absPath, rel, specs);
  return [];
}

process.exitCode = runSuiteArchGate({
  name: 'memory-language web',
  webDir: WEB_DIR,
  boundaryRoot: WORKSPACE_DIR,
  aliases: {
    '@memory/': APP_DIR,
    '@memory-platform/': PLATFORM_DIR,
  },
  exts: new Set(['.ts', '.tsx', '.mts', '.cts']),
  skipDirs: ['node_modules', 'dist'],
  checkFile,
  fileSize: {
    ratchet: FILE_SIZE_RATCHET,
    maxLines: MAX_PRODUCTION_FILE_LINES,
    staleWhenMissing: false,
  },
  frozenImports: [
    {
      name: 'host-internal',
      classify: hostAliasClassifier({ allow: ['lib', 'platform', 'design', 'shell'] }),
      baselineFile: path.join(SCRIPTS_DIR, 'hostImportBaseline.json'),
      hint: 'Import only the host seams (@/lib, @/platform, @/design, @/shell/<slice>); promote what you need into a seam.',
    },
  ],
});
