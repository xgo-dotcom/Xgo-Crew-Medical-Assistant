"use strict";
/* Xgo Crew Medical Assistant v1000.0 — tests. Run: node test.js
   Pure string/logic tests: the app script is loaded in a vm sandbox
   without a DOM, so only its pure functions run. No network, no
   extra packages needed. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = __dirname;
let passed = 0, failed = 0;
const failures = [];
function check(name, cond) {
  if (cond) { passed++; }
  else { failed++; failures.push(name); console.log("FAIL: " + name); }
}
function eq(name, actual, expected) {
  check(name + " (got " + JSON.stringify(actual) + ")", actual === expected);
}
function includes(name, hay, needle) { check(name, String(hay).includes(needle)); }
function excludes(name, hay, needle) { check(name, !String(hay).includes(needle)); }

/* ---- Files: exactly 8 ---- */
const EXPECTED = ["BRANCH-PROTECTION.md", "CODEOWNERS", "CODE_OF_CONDUCT.md",
  "CONTRIBUTING.md", "LICENSE", "README.md", "index.html", "test.js","icon.webp"];
const files = fs.readdirSync(dir).filter(f => !f.startsWith(".")).sort();
eq("folder has exactly 9 files", files.length, 9);
EXPECTED.forEach(f => check("file exists: " + f, files.includes(f)));
const read = f => fs.readFileSync(path.join(dir, f), "utf8");
const html = read("index.html"), readme = read("README.md"), license = read("LICENSE");
const contributing = read("CONTRIBUTING.md"), branch = read("BRANCH-PROTECTION.md");
const conduct = read("CODE_OF_CONDUCT.md"), owners = read("CODEOWNERS");

/* ---- Docs / licensing / honest limits ---- */
includes("LICENSE All Rights Reserved", license, "All Rights Reserved");
includes("LICENSE Joel Garland", license, "Joel Garland");
includes("LICENSE Xgo", license, "Xgo");
includes("LICENSE not medical advice", license, "NOT medical advice");
includes("LICENSE no diagnosis output", license, "no\ndiagnosis output");
includes("README title/version", readme, "Xgo Crew Medical Assistant v1000.0");
includes("README A$20/month", readme, "A$20/month");
includes("README NOT medical advice", readme, "NOT medical advice");
includes("README no diagnosis", readme, "no diagnosis");
includes("README emergency flight surgeon", readme, "flight\n  surgeon");
includes("README emergency numbers", readme, "000 in Australia, 911 in the USA");
includes("README manual vitals only", readme, "manual entry only");
includes("README offline", readme, "Offline / local only");
includes("README how to run tests", readme, "node test.js");
includes("CONTRIBUTING ask-first", contributing.toLowerCase(), "ask first");
includes("CONTRIBUTING PR-only", contributing.toLowerCase(), "pull request only");
includes("CONTRIBUTING moelzy merges", contributing, "moelzy merges");
includes("CONTRIBUTING keep honest limits", contributing, "never give medical advice");
includes("BRANCH-PROTECTION mentions main", branch, "main");
includes("BRANCH-PROTECTION approval", branch.toLowerCase(), "approval");
includes("BRANCH-PROTECTION code owner", branch, "@mrj101-dotcom");
includes("CODE_OF_CONDUCT respectful", conduct.toLowerCase(), "respect");
includes("CODE_OF_CONDUCT privacy of health info", conduct, "health information private");
check("CODEOWNERS owner rule", owners.includes("* @mrj101-dotcom"));

/* ---- HTML structure ---- */
includes("doctype", html, "<!DOCTYPE html>");
includes("viewport phone-first", html, 'name="viewport"');
includes("title version", html, "Xgo Crew Medical Assistant v1000.0");
includes("left rail nav", html, 'class="rail"');
includes("rail scrolls vertically", html, "overflow-y:auto");
includes("rail fixed left", html, "position:fixed;left:0");
["home", "checklist", "vitals", "firstaid", "escalate", "log", "guide"].forEach(p => {
  includes("rail button " + p, html, 'data-panel="' + p + '"');
  includes("panel " + p, html, 'id="panel-' + p + '"');
});
["clock", "stat-symptoms", "stat-severity", "stat-vitals", "stat-log",
 "go-checklist", "go-escalate", "go-firstaid", "load-demo", "clear-all-home",
 "crew", "module", "onset", "duration", "severity", "severity-val",
 "severity-label", "sym-filter", "clear-filter", "clear-symptoms",
 "sym-count", "symptom-list", "notes", "build-report", "copy-report-check",
 "v-hr", "v-resp", "v-sys", "v-dia", "v-spo2", "v-temp", "v-pain",
 "v-glucose", "v-avpu", "v-time", "v-notes", "v-errors", "add-vitals",
 "v-now", "v-sample", "v-clear-form", "vitals-list",
 "fa-chips", "fa-list", "red-flags", "contact-steps", "reset-steps",
 "c-who", "c-method", "c-time", "c-outcome", "add-contact", "c-now",
 "script-out", "refresh-script", "copy-script",
 "report-out", "refresh-report", "copy-log", "export-txt", "export-json",
 "print-log", "load-demo-log", "clear-log", "log-list",
 "copy-price", "toggle-font", "toggle-contrast", "clear-all-guide", "toast"
].forEach(id => includes("element #" + id, html, 'id="' + id + '"'));
includes("A$20/month in page", html, "A$20/month");
includes("dark terminal bg", html, "--bg:#070b10");
includes("box-sizing in line", html, "box-sizing:border-box");
includes("phone media query", html, "@media(max-width:430px)");
includes("severity slider 0-10", html, 'id="severity" min="0" max="10"');
["0", "3", "5", "7", "10"].forEach(n =>
  includes("severity chip " + n, html, 'data-sev="' + n + '"'));
["Habitat", "Lab module", "Airlock", "EVA / suit"].forEach(m =>
  includes("module option " + m, html, "<option>" + m + "</option>"));
["Alert", "Responds to Voice", "Responds to Pain", "Unresponsive"].forEach(a =>
  includes("AVPU option " + a, html, "<option>" + a + "</option>"));

/* ---- Prominent honest limits / emergency disclaimer ---- */
includes("NOT MEDICAL ADVICE prominent", html, "NOT MEDICAL ADVICE. NOT A DIAGNOSIS. NOT TREATMENT.");
includes("no diagnosis stated", html, "no diagnosis</strong>");
includes("emergency contact professionals", html, "contact professionals immediately");
includes("flight surgeon mentioned", html, "flight surgeon");
includes("mission control mentioned", html, "mission control");
includes("000 emergency", html, "000 in Australia");
includes("911 emergency", html, "911 in the USA");
includes("do not delay help", html, "Do not delay getting help");
includes("first-aid education only", html, "General first-aid education only");
includes("vitals manual only", html, "Manual entry only");
includes("no interpretation of vitals", html, "does not interpret readings as normal");
includes("when in doubt escalate", html, "When in doubt, escalate");
includes("privacy local only", html, "everything stays on this");
includes("guide honest limits list", html, "No diagnosis output of any kind");

/* ---- No diagnosis / treatment output language ---- */
const lower = html.toLowerCase();
["you have been diagnosed", "diagnosis is", "your diagnosis",
 "we recommend treatment", "take this medicine", "prescribed dose",
 "you should take", "treatment plan:", "likely condition is",
 "probability of", "risk score"].forEach(p =>
  excludes("no diagnosis/treatment phrase: " + p, lower, p));

/* ---- Offline / no network / no external anything ---- */
const lowerNoPayment = lower.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g, "");
excludes("no http links except Stripe/PayPal subscription", lowerNoPayment, "http://");
excludes("no https links except Stripe/PayPal subscription", lowerNoPayment, "https://");
check("subscription-only Stripe+PayPal buttons present", html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now'));
check("subscription-only Stripe+PayPal buttons present", html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now'));
excludes("no external script src", lower, "<script src");
check("no stylesheet link (data favicon allowed)", !/<link(?![^>]*rel="icon")[^>]*rel="stylesheet"/.test(lower));
excludes("no fetch", lower, "fetch(");
excludes("no XMLHttpRequest", html, "XMLHttpRequest");
excludes("no WebSocket", html, "WebSocket");
excludes("no sendBeacon", html, "sendBeacon");
excludes("no external img", lower, '<img src="http');
includes("localStorage guarded save", html, "try{localStorage.setItem");
includes("localStorage guarded load", html, "try{var raw=localStorage.getItem");
includes("export via Blob download", html, "new Blob");
includes("copy with clipboard fallback", html, "execCommand");

/* ---- Every button is wired ---- */
["go-checklist", "go-escalate", "go-firstaid", "load-demo", "load-demo-log",
 "clear-all-home", "clear-all-guide", "clear-filter", "clear-symptoms",
 "build-report", "copy-report-check", "v-now", "c-now", "v-sample",
 "v-clear-form", "add-vitals", "reset-steps", "add-contact",
 "refresh-script", "copy-script", "refresh-report", "copy-log",
 "export-txt", "export-json", "print-log", "clear-log", "copy-price",
 "toggle-font", "toggle-contrast"].forEach(id =>
  includes("button wired: " + id, html, '$("' + id + '").addEventListener("click"'));
includes("rail buttons wired", html, 'querySelectorAll(".rail button")');
includes("severity chips wired", html, 'querySelectorAll(".sev-chip")');
includes("symptom checkboxes wired", html, 'querySelectorAll("[data-sym]")');
includes("first-aid toggles wired", html, 'querySelectorAll(".fa-toggle")');
includes("delete entry buttons wired", html, 'querySelectorAll(".del-entry")');
includes("clock shows real time", html, "toLocaleDateString()");
includes("demo clearly fictional", html, "DEMO EXAMPLE ONLY - fictional");

/* ---- Pure logic, loaded from index.html without a DOM ---- */
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
check("inline script found", !!scriptMatch);
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(scriptMatch[1], sandbox);
const api = sandbox.XgoCrewMedical;
check("pure API exposed", !!api);

includes("DISCLAIMER not medical advice", api.DISCLAIMER, "NOT MEDICAL ADVICE");
includes("DISCLAIMER emergency", api.DISCLAIMER, "emergency");
check("38 symptoms", api.SYMPTOMS.length === 38);
check("symptom ids unique",
  new Set(api.SYMPTOMS.map(s => s.id)).size === api.SYMPTOMS.length);
check("every symptom has cat+label",
  api.SYMPTOMS.every(s => s.cat && s.label));
["General", "Head & nerves", "Chest & breathing", "Abdomen & digestion",
 "Skin", "Muscles & bones", "Mood & sleep", "Eyes & ears"].forEach(c =>
  check("symptom category: " + c, api.SYMPTOMS.some(s => s.cat === c)));
eq("filter empty returns all", api.filterSymptoms("").length, 38);
check("filter headache finds headache",
  api.filterSymptoms("headache").some(s => s.id === "headache"));
eq("filter nonsense returns none", api.filterSymptoms("zzzzqq").length, 0);
check("filter is case-insensitive", api.filterSymptoms("COUGH").length >= 1);
eq("symptomById headache", api.symptomById("headache").label, "Headache");
eq("symptomById unknown", api.symptomById("nope"), null);

eq("severity 0 label", api.severityLabel(0), "none reported");
includes("severity 3 mild", api.severityLabel(3), "mild");
includes("severity 5 moderate", api.severityLabel(5), "moderate");
includes("severity 7 severe", api.severityLabel(7), "severe");
includes("severity 10 worst", api.severityLabel(10), "worst");
eq("severity junk safe", api.severityLabel("x"), "none reported");
includes("severity labelled self-rated", api.severityLabel(5), "self-rated");

check("10 first-aid cards", api.FIRST_AID.length === 10);
check("first-aid ids unique",
  new Set(api.FIRST_AID.map(f => f.id)).size === api.FIRST_AID.length);
check("every card has 3 points", api.FIRST_AID.every(f => f.points.length === 3));
check("firstAidCats starts All", api.firstAidCats()[0] === "All");
eq("filterFirstAid All", api.filterFirstAid("All").length, 10);
check("filterFirstAid Burns", api.filterFirstAid("Burns").every(f => f.cat === "Burns") &&
  api.filterFirstAid("Burns").length >= 1);
eq("filterFirstAid unknown", api.filterFirstAid("Nope").length, 0);
check("10 red flags", api.RED_FLAGS.length === 10);
check("red flags include chest pain", api.RED_FLAGS.some(r => r.includes("Chest pain")));
check("6 contact steps", api.CONTACT_STEPS.length === 6);
includes("contact step 1 safety", api.CONTACT_STEPS[0], "make the area safe");
includes("contact step professional over app", api.CONTACT_STEPS[3], "over anything in this app");

/* Vitals entry checks: typing slips only, never interpretation */
eq("valid vitals no errors",
  api.validateVitals({hr:"72",sys:"120",dia:"80",spo2:"98",temp:"36.8",resp:"14",pain:"2"}).length, 0);
check("empty vitals flagged", api.validateVitals({}).length >= 1);
eq("AVPU-only entry ok", api.validateVitals({avpu:"Alert"}).length, 0);
check("extra-digit HR flagged as typing slip",
  api.validateVitals({hr:"720"}).some(e => e.includes("typing slip")));
check("non-number flagged", api.validateVitals({hr:"abc"}).length >= 1);
check("dia>=sys flagged", api.validateVitals({sys:"80",dia:"120"}).length >= 1);
check("pain over 10 flagged", api.validateVitals({pain:"11"}).length >= 1);
check("spo2 over 100 flagged", api.validateVitals({spo2:"101"}).length >= 1);
check("errors never say normal/abnormal",
  api.validateVitals({hr:"720"}).every(e => !/abnormal|unhealthy|dangerous/i.test(e)));
includes("entry-check disclaimer in error",
  api.validateVitals({hr:"720"})[0], "not a medical interpretation");

eq("formatVitals full",
  api.formatVitals({hr:"72",sys:"120",dia:"80",spo2:"98",temp:"36.8",resp:"14",pain:"2",avpu:"Alert"}),
  "HR 72 bpm · BP 120/80 · SpO2 98% · Temp 36.8 °C · Resp 14/min · Pain self-rating 2/10 · AVPU: Alert");
eq("formatVitals empty", api.formatVitals({}), "(no readings recorded)");
eq("escapeHtml", api.escapeHtml('<a href="x">&\''), "&lt;a href=&quot;x&quot;&gt;&amp;&#39;");

/* Report & script: recorded facts + disclaimer, no diagnosis */
const demo = api.demoState();
eq("demo crew", demo.crew, "DEMO");
check("demo notes fictional", demo.notes.includes("fictional"));
const report = api.buildReport(demo);
includes("report header", report, "XGO CREW MEDICAL ASSISTANT v1000.0");
includes("report disclaimer top", report, "NOT MEDICAL ADVICE");
check("report disclaimer repeated at end",
  report.trimEnd().endsWith(api.DISCLAIMER));
includes("report no diagnosis line", report, "contains no diagnosis");
includes("report lists headache", report, "Headache [Head & nerves]");
includes("report severity self-rated", report, "Self-rated severity: 4/10");
includes("report vitals not interpreted", report, "manually entered, not interpreted");
includes("report vitals values", report, "HR 78 bpm");
includes("report contact recorded", report, "Flight surgeon (demo)");
excludes("report has no diagnosis output", report.toLowerCase(), "diagnosis is");
excludes("report has no treatment recommendation", report.toLowerCase(), "we recommend");

const empty = {crew:"",module:"Not stated",onset:"Not stated",duration:"Not stated",
  severity:0,symptoms:[],notes:"",entries:[]};
const emptyReport = api.buildReport(empty);
includes("empty report none ticked", emptyReport, "(none ticked)");
includes("empty report prompts contact", emptyReport, "contact a professional promptly");

const script = api.buildScript(demo);
includes("script says not self-diagnosed", script, "I have not self-diagnosed");
includes("script asks professional to advise", script, "Please advise what to do next");
includes("script lists symptoms", script, "Headache");
includes("script includes vitals", script, "HR 78 bpm");
const emptyScript = api.buildScript(empty);
includes("empty script no vitals yet", emptyScript, "no vitals logged yet");

console.log("\n" + passed + " passed, " + failed + " failed (" +
  (passed + failed) + " checks)");
if (failed) { 
/* Xgo style + picture guide */
;(()=>{const _h=require("fs").readFileSync(__dirname+"/index.html","utf8");const _ok=(c,m)=>{if(!c){console.error("FAIL style: "+m);process.exitCode=1;throw new Error(m);}};
_ok(_h.includes("xgo-watermark"),"watermark");_ok(_h.includes("data:image/webp;base64,"),"embedded icon");_ok(_h.includes("xgo-diagram"),"diagram");_ok(_h.includes("How it works — picture guide"),"picture guide");_ok(_h.includes("Check checklist")&&_h.includes("Escalate if needed"),"diagram steps");_ok(_h.includes("font-size:15.5px"),"smaller clearer font");})();
console.log("Failures:\n- " + failures.join("\n- ")); process.exit(1); }
