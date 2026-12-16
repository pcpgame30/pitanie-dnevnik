(function (DP) {
  "use strict";
  var MACROS = [
    { key: "p", label: "Р‘РµР»РєРё", unit: "Рі", color: "#4f8ef7" },
    { key: "f", label: "Р–РёСЂС‹", unit: "Рі", color: "#f2a33c" },
    { key: "c", label: "РЈРіР»РµРІРѕРґС‹", unit: "Рі", color: "#3bb273" }
  ];
  function renderSummary() {
    var t = DP.dayTotals(DP.selectedDate);
    var g = DP.state.goals;
    document.getElementById("sumKcal").textContent = DP.fmtNum(t.kcal, 0);
    document.getElementById("sumKcalGoal").textContent = "РёР· " + DP.fmtNum(g.kcal, 0);
    var grid = document.getElementById("macroGrid");
    var html = "";
    var pctK = g.kcal > 0 ? (t.kcal / g.kcal) * 100 : 0;
    var stK = DP.statusOf(pctK);
    html += '<div class="macro">' +
      '<div class="label"><span>РљРєР°Р»</span></div>' +
      '<div class="nums">' + DP.fmtNum(t.kcal, 0) + ' <span class="goal">/ ' + DP.fmtNum(g.kcal, 0) + '</span></div>' +
      '<div class="bar"><span class="' + stK + '" style="width:' + Math.min(pctK, 100) + '%"></span></div>' +
      '<div class="pct ' + stK + '">' + DP.fmtNum(pctK, 0) + '% С†РµР»Рё</div>' +
      '</div>';
    MACROS.forEach(function (m) {
      var val = t[m.key], goal = g[m.key];
      var pct = goal > 0 ? (val / goal) * 100 : 0;
      var st = DP.statusOf(pct);
      html += '<div class="macro">' +
        '<div class="label"><span>' + m.label + '</span></div>' +
        '<div class="nums">' + DP.fmtNum(val, 1) + ' <span class="goal">/ ' + DP.fmtNum(goal, 0) + ' ' + m.unit + '</span></div>' +
        '<div class="bar"><span class="' + st + '" style="width:' + Math.min(pct, 100) + '%"></span></div>' +
        '<div class="pct ' + st + '">' + DP.fmtNum(pct, 0) + '% С†РµР»Рё</div>' +
        '</div>';
    });
    grid.innerHTML = html;
  }
  function humanDate(s) {
    var d = DP.parseYmd(s);
    var base = d.toLocaleDateString("ru-RU", { weekday: "short", day: "numeric", month: "long" });
    if (s === DP.today) return "СЃРµРіРѕРґРЅСЏ, " + base;
    return base;
  }
  function renderEntries() {
    document.getElementById("selectedDate").value = DP.selectedDate;
    document.getElementById("fDate").value = DP.selectedDate;
    document.getElementById("listTitle").textContent = "Р—Р°РїРёСЃРё вЂ” " + humanDate(DP.selectedDate);
    var list = document.getElementById("entriesList");
    var entries = DP.dayEntries(DP.selectedDate);
    if (!entries.length) {
      list.innerHTML = '<li class="empty">Р—Р° СЌС‚РѕС‚ РґРµРЅСЊ Р·Р°РїРёСЃРµР№ РЅРµС‚ вЂ” РґРѕР±Р°РІСЊС‚Рµ РїРµСЂРІС‹Р№ РїСЂРѕРґСѓРєС‚.</li>';
      return;
    }
    list.innerHTML = "";
    entries.forEach(function (e) {
      var li = document.createElement("li");
      var name = document.createElement("span");
      name.className = "entry-name";
      name.textContent = e.name;
      var kbju = document.createElement("span");
      kbju.className = "entry-kbju";
      kbju.textContent = DP.fmtNum(e.kcal, 0) + " РєРєР°Р» В· Р‘ " + DP.fmtNum(e.p, 1) + " В· Р– " + DP.fmtNum(e.f, 1) + " В· РЈ " + DP.fmtNum(e.c, 1);
      var del = document.createElement("button");
      del.className = "btn-del";
      del.type = "button";
      del.setAttribute("aria-label", "РЈРґР°Р»РёС‚СЊ: " + e.name);
      del.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m2 0v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6"/></svg>';
      del.addEventListener("click", function () {
        DP.state.entries = DP.state.entries.filter(function (x) { return x.id !== e.id; });
        DP.save();
        DP.renderAll();
      });
      li.appendChild(name);
      li.appendChild(kbju);
      li.appendChild(del);
      list.appendChild(li);