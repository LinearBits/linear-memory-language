export interface MarkdownListItem {
  text: string;
  lists: MarkdownList[];
}

export interface MarkdownList {
  ordered: boolean;
  start: number;
  items: MarkdownListItem[];
}

const LIST_ITEM = /^(\s*)([-*]|(\d+)\.)\s+(.*)$/;
const OTHER_BLOCK = /^\s*(#{1,4}\s|>|\||```)/;

/** Reads the list that starts at `start`, with its nested lists, and the line after it. */
export function readMarkdownList(
  lines: readonly string[],
  start: number,
): { list: MarkdownList; next: number } {
  const [, indentText, , number] = lines[start].match(LIST_ITEM)!;
  const indent = indentText.length;
  const list: MarkdownList = { ordered: number !== undefined, start: Number(number ?? 1), items: [] };
  let i = start;

  while (i < lines.length) {
    if (!lines[i].trim()) {
      // A blank line between two items does not end the list, and must not restart its numbers.
      let after = i + 1;
      while (after < lines.length && !lines[after].trim()) after++;
      const item = lines[after]?.match(LIST_ITEM);
      if (!item || item[1].length < indent) break;
      i = after;
      continue;
    }

    const item = lines[i].match(LIST_ITEM);
    if (item) {
      const depth = item[1].length;
      if (depth > indent + 1 && list.items.length) {
        const nested = readMarkdownList(lines, i);
        list.items[list.items.length - 1].lists.push(nested.list);
        i = nested.next;
        continue;
      }
      if (depth < indent || (item[3] !== undefined) !== list.ordered) break;
      list.items.push({ text: item[4], lists: [] });
      i++;
      continue;
    }

    if (OTHER_BLOCK.test(lines[i])) break;
    list.items[list.items.length - 1].text += ` ${lines[i].trim()}`;
    i++;
  }

  return { list, next: i };
}
