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
const storage = "northline.night.v1";
const fresh = () => ({
  started: false,
  found: [],
  unlocked: false,
  ending: "",
  hints: [],
  called: [],
  choice: "",
});
let state = fresh(),
  scene = "home",
  active = "",
  toastId,
  memo = {},
  pin = "",
  audio,
  ambient,
  sound = false;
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
  let last = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    if (t - last < 32) return;
    last = t;
    ctx.clearRect(0, 0, c.width, c.height);
    if (reduced.matches || scene === "office" || document.hidden) return;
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
  requestAnimationFrame(frame);
}
const clues = {
  board: {
    name: "Roster board",
    digit: 2,
    x: 14,
    y: 32,
    w: 22,
    h: 37,
    summary:
      "Day lost twice the share of its crew. Four of 20 day staff left their roster, against eight of 80 at night.",
    lesson: "Use the right comparison",
    ask: "Which team looks unusually bad just because it is large?",
    hints: [
      "Start with the original size of each crew. The roster counts everyone who left that shift.",
      "8 out of 80 is 10%. What is 4 out of 20?",
      "Set Day to 20% and Night to 10%.",
    ],
  },
  files: {
    name: "Personnel files",
    digit: 3,
    x: 14,
    y: 73,
    w: 16,
    h: 35,
    summary:
      "Five of the eight moved within Northline. Three resigned. The night supervisor still needs to fill eight places.",
    lesson: "Agree on what “leaving” means",
    ask: "When someone switches teams, which of our measures should change?",
    hints: [
      "The transfer slips cover every internal move. Match their IDs against the missing badges.",
      "Cross out 14, 21, 33, 47 and 62 on paper. Who is left?",
      "Mark 18, 39 and 58 as resignations.",
    ],
  },
  phone: {
    name: "Desk phone",
    digit: 6,
    x: 69,
    y: 60,
    w: 13,
    h: 15,
    summary:
      "The kiosk excluded 60 of 72 remaining night workers. Two more could reply but did not. Nine happy respondents cannot speak for the crew.",
    lesson: "Find out whose voice is missing",
    ask: "Who cannot easily answer our surveys, and how could we reach them safely?",
    hints: [
      "Call both extensions. Compare the kiosk hours with the two clock-out times.",
      "The kiosk is shut at 05:30. Count the workers who finish then.",
      "Enter 60. The other 12 could answer, even though only 10 did.",
    ],
  },
  crt: {
    name: "Dispatch terminal",
    digit: 1,
    x: 50,
    y: 55,
    w: 13,
    h: 20,
    summary:
      "Overall, 25% of shifts went unfilled with either notice period. Within each depot the early rate was 10 percentage points lower. Other differences could explain it.",
    lesson: "Check the mix before claiming cause",
    ask: "What else might differ between teams that publish schedules early and late?",
    hints: [
      "Split the records by depot. Their staffing conditions differ.",
      "Read across each row. Subtract the early rate from the late rate in percentage points.",
      "Select By depot. Set both gaps to 10 points.",
    ],
  },
};
const order = ["phone", "board", "crt", "files"];
const solved = (k) => state.found.includes(k);
const panel = $("#panel");
function close() {
  panel.close();
  active = "";
}
function show(tag, title, body, kind = "") {
  panel.className = kind;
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
  $("#stage").className = to;
  for (const id of ["home", "office", "end"]) $("#" + id).hidden = to !== id;
  el("start").innerHTML =
    icon("play") +
    (state.ending ? "View ending" : state.started ? "Continue" : "Start game");
  if (to === "office") room();
  if (to === "end") ending();
  window.scrollTo(0, 0);
}
function room() {
  const count = state.found.length;
  const items = {
    ...clues,
    door: { name: "Exit keypad", x: 84, y: 50, w: 9, h: 22 },
  };
  $("#office").innerHTML =
    '<div class="location"><span class="clock">' +
    icon("time") +
    " 23:" +
    [40, 44, 48, 53, 58][count] +
    '</span>Dispatch office</div><div class="viewport"><div class="world waiting"><picture><source media="(orientation: portrait)" srcset="assets/portrait.webp"><img src="assets/office.webp" alt="A rainy station office. There are schedules and a filing cabinet on the left, a computer and phone on the desk and a locked door on the right."></picture>' +
    Object.entries(items)
      .map(
        ([k, v]) =>
          '<button data-do="' +
          k +
          '" class="spot ' +
          (solved(k) ? "solved" : "") +
          '" aria-label="' +
          v.name +
          (solved(k) ? ", solved" : "") +
          '" style="left:' +
          v.x +
          "%;top:" +
          v.y +
          "%;width:" +
          v.w +
          "%;height:" +
          v.h +
          '%"><span>' +
          (solved(k) ? icon("tick") : icon(k)) +
          "</span><b>" +
          v.name +
          "</b></button>",
      )
      .join("") +
    '</div></div><div class="bar"><div class="mission"><small>' +
    count +
    " / 4 clues</small><strong>" +
    (state.unlocked
      ? "Send your recommendation"
      : count === 4
        ? "Decode the door keypad"
        : "Search the office") +
    '</strong></div><div class="slots">' +
    order
      .map(
        (k) =>
          '<span class="' +
          (solved(k) ? "got" : "") +
          '">' +
          icon(k) +
          (solved(k) ? clues[k].digit : "–") +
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
  if (count === 3) {
    const preload = new Image();
    preload.src = "assets/carriage.webp";
  }
}
function brief() {
  show(
    "Northline  /  23:40",
    "The last train leaves at midnight.",
    `<div class="letter"><b>From Jo, station director</b><p>“Eight people off the night roster in one month. That’s twice as many as days. Should I spend our staffing budget on a night bonus to stop people quitting?”</p></div>
 <p>You’re the People Analytics partner on duty. The office door just clicked shut. The night crew hid the four digits of the exit code in a training exercise. Somewhere on the platform, a whistle blows.</p>
 <p>Find the digits, send Jo your advice and catch the train. The clock moves only when you solve a clue.</p>` +
      primary("investigate", "Search the office"),
  );
}
function notes() {
  show(
    "Case notebook",
    "Should Jo fund a night bonus?",
    `<p>Jo needs to fill open shifts and thinks a bonus will prevent resignations. Find out what the records support.</p>` +
      order
        .map((k) =>
          btn(
            k,
            icon(k) +
              "<span><b>" +
              clues[k].name +
              "</b><br>" +
              (solved(k) ? clues[k].summary : "Inspect this object") +
              "</span><strong>" +
              (solved(k) ? clues[k].digit : "?") +
              "</strong>",
            "note",
          ),
        )
        .join("") +
      btn("door", icon("door") + " Exit keypad"),
  );
}
function hint() {
  const k = Object.keys(clues).find((k) => !solved(k));
  if (!k) return door();
  puzzle(k);
  reveal();
}
function reveal() {
  const k = active;
  if (!clues[k]) return;
  const level = Math.min(2, state.hints.filter((x) => x === k).length);
  if (level < 2) state.hints.push(k);
  save();
  $("#tip").innerHTML = clues[k].hints[level];
  if (level === 2) el("reveal").hidden = true;
  else
    el("reveal").textContent = level === 1 ? "Show solution" : "Another hint";
  $("#tip").scrollIntoView({ block: "nearest" });
}
function win(k) {
  if (!solved(k)) {
    state.found.push(k);
    save();
    room();
    [392, 523, 659].forEach((v, i) => tone(v, 0.45, i * 0.11));
  }
  const c = clues[k];
  show(
    c.name + "  /  Evidence logged",
    c.lesson,
    '<div class="code">' +
      icon(k) +
      "<strong>" +
      c.digit +
      "</strong><span>Exit digit<br>Saved in notebook</span></div><p>" +
      c.summary +
      "</p>" +
      primary(
        state.found.length === 4 ? "door" : "close",
        state.found.length === 4 ? "Go to the door" : "Back to the office",
      ) +
      btn("review-" + k, "Review evidence", "link"),
  );
}
function warn(s) {
  tone(110, 0.25);
  $("#warning").textContent = s;
  $("#warning").scrollIntoView({ block: "nearest" });
}
function dial(key, label, unit) {
  return (
    '<div class="dial"><b>' +
    label +
    '</b><button class="square" aria-label="Decrease ' +
    label +
    '" data-do="minus-' +
    key +
    '">−</button><output id="' +
    key +
    '">' +
    (memo[key] || 0) +
    unit +
    '</output><button aria-label="Increase ' +
    label +
    '" class="square" data-do="plus-' +
    key +
    '">+</button></div>'
  );
}
const badgeIds = [14, 18, 21, 33, 39, 47, 58, 62];
const calls = {
  crew: [
    "41",
    "Mara · crew rep",
    "“Sixty of us finish at 05:30. The other twelve clock out at 07:00. We head straight home. My last shift changed twice. A bit more notice would help.”",
  ],
  tech: [
    "76",
    "Sol · IT desk",
    "“That survey ran on the exit kiosk for one week, 06:00 to 18:00. People could only reply at clock-out, once each. I can give you counts, no names.”",
  ],
};
function call(k) {
  if (!state.called.includes(k)) state.called.push(k);
  save();
  const b = el("call-" + k);
  b.classList.add("picked");
  b.setAttribute("aria-pressed", "true");
  $("#voice-" + k).innerHTML =
    "<p><b>" + calls[k][1] + "</b><br>" + calls[k][2] + "</p>";
  tone(480, 0.18);
  tone(615, 0.23, 0.17);
}
function table(by) {
  return (
    "<table><caption>Unfilled shifts / scheduled shifts</caption><thead><tr><th>Depot</th><th>Early</th><th>Late</th></tr></thead><tbody>" +
    (by
      ? [
          ["Harbor", 1, 10, 6, 30],
          ["Hill", 9, 30, 4, 10],
        ]
      : [["All", 10, 40, 10, 40]]
    )
      .map(
        ([name, a, b, c, d]) =>
          "<tr><th>" +
          name +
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
}
function puzzle(k, review = false) {
  if (solved(k) && !review) return win(k);
  active = k;
  let body = "",
    title = "";
  if (k === "board") {
    title = "Which shift lost more of its crew?";
    body =
      `<p>Jo circled the eight in red. Put both crews on the same scale. Dial in the percentage of each starting crew missing from its roster at month end.</p>
  <div class="paper"><div class="label">Northline • Monthly roster</div><table><tr><th>Shift</th><th>At start</th><th>Missing</th></tr><tr><td>Day</td><td>20</td><td>4</td></tr><tr><td>Night</td><td>80</td><td><em>8</em></td></tr></table></div>` +
      dial("day", "Day", "%") +
      dial("night", "Night", "%");
  }
  if (k === "files") {
    title = "Who actually left Northline?";
    body =
      `<p>Every missing night worker either resigned or moved to another Northline job. The transfer drawer has a complete set of slips.</p>
  <div class="paper"><div class="label">Internal moves • This month</div><div class="stamps">47 &nbsp; 14 &nbsp; 62 &nbsp; 33 &nbsp; 21</div></div><p>Flag only the badges of people who <b>resigned</b>.</p>
  <div class="badges">` +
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
      `<p>That’s 9 out of 10 replies from the 72 workers still on nights. Call both extensions to find out who had a chance to answer.</p><div class="row calls">` +
      Object.entries(calls)
        .map(([key, v]) =>
          btn("call-" + key, icon("phone") + v[0] + " " + v[1].split(" · ")[1]),
        )
        .join("") +
      '</div><div class="voices" aria-live="polite"><div id="voice-crew"></div><div id="voice-tech"></div></div><label for="miss">How many of the 72 could never use the kiosk?</label><input id="miss" type="number" inputmode="numeric" min="0" max="72" placeholder="00" value="' +
      (memo.miss ?? "") +
      '">';
  }
  if (k === "crt") {
    title = "Would earlier schedules help?";
    body =
      `<p>Early rosters go up at least a week ahead. Late ones give less notice. The two depots have different staffing problems. Check the gap within each depot.</p>
  <div class="switch">` +
      btn("pool", "All shifts", "chip") +
      btn("split", "By depot", "chip") +
      `</div><div id="screen"></div>
  <div id="gaps" hidden><p>Set the difference in percentage points for each depot. Subtract the early rate from the late rate.</p>` +
      dial("harbor", "Harbor", " pts") +
      dial("hill", "Hill", " pts") +
      "</div>";
  }
  show(
    clues[k].name + "  /  " + (solved(k) ? "Review" : "Investigation"),
    title,
    body +
      '<p id="warning" role="alert"></p><div class="actions">' +
      primary("check", "Check evidence") +
      btn("reveal", icon("hint") + "Hint", "link") +
      '</div><p id="tip" aria-live="polite"></p>',
    k,
  );
  if (k === "phone") state.called.forEach(call);
  if (k === "crt") split(!!memo.split);
}
function check() {
  if (active === "board" && (memo.day !== 20 || memo.night !== 10))
    return warn(
      "Check each crew separately. Divide missing by starting crew, then multiply by 100.",
    );
  if (active === "files") {
    if ([14, 21, 33, 47, 62].some((id) => memo[id]))
      return warn(
        "A badge you marked also appears in the transfer drawer. That person still works here.",
      );
    if (![18, 39, 58].every((id) => memo[id]))
      return warn(
        "There are more badges with no transfer slip. Check all eight.",
      );
  }
  if (active === "phone") {
    if (state.called.length < 2)
      return warn(
        "Call both extensions to check the kiosk hours against clock-out times.",
      );
    if (Number($("#miss").value) !== 60)
      return warn(
        "Count people who could never take part. Some people had the chance and skipped it.",
      );
  }
  if (active === "crt") {
    if (!memo.split)
      return warn(
        "The overall rates hide a difference. Switch to the depot view.",
      );
    if (memo.harbor !== 10 || memo.hill !== 10)
      return warn(
        "Look at the percentages, then subtract. For example, 30% minus 15% is 15 points.",
      );
  }
  win(active);
}
function door() {
  active = "door";
  pin = "";
  if (state.unlocked) return decide();
  const ready = state.found.length === 4;
  show(
    "Platform exit  /  Keypad",
    ready ? "Enter the four digits" : "The door is locked",
    "<p>" +
      (ready
        ? "Match your notebook digits to the symbols on the lock."
        : "Each object holds a digit. Find all four before you try the lock.") +
      '</p><div class="slots keypad">' +
      order
        .map(
          (k, i) =>
            '<span aria-label="' +
            clues[k].name +
            '">' +
            icon(k) +
            '<b id="pin' +
            i +
            '">' +
            (ready ? "_" : solved(k) ? clues[k].digit : "?") +
            "</b></span>",
        )
        .join("") +
      "</div>" +
      (ready
        ? '<div class="pad">' +
          [1, 2, 3, 4, 5, 6, 7, 8, 9, "Clear", 0, "Del"]
            .map((x) => btn("key-" + x, x, "square"))
            .join("") +
          '</div><p id="warning" role="alert"></p>'
        : primary("close", "Keep looking")) +
      btn("recall", icon("note") + "Notebook", "link") +
      '<div id="recall" hidden>' +
      Object.keys(clues)
        .map(
          (k) =>
            "<div>" +
            icon(k) +
            clues[k].name +
            " <b>" +
            (solved(k) ? clues[k].digit : "?") +
            "</b></div>",
        )
        .join("") +
      "</div>",
    "lock",
  );
}
function key(v) {
  if (state.found.length < 4 || !$("#pin0")) return;
  if (v === "Del") pin = pin.slice(0, -1);
  else if (v === "Clear") pin = "";
  else pin = (pin.length === 4 ? "" : pin) + v;
  $("#warning").textContent = "";
  order.forEach((k, i) => ($("#pin" + i).textContent = pin[i] || "_"));
  tone(300 + Number(v || 0) * 42 || 240, 0.16);
  if (pin.length === 4) {
    if (pin !== order.map((k) => clues[k].digit).join(""))
      return warn(
        "Still locked. Check the symbol order against your notebook.",
      );
    state.unlocked = true;
    save();
    tone(650, 0.35, 0.2);
    room();
    decide();
  }
}
const decisions = {
  bonus: [
    "Fund the night bonus",
    "Offer a retention payment to everyone still working nights.",
    "Jo signs the bonus order. Finance asks how many resignations it might prevent. Five of the eight still work here, and nobody checked whether pay drove the other three away.",
    "Check motives before spending",
    "A bonus might help, but this evidence cannot tell us whether it would. Ask about pay and other reasons for leaving, then agree on a fair way to test an offer.",
  ],
  test: [
    "Pilot earlier rosters",
    "Test a week’s notice with crews at both depots. Keep individual responses private.",
    "Jo asks both depots to try it. Mara agrees to help design the trial, on one condition. “Track last-minute changes too. An early roster that keeps changing is no use to us.”",
    "Test the idea with crews",
    "Randomly assign comparable teams within each depot to earlier or usual notice. Track unfilled shifts, last-minute changes and overtime. Offer everyone a confidential way to comment during paid hours.",
  ],
  names: [
    "Send a list of unhappy staff",
    "Ask supervisors to follow up privately with the one dissatisfied respondent.",
    "IT refuses the request. The survey was confidential. Even if you could identify one respondent, that call would tell you little about the 60 people the survey missed.",
    "Protect the people behind the data",
    "Use group results and offer a confidential channel on both shifts. Ask the crew how they would like to take part. Never promise anonymity you cannot deliver.",
  ],
  all: [
    "Change every roster tomorrow",
    "Require a week’s notice across Northline. Forecast ten points fewer unfilled shifts.",
    "The timetable goes out early. Jo promises a ten-point improvement. Then Harbor calls. “We post early when we already know we have enough people. Did you account for that?”",
    "Separate a pattern from a promise",
    "Staffing certainty could affect both notice and coverage. Trial earlier rosters within each depot before budgeting for an effect.",
  ],
};
function decide() {
  active = "decision";
  show(
    "Exit unlocked  /  23:59",
    "One last call from Jo",
    '<div class="letter">“I’ve got one budget and eight holes in the roster. What do you want me to do on Monday?”</div><p>Choose your recommendation. You can try another ending afterwards.</p>' +
      Object.entries(decisions)
        .map(([k, d]) =>
          btn(
            "send-" + k,
            "<span><b>" + d[0] + "</b><br>" + d[1] + "</span>",
            "note",
          ),
        )
        .join("") +
      btn("notes", icon("note") + "Review the evidence", "link"),
  );
}
function ending() {
  const d = decisions[state.ending];
  $("#end").innerHTML =
    '<div class="ending"><div class="eyebrow">00:00  /  On board</div><h2>You caught the train.</h2><p class="label">' +
    d[0] +
    "</p><p>" +
    d[2] +
    '</p><div class="actions">' +
    primary("debrief", "Team debrief") +
    btn("decide", "Try another ending", "link") +
    '</div><div class="actions">' +
    btn("share", icon("share") + "Share game", "link") +
    btn("home", "Title screen", "link") +
    "</div></div>";
}
const guide =
  "<h3>Play with your team</h3><p>Allow about 15 minutes, plus time to discuss. Share one screen. Let one person play Jo, one speak for the crew and one operate the controls. Swap after each clue. Before making the final call, ask everyone to vote and explain why.</p>";
function debrief() {
  const d = decisions[state.ending];
  show(
    "Northline  /  Team debrief",
    "What did People Analytics do?",
    '<p>Jo wanted to stop resignations. The station also needs shifts covered. Those are different decisions, with different measures of success.</p><div class="letter"><b>' +
      d[3] +
      "</b><p>" +
      d[4] +
      "</p></div>" +
      Object.values(clues)
        .map(
          (c) =>
            "<h3>" +
            c.lesson +
            "</h3><p>" +
            c.summary +
            '</p><p class="question">' +
            c.ask +
            "</p>",
        )
        .join("") +
      '<h3>Take it back to work</h3><p>Pick one measure your team uses. Who is missing from it? What decision would change if you measured it differently? Agree on one check and who will do it.</p><div class="actions">' +
      primary("share", "Invite your team") +
      btn("print", "Print debrief") +
      "</div>",
  );
}
const invite =
  "Eight names have vanished from a railway roster. Would you approve a night bonus? Try Night Shift, a free 10-minute People Analytics escape room. No sign-in or stats background needed. Bring your recommendation to our next team discussion.\n" +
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
    `<p>Explore the dispatch office with a mouse, touch or Tab and Enter. Open the four marked objects in any order. Each solved puzzle gives you one digit.</p>
 <p>Use your notebook to match the digits to the symbols on the door. Enter the code, then make a recommendation to the station director.</p>
 <p><b>Take your time.</b> Only discoveries advance the clock. Hints are free. Close any object with Esc or the ×. Your browser saves solved clues on this device when storage is available.</p>${guide}` +
      primary(
        state.started ? "close" : "start",
        state.started ? "Got it" : "Start game",
      ),
  );
}
function about() {
  show(
    "Behind the game",
    "How Night Shift was made",
    `<p>What does a People Analytics team do when a manager has already decided what the numbers mean? Luděk Stehlík proposed a playable way to explore that question with colleagues.</p>
 <h3>Human direction, AI-assisted production</h3><p>Luděk chose ChatGPT Astra 6.3 for the experiment and set the brief and audience. OpenAI’s coding assistant researched public examples, designed this fictional railway case, wrote the dialogue and code, and ran tests. OpenAI image generation produced the station, office and carriage scenes. The title and controls use vector graphics. The browser synthesizes rain and sound effects.</p>
 <h3>Under the hood</h3><p>The data, people and outcomes are fictional. Every branch is scripted. No live AI, accounts, tracking scripts or player data submissions. Solved clues and your ending stay in browser storage. GitHub Pages serves the files and may log requests.</p>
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
  start: () => {
    if (state.ending) return change("end");
    change("office");
    if (!state.started) brief();
  },
  investigate: () => {
    state.started = true;
    save();
    close();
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
    $("#recall").scrollIntoView({ block: "nearest" });
  },
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-do]");
  if (!b) return;
  const a = b.dataset.do,
    [verb, keyName] = a.split("-");
  if (a !== "sound") tone(290);
  if (actions[a]) return actions[a]();
  if (clues[a]) return puzzle(a);
  if (verb === "review") return puzzle(keyName, true);
  if (verb === "call") return call(keyName);
  if (verb === "key") return key(keyName);
  if (verb === "send") {
    state.ending = keyName;
    save();
    change("end");
    [330, 440, 554, 660].forEach((v, i) => tone(v, 1, i * 0.18));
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
      Math.max(0, (memo[keyName] || 0) + (verb === "plus" ? 5 : -5)),
    );
    $("#" + keyName).textContent = memo[keyName] + (pts ? " pts" : "%");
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
  if (scene === "office" && !state.started) {
    state.started = true;
    save();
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
