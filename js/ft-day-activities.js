/* ============================================================
   THE 16 DAYS AND THEIR ACTIVITIES (Foundational Training)
   ------------------------------------------------------------
   The Foundational Training Program runs on 16 classroom days; the platform serves 8 lesson
   decks, named by their training title, not by day (see README, "Lessons"). The two are not the
   same shape: one lesson covers several days (Reception is Days 3–5). The Lien Negotiator role
   (the old Days 17–18 and Lesson 9) is no longer part of this programme.

   This file is the one place that says which activity belongs to which day. It is read from
   the Training Guide (trainer/curriculum.json, Admin → 📘 Curriculum) — every item below is an
   activity that guide actually calls for on that day, in the guide's own wording.

   Each day:  {day, role, lessons, items}
     role     the role block the day sits in, as the guide heads it
     lessons  the lesson deck(s) the day's discussions use ([] where the day has no deck)
     items    the day's activities, in the order the guide runs them

   Each item: {t, kind, at, id, assess}
     t     the activity, as the Training Guide names it
     kind  Skill test · Assessment · Breakout · Process questions · Exercise · Mock call ·
           Demo · Activity · Session · Buffer · Shadowing · Upskill · Discussion · Offline
     at    where it is done:
             "session"  🟢 a Practice Session on 🛠 Practice Lab  (id = SESSIONS id, js/ft-sessions.js)
             "trainer"  🧑‍🏫 With your trainer, the trainer records it (id = DEFAULT_ACTS id)
             "tool"     a platform tool  (id: "lor" = 🧰 LOR Drafting Activity, "medlor" / "lienbv" = the same tool
                        on the MedLOR + HIPAA packet / the Lien Balance Verification, "skills" = 🧪 Skill Building,
                        "process" = ✍️ Process Questions, "calsim" = 📅 Google Calendar Simulator,
                        "calactivity" = 🗓 Attorney Calendar Management Activity (done on the 📅 Calendaring Simulators, graded through the Calendar Activity Check),
                        "calweek" = 📅 Standard Training - Calendaring Activity,
                        "callsim" = ☎ Call Simulator on LSH Ring Channel)
             "drive"    uploaded to the trainee's Assessments/Activities folder
             "gc"       run in the training GC (the activity sheet / handouts are posted there)
             "room"     done live in the classroom, nothing to submit
     id    the platform record it maps to, where at is "session", "trainer" or "tool"
     assess  where the activity's answers are on the platform and graded by its 📝 Submit for Grading: the grade's key in
           trackerreview:<id>.assess (worker.js /api/assess/grade), which scores the activity on the 📋 Batch Sheet's days
           (js/ft-batch-sheet.js). Day 3's Reception Listening Activity, "recact": its 📝 Answer Sheet (js/ft-listening.js)

   Who reads it:
     • js/ft-sessions.js — the day badge on the 🟢 Practice Sessions and 🧑‍🏫 cards, and
       FTSessions.forDay(n)
     • FTDays.of(n) / FTDays.forSession(id) / FTDays.forAct(id) / FTDays.label(id) below

   It changes nothing about how a lesson unlocks: the gate is still the lesson
   (window.dayUnlocked(s.lesson)), not the day.
   ============================================================ */
(function(root){
"use strict";

// On every training day. (The daily Typing and Spelling Tests aren't listed day after day: Day 1 sets them up, and keeping
// them up is the trainee's own habit, a recurring task they are expected to handle unreminded. The end-of-shift check still
// counts them in Daily compliance.)
// 🧑‍💼 staff edition: self-paced, so only what is done alone and checked by the platform
const DAILY = [];
const P = {t:"Process Questions", kind:"Process questions", at:"tool", id:"process"};
const H = {t:"Digital Handouts", kind:"Handouts", at:"self"};
const DAYS = [
  {day:1, role:"VA Essentials", lessons:[1], items:[{t:"PI Reading Task", kind:"Process questions", at:"tool", id:"process"}, H, P]},
  {day:2, role:"Law Firm Communication", lessons:[2], items:[
    {t:"Common Terms Used — Assessment", kind:"Assessment", at:"drive"},
    {t:"Auto Liability Insurance — Assessment", kind:"Assessment", at:"drive"}, H, P]},
  {day:3, role:"Reception Training", lessons:[3, 4], items:[
    {t:"🎧 Call Listening on 10 Sample Recordings", kind:"Activity", at:"tool", id:"listening"}, P,
    {t:"Reception Listening Activity: 5 practice calls with challenges", kind:"Activity", at:"self", assess:"recact"}]},
  {day:4, role:"Reception Training", lessons:[4], items:[
    {t:"Reception Training with Julio", kind:"Video", at:"self"},
    {t:"Practice Reception Calls with the AI caller", kind:"Session", at:"session", id:"reception"}]},
  {day:5, role:"Calendar Management Training", lessons:[5], items:[
    {t:"Attorney Calendar Management Activity on the 📅 Calendaring Sims", kind:"Activity", at:"tool", id:"calactivity"},
    {t:"Attorney Calendar Management Activity: the 📅 Calendar Activity Check", kind:"Activity", at:"tool", id:"calcheck"},
    {t:"Standard Training - Calendaring Activity", kind:"Activity", at:"tool", id:"calweek"}]},
  {day:6, role:"Calendar Management Training", lessons:[5], items:[
    {t:"Calendar Management Training Videos", kind:"Video", at:"self"},
    {t:"Practice Calendar Calls with the AI caller", kind:"Session", at:"session", id:"calendaring"},
    {t:"Appointments booked on the Google Calendar Sim", kind:"Activity", at:"tool", id:"calsim"},
    {t:"Each booking checked against the scheduling rules", kind:"Activity", at:"tool", id:"calrules"}]},
  {day:7, role:"Intake Training", lessons:[6], items:[H, P,
    {t:"🎧 Call Listening on the intake recordings", kind:"Activity", at:"tool", id:"listening"}]},
  {day:8, role:"Intake Training", lessons:[6], items:[
    {t:"Intake videos and documents", kind:"Video", at:"self"},
    {t:"Practice Intake Calls with the AI caller", kind:"Session", at:"session", id:"intake"},
    {t:"Intake Worksheet", kind:"Assessment", at:"drive", assess:"intakews"}]},
  {day:9, role:"Intake Training", lessons:[6], items:[
    {t:"Minutes of the Meeting Transcription Activity: Client-to-Attorney", kind:"Activity", at:"tool", id:"transcribe"}]},
  {day:10, role:"Insurance Communication Training", lessons:[7], items:[H, P]},
  {day:11, role:"Insurance Communication Training", lessons:[7], items:[
    {t:"Policy Disclosure, Claim & Liability Evaluation", kind:"Assessment", at:"drive"},
    {t:"LOR Drafting Activity: the 1P and 3P letters", kind:"Activity", at:"tool", id:"lor"}]},
  {day:12, role:"Insurance Communication Training", lessons:[7], items:[
    {t:"Tutorial: Saving LORs to SA and Sending to 1P & 3P Insurance Companies", kind:"Video", at:"self"}]},
  {day:13, role:"Provider Communication Training", lessons:[8], items:[
    {t:"🎧 Sample provider communication recordings: for reference, not scored", kind:"Reference", at:"tool", id:"listening", sample:true}, H, P,
    {t:"HIPAA Training 101", kind:"Activity", at:"self"}]},
  {day:14, role:"Provider Communication Training", lessons:[8], items:[
    {t:"Sending MedLOR & Requesting Bills and Records", kind:"Video", at:"self"}]},
  {day:15, role:"Provider Communication Training", lessons:[8], items:[
    {t:"Lien Balance Verification Request", kind:"Video", at:"self"}]}
];
const OFFLINE = {};
DAYS.forEach(d => {
  const off = (OFFLINE[d.day] || []).map(t => ({t, kind: "Offline", at: "offline"}));
  d.items = d.items.concat(DAILY, off);
  d.offline = off.length;
});

const byDay = n => DAYS.find(d => Number(d.day) === Number(n)) || null;
// The days an activity is worked on, in order: a session or trainer-led activity can run over
// two days (Reception is Day 4 then Day 5's buffer; MedLOR is Days 14–15).
function daysFor(at, id){
  return DAYS.filter(d => d.items.some(x => x.at === at && x.id === id)).map(d => d.day);
}
// "Day 4" / "Days 14–15" / "Days 4, 6 and 9" — for a card's kicker.
function label(days){
  const a = (days || []).slice().sort((x, y) => x - y);
  if(!a.length) return "";
  if(a.length === 1) return "Day " + a[0];
  const run = a.every((n, i) => i === 0 || n === a[i - 1] + 1);
  if(run) return "Days " + a[0] + "–" + a[a.length - 1];
  return "Days " + a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
}

root.FTDays = {
  DAYS, COUNT: DAYS.length,
  of: byDay,
  // the days a 🟢 Practice Session / a 🧑‍🏫 trainer-led activity / a platform tool is used on
  forSession: id => daysFor("session", id),
  forAct: id => daysFor("trainer", id),
  forTool: id => daysFor("tool", id),
  label,
  // "Day 4" for a session id, "Days 14–15" for an act id — whichever the id is
  dayLabel(id){ const s = daysFor("session", id); return label(s.length ? s : daysFor("trainer", id)); },
  // every activity on a day, and the days a lesson's discussions are held on
  items: n => (byDay(n) || {items:[]}).items,
  forLesson: l => DAYS.filter(d => (d.lessons || []).includes(Number(l))).map(d => d.day)
};
root.FT_DAY_ACTIVITIES = DAYS;   // the raw map, for the checks in .github/scripts
})(typeof globalThis !== "undefined" ? globalThis : this);
