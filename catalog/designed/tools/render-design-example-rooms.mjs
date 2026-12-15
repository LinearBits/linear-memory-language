import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const scenes = {
  'amount-of-new-area-painted-each-day': ['[1,4) adds 3 units', '[2,5) overlaps 2 units', 'Only [4,5) is new', 'New area: [3,1]'],
  'design-an-expression-tree-with-evaluate-function': ['Push 3, then push 4', 'Operator + joins them: 7', 'Push 2', 'Operator × gives 7 × 2 = 14'],
  'design-in-memory-file-system': ['Create directory /a/b', 'Append hello, then space world to c', 'ls /a/b returns [c]', 'read /a/b/c returns hello world'],
  'design-parking-system': ['Big: 1, medium: 1, small: 0', 'Car 1 parks; big becomes 0', 'Car 2 parks; medium becomes 0', 'Car 1 and car 3 are refused'],
  'design-tic-tac-toe': ['Player 1 marks (0,0)', 'Player 2 marks (1,0)', 'Player 1 marks (0,1)', 'After (1,1), (0,2) wins row 0'],
  'detect-squares': ['Add (0,0), (0,1), (1,0)', 'Query corner (1,1)', 'The three stored corners complete one unit square', 'Count = 1'],
  'dictionary-and-spell': ['Words: cat, cats, car, card', 'search cat = true', 'search ca = false: prefix is not a word', 'suggest ca, limit 3: car, card, cat'],
  'dot-product-of-two-sparse-vectors': ['A = [1,0,0,2,3]', 'B = [0,3,0,4,0]', 'Only index 3 has two nonzero values', '2 × 4 = 8'],
  'exclusive-time-of-functions': ['Function 0 runs at t=0,1', 'Function 1 runs at t=2,3,4,5', 'Function 0 resumes at t=6', 'Exclusive ticks: [3,4]'],
  'find-median-from-data-stream': ['Insert 1: median 1', 'Insert 2: median 1.5', 'Insert 3: median 2', 'Insert 4,5: medians 2.5,3'],
  'find-servers-that-handled-most-number-of-requests': ['Arrivals [1,2,3,4,5], loads [5,1,4,3,2]', 'Requests 0..3 go to servers 0,1,2,1', 'The final request drops: all are busy', 'Counts [1,2,1] → busiest [1]'],
  'guess-the-word': ['Candidate list includes acckzz', 'First guess = acckzz', 'Secret is acckzz: 6 positions match', 'Found in 1 guess'],
  'insert-delete-getrandom-o1': ['Insert 1, 2 and 3', 'Remove 2', 'Remaining values are 1 and 3', 'A uniform draw returns 1 or 3'],
  'load-balancer': ['Start round-robin with A, B', 'next → A, B, A', 'Add server C', 'The next call still returns B'],
  'log-analyzer': ['4 log lines total', 'INFO appears twice', 'WARN appears once', 'ERROR appears once'],
  'logger-rate-limiter': ['At t=1, foo prints', 'At t=5, bar prints', 'At t=8, foo is too soon', 'At t=9, foo is still too soon'],
  'meeting-rooms-iii': ['Rooms 0 and 1', 'Meetings: [0,10), [1,5)', 'Then [2,7), [3,4) wait for a room', 'Room 0 handles the most'],
  'my-calendar-i': ['Book [10,20): accepted', 'Book [15,25): overlaps, rejected', 'Book [20,30): touches the end, accepted', 'Results: true, false, true'],
  'phone-directory': ['Add 123 → Alice', 'Add 124 → Bob', 'Lookup 123 returns Alice', 'Prefix 12 suggests Alice, Bob'],
  'random-pick-index': ['Array [1,2,3,3,3]', 'Target 3 occurs at indices 2,3,4', 'All three indices are eligible', 'This draw chooses index 3'],
  'random-pick-with-weight': ['Weights [1,3] have total 4', 'Prefix ranges are 1 and 2..4', 'Target 1 selects index 0', 'Target 4 selects index 1'],
  'range-module': ['Add [10,20), then [15,25)', 'Tracked union becomes [10,25)', 'Query [12,18) is true', 'Remove [14,16): split the union'],
  'read-n-characters-given-read4-ii-call-multiple-times': ['Source text is abc', 'read(1) returns a', 'read(3) returns bc, count 2', 'read(1) returns empty, count 0'],
  'rle-iterator': ['Runs: 3×0, 2×2, 1×1', 'Expanded stream: 0,0,0,2,2,1', 'next(4) lands on 2', 'next(2) lands on 1'],
  'sequentially-ordinal-rank-tracker': ['alameda and branta score 3', 'bradford scores 2', 'Name breaks the score tie', 'Two gets return alameda, branta'],
  'snapshot-array': ['Start array length 3', 'Set index 0 to 5; snap returns id 0', 'Later set index 0 to 6', 'get(0, snapshot 0) still returns 5'],
  'stock-price-fluctuation': ['Timestamp 1 has price 10', 'Timestamp 2 has price 5', 'Maximum 10; minimum 5', 'Current is latest timestamp: 5'],
  'tiny-url': ['Encode demo URL as tiny.example/1', 'Encode docs URL as tiny.example/2', 'Decode tiny.example/1', 'It returns the original demo URL'],
  'version-control-snapshot': ['Version 0 is the empty map', 'set a=1 creates version 1', 'set b=2 creates version 2', 'a@v0 and b@v1 are both absent'],
};

const args = Object.fromEntries(process.argv.slice(2).map(arg => {
  const index = arg.indexOf('=');
  if (!arg.startsWith('--') || index < 0) throw new Error(`Expected --name=value: ${arg}`);
  return [arg.slice(2, index), arg.slice(index + 1)];
}));
if (!args.briefs || !args.rooms || !args.output || !args.sharp) throw new Error('Required: --briefs=... --rooms=... --output=... --sharp=...');
const { default: sharp } = await import(pathToFileURL(path.resolve(args.sharp)).href);
const rooms = JSON.parse(fs.readFileSync(args.rooms, 'utf8'));
const source = fs.readFileSync(args.briefs, 'utf8');
const start = source.indexOf('= {', source.indexOf('export const GENERATED_PROBLEM_BRIEFS')) + 2;
const end = source.lastIndexOf('\n};');
if (start < 2 || end < start) throw new Error('Generated briefs format changed');
const briefs = JSON.parse(source.slice(start, end + 2));

function escape(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function wrap(value, max) {
  const result = [];
  for (const raw of String(value).split('\n')) {
    let line = raw;
    while (line.length > max) {
      let cut = line.lastIndexOf(' ', max);
      if (cut < max / 2) {
        const separator = Math.max(line.lastIndexOf('/', max), line.lastIndexOf(',', max));
        if (separator >= max / 2) cut = separator + 1;
      }
      if (cut < max / 2) cut = max;
      result.push(line.slice(0, cut));
      line = line.slice(cut).trimStart();
    }
    result.push(line);
  }
  return result;
}

function inputLines(input, max) {
  let parsed;
  try { parsed = JSON.parse(input); } catch { return wrap(input, max); }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return wrap(input, max);
  const lines = [];
  for (const [key, value] of Object.entries(parsed)) {
    if (Array.isArray(value) && value.every(item => item && typeof item === 'object' && !Array.isArray(item))) {
      lines.push(`${key}:`);
      value.forEach((item, index) => lines.push(`${index + 1}. ${Object.entries(item).map(([k, v]) => `${k}=${JSON.stringify(v)}`).join('  ')}`));
    } else if (Array.isArray(value)) {
      lines.push(...wrap(`${key}: ${JSON.stringify(value)}`, max));
    } else {
      lines.push(...wrap(`${key}: ${JSON.stringify(value)}`, max));
    }
  }
  return lines.flatMap(line => wrap(line, max));
}

function textRows(rows, x, y, size, step, color, limit = rows.length) {
  return rows.slice(0, limit).map((row, i) => `<text x="${x}" y="${y + i * step}" fill="${color}" font-size="${size}" font-family="Arial, Helvetica, sans-serif" font-weight="500">${escape(row)}</text>`).join('');
}

function titleFor(slug) {
  const special = { 'rle-iterator': 'RLE Iterator', 'tiny-url': 'Tiny URL', 'read-n-characters-given-read4-ii-call-multiple-times': 'Read N Characters with Read4 II' };
  return special[slug] ?? slug.split('-').map(word => word[0].toUpperCase() + word.slice(1)).join(' ');
}

function render(slug, brief, trace, index, expanded, hero) {
  const accent = ['#64ddca', '#ffcf6a', '#96b9ff', '#ff948c', '#caa5ff', '#9cdd83'][index % 6];
  const title = titleFor(slug);
  const input = inputLines(brief.cases[0].input, expanded ? 45 : 57);
  const outputText = (brief.cases[0].output ?? 'See example').replace(/\s+/g, ' ').replace(/,\s*/g, ', ');
  const output = wrap(outputText, expanded ? 43 : 32);
  const titleSize = title.length > 48 ? 31 : title.length > 34 ? 36 : 43;
  const inputSize = input.length > 15 ? 17 : input.length > 11 ? 19 : input.some(line => line.length > 39) ? 20 : 22;
  const inputStep = inputSize + 8;
  const outputSize = output.some(line => line.length > 30) ? 22 : 30;
  if (expanded && 219 + (input.length - 1) * inputStep > 680) throw new Error(`${slug}: input overflow`);
  if (expanded && 225 + (output.length - 1) * (outputSize + 9) > 314) throw new Error(`${slug}: output overflow`);
  if (!expanded && 235 + (output.length - 1) * (outputSize + 13) > 497) throw new Error(`${slug}: output overflow`);
  const grid = Array.from({length:15}, (_, i) => `<line x1="${80 + i * 86}" y1="120" x2="${80 + i * 86}" y2="700" stroke="#ffffff" opacity=".035"/>`).join('');
  const badger = slug === 'design-an-expression-tree-with-evaluate-function' || slug === 'dictionary-and-spell';
  const portrait = `<circle cx="1264" cy="72" r="29" fill="${accent}" opacity=".24"/><path d="M1245 94 Q1264 78 1283 94 L1283 101 L1245 101 Z" fill="${accent}"/><circle cx="1264" cy="67" r="14" fill="#d7a785"/><path d="M1250 62 Q1252 46 1265 48 Q1279 48 1278 63 Q1268 55 1250 62" fill="${hero === 'prof-quest' ? '#e8e9e7' : '#303139'}"/><circle cx="1259" cy="68" r="1.7" fill="#243141"/><circle cx="1269" cy="68" r="1.7" fill="#243141"/><text x="1264" y="121" text-anchor="middle" fill="#dfebf4" font-size="13" font-family="Arial, Helvetica, sans-serif" font-weight="700">${escape(hero.toUpperCase())}</text>`;
  const badge = portrait + (badger ? `<circle cx="1198" cy="75" r="24" fill="#c8d6df"/><ellipse cx="1198" cy="78" rx="18" ry="16" fill="#263442"/><path d="M1190 60 L1193 77 L1187 87 M1206 60 L1203 77 L1209 87" stroke="#f1f4ed" stroke-width="6" fill="none"/><circle cx="1192" cy="78" r="2" fill="#ffffff"/><circle cx="1204" cy="78" r="2" fill="#ffffff"/>` : '');
  const card = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="21" fill="#172439" stroke="#486078" stroke-width="2"/>`;
  const base = `<svg xmlns="http://www.w3.org/2000/svg" width="1376" height="768" viewBox="0 0 1376 768"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#091321"/><stop offset="1" stop-color="#162841"/></linearGradient><linearGradient id="wood" x2="1" y2="0"><stop stop-color="#76533b"/><stop offset=".5" stop-color="#bb8c5e"/><stop offset="1" stop-color="#674631"/></linearGradient></defs><rect width="1376" height="768" fill="url(#wood)"/><rect x="24" y="22" width="1328" height="724" rx="25" fill="url(#bg)" stroke="#d4ac76" stroke-width="5"/>${grid}${badge}<text x="70" y="62" fill="${accent}" font-size="17" font-weight="700" font-family="Arial, Helvetica, sans-serif" letter-spacing="3">LINEAR LEARN  /  DESIGN ROOM</text><text x="70" y="111" fill="#fff5df" font-size="${titleSize}" font-weight="700" font-family="Arial, Helvetica, sans-serif">${escape(title)}</text>`;
  let body;
  if (!expanded) {
    const shown = input.slice(0, 11);
    if (input.length > 11) shown.push(`+ ${input.length - 11} more input lines in expanded view`);
    body = `${card(62,139,755,394)}${card(834,139,480,394)}<text x="89" y="181" fill="${accent}" font-size="19" font-weight="700" font-family="Arial, Helvetica, sans-serif" letter-spacing="2">EXAMPLE INPUT</text>${textRows(shown,89,222,inputSize,inputStep,'#e4ebf3')}<text x="861" y="181" fill="${accent}" font-size="19" font-weight="700" font-family="Arial, Helvetica, sans-serif" letter-spacing="2">PUBLISHED OUTPUT</text>${textRows(output,861,235,outputSize,outputSize+13,'#ffffff')}<rect x="62" y="551" width="1252" height="160" rx="21" fill="#1d3148" stroke="${accent}" stroke-width="2"/><text x="89" y="586" fill="${accent}" font-size="18" font-weight="700" font-family="Arial, Helvetica, sans-serif" letter-spacing="2">HOW THE EXAMPLE MOVES</text>`;
    const width = 294;
    trace.forEach((step, n) => {
      const x = 89 + n * 306;
      body += `<circle cx="${x+15}" cy="626" r="15" fill="${accent}"/><text x="${x+9}" y="632" fill="#102035" font-size="17" font-weight="800" font-family="Arial, Helvetica, sans-serif">${n+1}</text>${textRows(wrap(step, 25).slice(0, 2), x+38, 624, 18, 25, '#eef3f8')}`;
    });
  } else {
    body = `${card(62,139,543,572)}${card(623,139,691,205)}${card(623,361,691,350)}<text x="90" y="181" fill="${accent}" font-size="19" font-weight="700" font-family="Arial, Helvetica, sans-serif" letter-spacing="2">FULL EXAMPLE INPUT</text>${textRows(input,90,219,inputSize,inputStep,'#e4ebf3')}<text x="652" y="181" fill="${accent}" font-size="19" font-weight="700" font-family="Arial, Helvetica, sans-serif" letter-spacing="2">PUBLISHED OUTPUT</text>${textRows(output,652,225,outputSize,outputSize+9,'#ffffff')}<text x="652" y="400" fill="${accent}" font-size="19" font-weight="700" font-family="Arial, Helvetica, sans-serif" letter-spacing="2">CHECKABLE TRACE</text>`;
    trace.forEach((step, n) => {
      const y = 447 + n * 63;
      body += `<circle cx="670" cy="${y-7}" r="17" fill="${accent}"/><text x="${n+1 < 10 ? 664 : 658}" y="${y-1}" fill="#102035" font-size="18" font-weight="800" font-family="Arial, Helvetica, sans-serif">${n+1}</text>${textRows(wrap(step, 52).slice(0, 2), 701, y, 21, 25, '#eef3f8')}`;
    });
  }
  return `${base}${body}<text x="1273" y="731" text-anchor="end" fill="#c7d5df" font-size="15" font-family="Arial, Helvetica, sans-serif">${expanded ? 'EXPANDED EXAMPLE' : 'MEMORY SCENE'}  •  ${String(index+1).padStart(2,'0')} / 29</text></svg>`;
}

fs.mkdirSync(args.output, { recursive: true });
const results = [];
for (const [index, [slug, trace]] of Object.entries(scenes).entries()) {
  const id = `prep-design-${slug}`;
  const brief = briefs[id];
  if (!brief?.cases?.[0]?.input || brief.cases[0].output === undefined) throw new Error(`Missing example for ${id}`);
  const hero = rooms.find(room => room.id === id)?.cast?.[0];
  if (!hero) throw new Error(`Missing room character for ${id}`);
  const dir = path.join(args.output, id);
  fs.mkdirSync(dir, { recursive: true });
  for (const expanded of [false, true]) {
    const name = expanded ? 'room-extended' : 'room';
    const svg = render(slug, brief, trace, index, expanded, hero);
    fs.writeFileSync(path.join(dir, `${name}.svg`), svg);
    await sharp(Buffer.from(svg)).flatten({ background: '#0c1727' }).png().toFile(path.join(dir, `${name}.png`));
  }
  results.push({id, parent:path.join(dir,'room.png'), extended:path.join(dir,'room-extended.png'), input:brief.cases[0].input, output:brief.cases[0].output, trace});
  console.log(`rendered ${id}`);
}
fs.writeFileSync(path.join(args.output,'rendered.json'), JSON.stringify(results,null,2));
