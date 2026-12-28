// 🔁 Staff edition: a Knowledge Check can be retaken and the best score stands (worker.js traineeWrite process:<id>).
//   A later attempt is saved; a lower one never brings the best down; the score of an attempt already taken can't be
//   changed, taken away or claimed with a crafted count; the 📖 Reading Task the same.
// Usage: node .github/scripts/kc-retake.cjs   (no server, no browser needed)
const path = require('path'); const { pathToFileURL } = require('url');
const failures = []; const fail = (m) => failures.push(m);
(async () => {
  const worker = (await import(pathToFileURL(path.join(process.cwd(), 'worker.js')).href)).default;
  const store = new Map();
  const env = { MASTER_ADMIN_PASSWORD: 'ci-pass', SESSION_SECRET: 'ci-secret', PORTAL_ONLY: 'off',
    LSH_KV: { get: async (k) => store.has(k) ? store.get(k) : null, put: async (k, v) => store.set(k, v), delete: async (k) => store.delete(k),
      list: async ({ prefix = '' } = {}) => ({ keys: [...store.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })), list_complete: true }) } };
  const call = async (p, body, token) => {
    const res = await worker.fetch(new Request('http://x' + p, { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, token ? { Authorization: 'Bearer ' + token } : {}), body: JSON.stringify(body || {}) }), env, { waitUntil() { } });
    return { status: res.status, body: await res.json().catch(() => null) };
  };
  const me = (await call('/api/auth/trainee', { name: 'Kim Again', batch: 'B103026' })).body;
  if (!me || !me.token) throw new Error('sign-in failed');
  const sets = { 'va-essentials': { answers: ['first answer'] } }, K = 'process:' + me.id;
  const set = (v) => call('/api/storage/set', { key: K, value: JSON.stringify(Object.assign({ sets }, v)) }, me.token);
  const get = async () => JSON.parse((await call('/api/storage/get', { key: K }, me.token)).body.value || 'null') || {};
  const att = (n, s) => ({ attempts: n, best: s, last: { pct: s, at: 'x' + n, items: [{ sid: 'va-essentials', i: 0, score: s / 10 }] } });
  for (const slot of ['kc', 'kcRead']) {
    const now = async () => ((await get())[slot] || {})[1] || {}, is = async (n, best, m) => { const r = await now(); if (r.attempts !== n || r.best !== best) fail(`${slot}: ${m}: ${JSON.stringify(r)}`); };
    await set({ [slot]: { 1: att(1, 50) } }); await is(1, 50, 'the first attempt');
    await set({ [slot]: { 1: att(1, 100) } }); await is(1, 50, 'the score of an attempt already taken was changed');
    await set({ [slot]: { 1: att(2, 90) } }); await is(2, 90, 'a better retake');
    await set({ [slot]: { 1: att(3, 40) } }); await is(3, 90, 'a lower retake must leave the best');
    await set({ [slot]: {} }); await is(3, 90, 'the attempts were taken away');
    await set({ [slot]: { 1: Object.assign(att(4, 40), { best: 100 }) } }); await is(4, 90, 'a best the page made up');
    await set({ [slot]: { 1: Object.assign((await now()), {}), 4: { attempts: -5, best: 0 }, 5: { attempts: 0.5, best: 10 }, 6: { attempts: '1', best: 20 } } });
    const r = (await get())[slot]; if (r[4] || r[5] || r[6]) fail(`${slot}: a crafted count was saved: ${JSON.stringify(r)}`);
  }
  if (failures.length) { console.error('Knowledge Check retake test FAILED:\n - ' + failures.join('\n - ')); process.exit(1); }
  console.log('Knowledge Check retake test passed (retakes save, the best score stands, an attempt taken can’t be changed or removed).');
})().catch(e => { console.error(e); process.exit(1); });
