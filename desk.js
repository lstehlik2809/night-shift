"use strict";

const pairPrompts = {
  board_files: "pairRoster",
  board_phone: "pairSurvey",
  board_crt: "pairCover",
  files_phone: "pairLeavers",
  files_crt: "pairMoves",
  phone_crt: "pairTimetable",
};
const pairId = (pins) =>
  Object.keys(clues)
    .filter((k) => pins.includes(k))
    .join("_");
function laidOut() {
  const figures = {
    board: "4/20 · 8/80",
    files: "5 + 3",
    phone: "9/10",
    crt: `${percent(0.25)} = ${percent(0.25)}`,
  };
  return `<div class="desktop">${[0, 1]
    .map((i) => {
      const k = state.pins[i];
      return k
        ? `<article><b>${figures[k]}</b>${clues[k].short}</article>`
        : '<div class="outline" aria-hidden="true">+</div>';
    })
    .join(
      "",
    )}</div>${state.pins.length === 2 ? `<p class="question">${tr(pairPrompts[pairId(state.pins)])}</p>` : ""}`;
}
function desk(final = false) {
  if (state.found.length < 2) return `<p>${tr("deskLocked")}</p>`;
  return `<p>${tr(final ? "deskSend" : "onDesk")}</p>
 <div class="recordRack">${Object.keys(clues)
   .filter(solved)
   .map(
     (k) =>
       `<button class="pin chip" data-do="pin-${k}" aria-pressed="${state.pins.includes(k)}">${icon(k)}${clues[k].name}</button>`,
   )
   .join("")}</div>
 <div id="pair" aria-live="polite">${laidOut()}</div>`;
}
function timeline() {
  return `<div class="clockStrip"><b>${tr("clockOut")}</b>
 <div class="markers"><span>05:30<br>× 60</span><span>07:00<br>× 12</span></div>
 <div class="openWindow">${tr("kiosk")}<br>06:00 – 18:00 →</div></div>`;
}
function ledger(fromDesk = false) {
  state.archive = true;
  save();
  const departures = [6, 8, 7, 9, 7, 6, 8, 7, 8, 6, 9, 8];
  show(
    tr("history"),
    tr("historyLabel"),
    `<div class="archiveChart">${departures.map((n) => `<span style="--v:${n}">${n}</span>`).join("")}</div>
 <p>${tr("historyText")}</p>` +
      btn(
        fromDesk ? "notes" : "close",
        tr(fromDesk ? "desk" : "dispatchOffice"),
      ),
  );
}
const fileOptions = ["exits", "hours", "pay", "edits", "trend"];
const fileName = (k) => tr("ask" + k[0].toUpperCase() + k.slice(1));
function extraNote(key) {
  return fileOptions.includes(key)
    ? `<p class="attachment"><b>${fileName(key)}</b> · ${tr(key + "File")}</p>`
    : "";
}
function records(from) {
  if (state.found.length < 2) return "";
  if (state.extra) return extraNote(state.extra);
  return btn("records-" + from, icon("files") + tr("request"));
}
function requestFile(from) {
  memo.fromDesk = from;
  show(
    tr("request"),
    tr("requestPrompt"),
    `<div class="stack">${fileOptions.map((k) => btn("ask-" + k, fileName(k))).join("")}</div>` +
      btn(from, tr(from === "notes" ? "desk" : "changePlan"), "link"),
  );
}
function confirmFile(k) {
  show(
    tr("request"),
    fileName(k),
    `<p>${tr("confirmRequest")}</p><div class="actions">${primary("order-" + k, tr("requestAction"))}${btn("records-" + memo.fromDesk, tr("cancel"), "link")}</div>`,
  );
}
function deliverFile(k) {
  if (state.extra || !fileOptions.includes(k)) return;
  state.extra = k;
  save();
  tone(750, 0.12, 0.1);
  show(
    tr("request"),
    fileName(k),
    `<p class="attachment">${tr(k + "File")}</p>` +
      primary(
        memo.fromDesk,
        tr(memo.fromDesk === "notes" ? "desk" : "oneFundEightOpenPosts"),
      ),
  );
}
const confidenceLevels = [10, 30, 50, 70, 90];
// An abandoned shortcut must never prefill the final recommendation.
function confidenceField(stage) {
  if (stage === "draft") return [memo, "draftConfidence"];
  return [state, stage === "before" ? "initialConfidence" : "finalConfidence"];
}
function confidence(stage) {
  const [model, field] = confidenceField(stage);
  return `<fieldset class="confidence"><legend><small>${tr("optional")} · ${stage === "before" ? "23:40" : tr(stage === "draft" ? "beforeSignature" : "finalCall")}</small>${tr("confidence")}<span class="instruction">${tr("estimateHelp")}</span></legend>
 <div>${confidenceLevels.map((n) => `<button aria-pressed="${model[field] === n}" data-do="${stage}-${n}">${percent(n / 100)}</button>`).join("")}</div></fieldset>`;
}
function setConfidence(stage, value) {
  const [model, field] = confidenceField(stage);
  model[field] = model[field] === value ? null : value;
  for (const n of confidenceLevels)
    el(stage + "-" + n).setAttribute(
      "aria-pressed",
      String(n === model[field]),
    );
  save();
}
function beliefReview(label = tr("confidenceShort")) {
  const a = state.initialConfidence,
    b = state.dispatch.confidence;
  const before = confidenceLevels.includes(a);
  const after = confidenceLevels.includes(b);
  if (!before && !after) return "";
  const estimates =
    before && after
      ? `${percent(a / 100)} → ${percent(b / 100)}`
      : before
        ? `23:40 · ${percent(a / 100)}`
        : `${tr(state.ending === "shortcut" ? "beforeSignature" : "finalCall")} · ${percent(b / 100)}`;
  return `<div class="belief"><b>${label} · <span class="estimate">${estimates}</span></b></div>`;
}

const fund = 24000;
const planCosts = {
  bonus: fund,
  shortcut: fund,
  relief: 8 * 450 + 2000,
  test: 2000,
  volunteer: 4 * 300 + 4 * 450,
};
const billKeys = {
  bonus: "bonusBill",
  relief: "coverBill",
  test: "trialBill",
  volunteer: "mixBill",
};
const money = (n) =>
  n.toLocaleString(lang, {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  });
function cost(k, addPilot = false) {
  return planCosts[k] + (k === "volunteer" && addPilot ? 2000 : 0);
}
function balance(k, addPilot = false, signed = false) {
  const spend = cost(k, addPilot);
  const scope = {
    bonus: "scopeBonus",
    shortcut: "scopeBonus",
    test: "scopeTest",
    relief: "scopeRelief",
    volunteer: addPilot ? "scopeVolunteerPilot" : "scopeVolunteer",
  }[k];
  const amount = signed
    ? `${tr(k === "volunteer" ? "estimateAtSigning" : "signedCost")} ${money(spend)}`
    : `${money(spend)} · ${tr("leftOver")} ${money(fund - spend)}`;
  return `<span class="balance"><span class="scope">${tr(scope)}</span>${amount}</span>`;
}
function budgetBar(k, addPilot = false) {
  return `<span class="track" aria-hidden="true"><i style="width:${(100 * cost(k, addPilot)) / fund}%"></i></span>`;
}
function meter() {
  return (
    balance(state.plan, state.addPilot) + budgetBar(state.plan, state.addPilot)
  );
}
function receipt(k) {
  return `<div class="receipt"><div id="meter" role="status">${meter()}</div>${tr(billKeys[k])}
 ${k === "volunteer" ? `<button class="chip" data-do="pilot" aria-pressed="${state.addPilot}">${state.addPilot ? "✓" : "+"} ${tr("addStudy")} · ${money(2000)}</button>` : ""}</div>`;
}
function togglePilot() {
  state.addPilot = !state.addPilot;
  save();
  el("pilot").setAttribute("aria-pressed", String(state.addPilot));
  el("pilot").textContent =
    (state.addPilot ? "✓" : "+") + " " + tr("addStudy") + " · " + money(2000);
  $("#meter").innerHTML = meter();
}
const wordings = {
  cause: "claimCause",
  balanced: "trueNotice",
  zero: "claimZero",
};
function editor() {
  return `<div id="editor" ${state.pins.length === 2 ? "" : "hidden"}><h3>${tr("editLine")}</h3>
 ${Object.entries(wordings)
   .map(
     ([k, line]) =>
       `<button class="lineChoice" aria-pressed="${state.wording === k}" data-do="word-${k}">${tr(line)}</button>`,
   )
   .join("")}</div>`;
}
function chooseLine(k) {
  state.wording = k;
  for (const key of Object.keys(wordings))
    el("word-" + key).setAttribute("aria-pressed", String(k === key));
  $("#warning").textContent = "";
  save();
  el("defend").scrollIntoView({ block: "nearest" });
}
function signedLine(k) {
  if (!Object.hasOwn(wordings, k)) return "";
  const note =
    k === "balanced" ? "" : tr(k === "cause" ? "reviewCause" : "reviewZero");
  return `<p class="attachment">${tr("quote").replace("{line}", tr(wordings[k]))}${note ? "<br><b>" + note + "</b>" : ""}</p>`;
}
