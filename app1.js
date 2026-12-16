window.DP = window.DP || {};
(function (DP) {
"use strict";
var LS_KEY = "dnevnik-pitaniya-v1";
var LS_THEME = "dnevnik-pitaniya-theme";
function ymd(d) {
  var y = d.getFullYear();
  var m = String(d.getMonth() + 1);
  var day = String(d.getDate());
  if (m.length < 2) m = "0" + m;
  if (day.length < 2) day = "0" + day;
  return y + "-" + m + "-" + day;
}
DP.todayYmd = function () { return ymd(new Date()); };
DP.addDays = function (s, n) {
  var d = new Date(s + "T12:00:00");
  d.setDate(d.getDate() + n);
  return ymd(d);
};
DP.parseYmd = function (s) { return new Date(s + "T12:00:00"); };
function load() {
  try {
    var raw = localStorage.getItem(LS_KEY);
    if (raw) {
      var st = JSON.parse(raw);
      if (st && Array.isArray(st.entries)) return st;
    }
  } catch (e) {}
  return { entries: [], goals: { kcal: 2000, p: 100, f: 70, c: 250 } };
}
DP.state = load();
DP.save = function () {
  localStorage.setItem(LS_KEY, JSON.stringify(DP.state));
};
DP.dayEntries = function (date) {
  return DP.state.entries.filter(function (e) { return e.date === date; });
};
DP.dayTotals = function (date) {
  var t = { kcal: 0, p: 0, f: 0, c: 0 };
  DP.dayEntries(date).forEach(function (e) {
    t.kcal += e.kcal || 0;
    t.p += e.p || 0;
    t.f += e.f || 0;
    t.c += e.c || 0;
  });
  return t;
};
DP.addEntry = function (date, name, kcal, p, f, c) {
  DP.state.entries.push({
    id: Date.now() + "-" + Math.random().toString(36).slice(2, 7),
    date: date, name: name, kcal: kcal, p: p, f: f, c: c
  });
  DP.save();
};
DP.updateEntry = function (id, fields) {
  var e = null;
  DP.state.entries.forEach(function (x) { if (x.id === id) e = x; });
  if (!e) return;
  e.name = fields.name;
  e.kcal = fields.kcal;
  e.p = fields.p;
  e.f = fields.f;
  e.c = fields.c;
  DP.save();
};
DP.deleteEntry = function (id) {
  DP.state.entries = DP.state.entries.filter(function (e) { return e.id !== id; });
  DP.save();
};
DP.setGoals = function (g) { DP.state.goals = g; DP.save(); };
DP.fmtNum = function (n) { return String(Math.round(n)); };
DP.effectiveTheme = function () {
  var t = localStorage.getItem(LS_THEME);
  if (t === "dark" || t === "light") return t;
  var dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  return dark ? "dark" : "light";
};
DP.setTheme = function (t) {
  localStorage.setItem(LS_THEME, t);
  document.documentElement.setAttribute("data-theme", t);
};
})(window.DP);