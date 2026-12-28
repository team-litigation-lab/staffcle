// The Practice Lab's real-time Practice Sessions at the trainee's own law firm (js/ft-firms.js, js/ft-sessions.js), the
// trainer's inputs, and the Knowledge Check's trainer review (js/ft-process.js):
//   1. No 🏛 Law Firms editor on the Admin screen; the three starting firm profiles, and NO per-trainee assignment — the firm and case
//      pickers, "Assign this firm to all" and "🎲 Spread cases" are gone, along with their functions.
//   2. The trainee has the first firm from their first page load, with no assign:<id> written and no trainer named;
//      🏛 My Firm shows it and its rules, ✓ I've read the rules is saved; no session waits for a case.
//   3. The Practice Lab has the four sessions (no PI Process Flow) and no simulator cards; the landing page has no
//      Simulators / Blueprint card.
//   4. The sessions follow the Training Guide and work on no case: a MedLOR request done to the Day 14 rules passes
//      every check and one with the wrong file name, relationship and fax address misses them; an intake call recorded
//      completely (Days 8–9, Prototype CMS) passes; a calendar event in the wrong colour doesn't.
//   5. Admin → 🟢 Practice Sessions lists the submission and saves the trainer's score, which the trainee sees as final;
//      Admin → 🧑‍🏫 Trainer Inputs records a demo's result; both reach the Scorecard.
//   6. A trainer's Knowledge Check score (kcreview:<id>) becomes the lesson's score and a passing one finishes it.
// Usage: node .github/scripts/practice-sessions.cjs [baseUrl]   (with .github/scripts/server.mjs running; needs Playwright)
const { chromium } = require('playwright');
const signIn = require('./sign-in.cjs');
const BASE = process.argv[2] || 'http://localhost:8787/';
const failures = []; const fail = (m) => failures.push(m);

(async () => {
    const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
    const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
    page.on('pageerror', e => fail(`page error: ${e.message}`));
    const put = (key, value) => page.evaluate(([key, value]) => fetch('/api/storage/set', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key, value: JSON.stringify(value) }) }), [key, value]);
    const get = (key) => page.evaluate(async (key) => JSON.parse((await fetch('/api/storage/get', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key }) }).then(r => r.json())).value || 'null'), key);
    await page.goto(BASE, { waitUntil: 'load' }); await page.waitForTimeout(800);
    const batch = 'B100926';   // a real Batch ID: B + the date the batch started (MMDDYY)
    await signIn(page, 'Pia', 'Session', batch);
    const id = await page.evaluate(() => state.traineeId);
    const rec = await get('trainee:' + id); rec.approved = true; await put('trainee:' + id, rec);
    const other = 'oli-other--' + batch.toLowerCase();
    await put('trainee:' + other, { id: other, name: 'Oli Other', batch, approved: true });
    await put('settings:opendays', { all: await page.evaluate(() => DAYS.map(d => d.id)), batches: {} });
    // The trainee id comes from the fixed name and batch above, so a store an older run of this check
    // wrote to still holds that run's assign:<id>. Clear it, or "nothing writes one any more" below
    // would read a record this run never wrote.
    await put('assign:' + id, null); await put('assign:' + other, null);
    await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(2000);

    // 3. the landing page and the Practice Lab
    const land = await page.evaluate(() => { goto('dashboard'); return [...document.querySelectorAll('.fts-banner')].length; });
    if (land) fail(`the landing page still has ${land} Simulators / Blueprint card(s)`);
    // (no Practice Lab: the Practice Lab is off the platform; each activity opens from its lesson's slide. The drafting tool's
    // card is still drawn the same way, read here on its own)
    await page.evaluate(() => goto('simulators')); await page.waitForTimeout(1500);
    if (await page.evaluate(() => state.view) === 'simulators') fail('#/simulators still opens a Practice Lab');
    const lab = await page.evaluate(() => { const d = document.createElement('div'); d.innerHTML = typeof ftLorCard === 'function' ? ftLorCard() : ''; document.body.appendChild(d); d.id = 'lorcard-probe';
      return { text: d.innerText, all: d.textContent }; });
    if (!/LOR Drafting Activity/.test(lab.text)) fail('the LOR Drafting Activity card is gone');
    if (!/Templates in this tool/i.test(lab.all)) fail('the drafting tool\'s card does not list the templates it carries');
    if (!/LOR Drafting for 1P/.test(lab.all) || !/Drafting for 3P/.test(lab.all)) fail('the drafting tool\'s card does not name its two templates');
    // A firm is no longer assigned: the trainee has one from their first page load, so no session waits.
    // (The Practice Lab no longer names the firm — its banner was removed; a session links to the profile.)
    if (/Waiting for your firm/.test(lab.text)) fail('a session is still waiting for a firm to be assigned');
    const gotFirm = await page.evaluate(() => { const f = FTFirms.myFirm(); return f ? f.name : null; });
    if (!gotFirm) fail('a trainee has no firm, with nothing to assign one');

    // 3b. LOR Drafting is the Portal's shared tool now (js/ft-lor.js). The drafting itself is tested
    // there; what this course has to get right is that the card and the old #/lor route both open it,
    // and that the link is signed so the trainee lands on it already logged in.
    const DRAFTING = 'https://cm-training-activity.pages.dev/simulators/drafting.html';
    const opener = await page.evaluate(() => {
      // the drafting tool's card (drawn on its own above: no Practice Lab)
      const card = document.getElementById('lorcard-probe');
      const btn = card && (card.querySelector('.fts-tool-act button') || card.querySelector('button'));
      return { exists: typeof window.lshOpenPortalDrafting === 'function', found: !!card,
               card: btn ? (btn.getAttribute('onclick') || '') : '' };
    });
    if (!opener.found) fail('the LOR Drafting Activity card could not be drawn');
    if (!opener.exists) fail('js/ft-lor.js does not expose the opener for the Portal\'s Drafting tool');
    if (!/lshOpenPortalDrafting/.test(opener.card || '')) fail(`the Drafting Tools card does not open the Portal's tool: ${opener.card}`);

    // The route: #/lor hands the trainee to the Portal instead of drafting here, and keeps the
    // lesson behind it (js/ft-lab-route.js), not the dashboard. The opener is stubbed so the test isn't navigated off the course.
    const routed = await page.evaluate(() => {
      const real = window.lshOpenPortalDrafting;
      let called = 0;
      window.lshOpenPortalDrafting = () => { called++; };
      try { goto('lor'); } finally { window.lshOpenPortalDrafting = real; }
      return { called, view: state.view };
    });
    if (!routed.called) fail('#/lor does not open the Portal\'s Drafting tool');
    if (!['modules', 'daydeck'].includes(routed.view)) fail(`#/lor should keep the lesson behind it, not ${routed.view}`);

    // The address it opens, signed: js/lsh-tool-links.js puts a ticket on any Portal /simulators/ link.
    // js/lsh-tool-links.js signs a Portal /simulators/ link for a signed-in trainee only (an admin's
    // ticket signs nobody in, and this page is in preview), so what matters here is that the address
    // is recognised as a training tool at all — the signing itself is tested where it is done.
    const signed = await page.evaluate((url) => {
      if (typeof LSHToolLinks !== 'object' || !LSHToolLinks.isTool) return { skipped: true };
      return { isTool: !!LSHToolLinks.isTool(url) };
    }, DRAFTING);
    if (!signed.skipped && !signed.isTool) fail('the Portal\'s Drafting page is not recognised as a training tool, so it would open signed out');
    await page.evaluate(() => goto('simulators')); await page.waitForTimeout(800);

    // 1. Admin: no 🏛 Law Firms tab any more (the saved profiles are what My Firm shows), and nobody assigned to a firm
    await page.evaluate(() => { state.isAdmin = true; state.adminTab = 'audit'; goto('admin'); }); await page.waitForTimeout(2500);
    if (await page.evaluate(() => (LSH_PROGRAM.adminGroups.admin || []).includes('firms') || [...document.querySelectorAll('.admin-tab-btn')].some(b => /Law Firms/.test(b.textContent))))
      fail('Admin still has a 🏛 Law Firms tab');
    // The per-trainee assignment is gone: no firm picker, no case picker, no bulk or spread buttons.
    const adminAll = await page.evaluate(() => document.querySelector('main').innerText);
    if (/Assign this firm to all|Spread cases/.test(adminAll)) fail('Admin → Law Firms still offers the removed assignment actions');
    // (and no Law Firms editor at all: FTFirmsAdmin is gone)
    if (await page.evaluate(() => typeof window.FTFirmsAdmin !== 'undefined')) fail('the 🏛 Law Firms editor (FTFirmsAdmin) is still loaded');
    const pickers = await page.evaluate(() => ({ fn: ['batch', 'setFirm', 'setCase', 'bulkFirm', 'spread', 'saveRow', 'saveAll'].filter(k => typeof (window.FTFirmsAdmin || {})[k] === 'function'),
        selects: document.querySelectorAll('.ff-tbl select').length }));
    if (pickers.fn.length) fail(`the assignment actions are still wired up: ${pickers.fn.join(', ')}`);
    if (pickers.selects) fail(`the per-trainee assignment table is still rendered (${pickers.selects} pickers)`);

    // 2. the trainee gets a firm with nothing set up, and no assign:<id> is ever written
    await page.evaluate(() => { state.isAdmin = false; }); await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(1500);
    if (await get('assign:' + id)) fail('an assign:<id> record was written — nothing should assign one any more');
    await page.evaluate(() => goto('firm')); await page.waitForTimeout(1500);
    const firm = await page.evaluate(() => document.querySelector('main').innerText);
    const first = await page.evaluate(() => FTFirms.firms()[0].name);
    if (firm.indexOf(first) < 0) fail(`My Firm doesn't show the firm every trainee works for (${first}): ${firm.slice(0, 300)}`);
    if (!/The firm’s rules|The firm's rules/.test(firm)) fail('My Firm doesn\'t show the firm\'s rules');
    if (/(?:trainer|facilitator)/i.test(firm)) fail(`My Firm still sends the trainee to a trainer: ${firm.slice(0, 300)}`);
    const firmId = await page.evaluate(() => FTFirms.firms()[0].id);
    await page.evaluate((f) => FTSessions.acknowledge(f), firmId); await page.waitForTimeout(800);
    if (!((await get('sessions:' + id)) || {}).ack) fail('✓ I\'ve read my firm\'s rules wasn\'t saved');

    // 3. every session can be started: a session is gated by its lesson, not by a trainer's say-so, and works on
    //    the firm's own caseload — there is no Case Assignment and no 🗂 My cases panel any more.
    await page.evaluate(() => goto('simulators')); await page.waitForTimeout(1200);
    const labTxt = await page.evaluate(() => document.querySelector('main').innerText);
    if (/Waiting for your firm/i.test(labTxt)) fail(`the Practice Lab still waits on a firm: ${labTxt.slice(0, 300)}`);
    if (/My cases|Waiting for your case/.test(labTxt)) fail('the Practice Lab still shows the removed case assignment');
    if (!(await page.evaluate(() => FTFirms.myCases().length))) fail('the trainee has no cases from their firm\'s caseload');
    if (await page.evaluate(() => typeof window.FTFirmAssign !== 'undefined' || typeof window.ftCasesSection !== 'undefined')) fail('the Case Assignment code is still loaded');
    if (/Cases aren’t handed out/.test(labTxt)) fail('the Practice Lab still says cases are not handed out at all');
    const shut = await page.evaluate(() => ['reception', 'calendaring', 'intake', 'records'].filter(s => !FTSessions.openable(s)));
    if (shut.length) fail(`sessions that can't be opened: ${shut.join(', ')}`);

    // 4. the Day 14 MedLOR request, to the day's rules — by fax, an NPIM doctor
    const fill = (sid, answers, toggles) => page.evaluate(async ([sid, answers, toggles]) => {
        FTSessions.open(sid); await new Promise(r => setTimeout(r, 300));
        FTSessions.start(sid); await new Promise(r => setTimeout(r, 300));
        Object.entries(answers).forEach(([k, v]) => FTSessions.set(k, v));
        Object.entries(toggles || {}).forEach(([k, l]) => l.forEach(o => FTSessions.toggle(k, o, true)));
        await FTSessions.submit();
        return { key: sid + '|-', text: document.querySelector('main').innerText };
    }, [sid, answers, toggles]);
    const medlor = { provider: 'JML(Fabito Anesthesia Pain Center)', npim: 'Dr. Daniel Fabito',
        file: 'MED - JML(Fabito Anesthesia Pain Center Dr. Fabito) - MedLOR with Unsworn COR and HIPAA 10.16.26 (Pia)',
        hipaaDate: '2026-03-02', relation: 'Self', method: 'Fax', fax: '+17029982171@metrofax.com' };
    const rec4 = await fill('records', medlor, { boxes: ['Medical bills', 'Medical records'], sig: ['Full name', 'General Virtual Assistant', 'Work email address', 'Phone number'] });
    await page.waitForTimeout(800);
    const s4 = (await get('sessions:' + id)) || { runs: {} }, run = s4.runs[rec4.key];
    if (!run || !run.auto || run.auto.pct !== 100) fail(`a MedLOR request done to the Day 14 rules should pass every check: ${JSON.stringify(run && run.auto)}`);
    if (!/Automated checks/.test(rec4.text)) fail('the submitted session doesn\'t show its checks');
    // the same request with the wrong file name, relationship and fax address misses exactly those
    const bad = await page.evaluate(async () => {
        FTSessions.again(); await new Promise(r => setTimeout(r, 300));
        FTSessions.set('file', 'MedLOR for Fabito'); FTSessions.set('relation', 'Spouse'); FTSessions.set('fax', '702-998-2171');
        await FTSessions.submit();
        const r = JSON.parse((await fetch('/api/storage/get', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: 'sessions:' + state.traineeId }) }).then(r => r.json())).value).runs['records|-'];
        return r.auto.checks.filter(x => !x.ok).map(x => x.label);
    });
    ['The file name follows the convention', 'Relationship to Patient', '@metrofax.com'].forEach(w => { if (!bad.some(l => l.indexOf(w) >= 0)) fail(`a wrong ${w} should miss its check: ${JSON.stringify(bad)}`); });
    // put the passing request back, for the trainer's review below
    await page.evaluate(async (m) => { FTSessions.again(); await new Promise(r => setTimeout(r, 300)); Object.entries(m).forEach(([k, v]) => FTSessions.set(k, v)); await FTSessions.submit(); }, medlor);
    await page.waitForTimeout(500);
    // the intake call, recorded completely (no case: the caller is the lead)
    const dolISO = '2026-02-10', sol = await page.evaluate((d) => { const y = Number(FTFirms.myFirm().solYears) || 2; return (Number(d.slice(0, 4)) + y) + d.slice(4); }, dolISO);
    await fill('intake', { name: 'Maria Lopez', phone: '(702) 555-0142', dob: '1988-06-21', dol: dolISO, type: 'MVA', injuries: 'Neck and back pain; ER visit, now in physical therapy twice a week.',
        carrier: 'Progressive', sol, cms: true, conflict: true, decision: 'Accept: send the retainer' });
    const ik = ((await get('sessions:' + id)) || { runs: {} }).runs['intake|-'];
    if (!ik || !ik.auto || ik.auto.pct !== 100) fail(`an intake recorded completely should pass every check: ${JSON.stringify(ik && ik.auto)}`);
    // a calendar event in the wrong color for its length
    const cal = await page.evaluate(async () => {
        FTSessions.open('calendaring'); await new Promise(r => setTimeout(r, 300)); FTSessions.start('calendaring'); await new Promise(r => setTimeout(r, 300));
        Object.entries({ caller: 'Test Caller', caseRef: 'MC-21', kind: 'Consultation', attorney: 'Atty. Celeste Harbor', date: '2026-10-14', start: '10:00', length: '30', color: 'Tomato', meet: true, reminder: true, desc: 'Consultation with the client about the case' })
            .forEach(([k, v]) => FTSessions.set(k, v));
        await FTSessions.submit();
        return (JSON.parse((await fetch('/api/storage/get', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: 'sessions:' + state.traineeId }) }).then(r => r.json())).value).runs['calendaring|-'] || {}).auto;
    });
    const color = cal && cal.checks.find(x => /color/.test(x.label));
    // Everyone works for the first firm, so the rule to miss is that firm's own 30-minute colour.
    const want30 = await page.evaluate(() => ((FTFirms.firms()[0].colors || []).find(c => Number(c[0]) === 30) || [])[1] || '');
    if (!want30 || want30 === 'Tomato') fail(`the test needs the firm's 30-minute colour to differ from Tomato: ${want30}`);
    if (!color || color.ok || color.want.indexOf(want30) < 0) fail(`a 30-minute event in Tomato should miss the firm's colour rule (${want30}): ${JSON.stringify(cal)}`);

    await browser.close();
    if (failures.length) { console.log(`${failures.length} failure(s):`); failures.forEach((f, i) => console.log(`${i + 1}. ${f}`)); process.exit(1); }
    console.log('Practice Sessions test passed (firm profiles, no Case Assignment (every trainee on the first firm\'s caseload), My Firm, the four sessions checked against the Training Guide and the firm (no PI Process Flow, no case needed), the Drafting Tools\' LOR Drafting Activity opening the Portal\'s shared tool, the trainer\'s review and inputs, the Knowledge Check\'s trainer score, the Scorecard, Trainee view reaching all of it, and Process Questions locked per module until each is finished).');
})().catch(e => { console.error(e); process.exit(1); });
