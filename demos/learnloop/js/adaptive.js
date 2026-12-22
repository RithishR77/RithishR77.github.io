/* ==========================================================================
   LearnLoop Adaptive Personalization & Recommendation Engine
   ========================================================================== */

window.LearnLoop = window.LearnLoop || {};

window.LearnLoop.ADAPTIVE = (function () {
  var TIER_ORDER = ["easy", "medium", "hard"];

  function getTopicMastery(user, topic) {
    var p = user.progress;
    var stats = p.topicStats[topic.id];
    var lessonsTotal = topic.lessons.length;
    var lessonsDone = topic.lessons.filter(function (l) {
      return p.completedLessons.indexOf(l.id) !== -1;
    }).length;

    var attempted = stats ? stats.attempted : 0;
    var correct = stats ? stats.correct : 0;
    var accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : null;

    // Combined mastery: 35% lesson completion + 65% quiz accuracy (scaled by confidence)
    var lessonScore = (lessonsDone / Math.max(1, lessonsTotal)) * 35;
    var quizScore = accuracy !== null ? (accuracy / 100) * 65 * Math.min(1, attempted / 4) : 0;
    var masteryPct = Math.round(lessonScore + quizScore);

    var recommendedTier = "easy";
    if (stats && stats.currentTier) {
      recommendedTier = stats.currentTier;
    } else if (accuracy !== null) {
      if (accuracy >= 80) recommendedTier = "hard";
      else if (accuracy >= 58) recommendedTier = "medium";
    }

    var status = { code: "next", label: "Up Next", badgeClass: "status-next" };
    if (attempted > 0 && accuracy < 65) {
      status = { code: "focus", label: "Needs Focus", badgeClass: "status-focus" };
    } else if (masteryPct >= 85 && lessonsDone === lessonsTotal) {
      status = { code: "mastered", label: "Mastered", badgeClass: "status-mastered" };
    } else if (attempted > 0 && accuracy >= 65) {
      status = { code: "levelup", label: "Ready to Level Up", badgeClass: "status-levelup" };
    }

    return {
      topicId: topic.id,
      attempted: attempted,
      correct: correct,
      accuracy: accuracy,
      lessonsDone: lessonsDone,
      lessonsTotal: lessonsTotal,
      masteryPct: masteryPct,
      recommendedTier: recommendedTier,
      status: status
    };
  }

  function getSubjectMastery(user, subjectId) {
    var topics = window.LearnLoop.DATA.getTopicsBySubject(subjectId);
    var sum = 0;
    var totalAttempted = 0;
    var totalCorrect = 0;
    var lessonsDone = 0;
    var lessonsTotal = 0;

    topics.forEach(function (t) {
      var m = getTopicMastery(user, t);
      sum += m.masteryPct;
      totalAttempted += m.attempted;
      totalCorrect += m.correct;
      lessonsDone += m.lessonsDone;
      lessonsTotal += m.lessonsTotal;
    });

    var avgMastery = Math.round(sum / Math.max(1, topics.length));
    var avgAccuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : null;
    var tier = "easy";
    if (avgMastery >= 78) tier = "hard";
    else if (avgMastery >= 45) tier = "medium";

    return {
      subjectId: subjectId,
      masteryPct: avgMastery,
      accuracy: avgAccuracy,
      lessonsDone: lessonsDone,
      lessonsTotal: lessonsTotal,
      recommendedTier: tier
    };
  }

  function getOverallSummary(user) {
    var DATA = window.LearnLoop.DATA;
    var totalMastery = 0;
    DATA.topics.forEach(function (t) {
      totalMastery += getTopicMastery(user, t).masteryPct;
    });
    var overallMastery = Math.round(totalMastery / DATA.topics.length);

    var totalAttempted = 0;
    var totalCorrect = 0;
    Object.keys(user.progress.difficultyStats).forEach(function (d) {
      totalAttempted += user.progress.difficultyStats[d].attempted;
      totalCorrect += user.progress.difficultyStats[d].correct;
    });
    var overallAccuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

    return {
      overallMastery: overallMastery,
      overallAccuracy: overallAccuracy,
      quizzesCompleted: user.progress.quizHistory.length,
      lessonsCompleted: user.progress.completedLessons.length,
      totalLessons: DATA.topics.reduce(function (acc, t) { return acc + t.lessons.length; }, 0),
      totalQuestionsAnswered: totalAttempted
    };
  }

  function getRecommendations(user, limit) {
    var DATA = window.LearnLoop.DATA;
    var preferred = user.progress.preferredSubject;
    var scored = DATA.topics.map(function (topic) {
      var m = getTopicMastery(user, topic);
      var subj = DATA.getSubject(topic.subjectId);
      var priority = 0;
      var reason = "";
      var actionType = "quiz"; // "lesson" or "quiz"
      var targetDifficulty = m.recommendedTier;

      if (m.attempted > 0 && m.accuracy < 65) {
        priority = 100 + (65 - m.accuracy);
        reason = "Recent accuracy is " + m.accuracy + "%. Revisit the lesson and reinforce with " + m.recommendedTier.toUpperCase() + " practice.";
        actionType = m.lessonsDone < m.lessonsTotal ? "lesson" : "quiz";
      } else if (m.attempted === 0) {
        priority = 75 + (topic.subjectId === preferred ? 15 : 0) - topic.order * 2;
        reason = "Not started yet. Begin your " + subj.name + " path with the core lesson and an adaptive warm-up.";
        actionType = "lesson";
        targetDifficulty = "easy";
      } else if (m.masteryPct < 85) {
        priority = 55 + (85 - m.masteryPct) * 0.4;
        var nextTier = m.recommendedTier === "easy" ? "medium" : "hard";
        reason = "Strong " + m.accuracy + "% accuracy! Push toward mastery with " + nextTier.toUpperCase() + " challenges.";
        actionType = "quiz";
        targetDifficulty = nextTier;
      } else {
        priority = 15;
        reason = "Mastered (" + m.masteryPct + "%). Keep sharp with an occasional Hard challenge.";
        actionType = "quiz";
        targetDifficulty = "hard";
      }

      return {
        topic: topic,
        subject: subj,
        mastery: m,
        priority: priority,
        reason: reason,
        actionType: actionType,
        targetDifficulty: targetDifficulty
      };
    });

    scored.sort(function (a, b) {
      return b.priority - a.priority;
    });

    return limit ? scored.slice(0, limit) : scored;
  }

  function stepDifficulty(currentTier, direction) {
    var idx = TIER_ORDER.indexOf(currentTier);
    if (idx === -1) idx = 0;
    var nextIdx = Math.max(0, Math.min(TIER_ORDER.length - 1, idx + direction));
    return TIER_ORDER[nextIdx];
  }

  function pickNextAdaptiveQuestion(topic, targetTier, askedIds) {
    var available = topic.questions.filter(function (q) {
      return askedIds.indexOf(q.id) === -1;
    });
    if (available.length === 0) return null;

    var exact = available.filter(function (q) { return q.difficulty === targetTier; });
    if (exact.length > 0) return exact[0];

    // Fallback to nearest available difficulty
    var tierIdx = TIER_ORDER.indexOf(targetTier);
    available.sort(function (a, b) {
      return Math.abs(TIER_ORDER.indexOf(a.difficulty) - tierIdx) - Math.abs(TIER_ORDER.indexOf(b.difficulty) - tierIdx);
    });
    return available[0];
  }

  return {
    getTopicMastery: getTopicMastery,
    getSubjectMastery: getSubjectMastery,
    getOverallSummary: getOverallSummary,
    getRecommendations: getRecommendations,
    stepDifficulty: stepDifficulty,
    pickNextAdaptiveQuestion: pickNextAdaptiveQuestion
  };
})();
