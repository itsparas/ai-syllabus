// Checks that the plan adds up: 34 weeks x 10 hours = 340, module hours match
// the weekly plan, and each published module's topics and sessions match its budget.
// Run with: npm run check:hours   (Node 22.18+ runs .ts files directly)
import { phases, totals } from "../src/content/overview.ts";
import { module01 } from "../src/content/modules/module-01.ts";

const expected = { 1: 30, 2: 20, 3: 25, 4: 35, 5: 45, 6: 45, 7: 30, 8: 20, 9: 40, 10: 30 };
const published = [module01];

let ok = true;
const fail = (msg) => {
  ok = false;
  console.error("FAIL  " + msg);
};

const weeks = phases.flatMap((p) => p.weeks);
if (weeks.length !== totals.weeks) fail(`expected ${totals.weeks} weeks, found ${weeks.length}`);
weeks.forEach((w, i) => {
  if (w.week !== i + 1) fail(`week numbering breaks at position ${i + 1}`);
  const h = w.parts.reduce((a, p) => a + p.hours, 0);
  if (h !== totals.hoursPerWeek) fail(`week ${w.week} has ${h} hours`);
});

const byModule = {};
let buffer = 0;
for (const w of weeks) {
  for (const p of w.parts) {
    if (p.module === null) buffer += p.hours;
    else byModule[p.module] = (byModule[p.module] ?? 0) + p.hours;
  }
}
for (const [m, h] of Object.entries(expected)) {
  if (byModule[m] !== h) fail(`module ${m}: plan has ${byModule[m]} hours, expected ${h}`);
}
const grand = Object.values(byModule).reduce((a, b) => a + b, 0) + buffer;
if (grand !== totals.hours) fail(`plan totals ${grand} hours, expected ${totals.hours}`);

for (const mod of published) {
  const id = mod.meta.id;
  if (mod.meta.hours !== expected[id]) fail(`module ${id}: meta says ${mod.meta.hours} hours`);
  for (const g of mod.topicGroups) {
    const sum = g.topics.reduce((a, t) => a + t.hours, 0);
    if (sum !== g.hours) fail(`module ${id}, "${g.title}": topics sum to ${sum}, group says ${g.hours}`);
    for (const t of g.topics) {
      if (t.priority !== "must") continue;
      const c = t.card;
      if (!c?.what || !c.why || !c.read?.name || !c.prompt?.length) fail(`module ${id}: must-know topic "${t.name}" has no card`);
    }
  }
  const topics = mod.topicGroups.reduce((a, g) => a + g.hours, 0);
  const other = mod.otherHours.reduce((a, o) => a + o.hours, 0);
  if (topics + other !== mod.meta.hours) fail(`module ${id}: topics ${topics} + other ${other} != ${mod.meta.hours}`);
  const sessions = mod.weeks.flatMap((w) => w.sessions).reduce((a, s) => a + s.hours, 0);
  if (sessions !== mod.meta.hours) fail(`module ${id}: sessions sum to ${sessions}`);
  for (const w of mod.weeks) {
    const h = w.sessions.reduce((a, s) => a + s.hours, 0);
    if (h !== totals.hoursPerWeek) fail(`module ${id}, week ${w.week}: sessions sum to ${h}`);
  }
  if (mod.checkpoint.questions.length !== 10) fail(`module ${id}: ${mod.checkpoint.questions.length} interview questions`);
  if (mod.checklist.length !== 5) fail(`module ${id}: checklist has ${mod.checklist.length} lines`);
  if (mod.resources.length < 3 || mod.resources.length > 5) fail(`module ${id}: ${mod.resources.length} resources`);
}

console.log(`weeks: ${weeks.length}, module hours: ${JSON.stringify(byModule)}, buffer: ${buffer}, total: ${grand}`);
console.log(ok ? "OK    hours add up" : "Hours do not add up");
process.exit(ok ? 0 : 1);
