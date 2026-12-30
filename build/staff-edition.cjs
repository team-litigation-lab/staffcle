/* THE STAFF EDITION: what build/day-decks.cjs builds, without anything a trainer has to run.
   Runs on the finished decks, just before they are written: the mock calls, demos, their metrics and preparation, and the
   Monitoring Sheet / Task Tracker / Drive hand-ins come off; what is left reads for someone taking the course on their own.
   Every slide and phrase named here must be there: a change upstream stops the build instead of letting one back in. */
module.exports = function(decks){
  const slides = n => decks[n].slides, find = (n, id) => { const s = slides(n).find(x => x.id === id); if(!s) throw new Error(`Staff edition: Day ${n} has no slide ${id}`); return s; };
  const drop = (n, ...ids) => ids.forEach(id => slides(n).splice(slides(n).indexOf(find(n, id)), 1));
  const sub = (n, id, pairs) => { const s = find(n, id); pairs.forEach(([a, b]) => {
    if(typeof a === "string" ? !s.html.includes(a) : !a.test(s.html)) throw new Error(`Staff edition: Day ${n} ${id} no longer has ${String(a).slice(0, 80)}`);
    s.html = s.html.replace(a, () => b); }); };
  const name = (n, id, h) => { find(n, id).h = h; };
  const pages = (n, id, keep) => { const s = find(n, id), p = s.html.split('<div class="ftdd-pgbreak"></div>'); s.html = p.filter(keep).join('<div class="ftdd-pgbreak"></div>'); if(p.length === s.html.split('<div class="ftdd-pgbreak"></div>').length) throw new Error(`Staff edition: Day ${n} ${id} lost no page`); };
  const CALL = "https://cm-training-activity.pages.dev/simulators/call.html?program=FTSTAFF&line=";

  // the trainer-run slides
  drop(4, "s3");
  drop(6, "s1m");
  drop(8, "s1d", "s1e", "s3p", "mcm");
  drop(12, "s1dp");
  drop(14, "s1ep");
  drop(16, "s2b");
  // no demos, live or recorded (the how-to tutorial videos stay)
  drop(16, "s2p", "s3f");
  sub(12, "s1", [["Tutorial Demo Recording on Saving", "Tutorial Video: Saving"], ["Tutorial Demo Recording on Saving", "Tutorial Video: Saving"]]);
  sub(16, "s3m", [[/<p><a class="viewer-link"[^>]*data-title="[^"]*Sample Demo"[\s\S]*?<\/p>\n?/, ""]]);

  sub(1, "pm", [[" We will only know if the installation was successful when we start using the firm’s CMS (SA) which is scheduled for around the 8th or 9th of your classroom training.", " You will know when you first use the firm’s CMS (SA)."],
    [" Please be reminded once again that the shift starts at 8:00 AM PST.", ""]]);
  sub(2, "s4", [[/<p><b>Action: Log your takeaways[\s\S]*?<\/p>\n?/, ""], ["<b>Note:</b> Finish the rest during your idle time for future client reference.", "<b>Note:</b> Watch one softphone type now; keep the rest for future client reference."], ["Task 2 – Please review", "Please review"]]);
  name(3, "sop", "The Standard SOP");

  name(4, "s2b", "Practice Reception Calls: the Call Sim and LSH CaseWorX");
  pages(4, "s2b", p => !/How the mock calls run/.test(p));
  sub(4, "s2b", [["Get ready for this afternoon’s one-on-one mock call: practice on the Call Sim, then take the call on LSH CommX with the case files in LSH CaseWorX.", "Practice front-desk calls on your own: the Call Sim’s AI caller rings, and you answer with the case files open in LSH CaseWorX."],
    ["☎ Before your mock call: the Call Sim, LSH CommX and LSH CaseWorX", "☎ What you need: the Call Sim and LSH CaseWorX"],
    ["Practice on the Call Sim, log in to LSH CommX, where your mock call rings, and open LSH CaseWorX with its case files: look up a client, open their file and find the case details you’ll verify and update on your own call.", "Open LSH CaseWorX first: look up a client, open their file and find the case details you’ll verify on the call. Then open the Call Sim and take a call."],
    [/<a class="ftdd-mock-btn"[^>]*>☎ LSH CommX ↗<\/a>/, ""], ["Instructions on Your Mock Call", "How to Take a Practice Call"], ["as many times as you like: practice calls are not graded.", "as many times as you like."]]);

  name(6, "s1", "Practice Calendar Calls");
  sub(6, "s1", [["☎ Mock Calls: how to access the Call Sim (LSH CommX) and practice on the Calendaring Tool", "☎ Practice calls on the Call Sim, booked on the Calendaring Tool"],
    [/<a class="ftdd-linkbtn"[^>]*>☎ LSH CommX: [\s\S]*?<\/a>/, ""], ["The attorney’s calendar for the mock calls", "The attorney’s calendar for the practice calls"],
    ["as often as you like: practice calls are not graded.", "as often as you like."], ["the Mock Call Scenarios slide", "the Call Scenarios slide"], [/<p>Step 6 - When it’s your turn[\s\S]*?<\/p>\n/, ""]]);
  sub(6, "s1v", [["While waiting for your turn to perform, watch the following training videos.", "Watch the following training videos."]]);
  name(6, "s2", "Calendar Management: Call Scenarios");
  sub(6, "s2", [["This activity reinforces proper calendar management through mock calls based on common scheduling scenarios handled by the firm. Trainees will respond to simulated inbound calls involving", "Read these common scheduling scenarios before you take practice calls on the Call Sim. They cover"], ["Trainee should:", "What to aim for:"]]);

  sub(7, "forms", [["Review this in preparation for your intake mock calls as your reference", "Your reference"]]);
  sub(8, "s1", [[/<p>Update item #15 in your [\s\S]*?<\/p>\n?/, ""]]);
  sub(8, "s1g", [["While waiting for your scheduled turn for the Intake Mock Call Activity, practice intake calls with these tools. Each opens in a new tab.", "Practice intake calls with these tools: the caller is an AI. Each opens in a new tab."],
    ["☎ LSH CommX: Intake Calls", "☎ Call Sim: Intake Calls"], ["On LSH CommX, take the calls on the <b>Intake Line</b>", "On the Call Sim, take the calls on the <b>Intake Line</b>"], [", as in the mock call.", "."]]);

  sub(11, "s1", [["Replace all placeholders in the template with accurate information from your assigned case (case notes sent via DM).", "Replace all placeholders in the template with accurate information from your case: its notes are in the LOR Drafting tool, beside the letters."],
    ["2. Input Assigned Case Details", "2. Input Your Case Details"], ["Save your drafted LOR in your assigned Assessment/Activities folder.", "Save your drafted LOR on your computer, then upload it in the LOR Drafting tool: it is checked there and you get your score."],
    [/<div class="ftdd-pq-go ftdd-sheetgo">[\s\S]*?<\/div>/, '<div class="ftdd-pq-go"><button type="button" class="btn btn-navy" onclick="goto(\'lor\')">🧰 Upload my letters in the LOR Drafting tool →</button></div>']]);
  pages(12, "s1b", p => !/Send your LORs to your trainers/.test(p));
  sub(12, "s1b", [["When creating your process guide for your Saving LORs to SA and Sending to 3P &amp; 1P Ins Companies Demo, please incorporate these additional and updated steps, as they are already available in SA,", "Add these updated steps to your own work guide on saving LORs to SA and sending them to the 3P &amp; 1P insurance companies. They are already in SA,"]]);
  sub(13, "s3", [["as proof of completion. Once done, upload the screenshot to your Google Drive and send its link here, with your outputs for today.", "as your proof of completion, and keep it with your own training records."], [/<p><button[^>]*onclick="goto\('tracker'\)"[\s\S]*?<\/p>\n?/, ""]]);

  sub(14, "s1c", [[/<p class="li"[^>]*><span class="lbl">•<\/span><span>For training demo purposes[\s\S]*?<\/p>\n?/, ""]]);
  sub(14, "s1d", [[/<p class="li"[^>]*><span class="lbl">•<\/span><span><b>Time Management &amp; Efficiency Metric:[\s\S]*?<\/p>\n?/, ""],
    ["This will prevent issues during your demo and avoid wasting time addressing these issues during your demos.", "This avoids problems part-way through the process."],
    [/<p><b>Please resolve any tool-related issues before your scheduled demo\.[\s\S]*?<\/p>\n?/, ""], [/<p>Thank you for your cooperation and preparation\.<\/p>\n?/, ""],
    ["before proceeding with the demo.", "before you follow the tutorial."], ["Therefore, for this demo, ALL THE TABS", "Therefore, ALL THE TABS"], ["For the purposes of this demo, use", "Use"],
    ["into the relevant sections of your process guide and apply them during the demo.", "into the relevant sections of your work guide."]]);

  // (the MedLOR recorded-demonstration day is all trainer-run: the last day takes its number, so the course is Days 1–15)
  decks[15] = Object.assign({}, decks[16], {day: 15, heading: String(decks[16].heading || "").replace(/16/g, "15")}); delete decks[16];

  // 🧪 a scored Practice Lab session where each demo was: the same task on a made-up case (js/ft-lab-sessions.js)
  [[8, "s1v", "lab-intake", "📋 Save an Intake Packet", "A signed Intake Packet has arrived. Save it, take the documents out of it, and log it."],
    [12, "s1b", "lab-lor", "📨 Save and Send the LORs", "Enter the 1P and 3P insurance information, save both letters, and send each one to the right company."],
    [14, "s1d", "lab-medlor", "🩺 Send a MedLOR and Request Bills &amp; Records", "Prepare the documents, name the file, and send the request by email and by fax."],
    [15, "s1b", "lab-lv", "🧾 Send a Lien Balance Verification Request", "Ask the lien holder to confirm the balance, then deal with the reply."]].forEach(([n, after, id, h, what]) => {
    slides(n).splice(slides(n).indexOf(find(n, after)) + 1, 0, {id: "lab", h: "Practice Lab: " + h.replace(/^\S+ /, "").replace("&amp;", "&"), html: `<p><b>${h}</b></p>\n<p>${what} You work it step by step, see at once whether each step is right, and get a score out of 100. Take it again as often as you like: your best score is kept.</p>\n<div class="ftdd-calsim ftdd-practice"><button type="button" class="btn btn-navy" onclick="FTLab.open('${id}')">🧪 Start the Practice Lab session →</button></div>\n`}); });

  const clean = h => h.replace(/<p><b><i>\*\*\* Free Communication Upskill[\s\S]*?<\/p>\n?/g, "").replace(/<div class="trainer-slot"[^>]*><\/div>\n?/g, "")
    .replace(/program=FT(?![A-Z])/g, "program=FTSTAFF");
  for(const d of Object.values(decks)) for(const s of d.slides){ s.html = clean(s.html); s.h = s.h.replace(/^(AM|PM|Entire Day)\s*:\s*/i, ""); }
  // nothing that needs a trainer may be left on a slide
  const left = /\b(trainers?|facilitators?|one-on-one|your turn|standby|monitoring sheet|task tracker|spelled|sent via DM|breakout|demos?)\b/i;
  for(const d of Object.values(decks)) for(const s of d.slides){ if(s.placeholder) continue;
    const t = (s.h + " " + s.html).replace(/<[^>]+>/g, " "), m = left.exec(t);
    if(m) throw new Error(`Staff edition: Day ${d.day} ${s.id} still says “${t.slice(Math.max(0, m.index - 60), m.index + 60)}”`); }
};
