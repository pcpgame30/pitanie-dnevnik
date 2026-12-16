(function (DP) {
"use strict";
var $ = function (id) { return document.getElementById(id); };
var current = DP.todayYmd();
function humanDate(s) {
  return DP.parseYmd(s).toLocaleDateString("ru-RU", { weekday: "short", day: "numeric", month: "long" });
}
function render() {
  $("selectedDate").value = current;
  $("selectedDate").title = humanDate(current);
  var t = DP.dayTotals(current);
  var g = DP.state.goals;
  $("sumKcal").textContent = DP.fmtNum(t.kcal);
  $("sumGoal").textContent = "из " + DP.fmtNum(g.kcal) + " ккал";
  var grid = $("macroGrid");
  grid.innerHTML = "";
  [["Белки", t.p, g.p], ["Жиры", t.f, g.f], ["Углеводы", t.c, g.c]].forEach(function (m) {
    var div = document.createElement("div");
    div.className = "macro";
    var b = document.createElement("b");
    b.textContent = DP.fmtNum(m[1]) + " г";
    var sp = document.createElement("span");
    sp.textContent = m[0] + " · цель " + DP.fmtNum(m[2]) + " г";
    div.appendChild(b);
    div.appendChild(sp);
    grid.appendChild(div);
  });
  var list = $("entriesList");
  list.innerHTML = "";
  var items = DP.dayEntries(current);
  if (!items.length) {
    var empty = document.createElement("li");
    empty.textContent = "Пока пусто — добавьте первый приём пищи.";
    list.appendChild(empty);
  }
  items.forEach(function (e) {
    var li = document.createElement("li");
    var nm = document.createElement("span");
    nm.className = "nm";
    nm.textContent = e.name;
    var kbju = document.createElement("span");
    kbju.className = "kbju";
    kbju.textContent = DP.fmtNum(e.kcal) + " ккал · Б" + DP.fmtNum(e.p) + " Ж" + DP.fmtNum(e.f) + " У" + DP.fmtNum(e.c);
    var del = document.createElement("button");
    del.className = "del";
    del.type = "button";
    del.textContent = "✕";
    del.setAttribute("aria-label", "Удалить " + e.name);
    del.addEventListener("click", function () { DP.deleteEntry(e.id); render(); });
    li.appendChild(nm); li.appendChild(kbju); li.appendChild(del);
    list.appendChild(li);
  });
}
$("addForm").addEventListener("submit", function (ev) {
  ev.preventDefault();
  DP.addEntry(current, $("fName").value.trim(), +$("fKcal").value || 0,
    +$("fP").value || 0, +$("fF").value || 0, +$("fC").value || 0);
  this.reset();
  $("fName").focus();
  render();
});
$("goalsForm").addEventListener("submit", function (ev) {
  ev.preventDefault();
  DP.setGoals({ kcal: +$("gKcal").value || 0, p: +$("gP").value || 0,
    f: +$("gF").value || 0, c: +$("gC").value || 0 });
  render();
});
$("selectedDate").addEventListener("change", function () {
  if (this.value) { current = this.value; render(); }
});
$("prevDay").addEventListener("click", function () { current = DP.addDays(current, -1); render(); });
$("nextDay").addEventListener("click", function () { current = DP.addDays(current, 1); render(); });
$("todayBtn").addEventListener("click", function () { current = DP.todayYmd(); render(); });
$("themeToggle").addEventListener("click", function () {
  DP.setTheme(DP.effectiveTheme() === "dark" ? "light" : "dark");
  $("themeToggle").textContent = DP.effectiveTheme() === "dark" ? "☀" : "☾";
});
(function init() {
  var th = DP.effectiveTheme();
  DP.setTheme(th);
  $("themeToggle").textContent = th === "dark" ? "☀" : "☾";
  var g = DP.state.goals;
  $("gKcal").value = g.kcal;
  $("gP").value = g.p;
  $("gF").value = g.f;
  $("gC").value = g.c;
  render();
})();
})(window.DP);