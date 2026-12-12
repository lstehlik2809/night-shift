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
const url = "https://lstehlik2809.github.io/night-shift/";
const repo = "https://github.com/lstehlik2809/night-shift";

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
  if (!window.AudioContext) return toast("Sound unavailable in this browser.");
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
  const b = el("sound");
  b.innerHTML = icon(sound ? "sound" : "mute");
  b.title = sound ? "Mute sound" : "Turn sound on";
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
const instincts = {
  yes: "Fund the bonus",
  no: "Decline the bonus",
  wait: "I need evidence",
};
const clues = {
  board: {
    name: "Roster board",
    x: 14,
    y: 32,
    w: 22,
    h: 37,
    title: "The bigger crew",
    summary:
      "This month 4 of 20 day workers (20%) and 8 of 80 night workers (10%) left their rosters. One month can’t tell us whether this is typical.",
    ask: "What would we see across a year of night rosters?",
    short: "Eight night posts are open. Four people left the day roster.",
    hints: [
      "Would the same number of missing names mean the same thing on a crew of twenty and a crew of eighty?",
      "Divide missing names by that crew’s starting size, then multiply by 100.",
      "Set Day to 20 and Night to 10.",
    ],
  },
  files: {
    name: "Personnel files",
    x: 14,
    y: 73,
    w: 16,
    h: 35,
    title: "Five people are still here",
    summary:
      "Of eight missing names, five transferred and three resigned. We don’t know why they left. The day crew’s resignation count is missing.",
    ask: "Who counts as a loss to a supervisor but stays on the company payroll?",
    short: "Five transferred. Three resigned. No one recorded why.",
    hints: [
      "Use the stamp on each slip. Some paperwork in this drawer never took effect.",
      "A duplicate counts once. The cancelled transfer for 18 never happened.",
      "Mark badges 18, 39 and 58.",
    ],
  },
  phone: {
    name: "Desk phone",
    x: 69,
    y: 60,
    w: 13,
    h: 15,
    title: "Only the late crew had a say",
    summary:
      "Nine of ten replies were positive. Sixty of 72 remaining workers couldn’t use the kiosk. Two could but didn’t. The survey also missed everyone who left.",
    ask: "Who can’t answer our questions at work? How could we safely reach them?",
    short: "The kiosk excluded 60 people. Mara’s shift changed twice.",
    hints: [
      "Call both extensions. Listen for times rather than opinions.",
      "Only people clocking out between 06:00 and 18:00 could answer. How many finished earlier?",
      "Enter 60. The other 12 could answer, even though only 10 did.",
    ],
  },
  crt: {
    name: "Dispatch terminal",
    x: 50,
    y: 55,
    w: 13,
    h: 20,
    title: "Two identical totals",
    summary:
      "Both notice groups had 25% unfilled. Within each depot the early rate was 10 points lower. One slot in a group of ten can erase that gap. Staffing certainty could also explain it.",
    ask: "What would make it easier both to publish early and to fill shifts?",
    short: "The gap inside each depot was 10 points. We don’t know the cause.",
    hints: [
      "What’s behind the two totals? Try another view on the terminal.",
      "Subtract early from late. If early is 10% and late is 20%, the gap is +10 percentage points.",
      "Choose By depot and set both gaps to +10.",
    ],
  },
};
function pending() {
  if (solved("board") && solved("files") && !state.corrected)
    return { task: "Correct the board", key: "board" };
  if (solved("phone") && !state.reply)
    return { task: "Answer Jo", key: "phone" };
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
    '</div><button class="square" aria-label="Close" data-do="close">' +
    icon("close") +
    '</button></div><h2 id="heading" tabindex="-1">' +
    title +
    "</h2>" +
    body;
  if (!panel.open) panel.showModal();
  $("#heading").focus({ preventScroll: true });
  panel.scrollTop = 0;
}
function change(to) {
  close();
  scene = to;
  syncRain();
  $("#stage").className = to;
  for (const id of ["home", "office", "end"]) $("#" + id).hidden = to !== id;
  el("start").innerHTML =
    icon("play") +
    (state.ending ? "View ending" : state.started ? "Continue" : "Start game");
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
    door: { name: "Exit keypad", x: 84, y: 50, w: 9, h: 22 },
  };
  $("#office").innerHTML =
    '<h1 class="location"><span class="clock">' +
    icon("time") +
    " 23:" +
    [40, 44, 48, 53, 58][count] +
    '</span>Dispatch office</h1><div class="viewport"><div class="world waiting"><picture><source media="(orientation: portrait)" srcset="assets/portrait.webp"><img src="assets/office.webp" alt="A rainy station office. There are schedules and a filing cabinet on the left, a computer and phone on the desk and a locked door on the right."></picture>' +
    Object.entries(items)
      .map(
        ([k, v]) =>
          '<button data-do="' +
          k +
          '" class="spot ' +
          (k === urgent ? "urgent" : solved(k) ? "solved" : "") +
          '" aria-label="' +
          v.name +
          (k === urgent ? ", action needed" : solved(k) ? ", solved" : "") +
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
      ? '<div class="officeStamp" aria-hidden="true">3 quit · 5 moved</div>'
      : '<div class="officeStamp initial" aria-hidden="true"><em>8</em></div>') +
    '</div></div><div class="bar"><div class="mission"><small>' +
    count +
    " / 4 clues</small><strong>" +
    (state.unlocked
      ? "Send your recommendation"
      : pending()
        ? pending().task
        : count === 4
          ? "File your handover"
          : "Search the office") +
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
    btn("notes", icon("note") + "Notebook") +
    btn("hint", icon("hint") + "Hint") +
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
  '<div class="letter"><b>' + from + "</b><p>“" + t + "”</p></div>";
const redEight = () =>
  '<div class="correction"><span><s>8 resignations</s></span><b>3 resigned + 5 transferred</b><span>8 night posts still open</span></div>';
function brief() {
  show(
    "Northline  /  Sunday 23:40",
    "The last train leaves at midnight.",
    letter(
      "Jo · Station director",
      "I circled the eight on the board. Eight names off nights in one month. Twice as many as the day crew. I need eight people for Monday night. Should I spend our staffing fund on a bonus to keep people from quitting?",
    ) +
      '<p>You’re the People Analytics partner on duty. The platform gate has locked for the night. File your shift handover at the door to get out.</p><h3>What’s your first instinct?</h3><p>This stays in your notebook. Jo can wait for your final call.</p><div class="options">' +
      Object.entries(instincts)
        .map(([k, v]) => btn("gut-" + k, v))
        .join("") +
      "</div>",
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
    "Case notebook",
    "Monday night",
    "<p>Jo needs eight people for Monday. She has one staffing fund. Your first instinct was <b>" +
      (instincts[state.gut] || "unrecorded") +
      "</b>.</p>" +
      (solved("files") ? redEight() : "") +
      Object.entries(clues)
        .map(([k, c]) =>
          btn(
            k,
            icon(k) +
              "<span><b>" +
              c.name +
              "</b>" +
              (solved(k) ? c.summary : "Inspect this object") +
              "</span>" +
              (solved(k) ? icon("tick") : ""),
            "note",
          ),
        )
        .join("") +
      (state.reply
        ? '<p class="question">' + replies[state.reply].response + "</p>"
        : "") +
      btn("door", icon("door") + " Platform gate"),
  );
}
function hint() {
  const keys = Object.keys(clues).filter((k) => !solved(k));
  const next = pending();
  if (!keys.length && !next) return door();
  show(
    "Field manual",
    "Where are you stuck?",
    (next ? btn(next.key, next.task, "primary") : "") +
      keys
        .map((k) =>
          note("help-" + k, clues[k].name, "See a hint for this object"),
        )
        .join("") +
      btn("door", "Platform gate", "link"),
  );
}
function hintList(k) {
  const list = clues[k].hints.slice();
  if (k === "crt" && memo.split)
    list[0] =
      "The overall numbers match. Within each row, which group left more slots empty per hundred?";
  if (k === "phone" && state.called.length === 2)
    list[0] = "Which clock-out time falls outside the kiosk’s opening hours?";
  return list;
}
function showTip() {
  const n = state.hints[active] || 0;
  if (!n) return;
  $("#tip").textContent = hintList(active)[n - 1];
  el("reveal").hidden = n === 3;
  el("reveal").textContent = n === 1 ? "Another hint" : "Show solution";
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
      ? primary("door", "Go to the gate")
      : primary("close", "Back to the office");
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
        " Jo is on the other line</div>"
      : (k === "files" || k === "board") && solved("files")
        ? redEight()
        : "";
  show(
    c.name + "  /  Notebook",
    c.title,
    extra +
      "<p>" +
      c.summary +
      "</p>" +
      (k === "files" && !solved("board")
        ? '<p class="question">The transfer slips belong with Jo’s roster. Check the figure she circled.</p>'
        : "") +
      (k === "crt"
        ? btn("simulate", icon("crt") + " Run the month again")
        : "") +
      '<div class="actions">' +
      nextStep() +
      btn("review-" + k, "Review evidence", "link") +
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
    "Night roster  /  Correction",
    "What goes in Jo’s report?",
    redEight() +
      "<p>Three of 80 night workers resigned. The day roster lost four of 20 people. Finance wants the shift with the higher <b>resignation rate</b>.</p>" +
      note(
        "correct-day",
        "Day shift",
        "Four out of twenty is higher than three out of eighty.",
      ) +
      note(
        "correct-night",
        "Night shift",
        "Eight names came off the night roster.",
      ) +
      note(
        "correct-open",
        "Leave the ranking blank",
        "Request the day crew’s exit records.",
      ) +
      '<p id="warning" role="alert"></p>',
  );
}
function correct(choice) {
  if (choice !== "open")
    return warn(
      choice === "day"
        ? "We know four left the day roster. How many stayed on the payroll?"
        : "All eight places need cover. How many people actually left Northline?",
    );
  state.corrected = true;
  save();
  room();
  tone(760, 0.3);
  show(
    "Dispatch  /  Amended",
    "Jo crosses out a line.",
    letter(
      "Jo",
      "I was about to put ‘eight resignations’ in the morning brief. I’ll ask Day for their transfer slips. I still need eight people on Monday.",
    ) + nextStep(),
  );
}
const replies = {
  survey: {
    line: "Send the response count",
    detail:
      "Nine happy workers out of ten replies. Sixty couldn’t use the kiosk.",
    response:
      "Jo withdraws the 90% headline. Mara asks for a confidential way to answer on paid time.",
  },
  private: {
    line: "Request an individual follow-up",
    detail: "Ask IT to identify the unhappy respondent for a private call.",
    response:
      "Sol refuses. “We promised confidentiality. Give me ten minutes with Mara and we can get both shifts a way to reply.”",
  },
  pay: {
    line: "Put pay first",
    detail: "Scheduling looks popular. Tell Finance to price the bonus.",
    response:
      "Finance asks why pay came up. Nobody asked about it, and all eight people who left the roster missed this survey.",
  },
};
function joCall() {
  show(
    "Incoming call  /  Jo",
    "Can I quote the 90%?",
    letter(
      "Jo",
      "Finance wants a reason for the bonus. If nine out of ten like the timetable, that leaves pay, right?",
    ) +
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
    "Call logged  /  Jo",
    "The line goes quiet.",
    "<p>" +
      replies[k].response +
      "</p>" +
      letter(
        "Mara",
        "Ask the people who left, too. I can tell you what happened to my shifts. I can’t speak for them.",
      ) +
      nextStep(),
  );
}
const badgeIds = [14, 18, 21, 33, 39, 47, 58, 62];
const calls = {
  crew: [
    "41",
    "Mara · Crew rep",
    "“Sixty of us clock out at 05:30. Twelve finish at seven. I’m on the 05:38 bus, thermos in hand. Last week they changed my shift twice after I’d booked childcare.”",
  ],
  tech: [
    "76",
    "Sol · IT desk",
    "“Found the log. Kiosk open 06:00 to 18:00 all week. One reply per person, only at clock-out. Same hours every day. Counts, yes. Names, no.”",
  ],
};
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
function dial(key, label, unit) {
  return (
    '<div class="dial"><b>' +
    label +
    '</b><button class="square" aria-label="Decrease ' +
    label +
    '" data-do="minus-' +
    key +
    '">−</button><output aria-label="' +
    label +
    '" id="' +
    key +
    '">' +
    valueLabel(key, unit) +
    '</output><button aria-label="Increase ' +
    label +
    '" class="square" data-do="plus-' +
    key +
    '">+</button></div>'
  );
}
const valueLabel = (k, unit) =>
  (unit === " pts" && memo[k] > 0 ? "+" : "") + (memo[k] || 0) + unit;
function table(by) {
  return (
    "<table><caption>Unfilled / advertised relief slots</caption><thead><tr><th>Depot</th><th>Early</th><th>Late</th></tr></thead><tbody>" +
    (by
      ? [
          ["Harbor", 1, 10, 6, 30],
          ["Hill", 9, 30, 4, 10],
        ]
      : [["All", 10, 40, 10, 40]]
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
  if (state.hints.crt) showTip();
}
function puzzle(k, review = false) {
  if (!review && pending()?.key === k)
    return k === "board" ? correctBoard() : joCall();
  if (!review && solved(k)) return win(k);
  active = k;
  let body = "",
    title = "";
  if (k === "board") {
    title = "Which crew took the bigger hit?";
    body =
      '<div class="paper"><div class="label">Track crews • Last month</div><table><tr><th>Crew</th><th>At start</th><th>Missing</th></tr><tr><td>Day</td><td>20</td><td>4</td></tr><tr><td>Night</td><td>80</td><td><em>8</em></td></tr></table></div>' +
      (solved("files") ? redEight() : "") +
      "<p>Jo circled the eight. If each crew had started with 100 people, how many names would have disappeared from each roster at last month’s rates?</p>" +
      dial("day", "Day", "") +
      dial("night", "Night", "");
  }
  if (k === "files") {
    title = "Someone filed this twice.";
    body =
      '<p>Every missing night worker either moved within Northline or resigned. Payroll confirms all completed moves are here.</p><div class="paper"><div class="label">Internal transfers • Badge ID</div><div class="slips">' +
      [
        [47, "Moved"],
        [18, "Void"],
        [14, "Moved"],
        [62, "Moved"],
        [33, "Moved"],
        [21, "Moved"],
        [33, "Copy"],
      ]
        .map(
          ([id, t]) =>
            '<span class="' + t + '">' + id + "<small>" + t + "</small></span>",
        )
        .join("") +
      '</div></div><p>These eight badges left nights. Mark the ones that <b>left Northline</b>.</p><div class="badges">' +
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
    title = "“90% are happy with scheduling.”";
    body =
      '<p>Ten replies, nine positive. The survey was for the 72 workers still on nights. Two extensions are pencilled on the handset.</p><div class="row calls">' +
      Object.entries(calls)
        .map(([key, v]) =>
          btn("call-" + key, icon("phone") + v[0] + " " + v[1].split(" · ")[1]),
        )
        .join("") +
      '</div><div class="voices" aria-live="polite"><div id="voice-crew"></div><div id="voice-tech"></div></div><label for="miss">How many of the 72 had no chance to reply?</label><input id="miss" type="number" inputmode="numeric" min="0" max="72" placeholder="00" value="' +
      (memo.miss ?? "") +
      '">';
  }
  if (k === "crt") {
    title = "“Notice makes no difference.”";
    body =
      '<p>Harbor sent this verdict with last month’s 80 relief slots. Early means posted at least a week ahead. Late means less. Can you sign off?</p><div class="switch">' +
      btn("pool", "All slots", "chip") +
      btn("split", "By depot", "chip") +
      '</div><div id="screen"></div><div id="gaps" hidden><p>How many percentage points higher (+) or lower (−) was the unfilled rate with late notice than with early notice?</p>' +
      dial("harbor", "Harbor", " pts") +
      dial("hill", "Hill", " pts") +
      "</div>";
  }
  show(
    clues[k].name + "  /  " + (solved(k) ? "Review" : "Investigation"),
    title,
    body +
      '<p id="warning" role="alert"></p><div class="actions">' +
      primary("check", k === "crt" ? "File finding" : "Check evidence") +
      btn("reveal", icon("hint") + " Hint", "link") +
      '</div><p id="tip" aria-live="polite"></p>',
    k,
  );
  if (k === "phone") state.called.forEach((key) => call(key, true));
  if (k === "crt") split(!!memo.split);
  showTip();
}
function check() {
  if (active === "board" && (memo.day !== 20 || memo.night !== 10))
    return warn(
      "Imagine five identical day crews standing side by side. How many names would be missing?",
    );
  if (active === "files") {
    if ([14, 21, 33, 47, 62].some((id) => memo[id]))
      return warn(
        "Payroll still has someone you marked. Which transfers took effect?",
      );
    if (![18, 39, 58].every((id) => memo[id]))
      return warn("Is every slip proof of a move? Check the stamps.");
  }
  if (active === "phone") {
    if (state.called.length < 2)
      return warn(
        "Two people have different pieces of this story. Call both first.",
      );
    if (Number($("#miss").value) !== 60)
      return warn("Who was shut out even if they wanted to reply?");
  }
  if (active === "crt") {
    if (!memo.split)
      return warn(
        "Harbor’s supervisor calls back. “Wait. Is that our figure or the network’s?”",
      );
    if (memo.harbor !== 10 || memo.hill !== 10)
      return warn(
        "Whose rate is higher in each row? A positive gap means more empty slots with late notice.",
      );
  }
  win(active);
}

// A deliberately simple no-effect world, separate from the case records.
function simulate() {
  memo.months = 0;
  memo.matches = 0;
  show(
    "Terminal  /  Simulation",
    "Run the month again",
    "<p>Suppose every relief slot has the same 25% chance of going unfilled. Notice makes <b>no difference</b> here. Keep the two depots’ original group sizes.</p>" +
      '<div id="draw" aria-live="polite"></div><div class="actions">' +
      primary("again", "Another month") +
      btn("batch", "Run 100 more") +
      "</div>" +
      '<p class="question">How often is the late rate at least 10 points higher in both depots? This is one imaginary world. It can’t tell you the effect at Northline.</p>' +
      btn("simback", "Return to terminal", "link"),
    "sim",
  );
  draw(1);
}
function draw(count) {
  function sample(n) {
    let x = 0;
    for (let i = 0; i < n; i++) if (Math.random() < 0.25) x++;
    return x;
  }
  let groups, match;
  for (let i = 0; i < count; i++) {
    groups = [
      ["Harbor", sample(10), 10, sample(30), 30],
      ["Hill", sample(30), 30, sample(10), 10],
    ];
    match = groups.every(([, a, n, b, m]) => 10 * (b * n - a * m) >= n * m);
    memo.months++;
    if (match) memo.matches++;
  }
  $("#draw").innerHTML =
    '<div class="monitor"><div class="label">Simulated month ' +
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
          diff.toFixed(1) +
          " pts</span></div>" +
          bar("Early", a, n) +
          bar("Late", b, m)
        );
      })
      .join("") +
    "<small>Amber marks an unfilled slot. Gap = late − early.</small></div><p><b>" +
    memo.matches +
    " of " +
    memo.months +
    "</b> simulated months matched or exceeded the observed gap in both depots.</p>";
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
      "Platform gate",
      "Waiting for dispatch",
      "<p>The gate opens when the handover goes through. Check at least two records to bring the line online.</p>" +
        primary("close", "Search the office"),
    );
  show(
    "Platform gate  /  Handover",
    "Key in your report",
    '<div class="paper draft"><b>23:40 draft · 8800</b><div>8 night gaps · 8 quit · 00 excluded</div><small>“File this and you’ll make the train.”</small></div>' +
      (ready
        ? "<p>Use your records or file the draft. The last two digits count the workers the kiosk shut out.</p>"
        : "<p>Jo’s original draft is ready. To amend it, " +
          (next ? next.task.toLowerCase() : "check the remaining records") +
          ".</p>") +
      '<div class="fields" aria-live="polite" aria-atomic="true">' +
      ["Night gaps", "Quit", "Excluded"]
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
        .map((x) => btn("key-" + x, x, "square"))
        .join("") +
      '</div><p id="warning" role="alert"></p>' +
      '<div class="actions">' +
      primary("file", "File report") +
      btn("recall", icon("note") + " Notes", "link") +
      "</div>" +
      '<div id="recall" hidden>' +
      Object.entries(clues)
        .map(
          ([k, c]) =>
            "<div>" +
            icon(k) +
            (solved(k) ? c.short : "Still to check · " + c.name) +
            "</div>",
        )
        .join("") +
      (ready
        ? btn("solution", "Show gate code", "link")
        : next
          ? btn(next.key, next.task)
          : btn("close", "Back to the office")) +
      "</div>",
    "lock",
  );
}
function key(v) {
  if (!$("#pin0")) return;
  if (v === "Del") pin = pin.slice(0, -1);
  else if (v === "Clear") pin = "";
  else pin = (pin.length === 4 ? "" : pin) + v;
  $("#warning").textContent = "";
  const digits = pin.padEnd(4, "_");
  $("#pin0").textContent = digits[0];
  $("#pin1").textContent = digits[1];
  $("#pin2").textContent = digits[2] + " " + digits[3];
  tone(300 + Number(v || 0) * 42 || 240, 0.16);
}
function file() {
  if (pin.length !== 4) return warn("The handover needs all four digits.");
  if (pin === "8800" || pin === "8860") {
    show(
      "Gate released  /  Draft",
      "Jo has the bonus form open.",
      letter(
        "Jo",
        "Eight resignations, then. Give me the word and I’ll use the fund for a night bonus.",
      ) +
        '<p>The train is at the platform. You can still pull the report back.</p><div class="actions">' +
        primary("shortcut", "Sign and board") +
        btn("close", "Keep investigating", "link") +
        "</div>",
    );
    return;
  }
  if (pending()) return warn(pending().task + " before signing a correction.");
  if (state.found.length < 4)
    return warn(
      "A correction needs all four checks. Open your notes to see what’s missing.",
    );
  if (pin !== "8360")
    return warn(
      pin[0] !== "8"
        ? "A transfer still leaves a gap. How many posts need cover?"
        : pin[1] !== "3"
          ? "How many actually left Northline?"
          : "Count those unable to use the kiosk, even if they wanted to reply.",
    );
  state.unlocked = true;
  save();
  tone(650, 0.35, 0.2);
  room();
  decide();
}
const decisions = {
  bonus: {
    title: "Fund a night bonus",
    plan: "Pay everyone who stays on nights for three months. Ask Operations to absorb Monday’s gaps.",
    headline: "The money is committed.",
    moment:
      "Finance approves the payment. Jo turns over the form. “Where’s the part about Monday?”",
    later: "The payment landed.",
    story:
      "Two crew members tell Mara the money helped. Monday still needed emergency cover. Finance asks how many resignations the bonus prevented. There’s no comparison group.",
    lesson:
      "A bonus might help retention. It cannot fill an empty post on its own. Ask leavers about pay and other reasons in confidence.",
  },
  relief: {
    title: "Book the relief crew",
    plan: "Buy eight qualified relief slots for Monday. Test earlier schedules with both depots and invite leavers to talk.",
    headline: "Eight names in ink.",
    moment:
      "Jo books the relief crew. Mara texts from the bus. “I’m in for the trial. Count changes after posting too, will you?”",
    later: "The pencil marks matter.",
    story:
      "Monday ran with a full crew. On paper every trial roster went up early. Mara brings one covered in pencil marks. Three shifts moved after posting. The team adds a measure of how much notice people actually got.",
    lesson:
      "Compare teams assigned to early or usual notice within depots. Track changes and overtime, check for swaps between teams and plan enough observations before promising a result.",
  },
  test: {
    title: "Start a scheduling pilot",
    plan: "Keep the fund in reserve while two depots test a week’s notice. Leave Monday to the usual call list.",
    headline: "Jo calls you back.",
    moment:
      "“The trial can wait until breakfast. I’ve got eight empty lines on Monday’s sheet. Who do I call first?” The doors close while you’re still on the platform.",
    later: "The trial has a blind spot.",
    story:
      "Dispatch filled six gaps and postponed two jobs. Harbor posted early whenever cover was already lined up. The supervisor asks whether certainty made early posting possible in the first place.",
    lesson:
      "Arrange short-term cover first. Assign posting schedules in advance and check how teams follow them. A small trial can expose practical hurdles before it can establish an effect.",
  },
  volunteer: {
    title: "Pay for Monday only",
    plan: "Offer a one-night premium to qualified volunteers within rest limits. Use relief staff for any gaps. Ask why people left before a longer commitment.",
    headline: "The call list opens.",
    moment:
      "Mara gets four volunteers. Dispatch books relief for the rest. Jo puts the recurring bonus on hold. “I want to hear from the people who moved, too.”",
    later: "One shift at a time.",
    story:
      "Monday was covered. A worker who transferred says the new depot is closer to home. One leaver mentions pay. Another declines to talk. Jo asks how to learn more without putting anyone on the spot.",
    lesson:
      "One-off cover buys time. Check who repeatedly takes extra shifts and protect rest. Invite confidential exit feedback and report themes only when people cannot be identified.",
  },
  shortcut: {
    title: "Sign Jo’s draft",
    plan: "Release the bonus on the strength of the draft.",
    headline: "You caught the train.",
    moment:
      "The gate clicks. You slip into a window seat just as the doors close. Jo’s message arrives before the first tunnel. “Signed. Thanks for being quick.”",
    later: "Five familiar faces.",
    story:
      "You spot five of the missing crew at another Northline depot. They transferred. Only three resigned. The bonus used the fund, and Monday’s cover came out of emergency overtime. Nobody knows whether the bonus helped anyone stay.",
    lesson:
      "Go back to the records. The same eight names mean different things to payroll and to the supervisor filling Monday’s shifts.",
  },
};
function decide() {
  active = "decision";
  show(
    "Handover accepted  /  23:59",
    "One fund. Eight open posts.",
    letter(
      "Jo",
      "I can pay for a blanket bonus or buy cover for Monday. Dispatch can mix volunteers and relief. A scheduling trial uses staff time. What do I sign?",
    ) +
      Object.entries(decisions)
        .filter(([k]) => k !== "shortcut")
        .map(([k, d]) => note("plan-" + k, d.title, d.plan))
        .join("") +
      btn("notes", icon("note") + " Review the evidence", "link"),
  );
}
function makeCase(k) {
  state.plan = k;
  save();
  show(
    "Call to Jo  /  Evidence",
    decisions[k].title,
    "<p>Pin two notebook entries to your advice. Jo will take them into her call with Finance.</p>" +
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
      primary("defend", "Call Jo") +
      btn("decide", "Change plan", "link") +
      "</div>",
  );
}
function togglePin(k) {
  const selected = state.pins.includes(k);
  if (!selected && state.pins.length === 2)
    return warn("Unpin one entry before you swap it.");
  state.pins = selected
    ? state.pins.filter((x) => x !== k)
    : [...state.pins, k];
  save();
  el("pin-" + k).setAttribute("aria-pressed", String(!selected));
  $("#warning").textContent = "";
}
const objections = {
  count: [
    "Jo",
    "Eight names cost me eight places. Why are you telling me about transfers?",
    "We still need eight people on Monday. We need to know why people switched jobs before we price a bonus.",
  ],
  reason: [
    "Finance",
    "What makes you think those three left over pay?",
    "We don’t know. Invite the three leavers to a confidential conversation.",
  ],
  sample: [
    "Mara",
    "I’m on the 05:38 bus. Who spoke for the sixty of us who’d gone home?",
    "Give both shifts paid time and a confidential way to answer. Report groups only.",
  ],
  cause: [
    "The Harbor supervisor",
    "We post early when we already have cover. Have you got cause and effect the right way round?",
    "That could explain the gap. Test assigned notice periods and track late changes.",
  ],
  slots: [
    "Jo",
    "I need an actual number for Dispatch. What have you allowed for Monday?",
    "All eight openings. Check the relief list against rest and qualification requirements.",
  ],
  noise: [
    "Finance",
    "Can I put ten points fewer empty shifts in my forecast?",
    "No. One slot in ten can erase that gap. We need a fair comparison over more shifts.",
  ],
};
function objection(plan, pins) {
  if (plan === "bonus") return pins.includes("files") ? "reason" : "count";
  if (plan === "test") return pins.includes("board") ? "cause" : "slots";
  if (plan === "volunteer")
    return pins.includes("phone")
      ? "sample"
      : pins.includes("files")
        ? "reason"
        : "slots";
  return !pins.includes("crt")
    ? "cause"
    : pins.includes("phone")
      ? "sample"
      : pins.includes("board")
        ? "noise"
        : "count";
}
function defend() {
  if (state.pins.length !== 2) return warn("Pick two entries first.");
  const [who, line, answer] = objections[objection(state.plan, state.pins)];
  show(
    "Conference line  /  23:59",
    "One objection",
    '<p class="label">' +
      decisions[state.plan].title +
      "</p>" +
      letter(who, line) +
      note("send", "Reply and commit", answer) +
      note(
        "insist",
        "Stand by the original brief",
        "Send the plan and the two entries as they are.",
      ) +
      '<div class="actions">' +
      btn("edit", "Swap evidence", "link") +
      btn("decide", "Change plan", "link") +
      "</div>",
  );
}
function commit(plan, answered) {
  state.ending = plan;
  state.answered = answered;
  state.epilogue = false;
  state.sent = state.pins.slice();
  save();
  change("end");
  [330, 440, 554, 660].forEach((v, i) => tone(v, 1, i * 0.18));
}
function comparison() {
  const initial = instincts[state.gut] || "No prediction";
  return (
    '<div class="compare"><span>23:40</span><b>' +
    initial +
    "</b><span>Final call</span><b>" +
    decisions[state.ending].title +
    "</b></div>"
  );
}
function response() {
  if (state.ending === "shortcut")
    return "Jo filed the draft before all the questions were settled.";
  const [who, , answer] = objections[objection(state.ending, state.sent)];
  return state.answered
    ? "Your reply to " + who + " was “" + answer + "”"
    : who +
        " flags the unanswered question in the minutes. Finance puts renewal on hold.";
}
function ending() {
  const d = decisions[state.ending],
    later = state.epilogue;
  const missed = state.ending === "test";
  $("#stage").className =
    "end " + (later ? "dawn" : missed ? "missed" : "aboard");
  const tag = later
    ? "30 days later  /  05:30"
    : missed
      ? "00:01  /  Platform 4"
      : "00:00  /  On board";
  $("#end").innerHTML =
    '<div class="ending"><div class="eyebrow">' +
    tag +
    '</div><h1 tabindex="-1">' +
    (later ? d.later : d.headline) +
    "</h1>" +
    (later ? comparison() : '<p class="label">' + d.title + "</p>") +
    "<p>" +
    (later ? d.story : d.moment) +
    "</p>" +
    (later && state.ending !== "shortcut" && !state.answered
      ? '<p class="unanswered">' +
        objections[objection(state.ending, state.sent)][0] +
        " still wants an answer. Finance has put renewal on hold.</p>"
      : "") +
    (later
      ? '<div class="actions">' +
        primary("debrief", "Team debrief") +
        (state.unlocked
          ? btn("decide", "Try another ending", "link")
          : btn("resume", "Reopen the case", "link")) +
        '</div><div class="actions">' +
        btn("reset", "Rewind to 23:40", "link") +
        btn("share", icon("share") + " Share game", "link") +
        "</div>"
      : '<div class="actions">' +
        primary("later", "30 days later") +
        btn("home", "Title screen", "link") +
        "</div>") +
    "</div>";
  if (!later) {
    const preload = new Image();
    preload.src = "assets/dawn.webp";
  }
  $("#end h1").focus({ preventScroll: true });
}
const guide =
  "<h3>Play with your team</h3><p>Allow 15 minutes plus discussion. Share a screen. One person plays Jo, the station director, one speaks for the crew and one operates the controls. Swap after each clue. Ask everyone to vote before you file the handover.</p>";
function debrief() {
  const d = decisions[state.ending];
  const record =
    state.ending === "shortcut"
      ? ""
      : "<p><b>Evidence sent</b> · " +
        state.sent.map((k) => clues[k].name).join(" and ") +
        ". " +
        response() +
        "</p>";
  show(
    "Northline  /  Team debrief",
    "What changed your mind?",
    comparison() +
      "<p>" +
      d.lesson +
      "</p>" +
      record +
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
            "</p></section>",
        )
        .join("") +
      '<h3>Back at work</h3><p>Which number would your team check before spending money? Who will check it? The ending is one fictional possibility. It can’t tell us what would have happened under another plan.</p><div class="actions">' +
      primary("share", "Invite your team") +
      btn("print", "Print debrief") +
      "</div>",
    "debrief",
  );
}
const invite =
  "Eight names have vanished from a railway roster. Would you approve a night bonus? Try Night Shift 2.0, a free People Analytics escape room. Allow 10–15 minutes. No sign-in or stats background needed. Bring your recommendation to our next team discussion.\n" +
  url;
function share() {
  show(
    "Share Night Shift",
    "Invite your team",
    `<p>Send the game or play together on one screen. The link leaves out your progress, decisions and answers.</p><input id="url" aria-label="Game link" readonly value="${url}"><div class="actions">${primary("copy", "Copy link")}${navigator.share ? btn("native", icon("share") + "Share") : ""}</div>${guide}<div class="letter" id="invite">${invite.split("\n")[0]}</div><div class="actions">${btn("invite", "Copy invitation")}${btn("guide", "Facilitator guide", "link")}</div><p id="feedback" aria-live="polite"></p>`,
  );
}
async function copy(t) {
  const b = $("#feedback");
  try {
    await navigator.clipboard.writeText(t);
    b.textContent =
      t === url ? "Game link copied." : "Invitation and link copied.";
  } catch {
    b.innerHTML = '<textarea aria-label="Copy manually" readonly></textarea>';
    const a = b.firstChild;
    a.value = t;
    a.select();
    if (document.execCommand("copy")) b.textContent = "Copied.";
  }
}

function how() {
  show(
    "Field manual",
    "How to play",
    `<p>You’re on duty with Jo, the station director. Record your first instinct. Search the office by touch, mouse or Tab and Enter. A gold diamond marks each object. Your notebook can open it too.</p>
 <p>Watch for a pulsing <b>!</b> when evidence changes. Answer Jo’s call and correct the roster. The door accepts a four-digit handover. Decide whose numbers you trust.</p>
 <p>Only discoveries advance the clock. Use Hint for more help, and Esc or × to close a panel. Progress stays on this device when browser storage is available.</p>${guide}` +
      primary(
        state.started ? "close" : "start",
        state.started ? "Got it" : "Start game",
      ),
  );
}
function about() {
  show(
    "Behind the game",
    "Making Night Shift 2.0",
    `<p>What does a People Analytics team do when a manager has already decided what the numbers mean? Luděk Stehlík proposed a playable way to explore that question with colleagues.</p>
 <h3>Human direction, AI-assisted production</h3><p>Luděk chose ChatGPT Astra 6.3 for the experiment and set the brief and audience. OpenAI’s coding assistant researched public examples, designed this fictional railway case, wrote the dialogue and code, and ran tests. OpenAI image generation produced the station, office, carriage and dawn scenes. The title and controls use vector graphics. The browser synthesizes rain and sound effects.</p>
 <h3>Independent review</h3><p>Claude Opus 5.5 reviewed the original Night Shift. Its feedback shaped version 2.0, including the red eight, Jo’s follow-up call and the chance to see where a hasty decision leads.</p>
 <h3>Under the hood</h3><p>The data, people and outcomes are fictional. The choices and consequences are scripted. The optional simulation draws new numbers in your browser. No live AI, accounts, tracking scripts or player data submissions. Your first instinct, evidence and decisions stay in browser storage. GitHub Pages serves the files and may log requests.</p>
 <p>The general format has precedents, including <a href="https://www.mannheim-business-school.com/en/mba-master-and-courses/open-certificate-courses/people-analytics/people-analytics-escape-room/" target="_blank" rel="noopener">Mannheim Business School</a> and <a href="https://frisseblikken.com/case/analysis-paralysis/" target="_blank" rel="noopener">Frisse Blikken</a>. The railway story, puzzles and artwork were created for Night Shift.</p>
 <p><a href="${repo}" target="_blank" rel="noopener">Source code and design notes</a> · Barlow and IBM Plex Mono under the SIL Open Font License.</p>` +
      btn("close", "Close"),
  );
}
function menu() {
  show(
    "Northline",
    "Game menu",
    `<div class="stack">${btn("close", "Resume")}${btn("how", "How to play")}${btn("share", "Share with your team")}${btn("about", "Behind the game")}${scene !== "home" ? btn("home", "Title screen") : ""}${state.started ? btn("reset", "Restart game") : ""}</div>`,
  );
}
const actions = {
  start: () => change(state.ending ? "end" : "office"),
  file,
  simulate,
  again: () => draw(1),
  batch: () => draw(100),
  simback: () => win("crt"),
  solution: () =>
    warn("Eight gaps, three resignations, sixty excluded. Enter 8360."),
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
  reveal,
  decide,
  debrief,
  guide: () => window.open(repo + "#facilitator-guide", "_blank", "noopener"),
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
      "Restart",
      "Clear your progress?",
      '<p>This erases the clues and ending saved on this browser.</p><div class="actions">' +
        primary("restart", "Start over") +
        btn("close", "Cancel") +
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
      toast("Full screen is unavailable here.");
    }
  },
  split: () => split(true),
  pool: () => split(false),
  recall: () => {
    $("#recall").hidden = !$("#recall").hidden;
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
    $("#" + keyName).textContent = valueLabel(keyName, pts ? " pts" : "");
  }
});
panel.addEventListener("input", (e) => {
  if (e.target.id === "miss") memo.miss = e.target.value;
});
panel.addEventListener("keydown", (e) => {
  if ($("#pin0") && (/^[0-9]$/.test(e.key) || e.key === "Backspace")) {
    e.preventDefault();
    key(e.key === "Backspace" ? "Del" : e.key);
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
document.addEventListener("fullscreenchange", () => {
  const t = document.fullscreenElement ? "Exit full screen" : "Full screen";
  el("full").title = t;
  el("full").setAttribute("aria-label", t);
});
for (const k of ["menu", "full", "sound"])
  el(k).innerHTML = icon(k === "sound" ? "mute" : k);
if (!document.fullscreenEnabled) el("full").hidden = true;
for (const [k, t] of Object.entries({
  how: "How to play",
  about: "Behind the game",
  share: "Share game",
}))
  el(k).innerHTML = icon(k) + t;
$("#duration").innerHTML = icon("time") + "10–15 min";
change("home");
rain();
