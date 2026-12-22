/* ==========================================================================
   LearnLoop Responsive HTML5 Canvas Charts (Zero external CDN dependencies)
   ========================================================================== */

window.LearnLoop = window.LearnLoop || {};

window.LearnLoop.CHARTS = (function () {
  function setupCanvas(canvas) {
    if (!canvas) return null;
    var parent = canvas.parentElement;
    var width = Math.max(260, parent.clientWidth || 400);
    var height = Math.max(180, parent.clientHeight || 240);
    var dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    return { ctx: ctx, w: width, h: height };
  }

  function drawEmptyState(ctx, w, h, message) {
    ctx.fillStyle = "#64748b";
    ctx.font = "500 13px Inter, Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(message, w / 2, h / 2);
  }

  function drawRoundedRect(ctx, x, y, width, height, radius) {
    var r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + r);
    ctx.lineTo(x + width, y + height - r);
    ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    ctx.lineTo(x + r, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // 1. Subject Mastery Vertical Bar Chart
  function renderSubjectMasteryChart(canvasId, subjectItems) {
    var canvas = document.getElementById(canvasId);
    var setup = setupCanvas(canvas);
    if (!setup) return;
    var ctx = setup.ctx, w = setup.w, h = setup.h;

    var padL = 44, padR = 20, padT = 24, padB = 42;
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;

    // Horizontal grid lines (0..100%)
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#64748b";
    ctx.font = "11px Inter, Segoe UI, sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";

    [0, 25, 50, 75, 100].forEach(function (val) {
      var y = padT + plotH - (val / 100) * plotH;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - padR, y);
      ctx.stroke();
      ctx.fillText(val + "%", padL - 8, y);
    });

    var barSlot = plotW / subjectItems.length;
    var barW = Math.min(64, barSlot * 0.52);

    subjectItems.forEach(function (item, i) {
      var cx = padL + barSlot * i + barSlot / 2;
      var x = cx - barW / 2;
      var pct = Math.max(0, Math.min(100, item.masteryPct));
      var barH = Math.max(4, (pct / 100) * plotH);
      var y = padT + plotH - barH;

      var grad = ctx.createLinearGradient(x, y, x, padT + plotH);
      if (item.subjectId === "math") {
        grad.addColorStop(0, "#7c3aed");
        grad.addColorStop(1, "#a78bfa");
      } else if (item.subjectId === "science") {
        grad.addColorStop(0, "#06b6d4");
        grad.addColorStop(1, "#3b82f6");
      } else {
        grad.addColorStop(0, "#2563eb");
        grad.addColorStop(1, "#60a5fa");
      }

      ctx.fillStyle = grad;
      drawRoundedRect(ctx, x, y, barW, barH, 8);
      ctx.fill();

      // Percentage above bar
      ctx.fillStyle = "#0f172a";
      ctx.font = "700 12px Inter, Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(pct + "%", cx, y - 10);

      // Subject label below
      ctx.fillStyle = "#334155";
      ctx.font = "600 12px Inter, Segoe UI, sans-serif";
      ctx.fillText(item.label, cx, padT + plotH + 20);
    });
  }

  // 2. Accuracy Trend Line Chart
  function renderAccuracyTrendChart(canvasId, quizHistory) {
    var canvas = document.getElementById(canvasId);
    var setup = setupCanvas(canvas);
    if (!setup) return;
    var ctx = setup.ctx, w = setup.w, h = setup.h;

    if (!quizHistory || quizHistory.length === 0) {
      drawEmptyState(ctx, w, h, "Complete your first adaptive quiz to unlock accuracy trends!");
      return;
    }

    var recent = quizHistory.slice(-8);
    var padL = 44, padR = 24, padT = 24, padB = 38;
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;

    // Grid
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#64748b";
    ctx.font = "11px Inter, Segoe UI, sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";

    [0, 25, 50, 75, 100].forEach(function (val) {
      var y = padT + plotH - (val / 100) * plotH;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - padR, y);
      ctx.stroke();
      ctx.fillText(val + "%", padL - 8, y);
    });

    var points = recent.map(function (q, i) {
      var x = recent.length === 1 ? padL + plotW / 2 : padL + (i / (recent.length - 1)) * plotW;
      var y = padT + plotH - (q.scorePct / 100) * plotH;
      return { x: x, y: y, score: q.scorePct, label: "Q" + (quizHistory.length - recent.length + i + 1) };
    });

    // Area fill under line
    var areaGrad = ctx.createLinearGradient(0, padT, 0, padT + plotH);
    areaGrad.addColorStop(0, "rgba(124, 58, 237, 0.25)");
    areaGrad.addColorStop(1, "rgba(37, 99, 235, 0.02)");

    if (points.length > 1) {
      ctx.beginPath();
      ctx.moveTo(points[0].x, padT + plotH);
      points.forEach(function (pt) { ctx.lineTo(pt.x, pt.y); });
      ctx.lineTo(points[points.length - 1].x, padT + plotH);
      ctx.closePath();
      ctx.fillStyle = areaGrad;
      ctx.fill();

      // Stroke curve
      var lineGrad = ctx.createLinearGradient(padL, 0, w - padR, 0);
      lineGrad.addColorStop(0, "#7c3aed");
      lineGrad.addColorStop(1, "#2563eb");
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 3;
      ctx.lineJoin = "round";
      ctx.beginPath();
      points.forEach(function (pt, idx) {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();
    }

    // Points & labels
    points.forEach(function (pt) {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#6d28d9";
      ctx.stroke();

      ctx.fillStyle = "#0f172a";
      ctx.font = "700 11px Inter, Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(pt.score + "%", pt.x, pt.y - 12);

      ctx.fillStyle = "#64748b";
      ctx.font = "600 11px Inter, Segoe UI, sans-serif";
      ctx.fillText(pt.label, pt.x, padT + plotH + 18);
    });
  }

  // 3. Difficulty Breakdown Donut + Horizontal Accuracy Bars
  function renderDifficultyChart(canvasId, diffStats) {
    var canvas = document.getElementById(canvasId);
    var setup = setupCanvas(canvas);
    if (!setup) return;
    var ctx = setup.ctx, w = setup.w, h = setup.h;

    var tiers = [
      { key: "easy", label: "Easy", color: "#10b981", data: diffStats.easy },
      { key: "medium", label: "Medium", color: "#3b82f6", data: diffStats.medium },
      { key: "hard", label: "Hard", color: "#7c3aed", data: diffStats.hard }
    ];

    var total = tiers.reduce(function (acc, t) { return acc + t.data.attempted; }, 0);
    if (total === 0) {
      drawEmptyState(ctx, w, h, "Answer quiz questions across tiers to view difficulty breakdown.");
      return;
    }

    var cx = Math.min(w * 0.28, 120);
    var cy = h / 2;
    var radius = Math.min(cx - 18, h / 2 - 22, 74);
    var startAngle = -Math.PI / 2;

    tiers.forEach(function (t) {
      if (t.data.attempted <= 0) return;
      var slice = (t.data.attempted / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, startAngle, startAngle + slice);
      ctx.arc(cx, cy, radius * 0.58, startAngle + slice, startAngle, true);
      ctx.closePath();
      ctx.fillStyle = t.color;
      ctx.fill();
      startAngle += slice;
    });

    // Center total
    ctx.fillStyle = "#0f172a";
    ctx.font = "800 18px Inter, Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(total), cx, cy - 6);
    ctx.fillStyle = "#64748b";
    ctx.font = "600 10px Inter, Segoe UI, sans-serif";
    ctx.fillText("QUESTIONS", cx, cy + 12);

    // Legend & Accuracy Bars on Right
    var legendX = cx + radius + 28;
    var barMaxW = Math.max(80, w - legendX - 20);
    var rowStep = Math.min(58, (h - 40) / 3);
    var startY = (h - rowStep * 2.4) / 2;

    tiers.forEach(function (t, i) {
      var y = startY + i * rowStep;
      var acc = t.data.attempted > 0 ? Math.round((t.data.correct / t.data.attempted) * 100) : 0;

      ctx.fillStyle = t.color;
      ctx.beginPath();
      ctx.arc(legendX, y, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#0f172a";
      ctx.font = "700 12px Inter, Segoe UI, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(t.label + " (" + t.data.correct + "/" + t.data.attempted + ")", legendX + 12, y);

      ctx.fillStyle = "#475569";
      ctx.font = "700 12px Inter, Segoe UI, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(t.data.attempted > 0 ? acc + "% acc" : "—", legendX + barMaxW, y);

      // Bar track
      ctx.fillStyle = "#e2e8f0";
      drawRoundedRect(ctx, legendX, y + 11, barMaxW, 8, 4);
      ctx.fill();

      if (acc > 0) {
        ctx.fillStyle = t.color;
        drawRoundedRect(ctx, legendX, y + 11, Math.max(8, (acc / 100) * barMaxW), 8, 4);
        ctx.fill();
      }
    });
  }

  return {
    renderSubjectMasteryChart: renderSubjectMasteryChart,
    renderAccuracyTrendChart: renderAccuracyTrendChart,
    renderDifficultyChart: renderDifficultyChart
  };
})();
