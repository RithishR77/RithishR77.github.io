/* ==========================================================================
   LearnLoop Main Application Controller
   ========================================================================== */

(function () {
  var DATA = window.LearnLoop.DATA;
  var STORAGE = window.LearnLoop.STORAGE;
  var ADAPTIVE = window.LearnLoop.ADAPTIVE;
  var CHARTS = window.LearnLoop.CHARTS;
  var ASSISTANT = window.LearnLoop.ASSISTANT;

  var state = {
    user: null,
    currentView: "dashboard",
    pathsFilter: "all",
    subjectsFilter: "all",
    lessonSearch: "",
    activeLessonCtx: null, // { topic, lesson }
    quizConfig: {
      subjectId: "math",
      topicId: "math-linear",
      mode: "adaptive" // "adaptive" | "easy" | "medium" | "hard"
    },
    activeQuiz: null,
    chatMessages: []
  };

  var VIEW_META = {
    dashboard: { title: "Student Dashboard", subtitle: "Your adaptive learning overview and next best actions" },
    paths: { title: "Personalised Learning Paths", subtitle: "Dynamic topic roadmaps adapted to your mastery level" },
    subjects: { title: "Subjects & Lessons", subtitle: "Interactive lessons across Mathematics, Science & Computer Science" },
    quiz: { title: "Adaptive Quiz Arena", subtitle: "Real-time Easy, Medium & Hard difficulty scaling with instant feedback" },
    progress: { title: "Progress & Analytics", subtitle: "Visual performance charts, topic mastery matrix & quiz history" },
    assistant: { title: "LoopAI Learning Assistant", subtitle: "Context-aware AI tutor for concepts, hints & study plans" }
  };

  function el(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTimeAgo(ts) {
    var diff = Math.max(1, Math.floor((Date.now() - ts) / 60000));
    if (diff < 60) return diff + "m ago";
    var hours = Math.floor(diff / 60);
    if (hours < 24) return hours + "h ago";
    return Math.floor(hours / 24) + "d ago";
  }

  function showToast(message, type) {
    var container = el("toast-container");
    var toast = document.createElement("div");
    toast.className = "toast toast-" + (type || "info");
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(20px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(function () { toast.remove(); }, 260);
    }, 3200);
  }

  /* ==================== AUTHENTICATION ==================== */
  var switchAuthTabFn = null;

  function initAuth() {
    var tabLogin = el("tab-login");
    var tabRegister = el("tab-register");
    var loginForm = el("login-form");
    var registerForm = el("register-form");

    function switchAuthTab(mode) {
      el("login-error").classList.add("hidden");
      el("register-error").classList.add("hidden");
      if (mode === "login") {
        tabLogin.classList.add("active");
        tabLogin.setAttribute("aria-selected", "true");
        tabRegister.classList.remove("active");
        tabRegister.setAttribute("aria-selected", "false");
        loginForm.classList.remove("hidden");
        registerForm.classList.add("hidden");
      } else {
        tabRegister.classList.add("active");
        tabRegister.setAttribute("aria-selected", "true");
        tabLogin.classList.remove("active");
        tabLogin.setAttribute("aria-selected", "false");
        registerForm.classList.remove("hidden");
        loginForm.classList.add("hidden");
      }
    }
    switchAuthTabFn = switchAuthTab;

    tabLogin.addEventListener("click", function () { switchAuthTab("login"); });
    tabRegister.addEventListener("click", function () { switchAuthTab("register"); });

    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var res = STORAGE.loginUser(el("login-email").value, el("login-password").value);
      if (!res.ok) {
        el("login-error").textContent = res.error;
        el("login-error").classList.remove("hidden");
        return;
      }
      enterApp(res.user);
      showToast("Welcome back, " + res.user.name + "!", "success");
    });

    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var res = STORAGE.registerUser({
        name: el("reg-name").value,
        email: el("reg-email").value,
        level: el("reg-level").value,
        preferredSubject: el("reg-subject").value,
        password: el("reg-password").value
      });
      if (!res.ok) {
        el("register-error").textContent = res.error;
        el("register-error").classList.remove("hidden");
        return;
      }
      enterApp(res.user);
      showToast("Account created! Your personalised path is ready.", "success");
    });

    el("demo-login-btn").addEventListener("click", function () {
      var user = STORAGE.loginDemo();
      enterApp(user);
      showToast("Signed in as Demo Student (Alex Rivera)", "success");
    });
  }

  function enterApp(user) {
    state.user = user;
    state.quizConfig.subjectId = user.progress.preferredSubject || "math";
    var firstTopic = DATA.getTopicsBySubject(state.quizConfig.subjectId)[0];
    if (firstTopic) state.quizConfig.topicId = firstTopic.id;
    state.activeLessonCtx = null;
    state.activeQuiz = null;

    // Seed initial LoopAI greeting
    var recs = ADAPTIVE.getRecommendations(user, 1);
    state.chatMessages = [
      {
        role: "bot",
        text: "Hello " + user.name.split(" ")[0] + "! 👋 I'm LoopAI. Based on your current progress, your top recommended focus is \"" +
          (recs[0] ? recs[0].topic.title : "Linear Equations") + "\". Ask me any concept question or tap a quick prompt below!"
      }
    ];

    el("auth-view").classList.add("hidden");
    el("app-shell").classList.remove("hidden");
    updateShellHeader();
    navigateTo("dashboard");
  }

  function updateShellHeader() {
    if (!state.user) return;
    var parts = state.user.name.trim().split(/\s+/);
    var initials = parts.map(function (p) { return p[0]; }).join("").slice(0, 2).toUpperCase();
    el("sidebar-avatar").textContent = initials || "ST";
    el("sidebar-name").textContent = state.user.name;
    el("sidebar-level").textContent = state.user.level + (state.user.isDemo ? " • Demo" : "");
    el("header-xp").textContent = state.user.progress.xp + " XP";
    el("header-streak").textContent = state.user.progress.streakDays + " day" + (state.user.progress.streakDays === 1 ? "" : "s");
  }

  /* ==================== NAVIGATION ==================== */
  function navigateTo(viewName) {
    if (!state.user) return;
    state.currentView = viewName;

    // Toggle active view section
    document.querySelectorAll(".view").forEach(function (v) { v.classList.add("hidden"); v.classList.remove("active"); });
    var target = el("view-" + viewName);
    if (target) {
      target.classList.remove("hidden");
      target.classList.add("active");
    }

    // Update sidebar active state
    document.querySelectorAll(".nav-item").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-nav") === viewName);
    });

    // Update topbar title
    var meta = VIEW_META[viewName] || VIEW_META.dashboard;
    el("page-title").textContent = meta.title;
    el("page-subtitle").textContent = meta.subtitle;

    // Close mobile sidebar & reset scroll to top
    el("sidebar").classList.remove("open");
    el("sidebar-overlay").classList.add("hidden");
    window.scrollTo(0, 0);

    // Render view
    updateShellHeader();
    if (viewName === "dashboard") renderDashboard();
    else if (viewName === "paths") renderPaths();
    else if (viewName === "subjects") renderSubjectsView();
    else if (viewName === "quiz") renderQuizView();
    else if (viewName === "progress") renderProgressView();
    else if (viewName === "assistant") renderAssistantFullView();
  }

  /* ==================== 1. DASHBOARD VIEW ==================== */
  function renderDashboard() {
    var user = state.user;
    var summary = ADAPTIVE.getOverallSummary(user);
    var recs = ADAPTIVE.getRecommendations(user, 3);
    var topRec = recs[0];

    el("dashboard-hero").innerHTML =
      '<div>' +
        '<span class="hero-eyebrow">⚡ Adaptive Recommendation Ready</span>' +
        '<h2>Welcome back, ' + escapeHtml(user.name.split(" ")[0]) + '!</h2>' +
        '<p>Next up on your personalised path: <strong>' + escapeHtml(topRec.topic.title) + '</strong> (' + escapeHtml(topRec.subject.name) + ') — ' + escapeHtml(topRec.reason) + '</p>' +
      '</div>' +
      '<div class="hero-actions">' +
        '<button class="btn btn-white" id="hero-start-lesson-btn">📖 Open Lesson</button>' +
        '<button class="btn btn-glass" id="hero-start-quiz-btn">⚡ Launch Adaptive Quiz</button>' +
      '</div>';

    el("hero-start-lesson-btn").addEventListener("click", function () {
      openLesson(topRec.topic.id, topRec.topic.lessons[0].id);
    });
    el("hero-start-quiz-btn").addEventListener("click", function () {
      launchTopicQuiz(topRec.topic.id, "adaptive");
    });

    // KPI Cards
    el("dashboard-kpis").innerHTML =
      kpiCard("🎯", "kpi-purple", "Overall Mastery", summary.overallMastery + "%", "Across 9 core STEM topics") +
      kpiCard("⚡", "kpi-blue", "Quiz Accuracy", summary.quizzesCompleted ? summary.overallAccuracy + "%" : "—", summary.totalQuestionsAnswered + " questions answered") +
      kpiCard("📚", "kpi-cyan", "Lessons Completed", summary.lessonsCompleted + " / " + summary.totalLessons, "Interactive guided lessons") +
      kpiCard("🏆", "kpi-green", "Quizzes Finished", String(summary.quizzesCompleted), user.progress.xp + " total XP earned");

    // Subject Mastery Cards
    var subjHtml = DATA.subjects.map(function (subj) {
      var sm = ADAPTIVE.getSubjectMastery(user, subj.id);
      return '<div class="subject-mini-card">' +
        '<div class="subject-mini-top">' +
          '<span class="subject-emoji ' + subj.badgeClass + '">' + subj.icon + '</span>' +
          '<span class="diff-badge diff-' + sm.recommendedTier + '">' + sm.recommendedTier + ' tier</span>' +
        '</div>' +
        '<div><strong>' + escapeHtml(subj.name) + '</strong>' +
        '<div class="muted-text">' + sm.lessonsDone + '/' + sm.lessonsTotal + ' lessons • ' + (sm.accuracy !== null ? sm.accuracy + '% acc' : 'Not tested') + '</div></div>' +
        '<div class="progress-bar-track"><div class="progress-bar-fill" style="width:' + sm.masteryPct + '%"></div></div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8rem">' +
          '<strong>' + sm.masteryPct + '% Mastery</strong>' +
          '<button class="btn btn-ghost btn-sm" data-open-subject="' + subj.id + '">Study →</button>' +
        '</div>' +
      '</div>';
    }).join("");
    el("dashboard-subjects").innerHTML = subjHtml;

    el("dashboard-subjects").querySelectorAll("[data-open-subject]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.subjectsFilter = btn.getAttribute("data-open-subject");
        state.activeLessonCtx = null;
        navigateTo("subjects");
      });
    });

    // Recommendations
    renderRecommendationList("dashboard-recommendations", recs);

    // Recent Activity
    var actHtml = user.progress.activityLog.slice(0, 5).map(function (item) {
      var icon = item.type === "quiz" ? "⚡" : item.type === "lesson" ? "📖" : "✨";
      return '<div class="activity-item">' +
        '<div class="activity-left"><span>' + icon + '</span><div><strong>' + escapeHtml(item.label) + '</strong><span class="activity-meta">' + formatTimeAgo(item.timestamp) + '</span></div></div>' +
        (item.xp ? '<span class="diff-badge diff-adaptive">+' + item.xp + ' XP</span>' : '') +
      '</div>';
    }).join("");
    el("dashboard-activity").innerHTML = actHtml || '<p class="muted-text">No activity recorded yet.</p>';

    // Dashboard Trend Chart (after layout settles)
    requestAnimationFrame(function () {
      CHARTS.renderAccuracyTrendChart("dash-trend-chart", user.progress.quizHistory);
    });
  }

  function kpiCard(icon, cls, label, value, sub) {
    return '<div class="kpi-card">' +
      '<div class="kpi-icon ' + cls + '">' + icon + '</div>' +
      '<div><span class="kpi-label">' + label + '</span><strong class="kpi-value">' + value + '</strong><span class="kpi-sub">' + sub + '</span></div>' +
    '</div>';
  }

  function renderRecommendationList(containerId, recs) {
    var container = el(containerId);
    container.innerHTML = recs.map(function (r) {
      return '<div class="rec-item">' +
        '<div class="rec-top">' +
          '<span class="rec-title">' + r.subject.icon + ' ' + escapeHtml(r.topic.title) + '</span>' +
          '<span class="status-badge ' + r.mastery.status.badgeClass + '">' + r.mastery.status.label + '</span>' +
        '</div>' +
        '<p class="rec-reason">' + escapeHtml(r.reason) + '</p>' +
        '<div class="rec-actions">' +
          '<button class="btn btn-outline btn-sm" data-rec-lesson="' + r.topic.id + '">📖 Lesson</button>' +
          '<button class="btn btn-primary btn-sm" data-rec-quiz="' + r.topic.id + '" data-rec-diff="' + r.targetDifficulty + '">⚡ Practice (' + r.targetDifficulty + ')</button>' +
        '</div>' +
      '</div>';
    }).join("");

    container.querySelectorAll("[data-rec-lesson]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var topic = DATA.getTopic(btn.getAttribute("data-rec-lesson"));
        openLesson(topic.id, topic.lessons[0].id);
      });
    });

    container.querySelectorAll("[data-rec-quiz]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        launchTopicQuiz(btn.getAttribute("data-rec-quiz"), "adaptive");
      });
    });
  }

  /* ==================== 2. PERSONALISED LEARNING PATHS ==================== */
  function renderPaths() {
    var user = state.user;
    var recs = ADAPTIVE.getRecommendations(user);
    var topRec = recs[0];

    el("paths-summary-banner").innerHTML =
      '<div><strong>Adaptive Path Engine Active:</strong> Topics marked <span class="status-badge status-focus">Needs Focus</span> or <span class="status-badge status-next">Up Next</span> are highlighted first. Currently prioritizing <strong>' + escapeHtml(topRec.topic.title) + '</strong>.</div>' +
      '<button class="btn btn-primary btn-sm" id="paths-jump-top">Jump to Top Priority ⚡</button>';
    el("paths-jump-top").addEventListener("click", function () {
      launchTopicQuiz(topRec.topic.id, "adaptive");
    });

    document.querySelectorAll("#paths-subject-filter .filter-pill").forEach(function (pill) {
      pill.classList.toggle("active", pill.getAttribute("data-subject") === state.pathsFilter);
    });

    var subjectsToShow = DATA.subjects.filter(function (s) {
      return state.pathsFilter === "all" || s.id === state.pathsFilter;
    });

    el("learning-paths-container").innerHTML = subjectsToShow.map(function (subj) {
      var sm = ADAPTIVE.getSubjectMastery(user, subj.id);
      var topics = DATA.getTopicsBySubject(subj.id);

      var stepsHtml = topics.map(function (t) {
        var m = ADAPTIVE.getTopicMastery(user, t);
        var isPriority = topRec.topic.id === t.id || m.status.code === "focus";
        return '<div class="path-step-card ' + (isPriority ? 'is-priority' : '') + '">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px">' +
            '<span class="path-step-num">Module ' + t.order + '</span>' +
            '<span class="status-badge ' + m.status.badgeClass + '">' + m.status.label + '</span>' +
          '</div>' +
          '<strong>' + escapeHtml(t.title) + '</strong>' +
          '<p class="muted-text" style="margin:0;font-size:0.82rem">' + escapeHtml(t.description) + '</p>' +
          '<div style="font-size:0.8rem;display:flex;justify-content:space-between">' +
            '<span>Recommended Tier: <strong style="text-transform:uppercase">' + m.recommendedTier + '</strong></span>' +
            '<span>' + m.masteryPct + '%</span>' +
          '</div>' +
          '<div class="progress-bar-track"><div class="progress-bar-fill" style="width:' + m.masteryPct + '%"></div></div>' +
          '<div class="rec-actions" style="margin-top:auto">' +
            '<button class="btn btn-outline btn-sm" data-path-lesson="' + t.id + '">📖 Lessons (' + m.lessonsDone + '/' + m.lessonsTotal + ')</button>' +
            '<button class="btn btn-primary btn-sm" data-path-quiz="' + t.id + '">⚡ Quiz</button>' +
          '</div>' +
        '</div>';
      }).join("");

      return '<div class="path-subject-block">' +
        '<div class="path-subject-header">' +
          '<div style="display:flex;align-items:center;gap:12px">' +
            '<span class="subject-emoji ' + subj.badgeClass + '">' + subj.icon + '</span>' +
            '<div><h2 style="margin:0;font-size:1.15rem">' + escapeHtml(subj.name) + ' Path</h2><span class="muted-text">' + escapeHtml(subj.tagline) + '</span></div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:10px">' +
            '<span class="diff-badge diff-' + sm.recommendedTier + '">Adaptive Tier: ' + sm.recommendedTier + '</span>' +
            '<strong>' + sm.masteryPct + '% Complete</strong>' +
          '</div>' +
        '</div>' +
        '<div class="path-steps-row">' + stepsHtml + '</div>' +
      '</div>';
    }).join("");

    el("learning-paths-container").querySelectorAll("[data-path-lesson]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var t = DATA.getTopic(btn.getAttribute("data-path-lesson"));
        openLesson(t.id, t.lessons[0].id);
      });
    });
    el("learning-paths-container").querySelectorAll("[data-path-quiz]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        launchTopicQuiz(btn.getAttribute("data-path-quiz"), "adaptive");
      });
    });
  }

  /* ==================== 3. SUBJECTS & LESSONS VIEW ==================== */
  function renderSubjectsView() {
    document.querySelectorAll("#subjects-filter .filter-pill").forEach(function (pill) {
      pill.classList.toggle("active", pill.getAttribute("data-subject") === state.subjectsFilter);
    });

    if (state.activeLessonCtx) {
      el("catalog-container").classList.add("hidden");
      el("lesson-reader").classList.remove("hidden");
      renderLessonReader();
      return;
    }

    el("lesson-reader").classList.add("hidden");
    el("catalog-container").classList.remove("hidden");

    var query = state.lessonSearch.trim().toLowerCase();
    var topics = DATA.getTopicsBySubject(state.subjectsFilter).filter(function (t) {
      if (!query) return true;
      var inTopic = t.title.toLowerCase().indexOf(query) !== -1 || t.description.toLowerCase().indexOf(query) !== -1;
      var inLessons = t.lessons.some(function (l) { return l.title.toLowerCase().indexOf(query) !== -1; });
      return inTopic || inLessons;
    });

    if (topics.length === 0) {
      el("catalog-container").innerHTML = '<div class="section-card"><p class="muted-text">No lessons matched "' + escapeHtml(state.lessonSearch) + '". Try clearing the search filter.</p></div>';
      return;
    }

    el("catalog-container").innerHTML = topics.map(function (t) {
      var subj = DATA.getSubject(t.subjectId);
      var m = ADAPTIVE.getTopicMastery(state.user, t);
      var lessonButtons = t.lessons.map(function (l) {
        var done = state.user.progress.completedLessons.indexOf(l.id) !== -1;
        return '<button class="lesson-row-btn" data-open-topic="' + t.id + '" data-open-lesson="' + l.id + '">' +
          '<span>' + (done ? "✅" : "📘") + " " + escapeHtml(l.title) + '</span>' +
          '<span class="muted-text" style="font-size:0.78rem">' + l.duration + ' →</span>' +
        '</button>';
      }).join("");

      return '<div class="topic-card">' +
        '<div class="topic-card-header">' +
          '<span class="subject-emoji ' + subj.badgeClass + '">' + subj.icon + '</span>' +
          '<span class="status-badge ' + m.status.badgeClass + '">' + m.status.label + '</span>' +
        '</div>' +
        '<div>' +
          '<small class="muted-text" style="font-weight:700;text-transform:uppercase">' + escapeHtml(subj.name) + ' • ' + t.estimatedMinutes + ' min</small>' +
          '<h3 style="margin:4px 0 6px">' + escapeHtml(t.title) + '</h3>' +
          '<p class="muted-text" style="margin:0;font-size:0.86rem">' + escapeHtml(t.description) + '</p>' +
        '</div>' +
        '<div class="lesson-list-mini">' + lessonButtons + '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:8px;border-top:1px solid var(--border)">' +
          '<span class="diff-badge diff-' + m.recommendedTier + '">Tier: ' + m.recommendedTier + '</span>' +
          '<button class="btn btn-primary btn-sm" data-topic-quiz="' + t.id + '">⚡ Take Adaptive Quiz</button>' +
        '</div>' +
      '</div>';
    }).join("");

    el("catalog-container").querySelectorAll("[data-open-lesson]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openLesson(btn.getAttribute("data-open-topic"), btn.getAttribute("data-open-lesson"));
      });
    });

    el("catalog-container").querySelectorAll("[data-topic-quiz]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        launchTopicQuiz(btn.getAttribute("data-topic-quiz"), "adaptive");
      });
    });
  }

  function openLesson(topicId, lessonId) {
    var topic = DATA.getTopic(topicId);
    if (!topic) return;
    var lesson = topic.lessons.find(function (l) { return l.id === lessonId; }) || topic.lessons[0];
    state.activeLessonCtx = { topic: topic, lesson: lesson };
    if (state.currentView !== "subjects") {
      navigateTo("subjects");
    } else {
      renderSubjectsView();
    }
  }

  function renderLessonReader() {
    var ctx = state.activeLessonCtx;
    var topic = ctx.topic;
    var lesson = ctx.lesson;
    var subj = DATA.getSubject(topic.subjectId);
    var m = ADAPTIVE.getTopicMastery(state.user, topic);
    var isCompleted = state.user.progress.completedLessons.indexOf(lesson.id) !== -1;

    var sectionsHtml = lesson.sections.map(function (s) {
      return '<div class="lesson-section-block">' +
        '<h3>' + escapeHtml(s.heading) + '</h3>' +
        '<p>' + escapeHtml(s.body) + '</p>' +
        (s.example ? '<div class="lesson-example-box">' + escapeHtml(s.example) + '</div>' : '') +
      '</div>';
    }).join("");

    var cq = lesson.checkQuestion;
    var checkOptsHtml = cq.options.map(function (opt, idx) {
      return '<button type="button" class="quiz-option-btn lesson-check-opt" data-check-idx="' + idx + '">' +
        '<span class="option-key">' + String.fromCharCode(65 + idx) + '</span>' +
        '<span>' + escapeHtml(opt) + '</span>' +
      '</button>';
    }).join("");

    el("lesson-reader").innerHTML =
      '<div class="lesson-reader-top">' +
        '<button class="btn btn-outline btn-sm" id="back-to-catalog-btn">← Back to Subjects</button>' +
        '<div style="display:flex;gap:8px;align-items:center">' +
          '<span class="diff-badge diff-' + m.recommendedTier + '">Adapted for ' + m.recommendedTier + ' tier</span>' +
          '<button class="btn btn-ghost btn-sm" id="lesson-ask-ai-btn">🤖 Summarize with LoopAI</button>' +
        '</div>' +
      '</div>' +
      '<small class="muted-text" style="font-weight:700">' + subj.icon + ' ' + escapeHtml(subj.name) + ' / ' + escapeHtml(topic.title) + ' • ' + lesson.duration + '</small>' +
      '<h2 style="margin:6px 0 4px;font-size:1.6rem">' + escapeHtml(lesson.title) + '</h2>' +
      '<div class="adaptive-tip-box">' +
        '<strong>🎯 Personalised Coach Note (' + m.recommendedTier.toUpperCase() + ' Tier):</strong> ' +
        escapeHtml(lesson.adaptiveNotes[m.recommendedTier] || lesson.adaptiveNotes.easy) +
      '</div>' +
      sectionsHtml +
      '<div class="lesson-check-box">' +
        '<strong style="display:block;margin-bottom:10px">' + escapeHtml(cq.prompt) + '</strong>' +
        '<div class="quiz-options-list">' + checkOptsHtml + '</div>' +
        '<div id="lesson-check-feedback" class="hidden" style="margin-top:12px"></div>' +
      '</div>' +
      '<div class="lesson-reader-footer">' +
        '<button class="btn ' + (isCompleted ? 'btn-outline' : 'btn-primary') + '" id="mark-lesson-done-btn">' +
          (isCompleted ? '✅ Lesson Completed (+25 XP earned)' : '✔ Mark Lesson Complete (+25 XP)') +
        '</button>' +
        '<button class="btn btn-primary" id="lesson-launch-quiz-btn">⚡ Practice ' + escapeHtml(topic.title) + ' Quiz →</button>' +
      '</div>';

    el("back-to-catalog-btn").addEventListener("click", function () {
      state.activeLessonCtx = null;
      renderSubjectsView();
    });

    el("lesson-ask-ai-btn").addEventListener("click", function () {
      openDrawerAndAsk("Summarize this lesson for me");
    });

    el("mark-lesson-done-btn").addEventListener("click", function () {
      var btn = el("mark-lesson-done-btn");
      var newlyDone = STORAGE.markLessonComplete(state.user, lesson.id, lesson.title);
      updateShellHeader();
      if (newlyDone) showToast("Lesson completed! +25 XP earned.", "success");
      btn.className = "btn btn-outline";
      btn.textContent = "✅ Lesson Completed (+25 XP earned)";
    });

    el("lesson-launch-quiz-btn").addEventListener("click", function () {
      launchTopicQuiz(topic.id, "adaptive");
    });

    el("lesson-reader").querySelectorAll(".lesson-check-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var picked = Number(btn.getAttribute("data-check-idx"));
        var isRight = picked === cq.correctIndex;
        el("lesson-reader").querySelectorAll(".lesson-check-opt").forEach(function (b, i) {
          b.disabled = true;
          if (i === cq.correctIndex) b.classList.add("correct");
          else if (i === picked) b.classList.add("wrong");
        });
        var fb = el("lesson-check-feedback");
        fb.classList.remove("hidden");
        fb.className = "feedback-banner " + (isRight ? "is-correct" : "is-wrong");
        fb.innerHTML = '<strong>' + (isRight ? '✅ Correct!' : '❌ Not quite.') + '</strong> ' + escapeHtml(cq.explanation);
      });
    });
  }

  /* ==================== 4. ADAPTIVE QUIZ ARENA ==================== */
  function launchTopicQuiz(topicId, mode) {
    var topic = DATA.getTopic(topicId);
    if (!topic) return;
    state.quizConfig.subjectId = topic.subjectId;
    state.quizConfig.topicId = topic.id;
    state.quizConfig.mode = mode || "adaptive";
    navigateTo("quiz");
    startQuizSession();
  }

  function renderQuizView() {
    if (state.activeQuiz) {
      el("quiz-setup").classList.add("hidden");
      if (state.activeQuiz.finished) {
        el("quiz-runner").classList.add("hidden");
        el("quiz-summary").classList.remove("hidden");
        renderQuizSummary();
      } else {
        el("quiz-summary").classList.add("hidden");
        el("quiz-runner").classList.remove("hidden");
        renderActiveQuestion();
      }
      return;
    }

    el("quiz-runner").classList.add("hidden");
    el("quiz-summary").classList.add("hidden");
    el("quiz-setup").classList.remove("hidden");
    renderQuizSetup();
  }

  function renderQuizSetup() {
    // 1. Subject cards
    el("quiz-subject-select").innerHTML = DATA.subjects.map(function (s) {
      var active = state.quizConfig.subjectId === s.id ? "active" : "";
      return '<button type="button" class="choice-card ' + active + '" data-qsubj="' + s.id + '">' +
        '<span style="font-size:1.35rem">' + s.icon + '</span>' +
        '<strong>' + escapeHtml(s.name) + '</strong>' +
        '<small class="muted-text">' + escapeHtml(s.tagline) + '</small>' +
      '</button>';
    }).join("");

    el("quiz-subject-select").querySelectorAll("[data-qsubj]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.quizConfig.subjectId = btn.getAttribute("data-qsubj");
        var first = DATA.getTopicsBySubject(state.quizConfig.subjectId)[0];
        if (first) state.quizConfig.topicId = first.id;
        renderQuizSetup();
      });
    });

    // 2. Topic cards
    var topics = DATA.getTopicsBySubject(state.quizConfig.subjectId);
    el("quiz-topic-select").innerHTML = topics.map(function (t) {
      var m = ADAPTIVE.getTopicMastery(state.user, t);
      var active = state.quizConfig.topicId === t.id ? "active" : "";
      return '<button type="button" class="choice-card ' + active + '" data-qtopic="' + t.id + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;width:100%">' +
          '<span class="diff-badge diff-' + m.recommendedTier + '">' + m.recommendedTier + '</span>' +
          '<small class="muted-text">' + m.masteryPct + '% mastery</small>' +
        '</div>' +
        '<strong>' + escapeHtml(t.title) + '</strong>' +
      '</button>';
    }).join("");

    el("quiz-topic-select").querySelectorAll("[data-qtopic]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.quizConfig.topicId = btn.getAttribute("data-qtopic");
        renderQuizSetup();
      });
    });

    // 3. Difficulty pills
    document.querySelectorAll("#quiz-difficulty-select .diff-option").forEach(function (opt) {
      opt.classList.toggle("active", opt.getAttribute("data-diff") === state.quizConfig.mode);
    });

    var selectedTopic = DATA.getTopic(state.quizConfig.topicId);
    var m = ADAPTIVE.getTopicMastery(state.user, selectedTopic);
    var countText = state.quizConfig.mode === "adaptive" ? "5 Adaptive Questions (starting at " + m.recommendedTier.toUpperCase() + ")" : "3 " + state.quizConfig.mode.toUpperCase() + " Questions";
    el("quiz-preview-meta").innerHTML = '<strong>Selected:</strong> ' + escapeHtml(selectedTopic.title) + ' • ' + countText;
  }

  function startQuizSession() {
    var topic = DATA.getTopic(state.quizConfig.topicId);
    var mode = state.quizConfig.mode;
    var m = ADAPTIVE.getTopicMastery(state.user, topic);

    var startTier = mode === "adaptive" ? m.recommendedTier : mode;
    var totalQuestions = mode === "adaptive" ? 5 : 3;

    var firstQ;
    if (mode === "adaptive") {
      firstQ = ADAPTIVE.pickNextAdaptiveQuestion(topic, startTier, []);
    } else {
      firstQ = topic.questions.filter(function (q) { return q.difficulty === mode; })[0] || topic.questions[0];
    }

    state.activeQuiz = {
      topic: topic,
      mode: mode,
      totalQuestions: totalQuestions,
      currentIndex: 0,
      currentTier: startTier,
      peakDifficulty: startTier,
      askedIds: [firstQ.id],
      currentQuestion: firstQ,
      answered: false,
      selectedOption: null,
      streak: 0,
      correctCount: 0,
      xpEarned: 0,
      shiftMessage: "",
      diffBreakdown: {
        easy: { attempted: 0, correct: 0 },
        medium: { attempted: 0, correct: 0 },
        hard: { attempted: 0, correct: 0 }
      },
      finished: false
    };

    renderQuizView();
  }

  function renderActiveQuestion() {
    var qz = state.activeQuiz;
    var q = qz.currentQuestion;
    var pct = Math.round(((qz.currentIndex + (qz.answered ? 1 : 0)) / qz.totalQuestions) * 100);

    var optionsHtml = q.options.map(function (opt, idx) {
      var cls = "quiz-option-btn";
      if (qz.answered) {
        if (idx === q.correctIndex) cls += " correct";
        else if (idx === qz.selectedOption) cls += " wrong";
      } else if (idx === qz.selectedOption) {
        cls += " selected";
      }
      return '<button type="button" class="' + cls + '" data-opt-idx="' + idx + '"' + (qz.answered ? ' disabled' : '') + '>' +
        '<span class="option-key">' + String.fromCharCode(65 + idx) + '</span>' +
        '<span>' + escapeHtml(opt) + '</span>' +
      '</button>';
    }).join("");

    var feedbackHtml = "";
    if (qz.answered) {
      var isCorrect = qz.selectedOption === q.correctIndex;
      feedbackHtml =
        '<div class="feedback-banner ' + (isCorrect ? 'is-correct' : 'is-wrong') + '">' +
          '<strong>' + (isCorrect ? '✅ Spot on! +' + qz.lastQuestionXp + ' XP' : '❌ Incorrect — here is why:') + '</strong>' +
          '<p style="margin:6px 0 0">' + escapeHtml(q.explanation) + '</p>' +
          (qz.shiftMessage ? '<div class="adaptive-shift-pill">🤖 ' + escapeHtml(qz.shiftMessage) + '</div>' : '') +
        '</div>';
    }

    el("quiz-runner").innerHTML =
      '<div class="quiz-runner-card">' +
        '<div class="quiz-top-meta">' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
            '<button class="btn btn-ghost btn-sm" id="quit-quiz-btn">✕ Exit</button>' +
            '<strong>' + escapeHtml(qz.topic.title) + '</strong>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px">' +
            '<span class="diff-badge diff-' + q.difficulty + '">' + q.difficulty + '</span>' +
            '<span class="stat-pill">Question ' + (qz.currentIndex + 1) + ' / ' + qz.totalQuestions + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="progress-bar-track"><div class="progress-bar-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="quiz-question-text">' + escapeHtml(q.prompt) + '</div>' +
        '<div class="quiz-options-list">' + optionsHtml + '</div>' +
        feedbackHtml +
        '<div class="quiz-actions-bar">' +
          '<button type="button" class="btn btn-outline btn-sm" id="quiz-ai-hint-btn">🤖 Ask AI Hint</button>' +
          (!qz.answered
            ? '<span class="muted-text" style="font-size:0.82rem">Select an option for instant feedback</span>'
            : '<button type="button" class="btn btn-primary" id="quiz-next-btn">' +
                (qz.currentIndex + 1 >= qz.totalQuestions ? 'Finish &amp; View Results 🏆' : 'Next Question →') +
              '</button>') +
        '</div>' +
      '</div>';

    el("quit-quiz-btn").addEventListener("click", function () {
      state.activeQuiz = null;
      renderQuizView();
    });

    el("quiz-ai-hint-btn").addEventListener("click", function () {
      openDrawerAndAsk("Give me a hint for this question");
    });

    el("quiz-runner").querySelectorAll("[data-opt-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        submitQuizAnswer(Number(btn.getAttribute("data-opt-idx")));
      });
    });

    if (el("quiz-next-btn")) {
      el("quiz-next-btn").addEventListener("click", advanceQuiz);
    }
  }

  function submitQuizAnswer(optionIdx) {
    var qz = state.activeQuiz;
    if (!qz || qz.answered) return;

    var q = qz.currentQuestion;
    var isCorrect = optionIdx === q.correctIndex;
    qz.answered = true;
    qz.selectedOption = optionIdx;
    qz.diffBreakdown[q.difficulty].attempted += 1;

    var baseXp = q.difficulty === "hard" ? 30 : q.difficulty === "medium" ? 20 : 12;
    var hasNextQuestion = qz.currentIndex + 1 < qz.totalQuestions;
    qz.shiftMessage = "";

    if (isCorrect) {
      qz.correctCount += 1;
      qz.streak += 1;
      qz.diffBreakdown[q.difficulty].correct += 1;
      var earned = baseXp + (qz.streak > 1 ? 5 : 0);
      qz.xpEarned += earned;
      qz.lastQuestionXp = earned;

      if (qz.mode === "adaptive" && qz.currentTier !== "hard") {
        var steppedUp = ADAPTIVE.stepDifficulty(qz.currentTier, +1);
        if (steppedUp !== qz.currentTier) {
          qz.currentTier = steppedUp;
          if (steppedUp === "hard" || (steppedUp === "medium" && qz.peakDifficulty === "easy")) {
            qz.peakDifficulty = steppedUp;
          }
          if (hasNextQuestion) {
            qz.shiftMessage = "Adaptive Step-Up: Next question moves to " + steppedUp.toUpperCase() + " difficulty!";
          }
        }
      }
    } else {
      qz.streak = 0;
      qz.xpEarned += 4; // effort XP
      qz.lastQuestionXp = 0;

      if (qz.mode === "adaptive" && qz.currentTier !== "easy") {
        var steppedDown = ADAPTIVE.stepDifficulty(qz.currentTier, -1);
        if (steppedDown !== qz.currentTier) {
          qz.currentTier = steppedDown;
          if (hasNextQuestion) {
            qz.shiftMessage = "Adaptive Reinforcement: Adjusting next question to " + steppedDown.toUpperCase() + " to solidify concepts.";
          }
        }
      }
    }

    renderActiveQuestion();
  }

  function advanceQuiz() {
    var qz = state.activeQuiz;
    if (!qz) return;

    if (qz.currentIndex + 1 >= qz.totalQuestions) {
      var scorePct = Math.round((qz.correctCount / qz.totalQuestions) * 100);
      STORAGE.recordQuizSession(state.user, {
        topicId: qz.topic.id,
        topicTitle: qz.topic.title,
        subjectId: qz.topic.subjectId,
        mode: qz.mode,
        scorePct: scorePct,
        correct: qz.correctCount,
        total: qz.totalQuestions,
        peakDifficulty: qz.peakDifficulty,
        xpEarned: qz.xpEarned,
        diffBreakdown: qz.diffBreakdown
      });
      qz.scorePct = scorePct;
      qz.finished = true;
      updateShellHeader();
      showToast("Quiz complete! +" + qz.xpEarned + " XP earned", "success");
      renderQuizView();
      return;
    }

    qz.currentIndex += 1;
    qz.answered = false;
    qz.selectedOption = null;

    var nextQ;
    if (qz.mode === "adaptive") {
      nextQ = ADAPTIVE.pickNextAdaptiveQuestion(qz.topic, qz.currentTier, qz.askedIds);
    } else {
      var sameDiff = qz.topic.questions.filter(function (item) {
        return item.difficulty === qz.mode && qz.askedIds.indexOf(item.id) === -1;
      });
      nextQ = sameDiff[0] || ADAPTIVE.pickNextAdaptiveQuestion(qz.topic, qz.mode, qz.askedIds);
    }

    qz.currentQuestion = nextQ;
    qz.askedIds.push(nextQ.id);
    renderActiveQuestion();
  }

  function renderQuizSummary() {
    var qz = state.activeQuiz;
    var m = ADAPTIVE.getTopicMastery(state.user, qz.topic);
    var advice = qz.scorePct >= 80
      ? "Outstanding mastery! Your adaptive tier for " + qz.topic.title + " is now " + m.recommendedTier.toUpperCase() + "."
      : "Good effort! Reviewing the lesson notes before another adaptive run will boost your score.";

    el("quiz-summary").innerHTML =
      '<div class="quiz-summary-card">' +
        '<div class="summary-score-ring"><strong>' + qz.scorePct + '%</strong><span>Score</span></div>' +
        '<h2 style="margin:0 0 8px">' + escapeHtml(qz.topic.title) + ' Complete!</h2>' +
        '<p class="muted-text" style="max-width:520px;margin:0 auto">' + escapeHtml(advice) + '</p>' +
        '<div class="summary-stats-row">' +
          '<div class="summary-stat-box"><span class="kpi-label">Correct</span><strong>' + qz.correctCount + ' / ' + qz.totalQuestions + '</strong></div>' +
          '<div class="summary-stat-box"><span class="kpi-label">XP Earned</span><strong>+' + qz.xpEarned + ' XP</strong></div>' +
          '<div class="summary-stat-box"><span class="kpi-label">Peak Tier</span><strong style="text-transform:uppercase">' + qz.peakDifficulty + '</strong></div>' +
        '</div>' +
        '<div style="display:flex;justify-content:center;flex-wrap:wrap;gap:10px">' +
          '<button class="btn btn-outline" id="summary-review-lesson">📖 Review Lesson</button>' +
          '<button class="btn btn-primary" id="summary-retry-quiz">⚡ Practice Again</button>' +
          '<button class="btn btn-outline" id="summary-view-charts">📈 View Progress Charts</button>' +
        '</div>' +
      '</div>';

    el("summary-review-lesson").addEventListener("click", function () {
      var topicId = qz.topic.id;
      var lessonId = qz.topic.lessons[0].id;
      state.activeQuiz = null;
      openLesson(topicId, lessonId);
    });
    el("summary-retry-quiz").addEventListener("click", function () {
      startQuizSession();
    });
    el("summary-view-charts").addEventListener("click", function () {
      state.activeQuiz = null;
      navigateTo("progress");
    });
  }

  /* ==================== 5. PROGRESS & CHARTS VIEW ==================== */
  function renderProgressView() {
    var user = state.user;
    var summary = ADAPTIVE.getOverallSummary(user);
    var recs = ADAPTIVE.getRecommendations(user, 3);

    el("progress-kpis").innerHTML =
      kpiCard("🎯", "kpi-purple", "Overall Mastery", summary.overallMastery + "%", "Weighted lessons + quizzes") +
      kpiCard("📈", "kpi-blue", "Accuracy Rate", summary.overallAccuracy + "%", summary.totalQuestionsAnswered + " total attempts") +
      kpiCard("📖", "kpi-cyan", "Lessons Read", summary.lessonsCompleted + " / " + summary.totalLessons, "Completed with self-checks") +
      kpiCard("✨", "kpi-green", "Experience Points", String(user.progress.xp), user.progress.streakDays + " day active streak");

    renderRecommendationList("progress-recommendations", recs);

    // Topic Mastery Matrix Table
    var rowsHtml = DATA.topics.map(function (t) {
      var s = DATA.getSubject(t.subjectId);
      var m = ADAPTIVE.getTopicMastery(user, t);
      return '<tr>' +
        '<td><strong>' + escapeHtml(t.title) + '</strong></td>' +
        '<td>' + s.icon + ' ' + escapeHtml(s.name) + '</td>' +
        '<td><span class="diff-badge diff-' + m.recommendedTier + '">' + m.recommendedTier + '</span></td>' +
        '<td>' + (m.accuracy !== null ? m.accuracy + '% (' + m.correct + '/' + m.attempted + ')' : '—') + '</td>' +
        '<td>' + m.lessonsDone + ' / ' + m.lessonsTotal + '</td>' +
        '<td><div style="display:flex;align-items:center;gap:8px;min-width:120px"><div class="progress-bar-track" style="flex:1"><div class="progress-bar-fill" style="width:' + m.masteryPct + '%"></div></div><strong>' + m.masteryPct + '%</strong></div></td>' +
        '<td><span class="status-badge ' + m.status.badgeClass + '">' + m.status.label + '</span></td>' +
      '</tr>';
    }).join("");

    el("topic-matrix-table").innerHTML =
      '<table class="data-table"><thead><tr><th>Topic</th><th>Subject</th><th>Tier</th><th>Quiz Accuracy</th><th>Lessons</th><th>Mastery</th><th>Status</th></tr></thead><tbody>' + rowsHtml + '</tbody></table>';

    // Quiz History Table
    var hist = user.progress.quizHistory.slice().reverse();
    if (hist.length === 0) {
      el("quiz-history-table").innerHTML = '<p class="muted-text">No quiz sessions recorded yet. Start an Adaptive Quiz to see your history here!</p>';
    } else {
      var histRows = hist.map(function (h) {
        var t = DATA.getTopic(h.topicId);
        var s = DATA.getSubject(h.subjectId);
        return '<tr>' +
          '<td><strong>' + escapeHtml(t ? t.title : h.topicId) + '</strong></td>' +
          '<td>' + s.icon + ' ' + escapeHtml(s.name) + '</td>' +
          '<td style="text-transform:capitalize">' + escapeHtml(h.mode) + '</td>' +
          '<td><strong>' + h.scorePct + '%</strong> (' + h.correct + '/' + h.total + ')</td>' +
          '<td><span class="diff-badge diff-' + h.peakDifficulty + '">' + h.peakDifficulty + '</span></td>' +
          '<td>+' + h.xpEarned + ' XP</td>' +
          '<td class="muted-text">' + formatTimeAgo(h.timestamp) + '</td>' +
        '</tr>';
      }).join("");
      el("quiz-history-table").innerHTML =
        '<table class="data-table"><thead><tr><th>Topic</th><th>Subject</th><th>Mode</th><th>Score</th><th>Peak Tier</th><th>XP</th><th>When</th></tr></thead><tbody>' + histRows + '</tbody></table>';
    }

    // Render all 3 Canvas Charts
    var subjectChartData = DATA.subjects.map(function (s) {
      var sm = ADAPTIVE.getSubjectMastery(user, s.id);
      return { subjectId: s.id, label: s.name, masteryPct: sm.masteryPct };
    });

    requestAnimationFrame(function () {
      CHARTS.renderSubjectMasteryChart("subject-bar-chart", subjectChartData);
      CHARTS.renderAccuracyTrendChart("accuracy-line-chart", user.progress.quizHistory);
      CHARTS.renderDifficultyChart("difficulty-donut-chart", user.progress.difficultyStats);
    });
  }

  /* ==================== 6. LOOPAI ASSISTANT & DRAWER ==================== */
  function getAiContext() {
    var ctx = { user: state.user };
    if (state.activeLessonCtx) {
      ctx.activeLesson = state.activeLessonCtx.lesson;
      ctx.activeTier = ADAPTIVE.getTopicMastery(state.user, state.activeLessonCtx.topic).recommendedTier;
    }
    if (state.activeQuiz && !state.activeQuiz.finished) {
      ctx.activeQuestion = state.activeQuiz.currentQuestion;
    }
    return ctx;
  }

  function sendChatMessage(text) {
    var trimmed = (text || "").trim();
    if (!trimmed || !state.user) return;
    state.chatMessages.push({ role: "user", text: trimmed });
    var reply = ASSISTANT.generateReply(trimmed, getAiContext());
    state.chatMessages.push({ role: "bot", text: reply });
    renderChatMessages();
  }

  function renderChatMessages() {
    var html = state.chatMessages.map(function (m) {
      return '<div class="ai-msg ' + (m.role === "user" ? "ai-msg-user" : "ai-msg-bot") + '">' + escapeHtml(m.text) + '</div>';
    }).join("");

    [el("ai-full-messages"), el("ai-drawer-messages")].forEach(function (box) {
      if (box) {
        box.innerHTML = html;
        box.scrollTop = box.scrollHeight;
      }
    });

    // Dynamic prompt chips
    var chips = [
      "Make my study plan",
      "Mini practice question",
      state.activeQuiz && !state.activeQuiz.finished ? "Give me a hint" : "Explain Big-O",
      state.activeLessonCtx ? "Summarize this lesson" : "Explain Quadratics"
    ];

    [el("ai-full-chips"), el("ai-drawer-chips")].forEach(function (wrap) {
      if (!wrap) return;
      wrap.innerHTML = chips.map(function (c) {
        return '<button type="button" class="ai-chip">' + escapeHtml(c) + '</button>';
      }).join("");
      wrap.querySelectorAll(".ai-chip").forEach(function (btn) {
        btn.addEventListener("click", function () { sendChatMessage(btn.textContent); });
      });
    });
  }

  function renderAssistantFullView() {
    var user = state.user;
    var summary = ADAPTIVE.getOverallSummary(user);
    var recs = ADAPTIVE.getRecommendations(user, 2);
    el("ai-context-badge").textContent = "Context: " + user.name + " • " + summary.overallMastery + "% Overall Mastery";
    el("ai-student-snapshot").innerHTML =
      '<div><strong>Student:</strong> ' + escapeHtml(user.name) + ' (' + escapeHtml(user.level) + ')</div>' +
      '<div><strong>Overall Mastery:</strong> ' + summary.overallMastery + '%</div>' +
      '<div><strong>Top Focus:</strong> ' + escapeHtml(recs[0].topic.title) + '</div>' +
      '<div><strong>Second Focus:</strong> ' + escapeHtml(recs[1].topic.title) + '</div>';
    renderChatMessages();
  }

  function openDrawerAndAsk(prompt) {
    el("ai-drawer").classList.remove("hidden");
    el("ai-drawer-context").textContent = state.activeQuiz && !state.activeQuiz.finished
      ? "Quiz Hint Mode"
      : state.activeLessonCtx
        ? "Lesson: " + state.activeLessonCtx.lesson.title
        : "Adaptive Helper";
    renderChatMessages();
    if (prompt) sendChatMessage(prompt);
  }

  /* ==================== GLOBAL EVENT BINDINGS ==================== */
  function bindGlobalEvents() {
    // Sidebar navigation buttons
    document.querySelectorAll("[data-nav]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        navigateTo(btn.getAttribute("data-nav"));
      });
    });

    // Mobile sidebar drawer
    el("open-sidebar-btn").addEventListener("click", function () {
      el("sidebar").classList.add("open");
      el("sidebar-overlay").classList.remove("hidden");
    });
    el("close-sidebar-btn").addEventListener("click", function () {
      el("sidebar").classList.remove("open");
      el("sidebar-overlay").classList.add("hidden");
    });
    el("sidebar-overlay").addEventListener("click", function () {
      el("sidebar").classList.remove("open");
      el("sidebar-overlay").classList.add("hidden");
    });

    // Logout & Reset
    el("logout-btn").addEventListener("click", function () {
      STORAGE.logout();
      state.user = null;
      state.activeLessonCtx = null;
      state.activeQuiz = null;
      el("login-form").reset();
      el("register-form").reset();
      if (switchAuthTabFn) switchAuthTabFn("login");
      el("ai-drawer").classList.add("hidden");
      el("app-shell").classList.add("hidden");
      el("auth-view").classList.remove("hidden");
      window.scrollTo(0, 0);
      showToast("Signed out safely.", "info");
    });

    el("reset-demo-btn").addEventListener("click", function () {
      if (!state.user) return;
      state.user = STORAGE.resetCurrentUser(state.user);
      state.activeLessonCtx = null;
      state.activeQuiz = null;
      updateShellHeader();
      navigateTo(state.currentView);
      showToast("Student progress has been reset.", "info");
    });

    // Learning paths subject filter
    el("paths-subject-filter").querySelectorAll(".filter-pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        state.pathsFilter = pill.getAttribute("data-subject");
        renderPaths();
      });
    });

    // Subjects catalog filter & search
    el("subjects-filter").querySelectorAll(".filter-pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        state.subjectsFilter = pill.getAttribute("data-subject");
        state.activeLessonCtx = null;
        renderSubjectsView();
      });
    });

    el("lesson-search-input").addEventListener("input", function (e) {
      state.lessonSearch = e.target.value;
      state.activeLessonCtx = null;
      renderSubjectsView();
    });

    // Quiz difficulty mode buttons
    el("quiz-difficulty-select").querySelectorAll(".diff-option").forEach(function (opt) {
      opt.addEventListener("click", function () {
        state.quizConfig.mode = opt.getAttribute("data-diff");
        renderQuizSetup();
      });
    });

    el("start-quiz-btn").addEventListener("click", startQuizSession);

    // Quick AI Drawer toggles & forms
    el("quick-ai-toggle").addEventListener("click", function () {
      var isHidden = el("ai-drawer").classList.contains("hidden");
      if (isHidden) openDrawerAndAsk();
      else el("ai-drawer").classList.add("hidden");
    });
    el("close-ai-drawer").addEventListener("click", function () {
      el("ai-drawer").classList.add("hidden");
    });

    el("ai-full-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var input = el("ai-full-input");
      sendChatMessage(input.value);
      input.value = "";
    });

    el("ai-drawer-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var input = el("ai-drawer-input");
      sendChatMessage(input.value);
      input.value = "";
    });

    document.querySelectorAll(".ai-quick-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        sendChatMessage(btn.getAttribute("data-prompt"));
      });
    });

    // Re-draw charts cleanly on window resize
    var resizeTimer = null;
    window.addEventListener("resize", function () {
      if (!state.user) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (state.currentView === "dashboard") {
          CHARTS.renderAccuracyTrendChart("dash-trend-chart", state.user.progress.quizHistory);
        } else if (state.currentView === "progress") {
          var subjectChartData = DATA.subjects.map(function (s) {
            return { subjectId: s.id, label: s.name, masteryPct: ADAPTIVE.getSubjectMastery(state.user, s.id).masteryPct };
          });
          CHARTS.renderSubjectMasteryChart("subject-bar-chart", subjectChartData);
          CHARTS.renderAccuracyTrendChart("accuracy-line-chart", state.user.progress.quizHistory);
          CHARTS.renderDifficultyChart("difficulty-donut-chart", state.user.progress.difficultyStats);
        }
      }, 150);
    });
  }

  /* ==================== BOOTSTRAP ==================== */
  document.addEventListener("DOMContentLoaded", function () {
    initAuth();
    bindGlobalEvents();
    var existingUser = STORAGE.getActiveUser();
    if (existingUser) {
      enterApp(existingUser);
    }
  });
})();
