window.DP = {};
(function (DP) {
"use strict";
var LS_KEY = "dnevnik-pitaniya-v1";
var LS_THEME = "dnevnik-pitaniya-theme";
function ymd(d) {
var y = d.getFullYear();
var m = String(d.getMonth() + 1).padStart(2, "0");
var day = String(d.getDate()).padStart(2, "0");
return y + "-" + m + "-" + day;
}
function parseYmd(s) {
var p = s.split("-");
return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
}
function addDays(s, n) {
var d = parseYmd(s);
d.setDate(d.getDate() + n);
return ymd(d);
}
function seedEntries() {
var date = "2025-12-02";
var raw = [
["РҐСѓСЂРјР° 180Рі", 120, 0, 0, 28],
["РЇРёС‡РЅС‹Рµ Р±РµР»РєРё 165Рі", 82, 18.7, 0.2, 0.9],
["РЎС‹СЂ 50Рі", 164, 12.3, 12.8, 0],
["РўРѕСЂС‚РёР»СЊСЏ", 120, 3, 3, 20],
["РђРІРѕРєР°РґРѕ 50Рі", 90, 1, 7.4, 0.9],
["Р‘СЂРѕРєРєРѕР»Рё 90Рі", 30, 2, 0, 6],
["Р›РёРїС‚РѕРЅ 100РјР»", 25, 0, 0, 6],
["РњР°СЃР»Рѕ 3РјР»", 25, 0, 3, 0],
["Р—РµС„РёСЂ 1С€С‚", 97, 0, 0, 22],
["РњР°СЃР»Рѕ СЃР»РёРІРѕС‡РЅРѕРµ 13Рі", 97, 0.1, 10.7, 0.1],
["Р“СЂРµС‡РєР° 300Рі", 256, 9.4, 2.2, 48.8],
["РЇРёС‡РЅС‹Рµ Р±РµР»РєРё 180Рі", 83, 18.1, 0.2, 1.9],
["Р—РµС„РёСЂ 2С€С‚", 165, 0, 0, 40]
];
return raw.map(function (r, i) {
return { id: "seed-" + i, date: date, name: r[0], kcal: r[1], p: r[2], f: r[3], c: r[4] };
});
}
function load() {
try {
var data = JSON.parse(localStorage.getItem(LS_KEY));
if (data && Array.isArray(data.entries) && data.goals) return data;
} catch (e) {}
return { entries: seedEntries(), goals: { kcal: 2000, p: 120, f: 65, c: 250 } };
}
function save() { localStorage.setItem(LS_KEY, JSON.stringify(DP.state)); }
function fmtNum(v, digits) {
var n = Number(v);
if (!isFinite(n)) n = 0;
return n.toLocaleString("ru-RU", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
function dayEntries(date) {
return DP.state.entries.filter(function (e) { return e.date === date; });
}
function dayTotals(date) {
var t = { kcal: 0, p: 0, f: 0, c: 0 };
dayEntries(date).forEach(function (e) {
t.kcal += Number(e.kcal) || 0;
t.p += Number(e.p) || 0;
t.f += Number(e.f) || 0;
t.c += Number(e.c) || 0;
});
return t;
}
function statusOf(pct) {
if (pct >= 90 && pct <= 110) return "ok";
if ((pct >= 80 && pct < 90) || (pct > 110 && pct <= 120)) return "warn";
return "crit";
}
function effectiveTheme() {
var saved = localStorage.getItem(LS_THEME);
if (saved === "light" || saved === "dark") return saved;
return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
DP.LS_KEY = LS_KEY;
DP.LS_THEME = LS_THEME;
DP.today = ymd(new Date());
DP.state = load();
save();
DP.selectedDate = DP.today;
DP.save = save;
DP.ymd = ymd;
DP.parseYmd = parseYmd;
DP.addDays = addDays;
DP.fmtNum = fmtNum;
DP.dayEntries = dayEntries;
DP.dayTotals = dayTotals;
DP.statusOf = statusOf;
DP.effectiveTheme = effectiveTheme;
})(window.DP);