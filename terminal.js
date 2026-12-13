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
const outOf100 = (value) => tr("outOf100").replace("{n}", value);
function simulate() {
  show(
    tr("terminalSimulation"),
    tr("shuffleVacancies"),
    `<p>${tr("simQuestion")}</p><div class="monitor"><div class="label">${tr("actualGap")}</div>${depotRows.map(([name]) => `<div class="pairHead"><strong>${name}</strong><b>+10 ${tr("pts")}</b></div>`).join("")}</div>
 <h3 id="guessPrompt">${tr("guessPrompt")}</h3>
 <p id="guessQuestion">${tr("predict")}</p>
 <p id="guessAction" class="question">${tr("chooseRange")}</p>
 <div class="estimates" role="group" aria-labelledby="guessPrompt" aria-describedby="guessQuestion guessAction">
 ${["0–25", "26–50", "51–75", "76–100"].map((v, i) => btn("predict-" + i, outOf100(v))).join("")}</div>
 <details><summary>${tr("modelDetails")}</summary><p>${tr("shuffleModel")}</p></details>` +
      simBack(),
    "sim",
  );
}
function runSimulation(guess) {
  memo.shuffles = 0;
  memo.matches = 0;
  show(
    tr("terminalSimulation"),
    tr("shuffleVacancies"),
    `<div class="monitor comparison">
 <div class="pairHead"><strong>${tr("yourGuess")}</strong><b id="guessValue">${guess}</b></div>
 <div class="pairHead"><strong>${tr("firstShuffles")}</strong><b id="firstResult"></b></div>
 </div><div id="tally" role="status"></div>
 <p class="question">${tr("shuffleInterpretation")}</p>
 <div class="actions">${primary("again", tr("shuffleAgain"))}${btn("batch", tr("run100More"))}</div>
 <div id="draw"></div>` + simBack(),
    "sim",
  );
  draw(100);
}
// Draw the early slots without replacement. The remaining vacancies go to late slots.
// This is equivalent to uniformly shuffling vacancies within each depot.
function shuffleDepot([name, a, n, b, m], random = Math.random) {
  let open = a + b;
  for (let i = 0; i < n; i++) if (random() * (n + m - i) < open) open--;
  return [name, a + b - open, n, open, m];
}

// Use integer cross-products until display so equality at ±10 points is counted.
function meanGap(rows) {
  let numerator = 0,
    denominator = 1;
  for (const [, early, n, late, m] of rows) {
    numerator = numerator * n * m + (late * n - early * m) * denominator;
    denominator *= n * m;
  }
  denominator *= rows.length;
  return {
    points: (100 * numerator) / denominator,
    match: 10 * Math.abs(numerator) >= denominator,
  };
}
function draw(count) {
  let groups, gap;
  for (let i = 0; i < count; i++) {
    groups = depotRows.map((row) => shuffleDepot(row));
    gap = meanGap(groups);
    memo.shuffles++;
    if (gap.match) memo.matches++;
  }
  const rate = (100 * memo.matches) / memo.shuffles;
  // Keep the original prediction paired with its first 100 shuffles.
  if (memo.shuffles === 100)
    $("#firstResult").textContent = outOf100(memo.matches);
  const total =
    memo.shuffles > 100
      ? `${tr("totalShuffles")} ${memo.matches} / ${memo.shuffles} · `
      : "";
  $("#tally").innerHTML =
    `<strong>${total}${decimal(rate)}%</strong>${tr("matches")}<div class="track"><i style="width:${rate}%"></i></div>`;
  $("#draw").innerHTML =
    `<div class="monitor"><div class="label">${tr("lastDraw")} · #${memo.shuffles}</div>
   <p>${tr("meanGap")} <b>${gap.points > 0 ? "+" : ""}${decimal(gap.points)} ${tr("pts")}</b> · ${tr(gap.match ? "gapCounted" : "gapBelow")}</p>
   ${slotKey()}${groups.map((row) => slotRows(row)).join("")}<small>${tr("lateGap")}</small></div>`;
  updateScrollCue();
}
