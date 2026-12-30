// 📎 What the Training Guide grades, and what is Additional Reference (js/ft-reference.js):
//   - scored: the trainer's mock-call and demo scorecards (by scorecard), the three answer-key assessments, and the two
//     activities the training team asked for (Day 5's Attorney Calendar activity, Day 8's Intake Worksheet); nothing else;
//   - a transcription's automatic score, a breakout worksheet, a Knowledge Check, the Monitoring Sheet,
//     a typing test and every other source's items are reference;
//   - staff edition: a lesson is finished once its Knowledge Check is passed (70%), one without a check once it's gone through;
//   - the Weekly Ranking's scored columns are the scorecards' and the three assessments', the rest reference.
// Usage: node .github/scripts/reference.cjs   (no browser, no network)
const path = require('path');
require(path.join(process.cwd(), 'js/ft-rubrics.js'));
require(path.join(process.cwd(), 'js/ft-reference.js'));
const F = globalThis.ftReference, fail = [];
const T = { id: 'trainer' }, D = { id: 'drive' };
const yes = [[{ ref: 'act:reception-live' }, T], [{ ref: 'act:lor-demo' }, T], [{ ref: 'act:medlor-recorded-demo' }, T], [{ ref: 'act:settlement-demo' }, T],
  [{ ref: 'act:atty-calendar-activity' }, T], [{ ref: 'act:intake-worksheet' }, T], [{ ref: 'assess:intakews' }, D],
  [{ ref: 'assess:14sz5f3HTQKmryc7Upvlc6qua008rPnmw' }, D], [{ ref: 'assess:11K7q6M8-mbtOU9OYA6wGe-vAKU6HKq6C' }, D], [{ ref: 'assess:policy-disclosure' }, D]];
if (!F.scored({ ref: 'act:transcription-1', auto: true }, T)) fail.push('the platform’s transcription score should count (staff edition)');
const no = [[{ ref: 'act:reception-live', auto: true }, T],
  [{ ref: 'assess:breakout-d1' }, D], [{ ref: 'items:5-6-7' }, D], [{ ref: 'monitor' }, D], [{}, D],
  [{ ref: 'act:reception-live' }, { id: 'calls' }], [{ name: 'Typing' }, { id: 'skills' }]];
yes.push([{ ref: 'kc:3' }, { id: 'kc' }]);   // (✍️ a Knowledge Check: scored)
yes.forEach(([it, s]) => { if (!F.scored(it, s)) fail.push(`${s.id} ${it.ref} should be scored`); });
no.forEach(([it, s]) => { if (F.scored(it, s)) fail.push(`${s.id} ${it.ref || it.name || '(no ref)'}${it.auto ? ' (auto)' : ''} should be Additional Reference`); });
if (F.PASS !== 70 || !F.lessonDone({ done: true, score: 70 }) || !F.lessonDone({ done: true }) || F.lessonDone({ done: true, score: 69 }) || F.lessonDone({ score: 90 }) || F.lessonDone({ submittedAt: '2026-11-01' }) || F.lessonDone({}) || F.lessonDone(null)) fail.push('70% on the Knowledge Check should finish the lesson, and nothing less');
if (JSON.stringify(F.reopen({ 1: { done: true, score: 40, date: 'x' }, 2: { done: true, score: 70 }, 3: { done: true }, 4: null })) !== JSON.stringify({ 1: { done: false, score: 40, date: 'x' }, 2: { done: true, score: 70 }, 3: { done: true }, 4: null })) fail.push('a lesson finished below 70% before the pass mark should be open again, its score kept, and no other');
const col = src => F.refCol({ type: 'score', src });
if (col('kc:1') || col('trainer:Intake Packet') || col('drive:Auto Liability') || col('drive:Common Terms') || col('drive:')) fail.push('the scorecards\' and assessments\' Weekly Ranking columns should be scored');
if (!col('day:monitor') || !col('compliance') || !col('pdp') || !col('drive:PI Reading Task') || col('') ) fail.push('the other Weekly Ranking columns should be Additional Reference');
if (fail.length) { console.error('Additional Reference check FAILED:\n - ' + fail.join('\n - ')); process.exit(1); }
console.log('Additional Reference check passed (only the trainer\'s scorecards and the three answer-key assessments are scored; a Knowledge Check at 70% finishes its lesson; the Weekly Ranking scores only their columns and the trainer\'s typed ones).');
