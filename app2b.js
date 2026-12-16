    });
  }
  var calChart = null, macroChart = null;
  function chartColors() {
    var cs = getComputedStyle(document.documentElement);
    return {
      text: cs.getPropertyValue("--text-muted").trim() || "#5c6b60",
      grid: cs.getPropertyValue("--border").trim() || "#d8ded9",
      accent: cs.getPropertyValue("--accent").trim() || "#1a9e55",
      accentSoft: cs.getPropertyValue("--accent-soft").trim() || "#e1f3e8",
      warn: cs.getPropertyValue("--warn").trim() || "#d9950b",
      crit: cs.getPropertyValue("--crit").trim() || "#d64545"
    };
  }
  function renderCharts() {
    if (typeof Chart === "undefined") return;
    var c = chartColors();
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var labels = [], data = [];
    for (var i = 13; i >= 0; i--) {
      var d = DP.addDays(DP.selectedDate, -i);
      labels.push(DP.parseYmd(d).toLocaleDateString("ru-RU", { day: "numeric", month: "short" }));
      data.push(Math.round(DP.dayTotals(d).kcal));
    }
    var goalLine = labels.map(function () { return DP.state.goals.kcal; });
    if (calChart) calChart.destroy();
    calChart = new Chart(document.getElementById("calChart"), {
      type: "line",
      data: {
        labels: labels,
        datasets: [
          { label: "РљРєР°Р»", data: data, borderColor: c.accent, backgroundColor: c.accent + "22", fill: true, tension: 0.3, pointRadius: 3 },
          { label: "Р¦РµР»СЊ", data: goalLine, borderColor: c.warn, borderDash: [6, 4], pointRadius: 0, fill: false }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: reduce ? false : { duration: 400 },
        plugins: { legend: { labels: { color: c.text } } },
        scales: {
          x: { ticks: { color: c.text, maxRotation: 0, autoSkip: true }, grid: { color: c.grid } },
          y: { beginAtZero: true, ticks: { color: c.text }, grid: { color: c.grid } }
        }
      }
    });
    var fact = [DP.dayTotals(DP.selectedDate).p, DP.dayTotals(DP.selectedDate).f, DP.dayTotals(DP.selectedDate).c];
    var goals = [DP.state.goals.p, DP.state.goals.f, DP.state.goals.c];
    if (macroChart) macroChart.destroy();
    macroChart = new Chart(document.getElementById("macroChart"), {
      type: "bar",
      data: {
        labels: ["Р‘РµР»РєРё, Рі", "Р–РёСЂС‹, Рі", "РЈРіР»РµРІРѕРґС‹, Рі"],
        datasets: [
          { label: "Р¤Р°РєС‚", data: fact, backgroundColor: c.accent, borderRadius: 4 },
          { label: "Р¦РµР»СЊ", data: goals, backgroundColor: c.accentSoft, borderColor: c.accent, borderWidth: 1, borderRadius: 4 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: reduce ? false : { duration: 400 },
        plugins: { legend: { labels: { color: c.text } } },
        scales: {
          x: { ticks: { color: c.text }, grid: { color: c.grid } },
          y: { beginAtZero: true, ticks: { color: c.text }, grid: { color: c.grid } }
        }
      }
    });
  }
  DP.renderSummary = renderSummary;
  DP.renderEntries = renderEntries;
  DP.renderCharts = renderCharts;
  DP.humanDate = humanDate;
})(window.DP);