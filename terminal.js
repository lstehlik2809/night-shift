"use strict";

// [depot, early open, early advertised, late open, late advertised]
const depotRows = [
  ["Harbor", 1, 10, 6, 30],
  ["Hill", 9, 30, 4, 10],
];
const decimal = (x) => x.toLocaleString(lang, { maximumFractionDigits: 1 });
const simBack = () =>
  btn("simback", tr(state.ending ? "teamDebrief" : "returnToTerminal"));
function slotKey() {
  return `<div class="slotKey"><span>${tr("keyVacant")}</span><span>${tr("keyFilled")}</span></div>`;
}
function slotColumn(label, open, total, original) {
  const old = original !== undefined && open !== original;
  const ticks = Array.from(
    { length: total },
    (_, j) =>
      `<i class="${j < open ? "empty" : ""} ${old && j === Math.min(open, original) ? "changed" : ""}"></i>`,
  ).join("");
  return `<div class="slotColumn"><span>${tr(label)}</span><strong>${old ? `<s>${original}/${total}</s> → ` : ""}${open}/${total}</strong><span>${decimal((100 * open) / total)}%</span>
 <div class="ticks" aria-hidden="true">${ticks}</div></div>`;
}
function slotRows([name, a, n, b, m], edit = "") {
  const early = a + Number(edit === "early"),
    late = b - Number(edit === "late");
  const diff = (100 * (late * n - early * m)) / (m * n);
  return `<div class="pairHead"><strong>${name}</strong>${edit ? `<span class="was">+10 ${tr("pts")} → ${diff > 0 ? "+" : ""}${decimal(diff)} ${tr("pts")}</span>` : ""}<b>${decimal((100 * late) / m)}% − ${decimal((100 * early) / n)}% = <em>${diff > 0 ? "+" : ""}${decimal(diff)} ${tr("pts")}</em></b></div>
 <div class="slotGrid">${slotColumn("early", early, n, a)}${slotColumn("late", late, m, b)}</div>`;
}
function counterfactual() {
  show(
    tr("dispatchTerminal"),
    tr("whatIf"),
    `<p>${tr("trySlot")}</p><div class="monitor"><div class="label">${tr("lateGap")}</div>${slotKey()}${depotRows
      .map(
        ([name], i) => `
 <section class="experiment">
 <div id="slots-${i}" aria-live="polite">${slotRows(depotRows[i])}</div>
 <div class="slotGrid">${["early", "late"].map((label, j) => `<button class="chip" data-do="flip-${2 * i + j}" aria-pressed="false" aria-label="${name} · ${tr(label)} · ${tr(j ? "fillOne" : "emptyOne")}">${tr(j ? "fillOne" : "emptyOne")}</button>`).join("")}</div>
 <div id="effect-${i}" role="status"></div></section>`,
      )
      .join("")}</div>` + simBack(),
    "sim",
  );
}
function flip(index, changed) {
  const i = Math.floor(index / 2),
    col = index % 2;
  const row = depotRows[i],
    label = col ? "late" : "early";
  // Only one deviation from the original per depot, even when switching columns.
  for (let j = 0; j < 2; j++) {
    const button = el("flip-" + (2 * i + j)),
      picked = changed && col === j;
    button.setAttribute("aria-pressed", String(picked));
    button.textContent = tr(picked ? "undo" : j ? "fillOne" : "emptyOne");
    button.setAttribute(
      "aria-label",
      row[0] + " · " + tr(j ? "late" : "early") + " · " + button.textContent,
    );
  }
  $("#slots-" + i).innerHTML = slotRows(row, changed ? label : "");
  $("#effect-" + i).innerHTML = changed
    ? `<p>${tr(row[col ? 4 : 2] === 10 ? "smallShift" : "bigShift")}</p>`
    : "";
  if (changed) $("#effect-" + i).scrollIntoView({ block: "nearest" });
  updateScrollCue();
}
function simulate() {
  show(
    tr("terminalSimulation"),
    tr("runTheMonthAgain"),
    `<p>${tr("simQuestion")}</p><div class="monitor"><div class="label">${tr("actualGap")}</div>${depotRows.map(([name]) => `<div class="pairHead"><strong>${name}</strong><b>+10 ${tr("pts")}</b></div>`).join("")}</div>
 <p>${tr("predict")}</p><div class="actions">${["0–5", "6–15", "16–100"].map((v, i) => btn("predict-" + i, v)).join("")}</div>
 <details><summary>${tr("modelDetails")}</summary><p>${tr("supposeEveryReliefSlotHasThe")}</p></details>` +
      simBack(),
    "sim",
  );
}
function runSimulation(guess) {
  memo.months = 0;
  memo.matches = 0;
  show(
    tr("terminalSimulation"),
    tr("runTheMonthAgain"),
    `<div class="label">${tr("yourGuess")} · ${guess}</div><div id="tally" role="status"></div>
 <p class="question">${tr("howOftenIsTheLateRate")}</p>
 <div class="actions">${primary("again", tr("anotherMonth"))}${btn("batch", tr("run100More"))}</div>
 <div id="draw"></div>` + simBack(),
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
    groups = depotRows.map(([name, a, n, b, m]) => {
      const p = (a + b) / (n + m);
      return [name, sample(n, p), n, sample(m, p), m];
    });
    // Compare exact proportions before rounding the on-screen rates.
    match = groups.every(([, a, n, b, m]) => 10 * (b * n - a * m) >= n * m);
    memo.months++;
    if (match) memo.matches++;
  }
  const rate = (100 * memo.matches) / memo.months;
  $("#tally").innerHTML =
    `<strong>${memo.matches} / ${memo.months} · ${decimal(rate)}%</strong>${tr("matches")}<div class="track"><i style="width:${rate}%"></i></div>`;
  $("#draw").innerHTML =
    `<div class="monitor"><div class="label">${tr("lastDraw")} · #${memo.months}</div><p>${tr(match ? "bothHit" : "notBoth")}</p>${slotKey()}${groups.map((row) => slotRows(row)).join("")}<small>${tr("lateGap")}</small></div>`;
  updateScrollCue();
}
