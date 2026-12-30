/* ============================================================
   🧪 PRACTICE LAB SESSIONS — what staff do in place of the demos (#/labsession)
   ------------------------------------------------------------
   Four whole tasks, one for each demo that was performed for a trainer: saving the Intake Packet (Day 8), sending the LORs
   (Day 12), the MedLOR with its request for bills and records (Day 14) and the Lien Balance Verification request (Day 15). A
   session is one made-up case, worked from opening the right matter to the last entry; each step is marked at once, with the
   reason and, for a line to type, the convention and a right line. Scored out of 100, taken again as often as they like.
   Opened from its slide in the day (build/staff-edition.cjs). The conventions are the days' own.

   Storage: drills:<id>.runs, beside the Naming & Reporting Drills (js/ft-drills.js), as {set: "lab-…", score, total, at}.
   Step kinds: ask (options, the right one first here and shuffled on the page: [text, why]) · type (ask, answer, rule, one box;
   checked as the drills check, and a space before a bracket, & for and, an accent and the last full stop are
   forgiven too; also: another right line; tell: the convention isn't on the day's slides, so it is shown first) · order (items, in the right order).
   ============================================================ */
(function(){
"use strict";
const e = v => esc(String(v == null ? "" : v));
const me = () => (String(state.certName || state.traineeName || "").replace(/"/g, "").split(",").pop().trim().split(/\s+/)[0]) || "Jane";
const SESSIONS = {
  "lab-intake": {day: 8, icon: "📋", title: "Save an Intake Packet", what: "A signed Intake Packet has arrived. Save it, take the documents out of it, and log it.",
    facts: [["Client", "Marta Quill"], ["Date of loss", "05/12/2026"], ["Email", "Signed Intake Packet, 14 pages, received 01/11/2027"], ["In the packet", "Retainer Agreement, HIPAA Authorization, Driver’s License"], ["Matters in SA", "Marta Quill 05/12/2026 and Marta Quill 09/03/2023"]],
    steps: () => { const va = me(), f = "Intake Packet – Marta Quill – 01.11.2027"; return [
      {ask: "Two matters are open for Marta Quill. Where does the packet go?", options: [["The 05/12/2026 matter: its date of loss matches", "Match the date of loss before you save anything. It tells you which matter you’re in."], ["The 09/03/2023 matter: it was opened first", "That is an earlier crash. The packet is for the 05/12/2026 one."], ["Both, to be safe", "A client’s documents belong only in the matter they were signed for: 05/12/2026."]]},
      {ask: "What do you check before you save the packet?", options: [["Every page is there, and every signature and date is filled in", "A missing page or signature is easier to fix today than weeks from now."], ["Only the first page, because the rest is standard", "A page or a signature can be missing anywhere in it. Check all 14 pages."], ["Nothing: the client already signed it", "People miss signature lines. Check every page before you save it."]]},
      {type: "Name the packet’s file in SA. End with your own first name.", answer: `${f} (${va})`, also: [`INTAKE - Intake Packet (${va})`], yearEither: true, tell: true, rule: "Intake Packet – Client’s Name – mm.dd.yyyy (VA’s Name)"},
      {ask: "The packet holds three documents. What do you do with them?", options: [["Take each one out as its own PDF and save it too, beside the full packet", "Someone who needs only the HIPAA Authorization can then find and send it by itself."], ["Leave them inside the packet", "Each document is used on its own later, so each one is saved on its own as well."], ["Save the three, then delete the full packet", "The full signed packet stays on file. The separate documents are saved beside it."]]},
      {ask: "The provider on another task needs Marta’s permission to release her records. Which document do you send?", options: [["The HIPAA Authorization, by itself", "It is the one that lets a provider release records. Nothing else in the packet is theirs to see."], ["The full Intake Packet", "The packet has private documents the provider has no need for. Send only the HIPAA Authorization."], ["The Retainer Agreement", "That is between Marta and the firm. The HIPAA Authorization lets the provider release records."]]},
      {type: "Write the Notes tab entry.", yearEither: true, tell: true, answer: `Received ${f}. Saved in Docs Tab. Thank you. (${va})`, rule: "Received [the file’s name without your name]. Saved in Docs Tab. Thank you. (VA’s Name)"},
      {type: "Write the Tasks tab entry. Today is 01/11/2027.", tell: true, answer: `01/11/2027 – Received completed Intake Packet from Marta Quill. Saved in Docs Tab. Thank you. (${va})`, rule: "mm/dd/yyyy – Received completed Intake Packet from [Client’s Name]. Saved in Docs Tab. Thank you. (VA’s Name)"},
      {order: "Put the task in order.", items: ["Open the matter with the right date of loss", "Check every page and signature", "Save the full packet under its name", "Take out and save each document", "Write the Notes and Tasks entries"]}]; }},
  "lab-lor": {day: 12, icon: "📨", title: "Save and Send the LORs", what: "Both Letters of Representation are approved. Enter the insurance information, save the letters, and send each one to the right company.",
    facts: [["Client", "Devon Marsh"], ["Date of loss", "06/08/2026"], ["Client’s insurer (1P)", "State Farm · Claim 55-1180 · Policy 77-4402"], ["Other driver’s insurer (3P)", "Geico · Claim 0427-91 · Policy 6103-88 · no adjuster yet"], ["Car’s owner / driver", "Lena Ortiz / Paul Ortiz"], ["Date of the letters", "01/11/2027"]],
    steps: () => { const va = me(); return [
      {ask: "In the training account, what do you choose in the Plaintiff Insurance Owner field for the 1P entry?", options: [["Plaintiff’s Training Acct", "The real owner’s insurance name goes in the Comments section."], ["OWNER, FAKE", "That one is for the 3P entry, in the Defendant Insurance Owner field."], ["Lena Ortiz", "She owns the other car, so she belongs in the 3P comments. 1P uses Plaintiff’s Training Acct."]]},
      {ask: "What goes in the Comments section of the 3P entry?", options: [["Geico as the owner’s insurance, Paul Ortiz as the driver, and “No adjuster assigned yet.”", "The driver is added because he isn’t the owner, and a missing adjuster is stated."], ["Only the claim number", "The claim and policy numbers have fields of their own. Comments hold the insurance name, the driver and the adjuster."], ["Nothing until an adjuster is assigned", "Enter everything you have now and write “No adjuster assigned yet.”"]]},
      {type: "Name the 1P letter’s file.", answer: `INS – 1P State Farm – LOR 01.11.27 (${va})`, yearEither: true, rule: "INS – 1P Insurance Provider – LOR mm.dd.yy (VA’s name)"},
      {type: "Name the 3P letter’s file. It goes with the affidavit.", answer: `INS – 3P Geico – LOR with Affidavit 01.11.27 (${va})`, yearEither: true, rule: "INS – 3P Insurance Provider – LOR with Affidavit mm.dd.yy (VA’s name)"},
      {ask: "Which attachments go to Geico?", options: [["The 3P letter with the affidavit", "Each company gets only its own letter."], ["Both letters, so they have the full picture", "State Farm’s letter is about the client’s own policy. Geico gets the 3P letter with the affidavit."], ["The 1P letter", "That one goes to State Farm, the client’s own insurer."]]},
      {type: "Write the subject line of the email to Geico.", tell: true, answer: "Devon Marsh - Geico - Letter of Representation", rule: "Client Name - Insurance Company - Letter of Representation"},
      {type: "Write the Notes tab entry for the 3P letter.", tell: true, answer: `Sent INS – 3P Geico – LOR with Affidavit 01.11.27. Saved in Docs Tab. Thank you. (${va})`, yearEither: true, rule: "Sent [the file’s name without your name]. Saved in Docs Tab. Thank you. (VA’s name)"},
      {type: "Write the first line of the Tasks tab entry, now that both are sent.", tell: true, answer: `Sent LORs to the following insurance providers. Saved in Docs tab. Thank you. (${va})`, rule: "Sent LORs to the following insurance providers. Saved in Docs tab. Thank you. (VA’s Name), then one line for each letter"},
      {order: "Put the task in order.", items: ["Check the client’s name and date of loss", "Enter the 1P and 3P insurance information", "Save both letters under their names", "Email each letter to its own company", "Write the Notes and Tasks entries"]}]; }},
  "lab-medlor": {day: 14, icon: "🩺", title: "Send a MedLOR and Request Bills & Records", what: "The task asks for bills and records from one provider. Prepare the documents, name the file, and send the request two ways.",
    facts: [["Client", "John Test Doe"], ["Task", "Request bills and records from Lyons Physical Therapy"], ["Lien holder", "JML"], ["Contact card now", "Phone 702-555-0142 · 18 Cedar Court"], ["Filled in by the template", "Phone 702-555-0119 · 18 Cedar Court"], ["HIPAA signed by the client", "01/05/2027"], ["Provider’s fax", "702-555-0186"], ["Today", "01/11/2027"]],
    steps: () => { const va = me(); return [
      {ask: "Where is the MEDS tab in SmartAdvocate now?", options: [["Under the GENERAL section", "All the tabs for this task are under GENERAL."], ["Under the PLAINTIFF section", "It used to be there. Use PLAINTIFF only to open the client’s contact card."], ["In the TASK MENU", "The TASK MENU holds the assignment. The MEDS tab is under GENERAL."]]},
      {ask: "Compare the filled-in document with the contact card. What do you correct?", options: [["The phone number: it should be 702-555-0142", "Templates can fill in old details. The contact card has the current ones."], ["The address: it should be 81 Cedar Court", "The address already matches. The phone number is the old one."], ["Nothing: the template filled it in", "Check every detail against the contact card. The phone number is out of date."]]},
      {ask: "What date goes under Validity of Authorization on the HIPAA form?", options: [["01/05/2027, when the client signed it", "Use the date shown below the document, where the client signed."], ["01/11/2027, today", "Today is when you send it. This field takes the date the client signed: 01/05/2027."], ["Leave it blank for the provider", "The provider can reject an incomplete form. Enter 01/05/2027, when the client signed."]]},
      {ask: "And Relationship to Patient?", options: [["Self", "John signed for himself."], ["Attorney", "The firm represents John, but John signed for himself: Self."], ["Provider", "The provider receives the form. John signed for himself: Self."]]},
      {ask: "Which boxes do you tick in the MedLOR?", options: [["Bills and records, as the task asks", "The boxes must match the request."], ["Records only", "The task asks for bills too. Tick both."], ["Every box, to be safe", "Tick only what the task asks for: bills and records."]]},
      {type: "Name the file.", answer: `MED - JML(Lyons Physical Therapy) - MedLOR with Unsworn COR and HIPAA 01.11.27 (${va})`, yearEither: true, rule: "MED - Lien Holder(Medical Provider) - MedLOR with Unsworn COR and HIPAA mm.dd.yy (va’s first name)"},
      {type: "Write the subject line of the email.", answer: "John Test Doe - JML(Lyons Physical Therapy) - Request for Medical Bills and Records", rule: "Name of the client - Name of the lien holder(medical provider) - Type of Request"},
      {type: "The provider also wants it by fax. Write the address you send it to.", tell: true, answer: "+17025550186@metrofax.com", rule: "+1, then the fax number with no dashes, then @metrofax.com"},
      {order: "Put the task in order.", items: ["Open the right client and matter", "Read the task’s description", "Note the client’s details from the contact card", "Prepare and check the MedLOR, COR and HIPAA", "Save them under one name", "Send the request"]}]; }},
  "lab-lv": {day: 15, icon: "🧾", title: "Send a Lien Balance Verification Request", what: "The case is close to settling. Ask the lien holder to confirm the balance, then deal with the reply.",
    facts: [["Client", "Priya Nolan"], ["Treating doctor", "Dr. Fabito, of NPIM"], ["Lien holder", "RDG"], ["Bill on file", "$2,900.00"], ["Today", "01/11/2027"]],
    steps: () => { const va = me(), f = "MED – RDG(NPIM Dr. Fabito) – Lien Balance Verification 01.11.2027"; return [
      {ask: "Who do you ask to confirm the balance?", options: [["RDG, the lien holder", "The balance is owed to whoever holds the lien."], ["Dr. Fabito’s front desk", "The doctor gave the treatment, but RDG holds the lien."], ["Priya", "Priya doesn’t hold the balance. Ask RDG, in writing."]]},
      {type: "Name the file. For NPIM, the doctor’s name goes after the provider’s.", answer: `${f} (${va})`, rule: "MED – Lien Holder(Provider) – Lien Balance Verification mm.dd.yyyy (va’s first name)"},
      {type: "Write the subject line of the email.", answer: "Priya Nolan - RDG(NPIM Dr. Fabito) - Request for Lien Verification", rule: "Name of the client - Name of the lien holder(medical provider) - Request for Lien Verification"},
      {type: "Write the Notes tab entry.", answer: `Sent ${f}. Saved in Meds and Docs tab. Thank you. (${va})`, rule: "Sent [the file’s name without your name]. Saved in Meds and Docs tab. Thank you. (va’s first name)"},
      {ask: "Where does the internal link go in that entry?", options: [["On the file’s name", "Highlight the file’s name, right-click and paste the internal link."], ["On a new line at the end", "The link sits on the file’s name, so nobody has to look for it."], ["In the email’s subject line", "The link is for people inside the firm. It goes on the file’s name in the Notes tab."]]},
      {type: "Write the Tasks tab entry.", answer: `01/11/2027 Sent LV request to RDG(NPIM Dr. Fabito). Saved in Meds and Docs tab. Thank you. (${va})`, rule: "mm/dd/yyyy Sent LV request to lien holder(medical provider). Saved in Meds and Docs tab. Thank you. (va’s first name)"},
      {ask: "RDG replies: “The balance is $3,350.00.” What do you do?", options: [["Ask in writing for an itemized ledger that explains the extra $450.00", "The two figures don’t match, so the difference has to be explained in writing."], ["Change the file to $3,350.00", "Nothing explains the extra $450.00 yet. Ask for an itemized ledger first."], ["Offer to pay $2,900.00", "Offers need the attorney’s approval. Ask for an itemized ledger first."]]},
      {order: "Put the task in order.", items: ["Open the right client and matter", "Find who holds the lien", "Prepare the request and check it against the file", "Save it under its name", "Email it to the lien holder", "Write the Notes and Tasks entries"]}]; }}
};
const shuffle = a => { const p = a.map((_, i) => i); for(let i = p.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } return p; };
const L = {id: null, steps: [], i: 0, got: [], perm: [], shown: null, pick: [], typed: "", saved: null};
let rec = null, recOf = null, loading = null;
function load(){ const id = state.traineeId; if(!id) return Promise.resolve(rec = {runs: []}); if(recOf === id && rec) return Promise.resolve(rec);
  return loading = loading || sharedGet("drills:" + id).then(v => { rec = v && Array.isArray(v.runs) ? v : {runs: []}; recOf = id; }).catch(() => {}).then(() => { loading = null; if(state.view === "labsession") window.render(); return rec; }); }
const best = set => ((rec && rec.runs) || []).filter(r => r.set === set).reduce((m, r) => Math.max(m, Math.round(r.score / r.total * 100)), -1);
const worth = s => s.order ? s.items.length : 1;
const sum = a => a.reduce((x, y) => x + (y || 0), 0);
function place(){ const s = L.steps[L.i]; L.shown = null; L.pick = []; L.typed = "";
  if(!s) return; L.perm = shuffle(s.options || s.items || []); if(s.items && L.perm.every((x, i) => x === i)) L.perm.reverse(); }
function open(id){ if(!SESSIONS[id]) return; L.id = id; L.steps = SESSIONS[id].steps(); L.i = 0; L.got = []; L.saved = null; place(); load(); goto("labsession"); window.scrollTo(0, 0); }
function mark(points, more){ L.got[L.i] = points; L.shown = Object.assign({points}, more); window.render(); const b = document.getElementById("flNext"); if(b) b.focus(); }
function choose(k){ if(!L.shown) mark(k === 0 ? 1 : 0, {k}); }
const loose = (t, y) => FTDrills.norm(String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, ""), y).replace(/&/g, " and ").replace(/\bdr\./g, "dr").replace(/(\d\d\/\d\d\/\d{4}) - /g, "$1 ").replace(/[.\s]*\(/g, " (").replace(/\s+/g, " ").replace(/[.\s]+$/, "");
function check(){ if(L.shown) return; const el = document.getElementById("flAns"), v = String((el || {}).value || ""); if(!v.trim()){ toast("Type your answer first."); return; }
  const s = L.steps[L.i]; L.typed = v; mark([s.answer].concat(s.also || []).some(a => loose(a, s.yearEither) === loose(v, s.yearEither)) ? 1 : 0); }
function put(k){ if(L.shown || L.pick.includes(k)) return; L.pick.push(k); const s = L.steps[L.i]; if(L.pick.length === s.items.length) mark(L.pick.filter((x, i) => x === i).length); else window.render(); }
function undo(){ if(!L.shown){ L.pick.pop(); window.render(); } }
async function next(){
  if(!L.shown) return; L.i++; place(); window.render(); window.scrollTo(0, 0);
  if(L.i < L.steps.length){ const el = document.getElementById("flAns"); if(el) el.focus(); return; }
  if(!state.traineeId || state.isAdmin) return;
  const run = {set: L.id, score: sum(L.got), total: sum(L.steps.map(worth)), at: new Date().toISOString()}, id = state.traineeId;
  L.saved = "saving"; window.render();
  // (read again first, so a drill round saved in another tab stays)
  let ok = false; try{ const now = await sharedGet("drills:" + id); rec = now && Array.isArray(now.runs) ? now : {runs: []}; recOf = id; rec.runs = rec.runs.concat([run]).slice(-300); ok = await sharedSet("drills:" + id, rec) !== false; }catch(err){}
  L.saved = ok ? "yes" : "no"; L.run = run; if(state.view === "labsession") window.render();
}
async function again(){ const id = state.traineeId; L.saved = "saving"; window.render(); let ok = false;
  try{ const now = await sharedGet("drills:" + id); rec = now && Array.isArray(now.runs) ? now : {runs: []}; recOf = id; rec.runs = rec.runs.concat([L.run]).slice(-300); ok = await sharedSet("drills:" + id, rec) !== false; }catch(err){} L.saved = ok ? "yes" : "no"; window.render(); }

// a refresh in the middle of a session comes back to the same step (kept in this tab only, until the session is finished)
const HOLD = "ft_lab_now";
function hold(){ try{ if(L.i >= L.steps.length) return sessionStorage.removeItem(HOLD); const {id, i, got, perm, shown, pick, typed} = L; sessionStorage.setItem(HOLD, JSON.stringify({who: state.traineeId, id, i, got, perm, shown, pick, typed})); }catch(err){} }
function reopen(){ try{ const h = JSON.parse(sessionStorage.getItem(HOLD) || "null"); if(!h || !SESSIONS[h.id] || h.who !== state.traineeId) return; delete h.who; Object.assign(L, h, {steps: SESSIONS[h.id].steps(), saved: null}); load(); }catch(err){} }

function stepHtml(s){
  const d = L.shown, next = `<div class="dr-acts"><button id="flNext" class="btn btn-navy" onclick="FTLab.next()">${L.i + 1 < L.steps.length ? "Next step →" : "See my score →"}</button></div>`;
  if(s.options) return `<h2>${e(s.ask)}</h2><div class="fl-opts">${L.perm.map(k => `<button type="button" class="fl-opt ${d ? (k === 0 ? "ok" : k === d.k ? "bad" : "") : ""}" ${d ? "disabled" : `onclick="FTLab.choose(${k})"`}>${e(s.options[k][0])}</button>`).join("")}</div>
    ${d ? `<div class="dr-fb ${d.points ? "ok" : "bad"}" role="status">${d.points ? "✓ Right. " : "✗ Not this one. "}${e(s.options[d.k][1])}</div>${next}` : ""}`;
  if(s.type) return `<h2><label for="flAns">${e(s.type)}</label></h2>${s.tell && !d ? `<p class="dr-rule">📘 ${e(s.rule)}</p>` : ""}<input id="flAns" data-at="${L.id} ${L.i}" class="dr-ans ${d ? (d.points ? "ok" : "bad") : ""}" autocomplete="off" spellcheck="false" ${d ? "readonly" : ""} value="${e(L.typed)}" onkeydown="if(event.key==='Enter'){event.preventDefault();FTLab.check();}">
    ${d ? `<div class="dr-fb ${d.points ? "ok" : "bad"}" role="status">${d.points ? "✓ Right." : `✗ Not quite. A right line: <code>${e(s.answer)}</code>`}<div class="dr-rule">📘 ${e(s.rule)}</div></div>${next}` : `<div class="dr-acts"><button class="btn btn-navy" onclick="FTLab.check()">Check</button></div>`}`;
  return `<h2>${e(s.order)}</h2>${d ? `<ol class="fl-order">${L.pick.map((k, i) => `<li class="${k === i ? "ok" : "bad"}">${k === i ? "✓" : "✗"} ${e(s.items[k])}${k === i ? "" : `<small>Here: ${e(s.items[i])}</small>`}</li>`).join("")}</ol>${next}`
    : `<p class="fl-tip">Press the steps in the order you’d do them.</p>${L.pick.length ? `<ol class="fl-order">${L.pick.map(k => `<li>${e(s.items[k])}</li>`).join("")}</ol>` : ""}<div class="fl-opts">${L.perm.filter(k => !L.pick.includes(k)).map(k => `<button type="button" class="fl-opt" onclick="FTLab.put(${k})">${e(s.items[k])}</button>`).join("")}</div>${L.pick.length ? `<div class="dr-acts"><button class="btn btn-ghost btn-sm" onclick="FTLab.undo()">↶ Undo</button></div>` : ""}`}`;
}
function page(){
  const S = SESSIONS[L.id], total = sum(L.steps.map(worth)), got = sum(L.got), b = best(L.id);
  const head = `<div class="card fl-head"><p class="lp-eyebrow">🧪 Practice Lab · Day ${S.day}</p><h1>${S.icon} ${e(S.title)}</h1><p>${e(S.what)}</p>
    <dl class="dr-facts">${S.facts.map(f => `<div><dt>${e(f[0])}</dt><dd>${e(f[1])}</dd></div>`).join("")}<div><dt>Your first name</dt><dd>${e(me())}</dd></div>${b >= 0 ? `<div><dt>Your best so far</dt><dd>${b}%</dd></div>` : ""}</dl></div>`;
  if(L.i >= L.steps.length){ const pct = Math.round(got / total * 100);
    return `<div class="card dr-run"><p class="lp-eyebrow">🧪 Practice Lab · Day ${S.day}</p><h1>${S.icon} ${e(S.title)}</h1><div class="dr-big"><b>${pct}%</b><span>${got} of ${total} points${b >= 0 ? ` · your best: ${Math.max(b, pct)}%` : ""}</span></div>
      <p>${pct >= 80 ? "Well done. You can do this task on a real file." : "Read the reasons again on the steps you missed, then take it once more."}</p>
      <table class="dr-review"><tbody>${L.steps.map((s, i) => `<tr class="${L.got[i] === worth(s) ? "ok" : "bad"}"><td>${L.got[i] === worth(s) ? "✓" : "✗"}</td><td>${e(s.ask || s.type || s.order)}</td></tr>`).join("")}</tbody></table>
      ${L.saved === "no" ? `<div class="dr-fb bad" role="alert">Your score wasn’t saved. Check your connection. <button class="btn btn-ghost btn-sm" onclick="FTLab.again()">Save it again</button></div>` : L.saved ? `<p class="fl-tip" role="status">${L.saved === "yes" ? "✓ Saved to your record." : "Saving…"}</p>` : ""}
      <div class="dr-acts"><button class="btn btn-navy" onclick="FTLabRoute.home()">📚 Back to the lesson</button><button class="btn btn-ghost" onclick="FTLab.open('${L.id}')">↻ Take it again</button></div></div>`; }
  return head + `<div class="card dr-run"><div class="dr-runh"><span class="dr-kicker">Step ${L.i + 1} of ${L.steps.length}</span><span class="dr-count">${got} points</span></div>${stepHtml(L.steps[L.i])}</div>`;
}
window.FTLab = {open, choose, check, put, undo, next, again, sessions: SESSIONS, state: L, best};
window.EXTRA_ROUTE_VIEWS = (window.EXTRA_ROUTE_VIEWS || []).concat(["labsession"]);
window.EXTRA_ROUTE_LABELS = Object.assign({}, window.EXTRA_ROUTE_LABELS || {}, {labsession: "Practice Lab session"});
const __render = window.render;
window.render = function(){
  if(state.view !== "labsession") return __render.apply(this, arguments);
  if(!L.id) reopen();
  if(!L.id || (!state.traineeId && !state.isAdmin && !state.adminPreview)){ state.view = "dashboard"; return __render.apply(this, arguments); }
  const el = document.getElementById("flAns"); if(el && !L.shown && el.dataset.at === `${L.id} ${L.i}`) L.typed = el.value;   // (a redraw keeps what is being typed in this step)
  hold();
  document.getElementById("app").innerHTML = renderTopbar() + `<main class="main-dr"><a class="back-link" onclick="FTLabRoute.home()">&larr; Back to the lesson</a>${page()}</main>` + renderFooter();
  try{ afterRender(); }catch(err){}
};
// 🏅 My Performance: the best score of each session, after the drills' (js/ft-program.js lists the source)
const drills = window.ftDrillItems;
window.ftDrillItems = ctx => (drills ? drills(ctx) : []).concat(Object.entries(SESSIONS).map(([id, s]) => { const r = (((ctx.rec["drills:"] || {}).runs) || []).filter(x => x.set === id);
  return r.length ? {name: `🧪 Practice Lab: ${s.title}`, pct: Math.max(...r.map(x => Math.round(x.score / x.total * 100))), note: `Day ${s.day} · best of ${r.length}`} : null; }).filter(Boolean));
const st = document.createElement("style"); st.id = "ft-lab"; st.textContent = `
.main-dr .dr-big{flex-wrap:wrap;} .main-dr .dr-big b{white-space:nowrap;} p.dr-rule{margin:0;}
.fl-head{padding:16px 20px;} .fl-head h1{margin:2px 0 4px;} .fl-head>p:not(.lp-eyebrow){margin:0 0 10px;color:var(--ink-soft);}
.main-dr .dr-run h2{font-size:20px;line-height:1.35;} .fl-tip{margin:0;color:var(--ink-soft);}
.fl-opts{display:flex;flex-direction:column;gap:8px;} .fl-opt{font:inherit;text-align:left;border:2px solid var(--line,#D5DAE5);background:#fff;color:#1F2A44;border-radius:10px;padding:11px 14px;cursor:pointer;}
.fl-opt:hover:not([disabled]),.fl-opt:focus-visible{border-color:#DB8437;} .fl-opt[disabled]{cursor:default;color:#1F2A44;} .fl-opt.ok{border-color:#2E7D4F;background:#F2FBF6;} .fl-opt.bad{border-color:#B42318;background:#FFF5F4;}
.fl-order{margin:0;padding-left:26px;display:flex;flex-direction:column;gap:6px;} .fl-order li{padding:4px 0;} .fl-order li.ok{color:#1E5B39;} .fl-order li.bad{color:#7A271A;} .fl-order small{display:block;color:var(--ink-soft);}
.ftdd-labgo{display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;}
`; document.head.appendChild(st);
})();
