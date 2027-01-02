// @vitest-environment node

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const tokensCss = readFileSync(new URL('./memory-room-tokens.css', import.meta.url), 'utf8');
const host = new URL('../../../../../linear-bits/', import.meta.url);
const themeCss = readFileSync(
  new URL('packages/design/src/components/theme-presets.css', host),
  'utf8',
);
const cbCss = readFileSync(new URL('web/src/styles/theme-cb-layer.css', host), 'utf8');
const presets = [...themeCss.matchAll(/^:root\[data-theme='([^']+)'\]/gm)].map((m) => m[1]!);

const LANES = ['door', 'act', 'data', 'twist', 'room', 'trap', 'witness', 'turn'] as const;

type Rgba = { r: number; g: number; b: number; a: number };

/** Custom properties of the first rule whose selector list starts with `selector`. */
function declarations(css: string, selector: string): Record<string, string> {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const body = css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .match(new RegExp(`^${escaped}(?:\\s*,[^{]*)?\\s*\\{([^}]*)\\}`, 'm'))?.[1];
  if (body == null) throw new Error(`Missing rule for \`${selector}\``);
  return Object.fromEntries(
    [...body.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)].map((match) => [match[1]!, match[2]!.trim()]),
  );
}

const decode = (channel: number) =>
  channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;

const encode = (channel: number) => {
  const clamped = Math.min(1, Math.max(0, channel));
  return clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * clamped ** (1 / 2.4) - 0.055;
};

function fromOklab(lightness: number, a: number, b: number, alpha = 1): Rgba {
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return {
    r: encode(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s) * 255,
    g: encode(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s) * 255,
    b: encode(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s) * 255,
    a: alpha,
  };
}

function toOklab({ r, g, b }: Rgba): [number, number, number] {
  const [red, green, blue] = [r, g, b].map((channel) => decode(channel / 255)) as [
    number,
    number,
    number,
  ];
  const l = Math.cbrt(0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue);
  const m = Math.cbrt(0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue);
  const s = Math.cbrt(0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function splitTop(value: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < value.length; index += 1) {
    const char = value[index];
    if (char === '(') depth += 1;
    else if (char === ')') depth -= 1;
    else if (char === ',' && depth === 0) {
      parts.push(value.slice(start, index));
      start = index + 1;
    }
  }
  parts.push(value.slice(start));
  return parts.map((part) => part.trim());
}

function resolve(expression: string, vars: Record<string, string>): Rgba {
  const value = expression.trim();

  if (value.startsWith('var(')) {
    const [name, fallback] = splitTop(value.slice('var('.length, -1));
    const next = vars[name!.replace(/^--/, '')] ?? fallback;
    if (next == null) throw new Error(`Unresolved ${value}`);
    return resolve(next, vars);
  }

  if (value.startsWith('color-mix(')) {
    const [space, first, second] = splitTop(value.slice('color-mix('.length, -1));
    const parse = (side: string) => {
      const percent = side.match(/\s(\d+(?:\.\d+)?)%$/);
      return {
        color: resolve(percent ? side.slice(0, percent.index) : side, vars),
        weight: percent ? Number(percent[1]) / 100 : null,
      };
    };
    const left = parse(first!);
    const right = parse(second!);
    const leftWeight = left.weight ?? (right.weight == null ? 0.5 : 1 - right.weight);
    const rightWeight = right.weight ?? 1 - leftWeight;
    const alpha = left.color.a * leftWeight + right.color.a * rightWeight;
    if (alpha === 0) return { r: 0, g: 0, b: 0, a: 0 };
    // Premultiplied, then un-premultiplied by the result alpha: this is what
    // makes `…, transparent)` a fade, not a darken.
    const mix = (one: readonly number[], two: readonly number[]) =>
      one.map(
        (channel, index) =>
          (channel * left.color.a * leftWeight + two[index]! * right.color.a * rightWeight) / alpha,
      ) as [number, number, number];
    if (space === 'in oklab') {
      return fromOklab(...mix(toOklab(left.color), toOklab(right.color)), alpha);
    }
    expect(space).toBe('in srgb');
    const [r, g, b] = mix(
      [left.color.r, left.color.g, left.color.b],
      [right.color.r, right.color.g, right.color.b],
    );
    return { r, g, b, a: alpha };
  }

  if (value.startsWith('oklch(')) {
    const [lightness, chroma, hue] = value.slice('oklch('.length, -1).split(/\s+/).map(Number) as [
      number,
      number,
      number,
    ];
    return fromOklab(
      lightness,
      chroma * Math.cos((hue * Math.PI) / 180),
      chroma * Math.sin((hue * Math.PI) / 180),
    );
  }
  if (value === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };

  const hex = value.match(/^#([\da-f]{6})$/i);
  if (!hex) throw new Error(`Unsupported colour \`${value}\``);
  const [r, g, b] = hex[1]!.match(/.{2}/g)!.map((pair) => Number.parseInt(pair, 16)) as [
    number,
    number,
    number,
  ];
  return { r, g, b, a: 1 };
}

function over(top: Rgba, bottom: Rgba): Rgba {
  return {
    r: top.r * top.a + bottom.r * (1 - top.a),
    g: top.g * top.a + bottom.g * (1 - top.a),
    b: top.b * top.a + bottom.b * (1 - top.a),
    a: 1,
  };
}

function relativeLuminance({ r, g, b }: Rgba): number {
  const [red, green, blue] = [r, g, b].map((channel) => decode(channel / 255));
  return 0.2126 * red! + 0.7152 * green! + 0.0722 * blue!;
}

function contrastRatio(first: Rgba, second: Rgba): number {
  const [lighter, darker] = [relativeLuminance(first), relativeLuminance(second)].sort(
    (a, b) => b - a,
  );
  return (lighter! + 0.05) / (darker! + 0.05);
}

const roomVars = declarations(tokensCss, '.memory-rooms-page');

/**
 * The lane badges (ribbon key, LensBar chip, lens badge, plaque TURN) set
 * micro-size `-ink` type on the lane's own `-soft` wash, which sits on the
 * surface or on surface-2 — normal-size text, so the 4.5:1 floor applies.
 */
describe.each(['light', 'dark'] as const)('%s-theme sign lane ink', (mode) => {
  const suffix = mode === 'dark' ? '.dark' : '';
  const cb = declarations(cbCss, `:root.cb${suffix}[data-theme]`);

  it.each(presets)('%s keeps badges readable with and without colour-blind mode', (preset) => {
    const base = declarations(themeCss, `:root${suffix}[data-theme='${preset}']`);
    for (const colorBlind of [false, true]) {
      const vars = { ...base, ...(colorBlind ? cb : {}), ...roomVars };
      for (const lane of LANES) {
        const ink = resolve(vars[`mroom-lane-${lane}-ink`]!, vars);
        const soft = resolve(vars[`mroom-lane-${lane}-soft`]!, vars);
        expect(ink.a).toBe(1);
        for (const ground of ['bg', 'surface', 'surface-2']) {
          const wash = over(soft, resolve(vars[ground]!, vars));
          const context = `${lane} on ${ground}, colour-blind mode ${colorBlind}`;
          expect(contrastRatio(ink, wash), context).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  });
});
