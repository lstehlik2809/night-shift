"use strict";
const $ = (s) => document.querySelector(s);
const glyphs = {
  play: '<path fill="currentColor" stroke="none" d="M5 2h3v2h3v2h3v2h3v2h3v4h-3v2h-3v2h-3v2H8v2H5z"/>',
  sound: '<path d="M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8m3-11q7 7 0 14"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6"/>',
  full: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  how: '<path d="M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 0-5-2-10 0zM12 6v14"/>',
  about: '<circle cx="12" cy="12" r="9"/><path d="M11 11h1v5m-1 0h2M12 7v.5"/>',
  share:
    '<circle cx="5" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8 11 7-5m-7 7 7 5"/>',
  time: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  close: '<path d="m5 5 14 14m0-14L5 19"/>',
  tick: '<path d="m4 12 5 5L20 6"/>',
  hint: '<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4"/>',
  board:
    '<rect x="2" y="5" width="20" height="16"/><path d="M2 10h20M7 3v4m10-4v4M7 14h2m4 0h3m-9 3h2m4 0h3"/>',
  files: '<path d="M3 3h18v6H3zM5 9v12h14V9M10 13h4"/>',
  phone: '<path d="M3 4l5-2 3 6-3 2q2 4 6 6l2-3 6 3-2 5Q6 21 3 4z"/>',
  crt: '<rect x="2" y="3" width="20" height="15"/><path d="M6 22h12M12 18v4M6 8l3 2-3 2m6 1h5"/>',
  door: '<path d="M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',
  note: '<path d="M5 3h15v18H5zM3 7h4m-4 5h4m-4 5h4m3-9h6m-6 4h6m-6 4h4"/>',
};
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="round">' +
  glyphs[k] +
  "</svg>";
const btn = (a, t, c = "secondary") =>
  '<button class="' + c + '" data-do="' + a + '">' + t + "</button>";
const primary = (a, t) => btn(a, t, "primary");
const el = (a) => $('[data-do="' + a + '"]');
const baseUrl = "https://lstehlik2809.github.io/night-shift/";
const repo = "https://github.com/lstehlik2809/night-shift";

let lang,
  url,
  instincts,
  clues,
  calls,
  replies,
  decisions,
  objections,
  guide,
  invite;
const tr = (key) => messages[lang][key] ?? messages.en[key];

function loadText() {
  instincts = {
    yes: tr("fundTheBonus"),
    no: tr("declineTheBonus"),
    wait: tr("iNeedEvidence"),
  };
  clues = {
    board: {
      name: tr("rosterBoard"),
      x: 14,
      y: 32,
      w: 22,
      h: 37,
      title: tr("theBiggerCrew"),
      summary: tr("thisMonth4Of20Day"),
      ask: tr("whatWouldWeSeeAcrossA"),
      short: tr("eightNightPostsAreOpenFour"),
      hints: [
        tr("wouldTheSameNumberOfMissing"),
        tr("divideMissingNamesByThatCrew"),
        tr("setDayTo20AndNight"),
      ],
    },
    files: {
      name: tr("personnelFiles"),
      x: 14,
      y: 73,
      w: 16,
      h: 35,
      title: tr("fivePeopleAreStillHere"),
      summary: tr("ofEightMissingNamesFiveTransferred"),
      ask: tr("whoCountsAsALossTo"),
      short: tr("fiveTransferredThreeResignedNoOne"),
      hints: [
        tr("useTheStampOnEachSlip"),
        tr("aDuplicateCountsOnceTheCancelled"),
        tr("markBadges1839And58"),
      ],
    },
    phone: {
      name: tr("deskPhone"),
      x: 69,
      y: 60,
      w: 13,
      h: 15,
      title: tr("onlyTheLateCrewHadA"),
      summary: tr("nineOfTenRepliesWerePositive"),
      ask: tr("whoCanTAnswerOurQuestions"),
      short: tr("theKioskExcluded60PeopleMara"),
      hints: [
        tr("callBothExtensionsListenForTimes"),
        tr("onlyPeopleClockingOutBetween06"),
        tr("enter60TheOther12Could"),
      ],
    },
    crt: {
      name: tr("dispatchTerminal"),
      x: 50,
      y: 55,
      w: 13,
      h: 20,
      title: tr("twoIdenticalTotals"),
      summary: tr("bothNoticeGroupsHad25Unfilled"),
      ask: tr("whatWouldMakeItEasierBoth"),
      short: tr("theGapInsideEachDepotWas"),
      hints: [
        tr("whatSBehindTheTwoTotals"),
        tr("subtractEarlyFromLateIfEarly"),
        tr("chooseByDepotAndSetBoth"),
      ],
    },
  };
  replies = {
    survey: {
      line: tr("sendTheResponseCount"),
      detail: tr("nineHappyWorkersOutOfTen"),
      response: tr("joWithdrawsThe90HeadlineMara"),
    },
    private: {
      line: tr("requestAnIndividualFollowUp"),
      detail: tr("askItToIdentifyTheUnhappy"),
      response: tr("solRefusesWePromisedConfidentialityGive"),
    },
    pay: {
      line: tr("putPayFirst"),
      detail: tr("schedulingLooksPopularTellFinanceTo"),
      response: tr("financeAsksWhyPayCameUp"),
    },
  };
  calls = {
    crew: ["41", tr("maraCrewRep"), tr("sixtyOfUsClockOutAt")],
    tech: ["76", tr("solItDesk"), tr("foundTheLogKioskOpen06")],
  };
  decisions = {
    bonus: {
      title: tr("fundANightBonus"),
      plan: tr("payEveryoneWhoStaysOnNights"),
      headline: tr("theMoneyIsCommitted"),
      moment: tr("financeApprovesThePaymentJoTurns"),
      later: tr("thePaymentLanded"),
      story: tr("twoCrewMembersTellMaraThe"),
      lesson: tr("aBonusMightHelpRetentionIt"),
    },
    relief: {
      title: tr("bookTheReliefCrew"),
      plan: tr("buyEightQualifiedReliefSlotsFor"),
      headline: tr("eightNamesInInk"),
      moment: tr("joBooksTheReliefCrewMara"),
      later: tr("thePencilMarksMatter"),
      story: tr("mondayRanWithAFullCrew"),
      lesson: tr("compareTeamsAssignedToEarlyOr"),
    },
    test: {
      title: tr("startASchedulingPilot"),
      plan: tr("keepTheFundInReserveWhile"),
      headline: tr("joCallsYouBack"),
      moment: tr("theTrialCanWaitUntilBreakfast"),
      later: tr("theTrialHasABlindSpot"),
      story: tr("dispatchFilledSixGapsAndPostponed"),
      lesson: tr("arrangeShortTermCoverFirstAssign"),
    },
    volunteer: {
      title: tr("payForMondayOnly"),
      plan: tr("offerAOneNightPremiumTo"),
      headline: tr("theCallListOpens"),
      moment: tr("maraGetsFourVolunteersDispatchBooks"),
      later: tr("oneShiftAtATime"),
      story: tr("mondayWasCoveredAWorkerWho"),
      lesson: tr("oneOffCoverBuysTimeCheck"),
    },
    shortcut: {
      title: tr("signJoSDraft"),
      plan: tr("releaseTheBonusOnTheStrength"),
      headline: tr("youCaughtTheTrain"),
      moment: tr("theGateClicksYouSlipInto"),
      later: tr("fiveFamiliarFaces"),
      story: tr("youSpotFiveOfTheMissing"),
      lesson: tr("goBackToTheRecordsThe"),
    },
  };
  objections = {
    budget: ["Jo", tr("bonusCover"), tr("bonusResponse")],
    trial: ["Jo", tr("trialAsk"), tr("trialResponse")],
    rest: ["Mara", tr("restRisk"), tr("restReply")],
    count: [
      "Jo",
      tr("eightNamesCostMeEightPlaces"),
      tr("weStillNeedEightPeopleOn"),
    ],
    reason: [
      tr("finance"),
      tr("whatMakesYouThinkThoseThree"),
      tr("weDonTKnowInviteThe"),
    ],
    sample: ["Mara", tr("iMOnThe0538"), tr("giveBothShiftsPaidTimeAnd")],
    cause: [
      tr("theHarborSupervisor"),
      tr("wePostEarlyWhenWeAlready"),
      tr("thatCouldExplainTheGapTest"),
    ],
    slots: [
      "Jo",
      tr("iNeedAnActualNumberFor"),
      tr("allEightOpeningsCheckTheRelief"),
    ],
    noise: [
      tr("finance"),
      tr("canIPutTenPointsFewer"),
      tr("noOneSlotInTenCan"),
    ],
  };
  guide =
    "<h3>" +
    tr("playWithYourTeam") +
    "</h3><p>" +
    tr("allow15MinutesPlusDiscussionShare") +
    "</p>";
  invite = tr("eightNamesHaveVanishedFromA") + "\n" + url;
}

const storage = "northline.night.v2";
const fresh = () => ({
  started: false,
  found: [],
  unlocked: false,
  gut: "",
  called: [],
  hints: {},
  corrected: false,
  reply: "",
  ending: "",
  pins: [],
  plan: "",
  epilogue: false,
  sent: [],
  answered: false,
});
let state = fresh(),
  scene = "home",
  active = "",
  toastId,
  memo = {},
  pin = "",
  audio,
  ambient,
  sound = false,
  syncRain = () => {};
try {
  state = { ...state, ...JSON.parse(localStorage.getItem(storage)) };
} catch {}
function save() {
  try {
    localStorage.setItem(storage, JSON.stringify(state));
  } catch {}
}
function toast(t) {
  clearTimeout(toastId);
  $("#toast").textContent = t;
  toastId = setTimeout(() => ($("#toast").textContent = ""), 2900);
}
function tone(freq = 400, length = 0.07, delay = 0, volume = 0.04) {
  if (!sound) return;
  const o = audio.createOscillator(),
    gain = audio.createGain(),
    t = audio.currentTime + delay;
  o.type = "triangle";
  o.frequency.value = freq;
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  o.connect(gain).connect(audio.destination);
  o.start(t);
  o.stop(t + length);
}
function toggleSound() {
  if (!window.AudioContext) return toast(tr("soundUnavailableInThisBrowser"));
  if (!audio) {
    audio = new AudioContext();
    const buf = audio.createBuffer(1, audio.sampleRate * 4, audio.sampleRate),
      data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = audio.createBufferSource(),
      filter = audio.createBiquadFilter();
    src.buffer = buf;
    src.loop = true;
    filter.type = "lowpass";
    filter.frequency.value = 1300;
    ambient = audio.createGain();
    ambient.gain.value = 0.063;
    src.connect(filter).connect(ambient).connect(audio.destination);
    src.start();
  }
  sound = !sound;
  if (sound) {
    audio.resume();
    tone(523, 0.5);
    tone(659, 0.7, 0.15);
  } else audio.suspend();
  updateSound();
}
function updateSound() {
  const b = el("sound");
  b.innerHTML = icon(sound ? "sound" : "mute");
  b.title = sound ? tr("muteSound") : tr("turnSoundOn");
  b.setAttribute("aria-label", b.title);
}
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function rain() {
  const c = $("#rain"),
    ctx = c.getContext("2d");
  let drops = [];
  function size() {
    c.width = c.offsetWidth;
    c.height = c.offsetHeight;
    drops = Array.from({ length: Math.min(220, c.width / 7) }, () => [
      Math.random() * c.width,
      Math.random() * c.height,
      4 + Math.random() * 12,
    ]);
  }
  size();
  new ResizeObserver(size).observe(c);
  let last = 0,
    ticker = 0;
  function frame(t) {
    ticker = requestAnimationFrame(frame);
    if (t - last < 32) return;
    last = t;
    ctx.clearRect(0, 0, c.width, c.height);

    ctx.strokeStyle = "#c1eaff40";
    ctx.beginPath();
    for (const d of drops) {
      d[0] -= 0.8;
      d[1] += d[2] * 1.3;
      if (d[1] > c.height || d[0] < 0) {
        d[0] = Math.random() * c.width;
        d[1] = -18;
      }
      if (d[0] < c.width * 0.35 || d[1] > c.height * 0.81) continue;
      ctx.moveTo(d[0], d[1]);
      ctx.lineTo(d[0] + 1, d[1] - d[2]);
    }
    ctx.stroke();
  }
  syncRain = () => {
    cancelAnimationFrame(ticker);
    ctx.clearRect(0, 0, c.width, c.height);
    if (
      !reduced.matches &&
      scene !== "office" &&
      !document.hidden &&
      !(scene === "end" && state.epilogue)
    )
      ticker = requestAnimationFrame(frame);
  };
  document.addEventListener("visibilitychange", syncRain);
  reduced.addEventListener("change", syncRain);
  syncRain();
}

function pending() {
  if (solved("board") && solved("files") && !state.corrected)
    return { task: tr("correctTheBoard"), key: "board" };
  if (solved("phone") && !state.reply)
    return { task: tr("answerJo"), key: "phone" };
  return null;
}
const solved = (k) => state.found.includes(k);
const panel = $("#panel");
function close() {
  panel.close();
  active = "";
}
function show(tag, title, body, kind = "") {
  panel.className = kind;
  if (!panel.open) memo.returnFocus = document.activeElement?.dataset.do;
  panel.innerHTML =
    '<div class="top"><div class="label">' +
    tag +
    '</div><button class="square" aria-label="' +
    tr("close") +
    '" data-do="close">' +
    icon("close") +
    '</button></div><h2 id="heading" tabindex="-1">' +
    title +
    "</h2>" +
    body;
  if (!panel.open) panel.showModal();
  $("#heading").focus({ preventScroll: true });
  panel.scrollTop = 0;
  panel
    .querySelector(".top")
    .insertAdjacentHTML(
      "beforeend",
      '<span class="below" aria-hidden="true">↓ ' + tr("moreBelow") + "</span>",
    );
  updateScrollCue();
}
function updateScrollCue() {
  panel.classList.toggle(
    "overflowing",
    panel.scrollHeight - panel.clientHeight - panel.scrollTop > 6,
  );
}
panel.addEventListener("scroll", updateScrollCue);
new ResizeObserver(updateScrollCue).observe(panel);
new MutationObserver(updateScrollCue).observe(panel, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ["hidden"],
});
function change(to) {
  close();
  scene = to;
  syncRain();
  $("#stage").className = to;
  for (const id of ["home", "office", "end"]) $("#" + id).hidden = to !== id;
  el("start").innerHTML =
    icon("play") +
    (state.ending
      ? tr("viewEnding")
      : state.started
        ? tr("continue")
        : tr("startGame"));
  if (to === "office") room();
  if (to === "end") ending();
  if (to === "office" && !state.started) brief();
  window.scrollTo(0, 0);
}
function room() {
  const count = state.found.length;
  const urgent = pending()?.key;
  const items = {
    ...clues,
    door: { name: tr("exitKeypad"), x: 84, y: 50, w: 9, h: 22 },
  };
  $("#office").innerHTML =
    '<h1 class="location"><span class="clock">' +
    icon("time") +
    " 23:" +
    [40, 44, 48, 53, 58][count] +
    "</span>" +
    tr("dispatchOffice") +
    '</h1><div class="viewport"><div class="world waiting" data-loading="' +
    tr("opening") +
    '"><picture><source media="(orientation: portrait)" srcset="assets/portrait.webp"><img src="assets/office.webp" alt="' +
    tr("aRainyStationOfficeThereAre") +
    '"></picture>' +
    (solved("phone")
      ? '<span aria-hidden="true" class="phoneMemo">05:30 ≠ 06:00</span>'
      : "") +
    (solved("crt") ? '<span aria-hidden="true" class="crtLight"></span>' : "") +
    (solved("board")
      ? '<span aria-hidden="true" class="boardTag">20% / 10%</span>'
      : "") +
    (count
      ? '<span aria-hidden="true" class="signal ' +
        (count === 4 ? "clear" : "") +
        '"></span>'
      : "") +
    Object.entries(items)
      .map(
        ([k, v]) =>
          '<button data-do="' +
          k +
          '" class="spot ' +
          (k === urgent ? "urgent" : solved(k) ? "solved" : "") +
          '" aria-label="' +
          v.name +
          (k === urgent ? tr("actionNeeded") : solved(k) ? tr("solved") : "") +
          '" style="left:' +
          v.x +
          "%;top:" +
          v.y +
          "%;width:" +
          v.w +
          "%;height:" +
          v.h +
          '%"><span>' +
          (k === urgent ? "!" : solved(k) ? icon("tick") : icon(k)) +
          "</span><b>" +
          v.name +
          "</b></button>",
      )
      .join("") +
    (solved("files")
      ? '<div class="officeStamp" aria-hidden="true">' +
        tr("label3Quit5Moved") +
        "</div>"
      : '<div class="officeStamp initial" aria-hidden="true"><em>8</em></div>') +
    '</div></div><div class="bar"><div class="mission"><small>' +
    tr("progress").replace("{n}", count) +
    "</small><strong>" +
    (state.unlocked
      ? tr("sendYourRecommendation")
      : pending()
        ? pending().task
        : count === 4
          ? tr("fileYourHandover")
          : tr("searchTheOffice")) +
    '</strong></div><div class="slots">' +
    Object.keys(clues)
      .map(
        (k) =>
          '<span class="' +
          (solved(k) ? "got" : "") +
          '">' +
          icon(k) +
          (solved(k) ? icon("tick") : "–") +
          "</span>",
      )
      .join("") +
    '</div><div class="row">' +
    btn("notes", icon("note") + tr("notebook")) +
    btn("hint", icon("hint") + tr("hint")) +
    "</div></div>";
  const world = $(".world"),
    img = $(".world img");
  const ready = () => world.classList.remove("waiting");
  img.onload = ready;
  img.onerror = ready;
  if (img.complete) ready();
  if (count >= 2) {
    const preload = new Image();
    preload.src = "assets/carriage.webp";
  }
}

const note = (action, title, detail) =>
  btn(action, "<span><b>" + title + "</b>" + detail + "</span>", "note");
const letter = (from, t) =>
  '<div class="letter"><b>' +
  from +
  "</b><p>" +
  tr("quote").replace("{line}", t) +
  "</p></div>";
const redEight = () =>
  '<div class="correction"><span><s>' +
  tr("label8Resignations") +
  "</s></span><b>" +
  tr("label3Resigned5Transferred") +
  "</b><span>" +
  tr("label8NightPostsStillOpen") +
  "</span></div>";
// Keep the initial claims visible alongside the evidence available so far.
function report(only = "") {
  const rows = [
    [
      "board",
      "claimLoss",
      solved("files") ? "trueLoss" : solved("board") ? "rosterOnly" : "",
    ],
    ["phone", "claimSurvey", solved("phone") ? "trueSurvey" : ""],
    ["crt", "noticeMakesNoDifference", solved("crt") ? "trueNotice" : ""],
  ];
  const lines = rows
    .filter(([k]) => !only || k === (only === "files" ? "board" : only))
    .map(
      ([k, initial, revision]) =>
        `<div class="reportLine">${icon(k)}<div>${revision ? `<s>${tr(initial)}</s><strong>${tr(revision)}</strong>` : tr(initial)}</div></div>`,
    )
    .join("");
  return `<section class="paper report"><div class="label">${tr("morning")} · 23:40</div>${lines}</section>`;
}
function brief() {
  show(
    tr("northlineSunday2340"),
    tr("theLastTrainLeavesAtMidnight"),
    letter(tr("joStationDirector"), tr("iCircledTheEightOnThe")) +
      "<p>" +
      tr("youReThePeopleAnalyticsPartner") +
      "</p>" +
      '<div class="openingGrid">' +
      report() +
      "<div><h3>" +
      tr("whatSYourFirstInstinct") +
      "</h3><p>" +
      tr("thisStaysInYourNotebookJo") +
      '</p><div class="options">' +
      Object.entries(instincts)
        .map(([k, v]) => btn("gut-" + k, v))
        .join("") +
      "</div></div></div>",
    "opening",
  );
}
function startCase(gut) {
  state.gut = gut;
  state.started = true;
  save();
  close();
}
function notes() {
  show(
    tr("caseNotebook"),
    tr("mondayNight"),
    "<p>" +
      tr("joNeedsEightPeopleForMonday") +
      "</p>" +
      report() +
      '<p class="instinct">23:40 · ' +
      tr("quote").replace("{line}", instincts[state.gut] || tr("unrecorded")) +
      "</p>" +
      Object.entries(clues)
        .map(([k, c]) =>
          btn(
            k,
            icon(k) +
              "<span><b>" +
              c.name +
              "</b>" +
              (solved(k) ? c.summary : tr("inspectThisObject")) +
              "</span>" +
              (solved(k) ? icon("tick") : ""),
            "note",
          ),
        )
        .join("") +
      (state.reply
        ? '<p class="question">' + replies[state.reply].response + "</p>"
        : "") +
      btn("door", icon("door") + " " + tr("platformGate")),
  );
}
function hint() {
  const keys = Object.keys(clues).filter((k) => !solved(k));
  const next = pending();
  if (!keys.length && !next) return door();
  show(
    tr("fieldManual"),
    tr("whereAreYouStuck"),
    (next ? btn(next.key, next.task, "primary") : "") +
      keys
        .map((k) =>
          note("help-" + k, clues[k].name, tr("seeAHintForThisObject")),
        )
        .join("") +
      btn("door", tr("platformGate"), "link"),
  );
}
function hintList(k) {
  const list = clues[k].hints.slice();
  if (k === "crt" && memo.split)
    list[0] = tr("theOverallNumbersMatchWithinEach");
  if (k === "phone" && state.called.length === 2)
    list[0] = tr("whichClockOutTimeFallsOutside");
  return list;
}
function showTip() {
  const n = state.hints[active] || 0;
  if (!n) return;
  $("#tip").textContent = hintList(active)[n - 1];
  el("reveal").hidden = n === 3;
  el("reveal").textContent = n === 1 ? tr("anotherHint") : tr("showSolution");
}
function reveal() {
  if (!clues[active]) return;
  state.hints[active] = Math.min(3, (state.hints[active] || 0) + 1);
  save();
  showTip();
  $("#tip").scrollIntoView({ block: "nearest" });
}
function nextStep() {
  const next = pending();
  return next
    ? primary(next.key, next.task)
    : state.found.length === 4
      ? primary("door", tr("goToTheGate"))
      : primary("close", tr("backToTheOffice"));
}
function win(k) {
  const justSolved = !solved(k);
  if (justSolved) {
    state.found.push(k);
    save();
    room();
    [392, 523, 659].forEach((v, i) => tone(v, 0.45, i * 0.11));
    if (k === "phone") {
      tone(880, 0.3, 0.55);
      tone(880, 0.3, 0.9);
    }
  }
  const c = clues[k];
  const extra =
    k === "phone" && !state.reply
      ? '<div class="incoming">' +
        icon("phone") +
        " " +
        tr("joIsOnTheOtherLine") +
        "</div>"
      : (k === "files" || k === "board") && solved("files")
        ? redEight()
        : "";
  show(
    c.name + "  /  " + tr("notebook"),
    c.title,
    extra +
      "<p>" +
      c.summary +
      "</p>" +
      report(k) +
      (k === "files" && !solved("board")
        ? '<p class="question">' + tr("theTransferSlipsBelongWithJo") + "</p>"
        : "") +
      (k === "crt"
        ? '<div class="actions">' +
          btn("counterfactual", tr("whatIf")) +
          btn("simulate", icon("crt") + " " + tr("runTheMonthAgain")) +
          "</div>"
        : "") +
      '<div class="actions">' +
      nextStep() +
      btn("review-" + k, tr("reviewEvidence"), "link") +
      "</div>",
  );
}
function warn(s) {
  tone(110, 0.25);
  $("#warning").textContent = s;
  $("#warning").scrollIntoView({ block: "nearest" });
}
function correctBoard() {
  show(
    tr("nightRosterCorrection"),
    tr("whatGoesInJoSReport"),
    redEight() +
      "<p>" +
      tr("threeOf80NightWorkersResigned") +
      "</p>" +
      note("correct-day", tr("dayShift"), tr("fourOutOfTwentyIsHigher")) +
      note("correct-night", tr("nightShift"), tr("eightNamesCameOffTheNight")) +
      note(
        "correct-open",
        tr("leaveTheRankingBlank"),
        tr("requestTheDayCrewSExit"),
      ) +
      '<p id="warning" role="alert"></p>',
  );
}
function correct(choice) {
  if (choice !== "open")
    return warn(
      choice === "day"
        ? tr("weKnowFourLeftTheDay")
        : tr("allEightPlacesNeedCoverHow"),
    );
  state.corrected = true;
  save();
  room();
  tone(760, 0.3);
  show(
    tr("dispatchAmended"),
    tr("joCrossesOutALine"),
    letter("Jo", tr("iWasAboutToPutEight")) + nextStep(),
  );
}

function joCall() {
  show(
    tr("incomingCallJo"),
    tr("canIQuoteThe90"),
    letter("Jo", tr("financeWantsAReasonForThe")) +
      Object.entries(replies)
        .map(([k, v]) => note("reply-" + k, v.line, v.detail))
        .join(""),
  );
}
function reply(k) {
  state.reply = k;
  save();
  room();
  show(
    tr("callLoggedJo"),
    tr("theLineGoesQuiet"),
    "<p>" +
      replies[k].response +
      "</p>" +
      letter("Mara", tr("askThePeopleWhoLeftToo")) +
      nextStep(),
  );
}
const badgeIds = [14, 18, 21, 33, 39, 47, 58, 62];

const slips = [
  [47, "Moved"],
  [18, "Void"],
  [14, "Moved"],
  [62, "Moved"],
  [33, "Moved"],
  [21, "Moved"],
  [33, "Copy"],
];
function slipCount() {
  return (
    tr("kept") +
    " · " +
    panel.querySelectorAll('.slips [aria-pressed="false"]').length +
    " / " +
    slips.length
  );
}
function toggleSlip(i, b) {
  const marked = !memo["slip" + i];
  memo["slip" + i] = marked;
  b.setAttribute("aria-pressed", String(marked));
  $("#kept").textContent = slipCount();
  $("#warning").textContent = "";
  tone(marked ? 240 : 440, 0.06);
}
function restoreFinding(k) {
  if (k === "board") Object.assign(memo, { day: 20, night: 10 });
  if (k === "phone") memo.miss = "60";
  if (k === "crt") Object.assign(memo, { split: true, harbor: 10, hill: 10 });
  if (k === "files") {
    slips.forEach(([, status], i) => (memo["slip" + i] = status !== "Moved"));
    badgeIds.forEach((id) => (memo[id] = [18, 39, 58].includes(id)));
  }
}
function call(k, restore = false) {
  if (!state.called.includes(k)) {
    state.called.push(k);
    save();
  }
  const b = el("call-" + k);
  b.classList.add("picked");
  b.setAttribute("aria-expanded", "true");
  $("#voice-" + k).innerHTML =
    "<p><b>" + calls[k][1] + "</b><br>" + calls[k][2] + "</p>";
  if (!restore) {
    tone(480, 0.18);
    tone(615, 0.23, 0.17);
  }
}
function dial(key, label, points = false) {
  return (
    '<div class="dial"><b>' +
    label +
    '</b><button class="square" aria-label="' +
    tr("decrease") +
    " " +
    label +
    '" data-do="minus-' +
    key +
    '">−</button><output aria-label="' +
    label +
    '" id="' +
    key +
    '">' +
    valueLabel(key, points) +
    '</output><button aria-label="' +
    tr("increase") +
    " " +
    label +
    '" class="square" data-do="plus-' +
    key +
    '">+</button></div>'
  );
}
const valueLabel = (k, points) =>
  (points && memo[k] > 0 ? "+" : "") +
  (memo[k] || 0) +
  (points ? " " + tr("pts") : "");
function table(by) {
  return (
    "<table><caption>" +
    tr("unfilledAdvertisedReliefSlots") +
    "</caption><thead><tr><th>" +
    tr("depot") +
    "</th><th>" +
    tr("early") +
    "</th><th>" +
    tr("late") +
    "</th></tr></thead><tbody>" +
    (by
      ? [
          ["Harbor", 1, 10, 6, 30],
          ["Hill", 9, 30, 4, 10],
        ]
      : [[tr("all"), 10, 40, 10, 40]]
    )
      .map(
        ([depot, a, b, c, d]) =>
          "<tr><th>" +
          depot +
          "</th><td>" +
          a +
          "/" +
          b +
          " · " +
          (100 * a) / b +
          "%</td><td>" +
          c +
          "/" +
          d +
          " · " +
          (100 * c) / d +
          "%</td></tr>",
      )
      .join("") +
    "</tbody></table>"
  );
}
function split(by) {
  memo.split = by;
  el("split").setAttribute("aria-pressed", String(by));
  el("pool").setAttribute("aria-pressed", String(!by));
  $("#screen").innerHTML = table(by);
  $("#gaps").hidden = !by;
  $("#warning").textContent = "";
  if (state.hints.crt && el("reveal")) showTip();
  updateScrollCue();
}
function puzzle(k, review = false) {
  if (!review && pending()?.key === k)
    return k === "board" ? correctBoard() : joCall();
  if (!review && solved(k)) return win(k);
  if (review) restoreFinding(k);
  active = k;
  let body = "",
    title = "";
  if (k === "board") {
    title = tr("whichCrewTookTheBiggerHit");
    body =
      '<div class="paper"><div class="label">' +
      tr("trackCrewsLastMonth") +
      "</div><table><tr><th>" +
      tr("crew") +
      "</th><th>" +
      tr("atStart") +
      "</th><th>" +
      tr("missing") +
      "</th></tr><tr><td>" +
      tr("day") +
      "</td><td>20</td><td>4</td></tr><tr><td>" +
      tr("night") +
      "</td><td>80</td><td><em>8</em></td></tr></table></div>" +
      (solved("files") ? redEight() : "") +
      "<p>" +
      tr("joCircledTheEightIfEach") +
      "</p>" +
      dial("day", tr("day")) +
      dial("night", tr("night"));
  }
  if (k === "files") {
    title = tr("someoneFiledThisTwice");
    body =
      "<p>" +
      tr("everyMissingNightWorkerEitherMoved") +
      '</p><div class="paper"><div class="label">' +
      tr("internalTransfersBadgeId") +
      "</div><p>" +
      tr("sortSlips") +
      '</p><div class="slips">' +
      slips
        .map(
          ([id, status], i) =>
            `<button class="${status}" data-do="slip-${i}" aria-pressed="${!!memo["slip" + i]}">${id}<small>${tr(status.toLowerCase())}</small></button>`,
        )
        .join("") +
      '</div><div id="kept" role="status"></div></div><p>' +
      tr("theseEightBadgesLeftNightsMark") +
      '</p><div class="badges">' +
      badgeIds
        .map(
          (id) =>
            '<button aria-pressed="' +
            !!memo[id] +
            '" data-do="badge-' +
            id +
            '">' +
            id +
            "</button>",
        )
        .join("") +
      "</div>";
  }
  if (k === "phone") {
    title = tr("label90AreHappyWithScheduling");
    body =
      "<p>" +
      tr("tenRepliesNinePositiveTheSurvey") +
      '</p><div class="row calls">' +
      Object.entries(calls)
        .map(([key, v]) =>
          btn("call-" + key, icon("phone") + v[0] + " " + v[1].split(" · ")[1]),
        )
        .join("") +
      '</div><div class="voices" aria-live="polite"><div id="voice-crew"></div><div id="voice-tech"></div></div><label for="miss">' +
      tr("howManyOfThe72Had") +
      '</label><input id="miss" type="number" inputmode="numeric" min="0" max="72" placeholder="00" value="' +
      (memo.miss ?? "") +
      '">';
  }
  if (k === "crt") {
    title = tr("noticeMakesNoDifference");
    body =
      "<p>" +
      tr("harborSentThisVerdictWithLast") +
      '</p><div class="switch">' +
      btn("pool", tr("allSlots"), "chip") +
      btn("split", tr("byDepot"), "chip") +
      '</div><div id="screen"></div><div id="gaps" hidden><p>' +
      tr("howManyPercentagePointsHigherOr") +
      "</p>" +
      dial("harbor", "Harbor", true) +
      dial("hill", "Hill", true) +
      "</div>";
  }
  show(
    clues[k].name +
      "  /  " +
      (solved(k) ? tr("reviewClue") : tr("investigation")),
    title,
    body +
      '<p id="warning" role="alert"></p><div class="actions">' +
      (review
        ? primary("findings", tr("backFindings"))
        : primary(
            "check",
            k === "crt" ? tr("fileFinding") : tr("checkEvidence"),
          ) + btn("reveal", icon("hint") + " " + tr("hint"), "link")) +
      '</div><p id="tip" aria-live="polite"></p>',
    k,
  );
  if (k === "files") $("#kept").textContent = slipCount();
  if (k === "phone") {
    for (const key of Object.keys(calls)) {
      const button = el("call-" + key);
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-controls", "voice-" + key);
    }
    state.called.forEach((key) => call(key, true));
  }
  if (k === "crt") split(!!memo.split);
  if (review) {
    panel
      .querySelectorAll(
        "input,button:not([data-do=close],[data-do=findings],[data-do=split],[data-do=pool])",
      )
      .forEach((b) => (b.disabled = true));
  } else showTip();
  updateScrollCue();
}
function check() {
  if (active === "board" && memo.day === 20 && memo.night !== 10)
    return warn(tr("nightHint"));
  if (active === "board" && memo.day !== 20)
    return warn(tr("imagineFiveIdenticalDayCrewsStanding"));
  if (active === "files") {
    if (slips.some(([, status], i) => status === "Moved" && memo["slip" + i]))
      return warn(tr("keepOriginal"));
    if (!memo.slip1) return warn(tr("voidSlip"));
    if (!memo.slip6) return warn(tr("dropCopy"));
    if ([14, 21, 33, 47, 62].some((id) => memo[id]))
      return warn(tr("payrollStillHasSomeoneYouMarked"));
    if (!memo[39] || !memo[58]) return warn(tr("missingSlips"));
    if (!memo[18]) return warn(tr("isEverySlipProofOfA"));
  }
  if (active === "phone") {
    if (state.called.length < 2)
      return warn(tr("twoPeopleHaveDifferentPiecesOf"));
    if (Number($("#miss").value) !== 60) return warn(tr("whoWasShutOutEvenIf"));
  }
  if (active === "crt") {
    if (!memo.split) return warn(tr("harborSSupervisorCallsBackWait"));
    if (memo.harbor !== 10 || memo.hill !== 10)
      return warn(tr("whoseRateIsHigherInEach"));
  }
  win(active);
}

// This experiment changes a single hypothetical slot, never the case records.
function counterfactual() {
  show(
    tr("dispatchTerminal"),
    tr("whatIf"),
    `<p>${tr("sandbox")}</p><div class="monitor"><div class="label">${tr("lateGap")}</div>${[
      "Harbor",
      "Hill",
    ]
      .map(
        (name, i) =>
          `<section class="experiment"><b>${name} · ${tr(i ? "late" : "early")}</b>
 <div id="slots-${i}" role="status"></div>
 <button class="chip" aria-pressed="false" data-do="flip-${i}"></button></section>`,
      )
      .join("")}<small>${tr("amberMarksAnUnfilledSlotGap")}</small></div>` +
      btn("simback", tr(state.ending ? "teamDebrief" : "returnToTerminal")),
  );
  [0, 1].forEach((i) => flip(i, false));
}
function flip(i, changed) {
  const open = i ? (changed ? 3 : 4) : changed ? 2 : 1;
  const late = i ? open * 10 : 20,
    early = i ? 30 : open * 10;
  const b = el("flip-" + i);
  b.setAttribute("aria-pressed", String(changed));
  b.textContent = tr(changed ? "undo" : i ? "fillOne" : "emptyOne");
  b.setAttribute("aria-label", b.textContent + " · " + (i ? "Hill" : "Harbor"));
  $("#slots-" + i).innerHTML =
    `<div class="tenSlots" aria-hidden="true">${Array.from({ length: 10 }, (_, k) => `<i class="${k < open ? "empty" : ""} ${changed && k === (i ? 3 : 1) ? "changed" : ""}"></i>`).join("")}</div><div class="slotMath"><span>${open}/10</span><b>${late}% − ${early}% = ${late > early ? "+" : ""}${late - early} ${tr("pts")}</b></div>`;
}
function simulate() {
  show(
    tr("terminalSimulation"),
    tr("runTheMonthAgain"),
    `<p>${tr("supposeEveryReliefSlotHasThe")}</p><p>${tr("predict")}</p>
 <div class="actions">${["0–5", "6–15", "16–100"].map((v, i) => btn("predict-" + i, v)).join("")}</div>` +
      btn(
        "simback",
        tr(state.ending ? "teamDebrief" : "returnToTerminal"),
        "link",
      ),
    "sim",
  );
}
function runSimulation(guess) {
  memo.months = 0;
  memo.matches = 0;
  show(
    tr("terminalSimulation"),
    tr("runTheMonthAgain"),
    "<p>" +
      tr("supposeEveryReliefSlotHasThe") +
      "</p>" +
      '<p class="label">' +
      tr("yourGuess") +
      " · " +
      guess +
      "</p>" +
      '<div id="draw" aria-live="polite"></div><div class="actions">' +
      primary("again", tr("anotherMonth")) +
      btn("batch", tr("run100More")) +
      "</div>" +
      '<p class="question">' +
      tr("howOftenIsTheLateRate") +
      "</p>" +
      btn(
        "simback",
        tr(state.ending ? "teamDebrief" : "returnToTerminal"),
        "link",
      ),
    "sim",
  );
  draw(100);
}
function draw(count) {
  function sample(n, p) {
    let x = 0;
    for (let i = 0; i < n; i++) if (Math.random() < p) x++;
    return x;
  }
  let groups, match;
  for (let i = 0; i < count; i++) {
    groups = [
      ["Harbor", sample(10, 7 / 40), 10, sample(30, 7 / 40), 30],
      ["Hill", sample(30, 13 / 40), 30, sample(10, 13 / 40), 10],
    ];
    match = groups.every(([, a, n, b, m]) => 10 * (b * n - a * m) >= n * m);
    memo.months++;
    if (match) memo.matches++;
  }
  $("#draw").innerHTML =
    '<div class="monitor"><div class="label">' +
    tr("simulatedMonth") +
    " " +
    memo.months +
    "</div>" +
    groups
      .map(([name, a, n, b, m]) => {
        const diff = 100 * (b / m - a / n);
        const bar = (label, x, size) =>
          '<div class="sample"><span>' +
          label +
          '</span><span class="ticks" style="--n:' +
          size +
          '">' +
          Array.from(
            { length: size },
            (_, i) => '<i class="' + (i < x ? "empty" : "") + '"></i>',
          ).join("") +
          "</span><b>" +
          x +
          "/" +
          size +
          "</b></div>";
        return (
          '<div class="gap"><b>' +
          name +
          "</b><span>" +
          (diff > 0 ? "+" : "") +
          diff.toLocaleString(lang, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
            useGrouping: false,
          }) +
          " " +
          tr("pts") +
          "</span></div>" +
          bar(tr("early"), a, n) +
          bar(tr("late"), b, m)
        );
      })
      .join("") +
    "<small>" +
    tr("amberMarksAnUnfilledSlotGap") +
    "</small></div><p><b>" +
    memo.matches +
    " / " +
    memo.months +
    "</b> · " +
    tr("matches") +
    "</p>";
}
function amendTask(next) {
  return tr(next.key === "board" ? "amendBoard" : "amendPhone");
}
function door() {
  active = "door";
  pin = "";
  if (state.unlocked) return decide();
  const count = state.found.length,
    ready = count === 4 && !pending(),
    next = pending();
  if (count < 2)
    return show(
      tr("platformGate"),
      tr("waitingForDispatch"),
      "<p>" +
        tr("theGateOpensWhenTheHandover") +
        "</p>" +
        primary("close", tr("searchTheOffice")),
    );
  show(
    tr("platformGateHandover"),
    tr("keyInYourReport"),
    '<div class="paper draft"><b>' +
      tr("label2340Draft8800") +
      "</b><div>" +
      tr("label8NightGaps8Quit00") +
      "</div><small>" +
      tr("fileThisAndYouLlMake") +
      "</small></div>" +
      "<p>" +
      (ready
        ? tr("useYourRecordsOrFileThe")
        : next
          ? amendTask(next)
          : tr("amendMore")) +
      "</p>" +
      '<div class="fields" aria-live="polite" aria-atomic="true">' +
      [tr("nightGaps"), tr("quit"), tr("excluded")]
        .map(
          (label, i) =>
            "<div>" +
            label +
            '<strong id="pin' +
            i +
            '">' +
            (i === 2 ? "_ _" : "_") +
            "</strong></div>",
        )
        .join("") +
      "</div>" +
      '<div class="pad">' +
      [1, 2, 3, 4, 5, 6, 7, 8, 9, "Clear", 0, "Del"]
        .map((x) =>
          btn(
            "key-" + x,
            x === "Clear" ? tr("clear") : x === "Del" ? tr("del") : x,
            "square",
          ),
        )
        .join("") +
      '</div><p id="warning" role="alert"></p>' +
      '<div class="actions">' +
      primary("file", tr("fileReport")) +
      btn("recall", icon("note") + " " + tr("notes"), "link") +
      "</div>" +
      '<div id="recall" hidden>' +
      report() +
      Object.entries(clues)
        .map(
          ([k, c]) =>
            "<div>" +
            icon(k) +
            (solved(k) ? c.short : tr("stillToCheck") + " " + c.name) +
            "</div>",
        )
        .join("") +
      (ready
        ? btn("solution", tr("showGateCode"), "link")
        : next
          ? btn(next.key, next.task)
          : btn("close", tr("backToTheOffice"))) +
      "</div>",
    "lock",
  );
  el("recall").setAttribute("aria-expanded", "false");
  el("recall").setAttribute("aria-controls", "recall");
}
function key(v) {
  if (!$("#pin0")) return;
  if (v === "Del") pin = pin.slice(0, -1);
  else if (v === "Clear") pin = "";
  else if (pin.length < 4) pin += v;
  else if ($("#warning").textContent) pin = v;
  else return;
  $("#warning").textContent = "";
  const digits = pin.padEnd(4, "_");
  $("#pin0").textContent = digits[0];
  $("#pin1").textContent = digits[1];
  $("#pin2").textContent = digits[2] + " " + digits[3];
  tone(300 + Number(v || 0) * 42 || 240, 0.16);
}
function file() {
  if (pin.length !== 4) return warn(tr("theHandoverNeedsAllFourDigits"));
  if (pin === "8800" || pin === "8860") {
    const known = solved("files");
    show(
      tr("gateReleasedDraft"),
      tr("joHasTheBonusFormOpen"),
      letter(
        "Jo",
        tr(known ? "knownDraft" : "eightResignationsThenGiveMeThe"),
      ) +
        "<p>" +
        tr("theTrainIsAtThePlatform") +
        '</p><div class="actions">' +
        (known
          ? primary(
              state.found.length === 4 && !pending() ? "door" : "close",
              tr("keepCorrect"),
            ) + btn("shortcut", tr("signAnyway"), "link")
          : primary("shortcut", tr("signAndBoard")) +
            btn("close", tr("keepInvestigating"), "link")) +
        "</div>",
    );
    return;
  }
  if (pending()) return warn(amendTask(pending()));
  if (state.found.length < 4) return warn(tr("aCorrectionNeedsAllFourChecks"));
  if (pin !== "8360")
    return warn(
      pin[0] !== "8"
        ? tr("aTransferStillLeavesAGap")
        : pin[1] !== "3"
          ? tr("howManyActuallyLeftNorthline")
          : tr("countThoseUnableToUseThe"),
    );
  state.unlocked = true;
  save();
  tone(650, 0.35, 0.2);
  room();
  decide();
}

function decide() {
  active = "decision";
  show(
    tr("handoverAccepted2359"),
    tr("oneFundEightOpenPosts"),
    letter("Jo", tr("iCanPayForABlanket")) +
      '<div class="plans">' +
      Object.entries(decisions)
        .filter(([k]) => k !== "shortcut")
        .map(([k, d]) => note("plan-" + k, d.title, d.plan))
        .join("") +
      "</div>" +
      btn("notes", icon("note") + " " + tr("reviewTheEvidence"), "link"),
    "decision",
  );
}
function makeCase(k) {
  if (state.plan !== k) state.pins = [];
  state.plan = k;
  save();
  show(
    tr("callToJoEvidence"),
    decisions[k].title,
    "<p>" +
      tr("pinTwoNotebookEntriesToYour") +
      "</p>" +
      Object.entries(clues)
        .map(
          ([key, c]) =>
            '<button class="note pin" data-do="pin-' +
            key +
            '" aria-pressed="' +
            state.pins.includes(key) +
            '">' +
            icon(key) +
            "<span><b>" +
            c.name +
            "</b>" +
            c.short +
            '</span><span class="marked">' +
            icon("tick") +
            "</span></button>",
        )
        .join("") +
      '<p id="warning" role="alert"></p><div class="actions">' +
      primary("defend", tr("callJo")) +
      btn("decide", tr("changePlan"), "link") +
      "</div>",
  );
}
function togglePin(k) {
  const selected = state.pins.includes(k);
  if (!selected && state.pins.length === 2)
    return warn(tr("unpinOneEntryBeforeYouSwap"));
  state.pins = selected
    ? state.pins.filter((x) => x !== k)
    : [...state.pins, k];
  save();
  el("pin-" + k).setAttribute("aria-pressed", String(!selected));
  $("#warning").textContent = "";
}

// Each row follows board+files, board+phone, board+crt, files+phone, files+crt, phone+crt.
// Sorting by the clue order makes the result independent of pin order.
const challenges = {
  bonus: {
    board_files: "reason",
    board_phone: "sample",
    board_crt: "budget",
    files_phone: "reason",
    files_crt: "reason",
    phone_crt: "budget",
  },
  relief: {
    board_files: "count",
    board_phone: "slots",
    board_crt: "noise",
    files_phone: "sample",
    files_crt: "cause",
    phone_crt: "sample",
  },
  test: {
    board_files: "trial",
    board_phone: "trial",
    board_crt: "cause",
    files_phone: "trial",
    files_crt: "noise",
    phone_crt: "cause",
  },
  volunteer: {
    board_files: "rest",
    board_phone: "sample",
    board_crt: "rest",
    files_phone: "sample",
    files_crt: "count",
    phone_crt: "rest",
  },
};
function objection(plan, pins) {
  return challenges[plan][
    Object.keys(clues)
      .filter((k) => pins.includes(k))
      .join("_")
  ];
}
function answerText(answer, privacy = state.reply === "private") {
  return answer + (privacy ? " " + tr("promise") : "");
}
function callback() {
  if (state.reply === "private") return letter("Mara", tr("privacyEcho"));
  return (
    '<p class="question">' +
    tr(state.reply === "pay" ? "payEcho" : "surveyEcho") +
    "</p>"
  );
}
function defend() {
  if (state.pins.length !== 2) return warn(tr("pickTwoEntriesFirst"));
  const [who, line, answer] = objections[objection(state.plan, state.pins)];
  show(
    tr("conferenceLine2359"),
    tr("oneObjection"),
    '<p class="label">' +
      decisions[state.plan].title +
      "</p>" +
      callback() +
      letter(who, line) +
      note("send", tr("replyAndCommit"), answerText(answer)) +
      note(
        "insist",
        tr("standByTheOriginalBrief"),
        tr("sendThePlanAndTheTwo"),
      ) +
      '<div class="actions">' +
      btn("edit", tr("swapEvidence"), "link") +
      btn("decide", tr("changePlan"), "link") +
      "</div>",
  );
}
function commit(plan, answered) {
  state.ending = plan;
  state.challenge = plan === "shortcut" ? "" : objection(plan, state.pins);
  state.privacyFollowUp = plan !== "shortcut" && state.reply === "private";
  state.answered = answered;
  state.epilogue = false;
  state.sent = state.pins.slice();
  save();
  change("end");
  [330, 440, 554, 660].forEach((v, i) => tone(v, 1, i * 0.18));
}
function comparison() {
  const initial = instincts[state.gut] || tr("noPrediction");
  return (
    '<div class="compare"><span>23:40</span><b>' +
    initial +
    "</b><span>" +
    tr("finalCall") +
    "</span><b>" +
    decisions[state.ending].title +
    "</b></div>"
  );
}
// Endings saved in 2.0 used a different routing table. Keep the reply on record.
function previousChallenge() {
  const has = (k) => state.sent.includes(k);
  switch (state.ending) {
    case "bonus":
      return has("files") ? "reason" : "count";
    case "test":
      return has("board") ? "cause" : "slots";
    case "volunteer":
      return has("phone") ? "sample" : has("files") ? "reason" : "slots";
    default:
      return !has("crt")
        ? "cause"
        : has("phone")
          ? "sample"
          : has("board")
            ? "noise"
            : "count";
  }
}
function response() {
  if (state.ending === "shortcut") return tr("joFiledTheDraftBeforeAll");
  const [who, , answer] = objections[state.challenge || previousChallenge()];
  return state.answered
    ? tr("responded")
        .replace("{who}", who)
        .replace("{answer}", answerText(answer, !!state.privacyFollowUp))
    : tr("unanswered").replace("{who}", who);
}
function signedAgainstEvidence() {
  return state.ending === "shortcut" && solved("files");
}
function future() {
  const k = {
    bonus: "futureBonus",
    relief: "futureRelief",
    test: "futureTest",
    volunteer: "futureVolunteer",
    shortcut: "futureBonus",
  }[state.ending];
  show(
    tr("sameChoice"),
    decisions[state.ending].title,
    `<div class="paper alternative"><div class="label">${tr("label30DaysLater")}</div><p>${tr(k)}</p></div><p class="question">${tr("futureQuestion")}</p>` +
      btn("debrief", tr("teamDebrief")),
  );
}
function ending() {
  const d = decisions[state.ending],
    later = state.epilogue;
  const missed = state.ending === "test";
  const trialCallback = missed && state.answered && state.challenge === "trial";
  const story = signedAgainstEvidence() ? tr("auditStory") : d.story;
  const trust = state.privacyFollowUp
    ? tr(state.answered ? "trustOpen" : "trustClosed")
    : "";
  $("#stage").className =
    "end " + (later ? "dawn" : missed ? "missed" : "aboard");
  const tag = later
    ? tr("label30DaysLater0530")
    : missed
      ? tr("label0001Platform4")
      : tr("label0000OnBoard");
  $("#end").innerHTML =
    '<div class="ending"><div class="eyebrow">' +
    tag +
    '</div><h1 tabindex="-1">' +
    (later
      ? signedAgainstEvidence()
        ? tr("auditTitle")
        : d.later
      : d.headline) +
    "</h1>" +
    (later ? comparison() : '<p class="label">' + d.title + "</p>") +
    "<p>" +
    (later
      ? story + (trust ? " " + trust : "")
      : trialCallback
        ? tr("trialCallback")
        : d.moment) +
    "</p>" +
    (later && state.ending !== "shortcut" && !state.answered
      ? '<p class="unanswered">' + response() + "</p>"
      : "") +
    (later
      ? '<div class="actions">' +
        primary("debrief", tr("teamDebrief")) +
        btn("future", tr("otherFuture"), "link") +
        (state.unlocked
          ? btn("decide", tr("tryAnotherEnding"), "link") +
            btn("resume", tr("backToTheOffice"), "link")
          : btn("resume", tr("reopenTheCase"), "link")) +
        '</div><div class="actions">' +
        btn("reset", tr("rewindTo2340"), "link") +
        btn("share", icon("share") + " " + tr("shareGame"), "link") +
        "</div>"
      : '<div class="actions">' +
        primary("later", tr("label30DaysLater")) +
        btn("home", tr("titleScreen"), "link") +
        "</div>") +
    "</div>";
  if (!later) {
    const preload = new Image();
    preload.src = "assets/dawn.webp";
  }
  $("#end h1").focus({ preventScroll: true });
}

function shiftRecord() {
  const skills = {
    board: "didBoard",
    files: "didFiles",
    phone: "didPhone",
    crt: "didCrt",
  };
  const done = state.found.map((k) => skills[k]);
  if (state.corrected) done.push("didCorrect");
  if (state.answered) done.push("didDefend");
  return `<section class="skillList"><h3>${tr("yourShift")}</h3><ul>${done.map((key) => "<li>" + tr(key) + "</li>").join("")}</ul></section>`;
}
function debrief() {
  const d = decisions[state.ending];
  const record =
    state.ending === "shortcut"
      ? ""
      : "<p><b>" +
        tr("evidenceSent") +
        "</b> · " +
        state.sent.map((k) => clues[k].name).join(" " + tr("and") + " ") +
        ". " +
        response() +
        "</p>";
  show(
    tr("northlineTeamDebrief"),
    tr("whatChangedYourMind"),
    comparison() +
      "<p>" +
      (signedAgainstEvidence() ? tr("auditLesson") : d.lesson) +
      "</p>" +
      record +
      shiftRecord() +
      (state.reply ? "<p>" + replies[state.reply].response + "</p>" : "") +
      Object.entries(clues)
        .filter(([k]) => solved(k))
        .map(
          ([k, c]) =>
            "<section><h3>" +
            c.title +
            "</h3><p>" +
            c.summary +
            '</p><p class="question">' +
            c.ask +
            "</p>" +
            (k === "crt"
              ? btn("counterfactual", tr("whatIf"), "link") +
                btn("simulate", tr("runTheMonthAgain"), "link")
              : "") +
            "</section>",
        )
        .join("") +
      "<h3>" +
      tr("backAtWork") +
      "</h3><p>" +
      tr("whichNumberWouldYourTeamCheck") +
      '</p><div class="actions">' +
      primary("share", tr("inviteYourTeam")) +
      btn("print", tr("printDebrief")) +
      "</div>",
    "debrief",
  );
}

function facilitatorGuide() {
  show(
    "Night Shift 2.1",
    tr("facilitatorGuide"),
    [
      ["beforePlay", "setup"],
      ["dispatchOffice", "inOffice"],
      ["platformGate", "atGate"],
      ["label30DaysLater", "afterPlay"],
    ]
      .map(([heading, body]) => `<h3>${tr(heading)}</h3><p>${tr(body)}</p>`)
      .join("") + btn("share", tr("inviteYourTeam")),
  );
}

function share() {
  show(
    tr("shareNightShift"),
    tr("inviteYourTeam"),
    `<p>${tr("shareText")}</p><input id="url" aria-label="${tr("gameLink")}" readonly value="${url}"><div class="actions">${primary("copy", tr("copyLink"))}${navigator.share ? btn("native", icon("share") + tr("share")) : ""}</div>${guide}<div class="letter" id="invite">${invite.split("\n")[0]}</div><div class="actions">${btn("invite", tr("copyInvitation"))}${btn("guide", tr("facilitatorGuide"), "link")}</div><p id="feedback" aria-live="polite"></p>`,
  );
}
async function copy(t) {
  const b = $("#feedback");
  try {
    await navigator.clipboard.writeText(t);
    b.textContent =
      t === url ? tr("gameLinkCopied") : tr("invitationAndLinkCopied");
  } catch {
    b.innerHTML =
      '<textarea aria-label="' + tr("copyManually") + '" readonly></textarea>';
    const a = b.firstChild;
    a.value = t;
    a.select();
    if (document.execCommand("copy")) b.textContent = tr("copied");
  }
}

function how() {
  show(
    tr("fieldManual"),
    tr("howToPlay"),
    `<p>${tr("howFirst")}</p>
 <p>${tr("howNext")}</p>
 <p>${tr("howLast")}</p>${guide}` +
      primary(
        state.started ? "close" : "start",
        state.started ? tr("gotIt") : tr("startGame"),
      ),
  );
}
function about() {
  show(
    tr("behindTheGame"),
    tr("makingNightShift20"),
    `<p>${tr("aboutFirst")}</p>
 <h3>${tr("production")}</h3><p>${tr("made")} ${tr("translations")}</p>
 <h3>${tr("review")}</h3><p>${tr("reviewBody")}</p><p>${tr("neon")}</p>
 <h3>${tr("under")}</h3><p>${tr("privacy")}</p>
 <p>${tr("sources")} <a href="https://www.mannheim-business-school.com/en/mba-master-and-courses/open-certificate-courses/people-analytics/people-analytics-escape-room/" target="_blank" rel="noopener">Mannheim Business School</a> ${tr("and")} <a href="https://frisseblikken.com/case/analysis-paralysis/" target="_blank" rel="noopener">Frisse Blikken</a>. ${tr("original")}</p>
 <p><a href="${repo}" target="_blank" rel="noopener">${tr("sourceLink")}</a> · ${tr("fonts")}</p>` +
      btn("close", tr("close")),
  );
}
function menu() {
  show(
    "Northline",
    tr("gameMenu"),
    `<div class="stack">${btn("close", tr("resume"))}${btn("how", tr("howToPlay"))}${btn("share", tr("shareWithYourTeam"))}${btn("about", tr("behindTheGame"))}${scene !== "home" ? btn("home", tr("titleScreen")) : ""}${state.started ? btn("reset", tr("restartGame")) : ""}</div>`,
  );
}
const actions = {
  start: () => change(state.ending ? "end" : "office"),
  file,
  counterfactual,
  simulate,
  again: () => draw(1),
  batch: () => draw(100),
  simback: () => (state.ending ? debrief() : win("crt")),
  solution: () => warn(tr("eightGapsThreeResignationsSixtyExcluded")),
  defend,
  edit: () => makeCase(state.plan),
  send: () => commit(state.plan, true),
  insist: () => commit(state.plan, false),
  shortcut: () => commit("shortcut", false),
  later: () => {
    state.epilogue = true;
    save();
    change("end");
  },
  resume: () => {
    state.ending = "";
    state.epilogue = false;
    save();
    change("office");
  },
  home: () => change("home"),
  close,
  menu,
  how,
  about,
  notes,
  share,
  hint,
  door,
  check,
  findings: () => win(active),
  reveal,
  decide,
  debrief,
  future,
  guide: facilitatorGuide,
  print: () => window.print(),
  copy: () => copy(url),
  invite: () => copy(invite),
  native: () =>
    navigator
      .share({ title: "Night Shift", text: invite.split("\n")[0], url })
      .catch((e) => {
        if (e.name !== "AbortError") copy(url);
      }),
  reset: () =>
    show(
      tr("restart"),
      tr("clearYourProgress"),
      "<p>" +
        tr("thisErasesTheCluesAndEnding") +
        '</p><div class="actions">' +
        primary("restart", tr("startOver")) +
        btn("close", tr("cancel")) +
        "</div>",
    ),
  restart: () => {
    state = fresh();
    memo = {};
    save();
    change("home");
    actions.start();
  },
  sound: toggleSound,
  full: async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      toast(tr("fullScreenIsUnavailableHere"));
    }
  },
  split: () => split(true),
  pool: () => split(false),
  recall: () => {
    $("#recall").hidden = !$("#recall").hidden;
    el("recall").setAttribute("aria-expanded", String(!$("#recall").hidden));
    if (!$("#recall").hidden) $("#recall").scrollIntoView({ block: "nearest" });
  },
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-do]");
  if (!b) return;
  const a = b.dataset.do,
    [verb, keyName] = a.split("-");
  if (a !== "sound" && verb !== "key") tone(290);
  if (actions[a]) return actions[a]();
  if (clues[a]) return puzzle(a);
  if (verb === "review") return puzzle(keyName, true);
  if (verb === "call") return call(keyName);
  if (verb === "key") return key(keyName);
  if (verb === "gut") return startCase(keyName);
  if (verb === "correct") return correct(keyName);
  if (verb === "reply") return reply(keyName);
  if (verb === "plan") return makeCase(keyName);
  if (verb === "pin") return togglePin(keyName);
  if (verb === "help") {
    puzzle(keyName);
    if (!state.hints[keyName]) reveal();
    else $("#tip").scrollIntoView({ block: "nearest" });
    return;
  }
  if (verb === "flip")
    return flip(Number(keyName), b.getAttribute("aria-pressed") === "false");
  if (verb === "predict") return runSimulation(b.textContent);
  if (verb === "slip") return toggleSlip(keyName, b);
  if (verb === "badge") {
    memo[keyName] = !memo[keyName];
    b.setAttribute("aria-pressed", String(memo[keyName]));
    return;
  }
  if (verb === "minus" || verb === "plus") {
    const pts = ["hill", "harbor"].includes(keyName);
    memo[keyName] = Math.min(
      100,
      Math.max(
        pts ? -100 : 0,
        (memo[keyName] || 0) + (verb === "plus" ? 5 : -5),
      ),
    );
    $("#" + keyName).textContent = valueLabel(keyName, pts);
  }
});
panel.addEventListener("input", (e) => {
  if (e.target.id === "miss") memo.miss = e.target.value;
});
panel.addEventListener("keydown", (e) => {
  if ($("#pin0") && e.key === "Enter" && !e.target.closest("button")) {
    e.preventDefault();
    return file();
  }
  if (
    $("#pin0") &&
    (/^[0-9]$/.test(e.key) || e.key === "Backspace" || e.key === "Delete")
  ) {
    e.preventDefault();
    key(e.key === "Backspace" ? "Del" : e.key === "Delete" ? "Clear" : e.key);
  }
  if (e.target.id === "miss" && e.key === "Enter") check();
});
panel.addEventListener("close", () => {
  if (panel.open) return;
  if (scene === "office" && !state.started) {
    state.gut = "";
    state.started = true;
    save();
  }
  if (scene === "office") {
    const target = el(memo.returnFocus) || el("board");
    if (target?.closest("#office")) target.focus({ preventScroll: true });
    else if (document.activeElement === document.body)
      el("board")?.focus({ preventScroll: true });
  }
});
document.addEventListener("fullscreenchange", updateFull);
function updateFull() {
  const t = document.fullscreenElement
    ? tr("exitFullScreen")
    : tr("fullScreen");
  el("full").title = t;
  el("full").setAttribute("aria-label", t);
}
for (const k of ["menu", "full", "sound"])
  el(k).innerHTML = icon(k === "sound" ? "mute" : k);
if (!document.fullscreenEnabled) el("full").hidden = true;
function updateLabels() {
  for (const [k, t] of Object.entries({
    how: tr("howToPlay"),
    about: tr("behindTheGame"),
    share: tr("shareGame"),
  }))
    el(k).innerHTML = icon(k) + t;
  $("#duration").innerHTML =
    icon("time") + (lang === "de" ? "10–15 Min." : "10–15 min");
  document.title = "Night Shift 2.1 · " + tr("tagline");
  $(".brand").title = tr("homeTitle");
  $("nav").setAttribute("aria-label", tr("controls"));
  $("#language").setAttribute("aria-label", tr("langGuide"));
  $(".langpick").title = tr("langGuide");
  $("#langCode").textContent = lang.toUpperCase();
  el("menu").title = tr("menu");
  el("menu").setAttribute("aria-label", tr("menu"));
  $("#office").setAttribute("aria-label", tr("dispatchOffice"));
  $(".intro .eyebrow").textContent = tr("tagline");
  $(".intro p").replaceChildren(
    tr("intro1") + " ",
    document.createElement("br"),
    tr("intro2"),
  );
  updateFull();
  updateSound();
}

function setLanguage(code) {
  code = (code || "").toLowerCase().split(/[-_]/)[0];
  lang = Object.hasOwn(messages, code) ? code : "en";
  document.documentElement.lang = lang;
  $("#language").value = lang;
  url = baseUrl + (lang === "en" ? "" : "?lang=" + lang);
  loadText();
  updateLabels();
  change(scene);
  if (scene === "end") $("#language").focus({ preventScroll: true });
}

$("#language").addEventListener("change", (event) => {
  setLanguage(event.target.value);
  const address = new URL(location.href);
  if (lang === "en") address.searchParams.delete("lang");
  else address.searchParams.set("lang", lang);
  history.replaceState(history.state, "", address);
});
setLanguage(new URLSearchParams(location.search).get("lang"));
rain();
