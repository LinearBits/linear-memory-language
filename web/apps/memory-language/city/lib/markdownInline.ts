/** The inline marks of the grammar's Markdown: strong, emphasis, code spans, and links. */

export type Inline =
  | { readonly type: 'text'; readonly text: string }
  | { readonly type: 'strong'; readonly children: readonly Inline[] }
  | { readonly type: 'em'; readonly children: readonly Inline[] }
  | { readonly type: 'code'; readonly text: string }
  | { readonly type: 'link'; readonly href: string; readonly children: readonly Inline[] };

const ESCAPABLE = /[\\`*_{}[\]()#+\-.!|<>~]/;

/** GitHub's heading slug: lower case, punctuation dropped, spaces to hyphens. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/\s/g, '-');
}

export function plainText(inlines: readonly Inline[]): string {
  return inlines
    .map((node) =>
      node.type === 'text' || node.type === 'code' ? node.text : plainText(node.children),
    )
    .join('');
}

/** Index of the closing `marker` at or after `from`, skipping code spans; -1 when absent. */
function findClose(source: string, marker: string, from: number, single: boolean): number {
  let index = from;
  while (index < source.length) {
    const char = source[index];
    if (char === '\\') {
      index += 2;
      continue;
    }
    if (char === '`') {
      let run = 1;
      while (source[index + run] === '`') run += 1;
      const end = source.indexOf('`'.repeat(run), index + run);
      index = end === -1 ? index + run : end + run;
      continue;
    }
    if (source.startsWith(marker, index)) {
      const before = source[index - 1] ?? ' ';
      const after = source[index + marker.length] ?? ' ';
      const doubled = single && after === marker;
      const closes =
        !/\s/.test(before) && !doubled && (marker[0] !== '_' || !/[\p{L}\p{N}]/u.test(after));
      if (closes && index > from) return index;
      if (doubled) {
        index += 2;
        continue;
      }
    }
    index += 1;
  }
  return -1;
}

function safeHref(href: string): string | null {
  if (href.startsWith('#')) return href;
  try {
    const url = new URL(href);
    return url.protocol === 'https:' || url.protocol === 'http:' || url.protocol === 'mailto:'
      ? url.href
      : null;
  } catch {
    return null;
  }
}

export function parseInline(source: string): Inline[] {
  const out: Inline[] = [];
  let text = '';
  const flush = () => {
    if (text) out.push({ type: 'text', text });
    text = '';
  };
  let index = 0;
  while (index < source.length) {
    const char = source[index] ?? '';
    const next = source[index + 1] ?? '';
    if (char === '\\' && ESCAPABLE.test(next)) {
      text += next;
      index += 2;
      continue;
    }
    if (char === '`') {
      let run = 1;
      while (source[index + run] === '`') run += 1;
      const fence = '`'.repeat(run);
      const end = source.indexOf(fence, index + run);
      if (end !== -1) {
        flush();
        const body = source.slice(index + run, end);
        out.push({ type: 'code', text: /^ .* $/.test(body) ? body.slice(1, -1) : body });
        index = end + run;
        continue;
      }
      text += fence;
      index += run;
      continue;
    }
    if (char === '[') {
      const match = /^\[([^\]]*)\]\(([^)\s]+)\)/.exec(source.slice(index));
      const href = match ? safeHref(match[2] ?? '') : null;
      if (match && href) {
        flush();
        out.push({ type: 'link', href, children: parseInline(match[1] ?? '') });
        index += match[0].length;
        continue;
      }
    }
    if ((char === '*' || char === '_') && next === char && !/\s/.test(source[index + 2] ?? ' ')) {
      const marker = char + char;
      const end = findClose(source, marker, index + 2, false);
      if (end !== -1) {
        flush();
        out.push({ type: 'strong', children: parseInline(source.slice(index + 2, end)) });
        index = end + 2;
        continue;
      }
    }
    if (char === '*' || char === '_') {
      const before = source[index - 1] ?? ' ';
      const opens =
        next !== '' &&
        !/\s/.test(next) &&
        next !== char &&
        (char === '*' || !/[\p{L}\p{N}]/u.test(before));
      const end = opens ? findClose(source, char, index + 1, true) : -1;
      if (end !== -1) {
        flush();
        out.push({ type: 'em', children: parseInline(source.slice(index + 1, end)) });
        index = end + 1;
        continue;
      }
    }
    text += char;
    index += 1;
  }
  flush();
  return out;
}
