/* ==========================================================================
   LearnLoop LocalStorage Persistence & Student Auth
   ========================================================================== */

window.LearnLoop = window.LearnLoop || {};

window.LearnLoop.STORAGE = (function () {
  var USERS_KEY = "learnloop_users_v1";
  var SESSION_KEY = "learnloop_active_email_v1";

  function createEmptyProgress(preferredSubject) {
    return {
      xp: 0,
      streakDays: 1,
      preferredSubject: preferredSubject || "math",
      completedLessons: [],
      topicStats: {},
      difficultyStats: {
        easy: { attempted: 0, correct: 0 },
        medium: { attempted: 0, correct: 0 },
        hard: { attempted: 0, correct: 0 }
      },
      quizHistory: [],
      activityLog: []
    };
  }

  function createDemoUser() {
    return {
      name: "Alex Rivera",
      email: "alex@learnloop.edu",
      password: "demo123",
      level: "High School",
      isDemo: true,
      progress: {
        xp: 540,
        streakDays: 5,
        preferredSubject: "cs",
        completedLessons: [
          "math-linear-1",
          "math-linear-2",
          "sci-motion-1",
          "cs-algo-1",
          "cs-ds-1"
        ],
        topicStats: {
          "math-linear": { attempted: 6, correct: 5, currentTier: "hard", lastAccuracy: 83, lastPracticed: Date.now() - 86400000 * 3 },
          "math-quadratics": { attempted: 5, correct: 2, currentTier: "easy", lastAccuracy: 40, lastPracticed: Date.now() - 86400000 * 2 },
          "sci-motion": { attempted: 5, correct: 4, currentTier: "medium", lastAccuracy: 80, lastPracticed: Date.now() - 86400000 * 2 },
          "sci-chem": { attempted: 4, correct: 2, currentTier: "easy", lastAccuracy: 50, lastPracticed: Date.now() - 86400000 },
          "cs-algo": { attempted: 6, correct: 5, currentTier: "hard", lastAccuracy: 83, lastPracticed: Date.now() - 43200000 },
          "cs-ds": { attempted: 5, correct: 4, currentTier: "medium", lastAccuracy: 80, lastPracticed: Date.now() - 21600000 }
        },
        difficultyStats: {
          easy: { attempted: 12, correct: 10 },
          medium: { attempted: 13, correct: 8 },
          hard: { attempted: 6, correct: 4 }
        },
        quizHistory: [
          { id: "qh-1", topicId: "math-linear", subjectId: "math", mode: "adaptive", scorePct: 83, correct: 5, total: 6, peakDifficulty: "hard", xpEarned: 95, timestamp: Date.now() - 86400000 * 4 },
          { id: "qh-2", topicId: "math-quadratics", subjectId: "math", mode: "adaptive", scorePct: 40, correct: 2, total: 5, peakDifficulty: "medium", xpEarned: 45, timestamp: Date.now() - 86400000 * 3 },
          { id: "qh-3", topicId: "sci-motion", subjectId: "science", mode: "medium", scorePct: 80, correct: 4, total: 5, peakDifficulty: "medium", xpEarned: 85, timestamp: Date.now() - 86400000 * 2 },
          { id: "qh-4", topicId: "sci-chem", subjectId: "science", mode: "adaptive", scorePct: 50, correct: 2, total: 4, peakDifficulty: "medium", xpEarned: 50, timestamp: Date.now() - 86400000 },
          { id: "qh-5", topicId: "cs-algo", subjectId: "cs", mode: "adaptive", scorePct: 83, correct: 5, total: 6, peakDifficulty: "hard", xpEarned: 110, timestamp: Date.now() - 43200000 },
          { id: "qh-6", topicId: "cs-ds", subjectId: "cs", mode: "adaptive", scorePct: 80, correct: 4, total: 5, peakDifficulty: "medium", xpEarned: 90, timestamp: Date.now() - 21600000 }
        ],
        activityLog: [
          { type: "quiz", label: "Completed Data Structures & Recursion Quiz (80%)", xp: 90, timestamp: Date.now() - 21600000 },
          { type: "lesson", label: "Finished Lesson: Stacks, Queues & Hash Tables", xp: 25, timestamp: Date.now() - 25000000 },
          { type: "quiz", label: "Completed Algorithms & Time Complexity Quiz (83%)", xp: 110, timestamp: Date.now() - 43200000 },
          { type: "quiz", label: "Completed Atomic Structure Quiz (50%)", xp: 50, timestamp: Date.now() - 86400000 }
        ]
      }
    };
  }

  function loadUsers() {
    try {
      var raw = localStorage.getItem(USERS_KEY);
      if (!raw) {
        var initial = {};
        var demo = createDemoUser();
        initial[demo.email] = demo;
        localStorage.setItem(USERS_KEY, JSON.stringify(initial));
        return initial;
      }
      return JSON.parse(raw);
    } catch (e) {
      var fallback = {};
      var d = createDemoUser();
      fallback[d.email] = d;
      return fallback;
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function getActiveUser() {
    var email = localStorage.getItem(SESSION_KEY);
    if (!email) return null;
    var users = loadUsers();
    return users[email] || null;
  }

  function setActiveSession(email) {
    if (email) {
      localStorage.setItem(SESSION_KEY, email.toLowerCase());
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }

  function registerUser(details) {
    var email = (details.email || "").trim().toLowerCase();
    var name = (details.name || "").trim();
    var password = details.password || "";
    if (!name || name.length < 2) {
      return { ok: false, error: "Please enter your full name (at least 2 characters)." };
    }
    if (!email || email.indexOf("@") === -1) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (password.length < 6) {
      return { ok: false, error: "Password must be at least 6 characters long." };
    }

    var users = loadUsers();
    if (users[email]) {
      return { ok: false, error: "An account with that email already exists. Try signing in." };
    }

    var user = {
      name: name,
      email: email,
      password: password,
      level: details.level || "High School",
      isDemo: false,
      progress: createEmptyProgress(details.preferredSubject || "math")
    };
    user.progress.activityLog.push({
      type: "account",
      label: "Joined LearnLoop Adaptive Platform",
      xp: 0,
      timestamp: Date.now()
    });
    users[email] = user;
    saveUsers(users);
    setActiveSession(email);
    return { ok: true, user: user };
  }

  function loginUser(emailInput, password) {
    var email = (emailInput || "").trim().toLowerCase();
    var users = loadUsers();
    var user = users[email];
    if (!user) {
      return { ok: false, error: "No student account found for that email." };
    }
    if (user.password !== password) {
      return { ok: false, error: "Incorrect password. Please try again." };
    }
    setActiveSession(email);
    return { ok: true, user: user };
  }

  function loginDemo() {
    var users = loadUsers();
    if (!users["alex@learnloop.edu"]) {
      users["alex@learnloop.edu"] = createDemoUser();
      saveUsers(users);
    }
    setActiveSession("alex@learnloop.edu");
    return users["alex@learnloop.edu"];
  }

  function logout() {
    setActiveSession(null);
  }

  function saveUserProgress(user) {
    var users = loadUsers();
    users[user.email] = user;
    saveUsers(users);
  }

  function markLessonComplete(user, lessonId, lessonTitle) {
    if (user.progress.completedLessons.indexOf(lessonId) === -1) {
      user.progress.completedLessons.push(lessonId);
      user.progress.xp += 25;
      user.progress.activityLog.unshift({
        type: "lesson",
        label: "Completed Lesson: " + lessonTitle,
        xp: 25,
        timestamp: Date.now()
      });
      user.progress.activityLog = user.progress.activityLog.slice(0, 20);
      saveUserProgress(user);
      return true;
    }
    return false;
  }

  function recordQuizSession(user, result) {
    var p = user.progress;
    p.xp += result.xpEarned;

    var ts = p.topicStats[result.topicId] || {
      attempted: 0,
      correct: 0,
      currentTier: "easy",
      lastAccuracy: 0,
      lastPracticed: Date.now()
    };
    ts.attempted += result.total;
    ts.correct += result.correct;
    ts.lastAccuracy = result.scorePct;
    ts.lastPracticed = Date.now();

    // Update topic's adaptive tier based on cumulative accuracy and session score
    var overallAcc = Math.round((ts.correct / Math.max(1, ts.attempted)) * 100);
    if (overallAcc >= 80 && result.scorePct >= 75) {
      ts.currentTier = "hard";
    } else if (overallAcc >= 58 || result.scorePct >= 60) {
      ts.currentTier = "medium";
    } else {
      ts.currentTier = "easy";
    }
    p.topicStats[result.topicId] = ts;

    // Accumulate difficulty breakdown
    Object.keys(result.diffBreakdown).forEach(function (d) {
      p.difficultyStats[d].attempted += result.diffBreakdown[d].attempted;
      p.difficultyStats[d].correct += result.diffBreakdown[d].correct;
    });

    p.quizHistory.push({
      id: "qh-" + Date.now(),
      topicId: result.topicId,
      subjectId: result.subjectId,
      mode: result.mode,
      scorePct: result.scorePct,
      correct: result.correct,
      total: result.total,
      peakDifficulty: result.peakDifficulty,
      xpEarned: result.xpEarned,
      timestamp: Date.now()
    });

    p.activityLog.unshift({
      type: "quiz",
      label: "Completed " + result.topicTitle + " Quiz (" + result.scorePct + "%)",
      xp: result.xpEarned,
      timestamp: Date.now()
    });
    p.activityLog = p.activityLog.slice(0, 20);
    saveUserProgress(user);
  }

  function resetCurrentUser(user) {
    var users = loadUsers();
    if (user.isDemo || user.email === "alex@learnloop.edu") {
      users["alex@learnloop.edu"] = createDemoUser();
      saveUsers(users);
      return users["alex@learnloop.edu"];
    }
    user.progress = createEmptyProgress(user.progress.preferredSubject);
    user.progress.activityLog.push({
      type: "account",
      label: "Reset learning progress",
      xp: 0,
      timestamp: Date.now()
    });
    users[user.email] = user;
    saveUsers(users);
    return user;
  }

  return {
    getActiveUser: getActiveUser,
    registerUser: registerUser,
    loginUser: loginUser,
    loginDemo: loginDemo,
    logout: logout,
    markLessonComplete: markLessonComplete,
    recordQuizSession: recordQuizSession,
    resetCurrentUser: resetCurrentUser
  };
})();
