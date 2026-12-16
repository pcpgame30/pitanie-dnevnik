(function (DP) {
"use strict";
function applyTheme(t) {
document.documentElement.setAttribute("data-theme", t);
document.getElementById("iconSun").style.display = t === "dark" ? "" : "none";
document.getElementById("iconMoon").style.display = t === "dark" ? "none" : "";
DP.renderCharts();
}
function renderGoals() {
var g = DP.state.goals;
document.getElementById("gKcal").value = g.kcal;
document.getElementById("gP").value = g.p;
document.getElementById("gF").value = g.f;
document.getElementById("gC").value = g.c;
}
function shiftDay(n) {
DP.selectedDate = DP.addDays(DP.selectedDate, n);
DP.renderAll();
}
function renderAll() {
DP.renderSummary();
DP.renderEntries();
DP.renderCharts();
}
DP.applyTheme = applyTheme;
DP.renderAll = renderAll;
document.getElementById("themeToggle").addEventListener("click", function () {
var next = DP.effectiveTheme() === "dark" ? "light" : "dark";
localStorage.setItem(DP.LS_THEME, next);
applyTheme(next);
});
document.getElementById("settingsBtn").addEventListener("click", function () {
var card = document.getElementById("goalsCard");
card.hidden = !card.hidden;
if (!card.hidden) { renderGoals(); document.getElementById("gKcal").focus(); }
});
document.getElementById("goalsCancel").addEventListener("click", function () {
document.getElementById("goalsCard").hidden = true;
});
document.getElementById("goalsForm").addEventListener("submit", function (ev) {
ev.preventDefault();
DP.state.goals = {
kcal: Math.max(0, Number(document.getElementById("gKcal").value) || 0),
p: Math.max(0, Number(document.getElementById("gP").value) || 0),
f: Math.max(0, Number(document.getElementById("gF").value) || 0),
c: Math.max(0, Number(document.getElementById("gC").value) || 0)
};
DP.save();
document.getElementById("goalsCard").hidden = true;
renderAll();
});
document.getElementById("prevDay").addEventListener("click", function () { shiftDay(-1); });
document.getElementById("nextDay").addEventListener("click", function () { shiftDay(1); });
document.getElementById("todayBtn").addEventListener("click", function () {
DP.selectedDate = DP.today;
renderAll();
});
document.getElementById("selectedDate").addEventListener("change", function () {
if (this.value) { DP.selectedDate = this.value; renderAll(); }
});
document.getElementById("addForm").addEventListener("submit", function (ev) {
ev.preventDefault();
var entry = {
id: "e-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
date: document.getElementById("fDate").value,
name: document.getElementById("fName").value.trim(),
kcal: Number(document.getElementById("fKcal").value) || 0,
p: Number(document.getElementById("fP").value) || 0,
f: Number(document.getElementById("fF").value) || 0,
c: Number(document.getElementById("fC").value) || 0
};
if (!entry.name || !entry.date) return;
DP.state.entries.push(entry);
DP.save();
DP.selectedDate = entry.date;
this.reset();
renderAll();
document.getElementById("fName").focus();
});
applyTheme(DP.effectiveTheme());
renderAll();
})(window.DP);