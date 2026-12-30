// ✅ Staff edition: 70% on the Knowledge Check finishes a lesson. In the page: 60% leaves it open and says so, a retake at 70%
//   finishes it, a lower retake after that doesn't undo it; a lesson finished at 40% before the pass mark is open again on the
//   next load, its score kept, and the certificate doesn't count it.
// Usage: node .github/scripts/pass-mark.cjs [baseUrl]   (with .github/scripts/server.mjs running; needs Playwright)
const { chromium } = require('playwright'); const signIn = require('./sign-in.cjs');
const BASE = process.argv[2] || 'http://localhost:8787/';
const failures = []; const fail = (m) => failures.push(m);
(async () => {
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  page.on('pageerror', e => fail('page error: ' + e.message));
  await page.goto(BASE, { waitUntil: 'load' }); await signIn(page, 'Pia', 'Pass', 'B100926');
  await page.evaluate(async () => { const p = (u, b) => fetch('/api/storage/' + u, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }), key = 'trainee:' + state.traineeId;
    const v = JSON.parse((await (await p('get', { key })).json()).value); v.approved = true; await p('set', { key, value: JSON.stringify(v) }); });
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(1500);
  const ids = await page.evaluate(() => DAYS.filter(d => ftKcQuestions(d.id).length).map(d => d.id)), [old, l] = [ids[1], ids[2]];
  await page.evaluate(l => FTKc.open(l), l); await page.waitForSelector('#kcSubmit', { timeout: 15000 });
  const take = async (score, words) => {
    await page.evaluate(([score, words]) => { window.callAIJson = async () => ({ items: Array.from({ length: 60 }, (_, i) => ({ n: i + 1, score, feedback: 'ok' })), summary: 'x' });
      document.querySelectorAll('.kc-card textarea').forEach((t, i) => { t.value = `The VA confirms it with the attorney ${words} ${i}.`; t.dispatchEvent(new Event('input', { bubbles: true })); }); }, [score, words]);
    await page.click('#kcSubmit'); await page.waitForFunction(() => { const b = document.getElementById('kcSubmit'); return b && !b.disabled && /again/i.test(b.textContent); }, null, { timeout: 15000 }); await page.waitForTimeout(500);
    return page.evaluate(l => ({ p: state.progress[l], stats: (document.querySelector('.kc-stats') || {}).innerText || '' }), Number(l));
  };
  let r = await take(6, 'first'); if (r.p.done || r.p.score !== 60 || !/Not passed yet/.test(r.stats)) fail('60% should leave the lesson open: ' + JSON.stringify(r));
  r = await take(7, 'second'); if (!r.p.done || r.p.score !== 70 || !/Lesson finished/.test(r.stats)) fail('70% should finish the lesson: ' + JSON.stringify(r));
  r = await take(3, 'third'); if (!r.p.done || r.p.score !== 70) fail('a lower retake should leave the passed lesson finished: ' + JSON.stringify(r));
  await page.evaluate(async old => { DAYS.forEach(d => { state.progress[d.id] = { done: true, score: 90, date: '2026-12-01T00:00:00Z' }; }); state.progress[old] = { done: true, score: 40, date: '2026-12-01T00:00:00Z' }; await storeSet('day-progress', state.progress); await cloudSaveNow(); }, old);
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(1500);
  const a = await page.evaluate(old => ({ p: state.progress[old], c: certData(), total: DAYS.length, done: completedCount() }), old);
  if (a.p.done || a.p.score !== 40 || a.done !== a.total - 1) fail('a lesson finished at 40% should be open again, its score kept: ' + JSON.stringify(a));
  if (a.c.eligible || a.c.passed !== a.total - 1) fail('the certificate should wait for it: ' + JSON.stringify(a.c));
  await browser.close();
  if (failures.length) { console.error('Pass mark test FAILED:\n - ' + failures.join('\n - ')); process.exit(1); }
  console.log('Pass mark test passed (60% leaves a lesson open, 70% finishes it, a lower retake keeps it, an old finish at 40% is open again and holds the certificate).');
})().catch(e => { console.error(e); process.exit(1); });
