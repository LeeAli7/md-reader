import fs from 'fs';
import { parseSmdFull, smdToc } from '../src/smd/smdParser';

const path = process.argv[2];
const raw = fs.readFileSync(path, 'utf8');
const r = parseSmdFull(raw);
const d = r.doc;

console.log('blocks:', d.blocks.length);
const byType: Record<string, number> = {};
for (const b of d.blocks) byType[b.type] = (byType[b.type] || 0) + 1;
console.log(byType);

console.log('warnings:', r.warnings.length);
for (const w of r.warnings) console.log('  WARN', JSON.stringify(w));

const tasks = d.blocks.filter((b: any) => b.type === 'task');
console.log('tasks:', tasks.length);
console.log('без answer:', tasks.filter((t: any) => !t.answer).map((t: any) => t.id));

const toc = smdToc(d);
console.log('toc entries:', toc.length);
console.log('first:', toc.slice(0, 3).map((t: any) => `${t.level}|${t.title.slice(0, 40)}`));
console.log('last:', toc.slice(-3).map((t: any) => `${t.level}|${t.title.slice(0, 40)}`));
