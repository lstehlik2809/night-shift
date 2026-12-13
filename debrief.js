"use strict";

// Only render references for the chapters this player reached.
const reading = {
  rate: [
    "Maths Is Fun · Percentage Points",
    "https://www.mathsisfun.com/percentage-points.html",
  ],
  quality: [
    "GOV.UK · The Government Data Quality Framework",
    "https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework",
  ],
  survey: [
    "AAPOR · Best Practices for Survey Research",
    "https://aapor.org/standards-and-ethics/best-practices/",
  ],
  mix: [
    "Britannica · Simpson’s paradox",
    "https://www.britannica.com/topic/Simpsons-paradox",
  ],
  test: [
    "OpenIntro · Hypothesis testing with randomization",
    "https://openintro-ims.netlify.app/foundations-randomization",
  ],
  belief: [
    "3Blue1Brown · Bayes’ theorem",
    "https://www.3blue1brown.com/lessons/bayes-theorem",
  ],
  choice: [
    "Luděk Stehlík · From passive to active information acquisition",
    "https://blog-about-people-analytics.netlify.app/posts/2026-08-28-passive-versus-active-information-acquisition/",
  ],
  report: [
    "Analysis Function · Communicating quality, uncertainty and change",
    "https://analysisfunction.civilservice.gov.uk/policy-store/communicating-quality-uncertainty-and-change/",
  ],
  outcome: [
    "J-PAL · Why Randomize?",
    "https://www.povertyactionlab.org/why-randomize",
  ],
  bias: [
    "The Decision Lab · Outcome bias",
    "https://thedecisionlab.com/biases/outcome-bias",
  ],
};
function explore(topic) {
  const [label, url] = reading[topic];
  return `<details class="explore">
    <summary>${tr(topic + "Title")}</summary>
    <p>${tr(topic + "Note")}</p>
    <a href="${url}" target="_blank" rel="noopener noreferrer" hreflang="en"><span lang="en">${label}</span>&nbsp;${icon("external")}<small>${tr("readSource")}</small></a>
  </details>`;
}

// Follow the business question even if the player visited the objects out of order.
function chapter(symbol, label, title, body) {
  return `<section class="chapter"><div class="chapterLabel">${icon(symbol)}${label}</div><h3>${tr(title)}</h3>${body}</section>`;
}
function checkedRecords() {
  const sent = state.dispatch;
  const ledger = sent.archive
    ? `<p class="marginNote"><b>${tr("history")}</b> · ${tr("historyNote")}</p>`
    : "";
  const archiveAtStart = ledger && !solved("board") && !solved("files");
  const board = solved("board")
    ? chapter(
        "board",
        clues.board.name,
        "recapBoard",
        `
 <div class="crewFacts">
 ${[
   ["dayShift", 4, 20],
   ["nightShift", 8, 80],
 ]
   .map(
     ([key, lost, total]) =>
       `<div><span>${tr(key)}</span><b>${lost}/${total} · ${percent(lost / total)}</b></div>`,
   )
   .join("")}</div>
 <p>${tr("recapRates")}</p>${ledger}${explore("rate")}`,
      )
    : "";
  const files = solved("files")
    ? chapter(
        "files",
        clues.files.name,
        "recapFiles",
        `
 <p>${tr("recapClean")}</p><p class="lesson">${tr("recapDefinition")}</p>
 ${!board ? ledger : ""}${sent.extra === "trend" ? extraNote(sent.extra) : ""}${explore("quality")}`,
      )
    : "";
  const reply = {
    survey: "recapSurvey",
    pay: "recapPay",
    private: "recapPrivate",
  }[state.reply];
  const phone = solved("phone")
    ? chapter(
        "phone",
        clues.phone.name,
        "recapPhone",
        `
 <p>${tr("recapSample")}</p><p>${tr("recapMissing")}</p>
 ${reply ? `<p class="marginNote">${tr(reply)}</p>` : ""}${explore("survey")}`,
      )
    : "";
  const terminal = solved("crt")
    ? chapter(
        "crt",
        clues.crt.name,
        "recapCrt",
        `
 <p>${tr("recapSlots")}</p>${table(true, true)}
 <p>${tr("recapMix")} ${tr("mixNotice")}</p><p class="lesson">${tr("recapCause")}</p>${explore("mix")}
 ${sent.extra === "edits" ? extraNote(sent.extra) : ""}
 <div class="replay"><p>${tr("recapSim")}</p>
 ${btn("counterfactual", tr("whatIf"), "link")}${btn("simulate", tr("shuffleVacancies"), "link")}</div>${explore("test")}`,
      )
    : "";
  return (archiveAtStart ? ledger : "") + board + files + phone + terminal;
}

function payHypothesis() {
  const initial = state.initialConfidence,
    { extra, confidence: final } = state.dispatch;
  const both =
    confidenceLevels.includes(initial) && confidenceLevels.includes(final);
  const prompt =
    initial === final ? "recapSame" : initial < final ? "recapUp" : "recapDown";
  const example =
    extra === "exits"
      ? "exitExample"
      : extra === "pay"
        ? "payExample"
        : solved("files")
          ? "moveExample"
          : "";
  return chapter(
    "hint",
    tr("bayes"),
    "recapBelief",
    `
 <p>${tr("recapReturn")}</p>${beliefReview(both ? tr("recapGiven") : undefined)}
 ${both ? `<p class="question">${tr(prompt)}</p>` : ""}
 ${["exits", "pay"].includes(extra) ? extraNote(extra) : ""}
 <p>${example ? tr(example) + " " : ""}${tr("recapBayes")}</p>${explore("belief")}`,
  );
}

const pairFindings = {
  board_files: "recapRoster",
  board_phone: "recapSurveyPair",
  board_crt: "recapCover",
  files_phone: "recapLeavers",
  files_crt: "recapMoves",
  phone_crt: "recapTimetable",
};
function recommendation() {
  const { extra, wording, addPilot } = state.dispatch;
  const plan = decisions[state.ending],
    shortcut = state.ending === "shortcut";
  // When an early signature bypassed the related record, keep the requested file here.
  const remaining =
    extra === "hours" ||
    (extra === "trend" && !solved("files")) ||
    (extra === "edits" && !solved("crt"));
  const planRecaps = {
    shortcut: "recapDraft",
    bonus: "recapBonus",
    relief: "recapRelief",
    test: "recapTest",
    volunteer: "recapVolunteer",
  };
  const budget = `<div class="signedBudget"><b>${plan.title}</b>${balance(state.ending, addPilot, true)}</div>
 <p>${tr(planRecaps[state.ending])}${addPilot ? " " + tr("recapPilot") : ""}</p>`;
  const records = shortcut
    ? ""
    : `<p class="sentRecords"><b>${tr("evidenceSent")} · ${state.sent.map((k) => clues[k].name).join(" + ")}</b>
 ${tr(pairFindings[pairId(state.sent)])}</p>
 <div class="signedDraft"><b>${tr("recapLine")}</b>${state.dispatch.replaced && Object.hasOwn(wordings, state.dispatch.replaced) ? `<s>${tr(wordings[state.dispatch.replaced])}</s>` : ""}${signedLine(wording)}</div>`;
  return chapter(
    "door",
    tr("finalCall"),
    "recapDecide",
    budget + (remaining ? extraNote(extra) : "") + records + explore("choice"),
  );
}
function callReview() {
  if (state.ending === "shortcut") return "";
  const [who, question, answer] = objections[state.challenge];
  return chapter(
    "phone",
    tr("conferenceLine2359"),
    "recapCall",
    `
 ${state.privacyFollowUp ? `<p><b>Mara</b> · ${tr("quote").replace("{line}", tr("privacyEcho"))}</p>` : ""}
 <p><b>${who}</b> · ${tr("quote").replace("{line}", question)}</p>
 ${state.answered ? `<p><b>${tr("recapReply")}</b> · ${tr("quote").replace("{line}", answerText(answer, state.privacyFollowUp))}</p>` : `<p class="unanswered">${response()}</p>`}${explore("report")}`,
  );
}
function outcomeReview() {
  const plan = decisions[state.ending];
  return chapter(
    "time",
    tr("label30DaysLater"),
    "recapResult",
    `
 <p>${outcomeStory()}</p><p>${["volunteer", "relief"].includes(state.ending) ? tr("oneNightOnly") + " " : ""}${tr("recapOutcome")}</p>${explore("bias")}
 <p class="lesson"><b>${tr("recapNext")}</b> · ${signedAgainstEvidence() ? tr("auditLesson") : plan.lesson}</p>${explore("outcome")}`,
  );
}
function debrief() {
  const initial = instincts[state.gut] || tr("noPrediction");
  show(
    tr("northlineTeamDebrief"),
    tr("whatChangedYourMind"),
    `<div class="recapOpening"><p>${tr("recapLead")}</p>
 <p><b>${tr("recapStart")}</b> · ${initial}</p></div>
 <div class="caseTrail">${checkedRecords()}</div>
 <div class="caseTrail secondSheet">${payHypothesis()}${recommendation()}${callReview()}${outcomeReview()}</div>
 <section class="workPrompt"><h3>${tr("backAtWork")}</h3><p>${tr("recapWork")}</p></section>
 ${shiftRecord()}
 <div class="actions">${primary("share", tr("inviteYourTeam"))}${btn("print", tr("printDebrief"))}</div>`,
    "debrief",
  );
}
function leaveExperiment() {
  if (!state.ending) return win("crt");
  debrief();
  const control = panel.querySelector(".replay button");
  control?.focus({ preventScroll: true });
  control?.scrollIntoView({ block: "center" });
}
