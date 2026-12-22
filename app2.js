(function (DP) {
"use strict";
var $ = function (id) { return document.getElementById(id); };
var current = DP.todayYmd(), editingId = null;
function humanDate(s) { return DP.parseYmd(s).toLocaleDateString("ru-RU", { weekday: "short", day: "numeric", month: "long" }); }
function fill(e) {
  $("fName").value = e ? e.name : "";
  $("fKcal").value = e && e.kcal || "";
  $("fP").value = e && e.p || "";
  $("fF").value = e && e.f || "";
  $("fC").value = e && e.c || "";
}
function stopEdit() {
  editingId = null; fill(null);
  $("saveBtn").textContent = "Добавить";
  $("cancelEdit").hidden = true;
}
function render() {
  $("selectedDate").value = current;
  $("selectedDate").title = humanDate(current);
  var t = DP.dayTotals(current), g = DP.state.goals;
  $("sumKcal").textContent = DP.fmtNum(t.kcal);
  $("sumGoal").textContent = "из " + DP.fmtNum(g.kcal) + " ккал";
  var grid = $("macroGrid");
  grid.innerHTML = "";
  [["Белки", t.p, g.p], ["Жиры", t.f, g.f], ["Углеводы", t.c, g.c]].forEach(function (m) {
    var d = document.createElement("div");
    d.className = "macro";
    var b = document.createElement("b");
    b.textContent = DP.fmtNum(m[1]) + " г";
    var s = document.createElement("span");
    s.textContent = m[0] + " · цель " + DP.fmtNum(m[2]) + " г";
    d.appendChild(b); d.appendChild(s); grid.appendChild(d);
  });
  var list = $("entriesList");
  list.innerHTML = "";
  var items = DP.dayEntries(current);
  if (!items.length) {
    var em = document.createElement("li");
    em.textContent = "Пока пусто — добавьте первый приём пищи.";
    list.appendChild(em);
  }
  items.forEach(function (e) {
    var li = document.createElement("li");
    var nm = document.createElement("span");
    nm.className = "nm"; nm.textContent = e.name;
    var kb = document.createElement("span");
    kb.className = "kbju";
    var p = [];
    if (e.kcal) p.push(DP.fmtNum(e.kcal) + " ккал");
    if (e.p) p.push("Б" + DP.fmtNum(e.p));
    if (e.f) p.push("Ж" + DP.fmtNum(e.f));
    if (e.c) p.push("У" + DP.fmtNum(e.c));
    kb.textContent = p.length ? p.join(" · ") : "без КБЖУ";
    var ed = document.createElement("button");
    ed.className = "edit"; ed.type = "button"; ed.textContent = "✎";
    ed.setAttribute("aria-label", "Редактировать " + e.name);
    ed.addEventListener("click", function () {
      editingId = e.id; fill(e);
      $("saveBtn").textContent = "Сохранить";
      $("cancelEdit").hidden = false;
      $("fName").focus();
    });
    var del = document.createElement("button");
    del.className = "del"; del.type = "button"; del.textContent = "✕";
    del.setAttribute("aria-label", "Удалить " + e.name);
    del.addEventListener("click", function () { DP.deleteEntry(e.id); render(); });
    li.appendChild(nm); li.appendChild(kb); li.appendChild(ed); li.appendChild(del);
    list.appendChild(li);
  });
}
$("addForm").addEventListener("submit", function (ev) {
  ev.preventDefault();
  var name = $("fName").value.trim();
  if (!name) return;
  var v = { name: name, kcal: +$("fKcal").value || 0, p: +$("fP").value || 0, f: +$("fF").value || 0, c: +$("fC").value || 0 };
  if (!v.kcal && !v.p && !v.f && !v.c && DP.autoCalc) {
    var auto = DP.autoCalc(name);
    if (auto) { v.kcal = auto.kcal; v.p = auto.p; v.f = auto.f; v.c = auto.c; }
  }
  if (editingId) { DP.updateEntry(editingId, v); stopEdit(); }
  else DP.addEntry(current, v.name, v.kcal, v.p, v.f, v.c);
  this.reset(); $("fName").focus(); render();
});
$("cancelEdit").addEventListener("click", stopEdit);
$("goalsForm").addEventListener("submit", function (ev) {
  ev.preventDefault();
  DP.setGoals({ kcal: +$("gKcal").value || 0, p: +$("gP").value || 0, f: +$("gF").value || 0, c: +$("gC").value || 0 });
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
(function () {
  var th = DP.effectiveTheme();
  DP.setTheme(th);
  $("themeToggle").textContent = th === "dark" ? "☀" : "☾";
  var g = DP.state.goals;
  $("gKcal").value = g.kcal; $("gP").value = g.p; $("gF").value = g.f; $("gC").value = g.c;
  if (DP.initSuggest) DP.initSuggest(render);
  render();
})();
})(window.DP);