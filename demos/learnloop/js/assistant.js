/* ==========================================================================
   LearnLoop AI Learning Assistant ("LoopAI")
   Context-aware tutor reading student mastery, active lessons & quiz state
   ========================================================================== */

window.LearnLoop = window.LearnLoop || {};

window.LearnLoop.ASSISTANT = (function () {
  var KNOWLEDGE_BASE = [
    {
      keywords: ["linear", "slope", "y = mx", "intercept", "inequality", "perpendicular"],
      title: "Linear Equations & Slope-Intercept",
      answer: "In y = mx + b:\n• m is the slope = (y2 - y1) / (x2 - x1) (rise over run).\n• b is the y-intercept where x = 0.\n• Parallel lines share the same slope; perpendicular lines satisfy m1 * m2 = -1.\n• For inequalities: flip < or > whenever you multiply or divide by a negative number!"
    },
    {
      keywords: ["quadratic", "parabola", "discriminant", "vertex", "factor", "roots"],
      title: "Quadratics & Discriminant",
      answer: "For ax^2 + bx + c = 0:\n• Quadratic Formula: x = (-b ± sqrt(b^2 - 4ac)) / (2a).\n• Discriminant D = b^2 - 4ac tells root count: D > 0 -> 2 real roots, D = 0 -> 1 repeated root, D < 0 -> no real roots.\n• Parabola vertex x-coordinate is always h = -b / (2a)."
    },
    {
      keywords: ["probability", "permutation", "combination", "conditional", "factorial"],
      title: "Probability & Combinatorics",
      answer: "Quick rule of thumb:\n• Order matters (rankings, passwords) -> Permutation P(n,r) = n! / (n-r)!.\n• Order doesn't matter (teams, committees) -> Combination C(n,r) = n! / (r!(n-r)!).\n• Conditional probability: P(A|B) = P(A and B) / P(B).\n• For 'at least one', compute 1 - P(none)!"
    },
    {
      keywords: ["newton", "motion", "force", "inertia", "friction", "acceleration", "gravity", "mass", "weight"],
      title: "Newton's Laws & Forces",
      answer: "Newton's 3 Laws in action:\n1. Inertia: Objects keep constant velocity unless F_net != 0.\n2. F_net = m * a: Always subtract opposing friction before dividing by mass!\n3. Action-Reaction: Equal and opposite forces act on two DIFFERENT objects.\n• Remember: Mass (kg) stays constant everywhere; Weight = m * g changes with gravity."
    },
    {
      keywords: ["atom", "valence", "ionic", "covalent", "electron", "proton", "isotope", "bond", "chemistry"],
      title: "Atomic Structure & Bonding",
      answer: "Key Chemistry takeaways:\n• Protons define the element (atomic number Z). Mass number = protons + neutrons.\n• Valence electrons (outer shell) drive reactivity—atoms aim for a stable octet (8).\n• Ionic bond = metal transfers e- to nonmetal (e.g., NaCl).\n• Covalent bond = nonmetals share electron pairs (e.g., H2O, N2 triple bond)."
    },
    {
      keywords: ["cell", "mitosis", "meiosis", "dna", "rna", "punnett", "genetics", "mitochondria", "ribosome"],
      title: "Cellular Biology & Genetics",
      answer: "Biology essentials:\n• Mitochondria make ATP; Ribosomes build proteins.\n• Mitosis -> 2 identical diploid (2n) cells (PMAT). Meiosis -> 4 unique haploid (n) gametes.\n• DNA base pairs: A-T and C-G (in RNA, Uracil U pairs with A).\n• Heterozygous cross (Tt x Tt) gives 1 TT : 2 Tt : 1 tt (75% dominant phenotype)."
    },
    {
      keywords: ["big-o", "big o", "complexity", "binary search", "linear search", "merge sort", "quicksort", "algorithm"],
      title: "Algorithms & Big-O",
      answer: "Big-O growth from fastest to slowest:\nO(1) Constant < O(log n) Logarithmic < O(n) Linear < O(n log n) Linearithmic < O(n^2) Quadratic.\n• Binary Search runs in O(log n) by halving the search range each step—but ONLY on a sorted array!\n• Merge Sort guarantees O(n log n) worst-case; naive QuickSort can hit O(n^2) on extreme pivots."
    },
    {
      keywords: ["stack", "queue", "hash", "recursion", "tree", "bst", "bfs", "lifo", "fifo"],
      title: "Data Structures & Recursion",
      answer: "Core structures:\n• Stack = LIFO (Undo history, DFS). Queue = FIFO (BFS, task scheduling).\n• Hash Table = O(1) average lookup via key hashing.\n• Binary Search Tree: In-order traversal (Left -> Root -> Right) outputs sorted keys.\n• Recursion ALWAYS needs a reachable base case so the call stack doesn't overflow."
    },
    {
      keywords: ["http", "sql", "database", "primary key", "foreign key", "rest", "api", "status code", "join"],
      title: "Web & Databases",
      answer: "Web & SQL quick guide:\n• HTTP: GET (read), POST (create), PUT/PATCH (update), DELETE (remove). GET, PUT, DELETE are idempotent.\n• Status codes: 200 OK, 401 Unauthorized, 404 Not Found, 500 Server Error.\n• SQL: WHERE filters rows before GROUP BY; HAVING filters aggregated groups. Foreign Keys link to Primary Keys."
    }
  ];

  function generateReply(userMessage, context) {
    var text = (userMessage || "").trim();
    var lower = text.toLowerCase();
    var user = context.user;
    var ADAPTIVE = window.LearnLoop.ADAPTIVE;
    var DATA = window.LearnLoop.DATA;
    var recs = ADAPTIVE.getRecommendations(user, 3);
    var summary = ADAPTIVE.getOverallSummary(user);

    // 1. Active quiz hint request
    if ((lower.indexOf("hint") !== -1 || lower.indexOf("help with this question") !== -1 || lower.indexOf("stuck") !== -1) && context.activeQuestion) {
      var q = context.activeQuestion;
      return "Here's a nudge without spoiling the answer:\n\n💡 Hint (" + q.difficulty.toUpperCase() + "): " + q.hint + "\n\nTry eliminating two options that clearly conflict with that clue, then pick your best choice!";
    }

    // 2. Explain current active lesson
    if ((lower.indexOf("summarize") !== -1 || lower.indexOf("this lesson") !== -1 || lower.indexOf("explain this") !== -1) && context.activeLesson) {
      var l = context.activeLesson;
      var bullets = l.sections.map(function (s) { return "• " + s.heading + ": " + s.body; }).join("\n");
      return "Summary of \"" + l.title + "\":\n\n" + bullets + "\n\n🎯 Adaptive Tip: " + (l.adaptiveNotes[context.activeTier || "easy"]);
    }

    // 3. Personalized study plan / weak areas
    if (lower.indexOf("plan") !== -1 || lower.indexOf("weak") !== -1 || lower.indexOf("recommend") !== -1 || lower.indexOf("what should i") !== -1) {
      var lines = recs.map(function (r, idx) {
        return (idx + 1) + ". " + r.subject.icon + " " + r.topic.title + " (" + r.mastery.status.label + ")\n   -> " + r.reason;
      }).join("\n\n");
      return "Personalized Study Plan for " + user.name + " (Overall Mastery: " + summary.overallMastery + "%):\n\n" + lines + "\n\nStart with #1 by opening its lesson or launching an Adaptive Quiz!";
    }

    // 4. Mini practice question generator on weakest topic
    if (lower.indexOf("practice") !== -1 || lower.indexOf("quiz me") !== -1 || lower.indexOf("mini") !== -1) {
      var targetRec = recs[0];
      var t = targetRec.topic;
      var tier = targetRec.targetDifficulty || "easy";
      var candidate = t.questions.find(function (item) { return item.difficulty === tier; }) || t.questions[0];
      return "Quick " + tier.toUpperCase() + " drill from " + t.title + ":\n\n❓ " + candidate.prompt + "\n" +
        candidate.options.map(function (opt, i) { return "  " + String.fromCharCode(65 + i) + ") " + opt; }).join("\n") +
        "\n\nReply with your guess or head to Adaptive Quiz -> " + t.title + " to earn XP!";
    }

    // 5. Concept lookup across knowledge base
    for (var i = 0; i < KNOWLEDGE_BASE.length; i++) {
      var entry = KNOWLEDGE_BASE[i];
      var matched = entry.keywords.some(function (kw) { return lower.indexOf(kw) !== -1; });
      if (matched) {
        return "📘 " + entry.title + "\n\n" + entry.answer + "\n\nWant a practice problem on this topic? Just say 'quiz me'!";
      }
    }

    // 6. Greeting or general fallback
    var topTopic = recs[0] ? recs[0].topic.title : "Linear Equations";
    return "Hi " + user.name.split(" ")[0] + "! I'm LoopAI, tracking your " + summary.overallMastery + "% overall mastery across Math, Science, and Computer Science.\n\n" +
      "Right now, your top priority is \"" + topTopic + "\". You can ask me:\n" +
      "• \"Make my personalized study plan\"\n" +
      "• \"Explain quadratic discriminant / Newton's laws / Big-O / SQL joins\"\n" +
      "• \"Give me a mini practice question\"\n" +
      "• Or click \"Ask AI Hint\" inside any quiz!";
  }

  return {
    generateReply: generateReply
  };
})();
