// 📝 Staff edition: the Worksheet for Intake Documents graded on submission (worker.js /api/intake/worksheet/grade), with a
//   stand-in for the AI: the score is the Worker's own sum, blanks count 0, a cut-off reply or no AI writes nothing, a learner
//   grades only their own, and the grade can't be written by the page.
// Usage: node .github/scripts/worksheet-grade.cjs   (no browser, no network)
const path = require('path'); const { pathToFileURL } = require('url');
const failures = []; const fail = (m) => failures.push(m);
(async () => {
  const worker = (await import(pathToFileURL(path.join(process.cwd(), 'worker.js')).href)).default;
  const store = new Map(); let reply = '', asked = '';
  const env = { MASTER_ADMIN_PASSWORD: 'ci-pass', SESSION_SECRET: 'ci-secret', PORTAL_ONLY: 'off',
    LSH_KV: { get: async (k) => store.has(k) ? store.get(k) : null, put: async (k, v) => store.set(k, v), delete: async (k) => store.delete(k),
      list: async ({ prefix = '' } = {}) => ({ keys: [...store.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })), list_complete: true }) } };
  globalThis.fetch = async (url, init = {}) => String(url).startsWith('https://api.anthropic.com/') ? (asked = init.body, new Response(JSON.stringify({ content: [{ type: 'text', text: reply }], model: 'm', stop_reason: 'end_turn' }))) : new Response('no', { status: 404 });
  const call = async (p, body, token) => {
    const res = await worker.fetch(new Request('http://x' + p, { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, token ? { Authorization: 'Bearer ' + token } : {}), body: JSON.stringify(body || {}) }), env, { waitUntil() { } });
    return { status: res.status, body: await res.json().catch(() => null) };
  };
  const me = (await call('/api/auth/trainee', { name: 'Wes Sheet', batch: 'B103026' })).body, other = (await call('/api/auth/trainee', { name: 'Olive Other', batch: 'B103026' })).body;
  for (const x of [me, other]) { const k = 'ftstaff:trainee:' + x.id; store.set(k, JSON.stringify(Object.assign(JSON.parse(store.get(k) || '{}'), { id: x.id, approved: true }))); }
  const rec = (id) => ((JSON.parse(store.get('ftstaff:trackerreview:' + id) || 'null') || {}).assess || {}).intakews, go = (b, t) => call('/api/intake/worksheet/grade', b || {}, t === undefined ? me.token : t);
  const N = (require('fs').readFileSync('worker.js', 'utf8').match(/const INTAKE_WS_ROWS = (\[.*?\]);/) || [])[1], rows = JSON.parse(N);
  if ((await go({}, '')).status < 400) fail('graded signed out');
  if ((await go()).status !== 400) fail('an unsubmitted worksheet was graded');
  const answers = rows.map((r, i) => i === 1 ? '' : 'It holds the details of ' + r);
  store.set('ftstaff:actsub:' + me.id, JSON.stringify({ items: { intakews: { answers, at: 'now' } } }));
  let r = await go(); if (r.status !== 503 || rec(me.id)) fail(`without an AI key: ${r.status}, ${JSON.stringify(rec(me.id))}`);
  env.ANTHROPIC_API_KEY = 'ci';
  reply = '{"items":[{"n":1,"score":8,"feedback":"ok"}],"summary":"x"}'; r = await go(); if (r.status !== 503 || rec(me.id)) fail(`a reply that leaves documents out: ${r.status}`);
  reply = JSON.stringify({ items: rows.map((_, i) => ({ n: i + 1, score: i === 0 ? 99 : 8, feedback: 'Good.' })), summary: 'Solid.' });
  r = await go(); const g = rec(me.id), want = Math.round((10 + 8 * (rows.length - 2)) / (rows.length * 10) * 100);
  if (r.status !== 200 || !g || g.score !== want || g.items[1].score !== 0 || g.items.length !== rows.length) fail(`the grade: ${r.status} ${g && g.score} (want ${want})`);
  if (!asked.includes(rows[0].slice(-10))) fail('the AI wasn’t given the documents');
  if ((await go()).status === 200) fail('graded again at once');
  await call('/api/storage/set', { key: 'trackerreview:' + me.id, value: JSON.stringify({ assess: { intakews: { score: 100 } } }) }, me.token); if (rec(me.id).score !== want) fail('the page wrote its own grade');
  r = await go({ id: me.id }, other.token); if (r.status === 200) fail('another learner graded this worksheet'); if (rec(other.id)) fail('a grade on the wrong account');
  if (failures.length) { console.error('Worksheet grading test FAILED:\n - ' + failures.join('\n - ')); process.exit(1); }
  console.log('Worksheet grading test passed (' + rows.length + ' documents; the Worker’s own sum; blanks 0; no AI or a partial reply writes nothing; own worksheet only).');
})().catch(e => { console.error(e); process.exit(1); });
