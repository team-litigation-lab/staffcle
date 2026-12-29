// 🧑‍💼 Staff edition: a new learner opens every day's deck, every lesson and every activity page: all open with no trainer, no
//   page error, and no page asks for a trainer, a batch activity or a Drive folder.
// Usage: node .github/scripts/staff-walk.cjs [baseUrl]   (with .github/scripts/server.mjs running; needs Playwright)
const { chromium } = require('playwright'); const signIn = require('./sign-in.cjs');
const BASE = process.argv[2] || 'http://localhost:8787/';
const failures = []; const fail = (m) => failures.push(m);
const BAD = /trainer|facilitator|breakout|monitoring sheet|task tracker|standby|cohort|training gc|(?:activities|drive) folder|mock call with|shadow(?:ing)? (?:session|buddy)|\bdemos?\b/i;
(async () => {
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  let at = 'sign-in'; page.on('pageerror', e => fail(`${at}: page error: ${e.message}`));
  await page.goto(BASE, { waitUntil: 'load' }); await signIn(page, 'Stella', 'Staff', 'B100926');
  await page.evaluate(async () => { const p = (u, b) => fetch('/api/storage/' + u, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }), key = 'trainee:' + state.traineeId;
    const v = JSON.parse((await (await p('get', { key })).json()).value); v.approved = true; await p('set', { key, value: JSON.stringify(v) }); });
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(1500);
  if (!await page.evaluate(() => !!state.traineeId && !/pending/i.test(state.view))) throw new Error('not signed in');
  const read = async () => { const t = await page.evaluate(() => document.body.innerText), m = BAD.exec(t); if (m) fail(`${at}: “${t.slice(Math.max(0, m.index - 60), m.index + 60).replace(/\s+/g, ' ')}”`); return t; };
  let seen = 0; await read();
  for (let d = 1; d <= 15; d++) {
    await page.evaluate(d => FTDayDecks.open(d, 0), d); await page.waitForTimeout(300);
    const n = await page.evaluate(d => FTDayDecks.list(d).length, d); if (!n) fail(`Day ${d} has no slides`);
    for (let i = 0; i < n; i++) { at = `Day ${d} slide ${i + 1}`; await page.evaluate(([d, i]) => FTDayDecks.open(d, i), [d, i]); await page.waitForTimeout(90); if (await page.evaluate(() => state.view) !== 'daydeck') fail(`${at} doesn't open`); await read(); seen++; }
  }
  const lessons = await page.evaluate(() => DAYS.map(d => d.id));
  for (const l of lessons) { at = 'Lesson ' + l; if (!await page.evaluate(l => dayUnlocked(l), l)) fail(`${at} is locked`); await page.evaluate(l => goto('day', l), l); await page.waitForTimeout(250); await read(); }
  for (const v of ['modules', 'scorecard', 'process', 'intakews', 'calcheck', 'calrules', 'calweek', 'calsim', 'transcribe', 'listening', 'firm', 'knowtools', 'tracker', 'monitoring']) { at = '#/' + v; await page.evaluate(v => goto(v), v); await page.waitForTimeout(600); await read(); }
  for (const s of ['reception', 'calendaring', 'intake', 'records']) { at = 'Practice Session ' + s; await page.evaluate(s => FTSessions.open(s), s); await page.waitForTimeout(400); await read(); }
  await browser.close();
  if (failures.length) { console.error('Staff walk FAILED:\n - ' + [...new Set(failures)].join('\n - ')); process.exit(1); }
  console.log(`Staff walk passed (15 days, ${seen} slides, ${lessons.length} lessons and every activity page: open, no page error, no trainer wording).`);
})().catch(e => { console.error(e); process.exit(1); });
