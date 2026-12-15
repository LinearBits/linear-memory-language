/**
 * A small Markdown reader for the Memory Language grammar: headings, paragraphs,
 * nested and task lists, pipe tables, fenced code, block quotes, rules, and the
 * inline marks (strong, emphasis, code, links). It builds plain data that React
 * renders as text, so nothing in the document is ever injected as HTML.
 */

import { parseInline, plainText, slugify, type Inline } from './markdownInline';

type ListItem = {
  readonly children: readonly Inline[];
  readonly checked: boolean | null;
  readonly sublists: ListBlock[];
};

export type ListBlock = {
  readonly type: 'list';
  readonly ordered: boolean;
  readonly start: number;
  readonly items: ListItem[];
};

export type Align = 'left' | 'center' | 'right' | null;

export type Block =
  | {
      readonly type: 'heading';
      readonly level: number;
      readonly id: string;
      readonly text: string;
      readonly children: readonly Inline[];
    }
  | { readonly type: 'paragraph'; readonly children: readonly Inline[] }
  | ListBlock
  | {
      readonly type: 'table';
      readonly align: readonly Align[];
      readonly head: readonly (readonly Inline[])[];
      readonly rows: readonly (readonly (readonly Inline[])[])[];
    }
  | { readonly type: 'code'; readonly lang: string; readonly text: string }
  | { readonly type: 'quote'; readonly children: readonly Block[] }
  | { readonly type: 'rule' };

export type Heading = Extract<Block, { type: 'heading' }>;

const FENCE = /^```\s*([\w-]*)\s*$/;
const HEADING = /^(#{1,6})\s+(.*?)\s*#*\s*$/;
const RULE = /^(?:-{3,}|\*{3,}|_{3,})\s*$/;
const LIST_ITEM = /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/;
const TABLE_DIVIDER = /^\s*\|?\s*:?-{1,}:?\s*(?:\|\s*:?-{1,}:?\s*)*\|?\s*$/;
const QUOTE = /^\s{0,3}>\s?(.*)$/;

function indentOf(line: string): number {
  return line.length - line.trimStart().length;
}

function isBlank(line: string | undefined): boolean {
  return line === undefined || line.trim() === '';
}

function isTableStart(lines: readonly string[], index: number): boolean {
  const line = lines[index] ?? '';
  const next = lines[index + 1] ?? '';
  return line.includes('|') && next.includes('-') && TABLE_DIVIDER.test(next);
}

function startsBlock(lines: readonly string[], index: number): boolean {
  const line = lines[index] ?? '';
  return (
    FENCE.test(line.trim()) ||
    HEADING.test(line) ||
    RULE.test(line) ||
    QUOTE.test(line) ||
    isTableStart(lines, index)
  );
}

function splitRow(line: string): string[] {
  let body = line.trim();
  if (body.startsWith('|')) body = body.slice(1);
  if (body.endsWith('|') && !body.endsWith('\\|')) body = body.slice(0, -1);
  const cells: string[] = [];
  let cell = '';
  let inCode = false;
  for (let index = 0; index < body.length; index += 1) {
    const char = body[index] ?? '';
    if (char === '\\' && body[index + 1] === '|') {
      cell += '|';
      index += 1;
    } else if (char === '`') {
      inCode = !inCode;
      cell += char;
    } else if (char === '|' && !inCode) {
      cells.push(cell.trim());
      cell = '';
    } else {
      cell += char;
    }
  }
  cells.push(cell.trim());
  return cells;
}

function alignOf(cell: string): Align {
  const left = cell.startsWith(':');
  const right = cell.endsWith(':');
  return left && right ? 'center' : right ? 'right' : left ? 'left' : null;
}

type FlatItem = { indent: number; ordered: boolean; start: number; text: string[] };

function newList(item: FlatItem): ListBlock {
  return { type: 'list', ordered: item.ordered, start: item.start, items: [] };
}

function toListItem(item: FlatItem): ListItem {
  let text = item.text.join(' ').trim();
  let checked: boolean | null = null;
  const task = /^\[([ xX])\]\s+/.exec(text);
  if (task) {
    checked = task[1] !== ' ';
    text = text.slice(task[0].length);
  }
  return { children: parseInline(text), checked, sublists: [] };
}

function buildList(flat: readonly FlatItem[]): ListBlock {
  const first = flat[0];
  if (!first) throw new Error('empty list');
  const root = newList(first);
  const stack: { indent: number; list: ListBlock }[] = [{ indent: first.indent, list: root }];
  for (const item of flat) {
    while (stack.length > 1 && item.indent < (stack[stack.length - 1]?.indent ?? 0)) stack.pop();
    let top = stack[stack.length - 1] ?? stack[0]!;
    const parent = top.list.items[top.list.items.length - 1];
    if (item.indent > top.indent && parent) {
      const sublist = newList(item);
      parent.sublists.push(sublist);
      top = { indent: item.indent, list: sublist };
      stack.push(top);
    }
    top.list.items.push(toListItem(item));
  }
  return root;
}

function parseList(lines: readonly string[], start: number): { block: ListBlock; next: number } {
  const flat: FlatItem[] = [];
  let index = start;
  while (index < lines.length) {
    const line = lines[index] ?? '';
    const item = LIST_ITEM.exec(line);
    const current = flat[flat.length - 1];
    if (item && !RULE.test(line.trim())) {
      const marker = item[2] ?? '-';
      const ordered = /\d/.test(marker);
      flat.push({
        indent: (item[1] ?? '').length,
        ordered,
        start: ordered ? Number.parseInt(marker, 10) : 1,
        text: [item[3] ?? ''],
      });
      index += 1;
      continue;
    }
    if (isBlank(line)) {
      let ahead = index + 1;
      while (ahead < lines.length && isBlank(lines[ahead])) ahead += 1;
      const following = lines[ahead];
      if (following !== undefined && (LIST_ITEM.test(following) || indentOf(following) >= 2)) {
        index = ahead;
        continue;
      }
      break;
    }
    if (!current) break;
    if (indentOf(line) === 0 && startsBlock(lines, index)) break;
    current.text.push(line.trim());
    index += 1;
  }
  return { block: buildList(flat), next: index };
}

export function parseMarkdown(source: string): Block[] {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const blocks: Block[] = [];
  const used = new Map<string, number>();
  let index = 0;
  while (index < lines.length) {
    const line = lines[index] ?? '';
    if (isBlank(line)) {
      index += 1;
      continue;
    }
    const fence = FENCE.exec(line.trim());
    if (fence) {
      const body: string[] = [];
      index += 1;
      while (index < lines.length && !/^\s*```\s*$/.test(lines[index] ?? '')) {
        body.push(lines[index] ?? '');
        index += 1;
      }
      blocks.push({ type: 'code', lang: fence[1] ?? '', text: body.join('\n') });
      index += 1;
      continue;
    }
    const heading = HEADING.exec(line);
    if (heading) {
      const children = parseInline(heading[2] ?? '');
      const text = plainText(children);
      const base = slugify(text) || 'section';
      const seen = used.get(base) ?? 0;
      used.set(base, seen + 1);
      blocks.push({
        type: 'heading',
        level: (heading[1] ?? '#').length,
        id: seen ? `${base}-${seen}` : base,
        text,
        children,
      });
      index += 1;
      continue;
    }
    if (RULE.test(line)) {
      blocks.push({ type: 'rule' });
      index += 1;
      continue;
    }
    if (isTableStart(lines, index)) {
      const head = splitRow(line);
      const align = splitRow(lines[index + 1] ?? '').map(alignOf);
      const rows: Inline[][][] = [];
      index += 2;
      while (index < lines.length && !isBlank(lines[index]) && (lines[index] ?? '').includes('|')) {
        rows.push(splitRow(lines[index] ?? '').map(parseInline));
        index += 1;
      }
      blocks.push({ type: 'table', align, head: head.map(parseInline), rows });
      continue;
    }
    if (QUOTE.test(line)) {
      const body: string[] = [];
      while (index < lines.length && QUOTE.test(lines[index] ?? '')) {
        body.push(QUOTE.exec(lines[index] ?? '')?.[1] ?? '');
        index += 1;
      }
      blocks.push({ type: 'quote', children: parseMarkdown(body.join('\n')) });
      continue;
    }
    if (LIST_ITEM.test(line)) {
      const { block, next } = parseList(lines, index);
      blocks.push(block);
      index = next;
      continue;
    }
    const body: string[] = [];
    while (index < lines.length && !isBlank(lines[index])) {
      const current = lines[index] ?? '';
      if (body.length > 0 && (startsBlock(lines, index) || /^([-*+]|1[.)])\s+/.test(current))) {
        break;
      }
      body.push(current.trim());
      index += 1;
    }
    blocks.push({ type: 'paragraph', children: parseInline(body.join(' ')) });
  }
  return blocks;
}
