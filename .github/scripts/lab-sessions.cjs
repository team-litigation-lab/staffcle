// 🧪 Staff edition: the four Practice Lab sessions done in place of the demos. Each opens from its day's slide, is worked to the end
//   (once all right, once all wrong), is scored and saved, and goes back to its slide. On a computer and a phone.
// Usage: node .github/scripts/lab-sessions.cjs [baseUrl]   (with .github/scripts/server.mjs running; needs Playwright)
const { chromium } = require('playwright'); const signIn = require('./sign-in.cjs'), assert = require('node:assert/strict');
const BASE = process.argv[2] || 'http://localhost:8787/', BAD = /trainer|facilitator|\bdemos?\b/i;
(async () => {
  const browser = await chromium.launch(), errors = [];
  for (const [last, viewport] of [['Lab', { width: 1366, height: 768 }], ['Phone', { width: 390, height: 844 }]]) {
    const page = await browser.newPage({ viewport }); page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE, { waitUntil: 'load' }); await signIn(page, 'Stella', last, 'B100926');
    await page.evaluate(async () => { const p = (u, b) => fetch('/api/storage/' + u, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }), key = 'trainee:' + state.traineeId;
      const v = JSON.parse((await (await p('get', { key })).json()).value); v.approved = true; await p('set', { key, value: JSON.stringify(v) }); });
    await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(1200);
    const play = async (right) => {
      for (let g = 0; g < 20 && await page.evaluate(() => FTLab.state.i < FTLab.state.steps.length); g++) {
        const s = await page.evaluate(() => { const s = FTLab.state.steps[FTLab.state.i]; return { kind: s.options ? 'ask' : s.type ? 'type' : 'order', answer: s.answer, n: (s.items || []).length }; });
        if (s.kind === 'ask') await page.locator(`.fl-opt[onclick="FTLab.choose(${right ? 0 : 1})"]`).click();
        else if (s.kind === 'type') { await page.fill('#flAns', right ? s.answer.replace(/–/g, '-') : 'wrong'); await page.press('#flAns', 'Enter'); }
        else for (let k = 0; k < s.n; k++) await page.locator(`.fl-opt[onclick="FTLab.put(${right ? k : (k + 1) % s.n})"]`).click();
        assert.ok(!BAD.test(await page.innerText('#app')), 'trainer wording'); assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'wider than the screen');
        await page.locator('#flNext').click();
      }
      await page.getByText('Saved to your record').waitFor({ timeout: 5000 }); return page.innerText('.dr-big b');
    };
    // a line typed the way people type is right, a refresh comes back to the same step, and the next box opens empty
    await page.evaluate(() => { FTLab.open('lab-lor'); for (let i = 0; i < 2; i++) { FTLab.choose(0); FTLab.next(); } });
    await page.reload({ waitUntil: 'load' }); await page.locator('#flAns').waitFor(); assert.equal(await page.evaluate(() => FTLab.state.i), 2, 'the refresh lost the step');
    await page.fill('#flAns', 'ins - 1P State Farm - LOR 01.11.2027(Stella).'); await page.press('#flAns', 'Enter'); assert.equal(await page.evaluate(() => FTLab.state.shown.points), 1, 'a small slip marked wrong');
    await page.locator('#flNext').click(); assert.equal(await page.inputValue('#flAns'), '', 'the last answer is still in the box');
    for (const [day, id] of [[8, 'lab-intake'], [12, 'lab-lor'], [14, 'lab-medlor'], [15, 'lab-lv']]) {
      const i = await page.evaluate(d => FTDayDecks.list(d).findIndex(s => s.id === 'lab'), day); assert.ok(i > 0, `Day ${day} has no session slide`);
      await page.evaluate(([d, i]) => FTDayDecks.open(d, i), [day, i]); await page.waitForTimeout(150);
      await page.locator(`button[onclick="FTLab.open('${id}')"]:visible`).first().click();
      assert.equal(await play(true), '100%', id); await page.getByText('Take it again').click(); assert.equal(await play(false), '0%', id);
      const runs = await page.evaluate(async () => (await sharedGet('drills:' + state.traineeId)).runs); assert.equal(runs.filter(r => r.set === id).length, 2, 'both runs kept'); assert.match(await page.innerText('.dr-big'), /your best: 100%/);
      await page.locator('.dr-acts button', { hasText: 'Back to the lesson' }).click(); await page.waitForTimeout(150);
      assert.deepEqual(await page.evaluate(() => [state.view, FTDayDecks.state().day, FTDayDecks.state().i]), ['daydeck', day, i], 'back on the slide');
    }
    await page.close();
  }
  await browser.close(); assert.deepEqual(errors, []); console.log('Practice Lab sessions passed (4 sessions, right and wrong, computer and phone).');
})().catch(e => { console.error(e); process.exit(1); });
