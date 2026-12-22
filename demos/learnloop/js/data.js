/* ==========================================================================
   LearnLoop Curriculum Data: Subjects, Topics, Adaptive Lessons & Quizzes
   ========================================================================== */

window.LearnLoop = window.LearnLoop || {};

window.LearnLoop.DATA = (function () {
  const subjects = [
    {
      id: "math",
      name: "Mathematics",
      icon: "📐",
      badgeClass: "subj-math",
      accentColor: "#7c3aed",
      tagline: "Algebra, Quadratics, and Combinatorial Reasoning"
    },
    {
      id: "science",
      name: "Science",
      icon: "🔬",
      badgeClass: "subj-science",
      accentColor: "#06b6d4",
      tagline: "Classical Mechanics, Chemical Bonding, and Genetics"
    },
    {
      id: "cs",
      name: "Computer Science",
      icon: "💻",
      badgeClass: "subj-cs",
      accentColor: "#2563eb",
      tagline: "Algorithms, Data Structures, and Web Architecture"
    }
  ];

  const topics = [
    // ==================== MATHEMATICS ====================
    {
      id: "math-linear",
      subjectId: "math",
      order: 1,
      title: "Linear Equations & Inequalities",
      description: "Solve single-variable equations, graph lines with slope-intercept form, and interpret inequality bounds.",
      estimatedMinutes: 15,
      lessons: [
        {
          id: "math-linear-1",
          title: "Balancing Equations & Isolating Variables",
          duration: "7 min",
          adaptiveNotes: {
            easy: "Focus on doing one inverse operation at a time on both sides so the equation stays balanced.",
            medium: "Watch out for distributing negative signs across parentheses before combining like terms.",
            hard: "Try solving multi-step rational equations mentally first by clearing denominators with the LCM."
          },
          sections: [
            {
              heading: "The Golden Rule of Equality",
              body: "An equation acts like a balanced scale. Whatever operation you apply to the left-hand side—adding, subtracting, multiplying, or dividing by a non-zero number—must also be applied to the right-hand side.",
              example: "Solve: 3x - 7 = 14\n1) Add 7 to both sides: 3x = 21\n2) Divide both sides by 3: x = 7\nCheck: 3(7) - 7 = 21 - 7 = 14 ✔"
            },
            {
              heading: "Inequalities & Sign Flipping",
              body: "Linear inequalities behave just like equations with one crucial exception: multiplying or dividing both sides by a negative number reverses the inequality symbol (< becomes >, and <= becomes >=).",
              example: "Solve: -2x + 5 < 13\n1) Subtract 5: -2x < 8\n2) Divide by -2 (flip sign!): x > -4"
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: If -4x >= 20, what is the solution for x?",
            options: ["x >= -5", "x <= -5", "x >= 5", "x <= 5"],
            correctIndex: 1,
            explanation: "Dividing both sides by -4 flips >= to <=, giving x <= -5."
          }
        },
        {
          id: "math-linear-2",
          title: "Slope-Intercept Form & Rate of Change",
          duration: "8 min",
          adaptiveNotes: {
            easy: "Remember y = mx + b: 'm' moves the line (slope) and 'b' is where the line begins on the y-axis.",
            medium: "Practice finding slope m = (y2 - y1) / (x2 - x1) before solving for b.",
            hard: "Connect perpendicular slopes (m1 * m2 = -1) to geometric right-angle intersections."
          },
          sections: [
            {
              heading: "Understanding y = mx + b",
              body: "In y = mx + b, m represents the slope (rise over run, or rate of change) and b represents the y-intercept (the point (0, b) where the line crosses the vertical axis).",
              example: "Line passing through (0, 3) with slope 2:\ny = 2x + 3\nWhen x increases by 1, y increases by 2."
            },
            {
              heading: "Parallel vs. Perpendicular Lines",
              body: "Parallel lines have identical slopes (m1 = m2) and never intersect. Perpendicular lines meet at 90 degrees and have negative reciprocal slopes (m1 * m2 = -1).",
              example: "Line A: y = 3x - 1 (m = 3)\nPerpendicular Line B has slope m = -1/3."
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: What is the slope of a line passing through (1, 2) and (4, 11)?",
            options: ["2", "3", "4", "9"],
            correctIndex: 1,
            explanation: "Slope m = (11 - 2) / (4 - 1) = 9 / 3 = 3."
          }
        }
      ],
      questions: [
        { id: "ml-e1", difficulty: "easy", prompt: "Solve for x: 2x + 6 = 18", options: ["4", "6", "8", "12"], correctIndex: 1, hint: "Subtract 6 from both sides first.", explanation: "2x + 6 = 18 -> 2x = 12 -> x = 6." },
        { id: "ml-e2", difficulty: "easy", prompt: "In y = 4x - 5, what is the y-intercept?", options: ["4", "-5", "5", "-4"], correctIndex: 1, hint: "Look at the constant term b in y = mx + b.", explanation: "In y = mx + b, b = -5 is the y-intercept (0, -5)." },
        { id: "ml-e3", difficulty: "easy", prompt: "Which value of x satisfies x / 3 = 7?", options: ["10", "4", "21", "14"], correctIndex: 2, hint: "Multiply both sides by 3.", explanation: "Multiplying both sides by 3 yields x = 7 * 3 = 21." },
        { id: "ml-m1", difficulty: "medium", prompt: "Solve the inequality: -3x + 4 <= 19", options: ["x <= -5", "x >= -5", "x <= 5", "x >= 5"], correctIndex: 1, hint: "Remember what happens when dividing by a negative number.", explanation: "-3x <= 15; dividing by -3 flips the inequality sign to give x >= -5." },
        { id: "ml-m2", difficulty: "medium", prompt: "Find the slope of the line through (-2, 5) and (4, -7).", options: ["-2", "2", "-1/2", "-6"], correctIndex: 0, hint: "Use m = (y2 - y1) / (x2 - x1).", explanation: "m = (-7 - 5) / (4 - (-2)) = -12 / 6 = -2." },
        { id: "ml-m3", difficulty: "medium", prompt: "Solve: 4(x - 2) = 2x + 10", options: ["x = 1", "x = 6", "x = 9", "x = 18"], correctIndex: 2, hint: "Distribute 4 across (x - 2) first.", explanation: "4x - 8 = 2x + 10 -> 2x = 18 -> x = 9." },
        { id: "ml-h1", difficulty: "hard", prompt: "A line is perpendicular to 2x + 4y = 12 and passes through (2, 5). What is its equation?", options: ["y = 2x + 1", "y = -0.5x + 6", "y = 2x + 5", "y = 0.5x + 4"], correctIndex: 0, hint: "Rewrite 2x + 4y = 12 in slope-intercept form to find its slope, then take the negative reciprocal.", explanation: "4y = -2x + 12 -> y = -0.5x + 3 (slope -1/2). Perpendicular slope is 2. Using (2,5): 5 = 2(2) + b -> b = 1, so y = 2x + 1." },
        { id: "ml-h2", difficulty: "hard", prompt: "For which value of k does 3(x + 2) - kx = 6 have infinitely many solutions?", options: ["k = 0", "k = 2", "k = 3", "k = 6"], correctIndex: 2, hint: "Infinitely many solutions occur when both sides simplify to the exact same expression.", explanation: "3x + 6 - kx = 6 -> (3 - k)x + 6 = 6. For this to hold for all x, 3 - k = 0, so k = 3." },
        { id: "ml-h3", difficulty: "hard", prompt: "If (x + 1)/2 - (x - 3)/4 = 3, what is x?", options: ["7", "5", "9", "3"], correctIndex: 0, hint: "Multiply the entire equation by 4 to eliminate fractions.", explanation: "2(x + 1) - (x - 3) = 12 -> 2x + 2 - x + 3 = 12 -> x + 5 = 12 -> x = 7." }
      ]
    },
    {
      id: "math-quadratics",
      subjectId: "math",
      order: 2,
      title: "Quadratic Functions & Parabolas",
      description: "Master factoring, vertex form, the quadratic formula, and discriminant root analysis.",
      estimatedMinutes: 18,
      lessons: [
        {
          id: "math-quad-1",
          title: "Factoring Quadratics & Finding Roots",
          duration: "9 min",
          adaptiveNotes: {
            easy: "Look for two numbers that multiply to c and add up to b in x^2 + bx + c.",
            medium: "Always set the equation equal to 0 before factoring or applying the zero-product property.",
            hard: "When a != 1, use splitting the middle term or the quadratic formula directly."
          },
          sections: [
            {
              heading: "Standard Form & Zero-Product Property",
              body: "A quadratic equation has the form ax^2 + bx + c = 0 (where a != 0). If a product of two factors equals zero, at least one factor must equal zero.",
              example: "Solve: x^2 - 5x + 6 = 0\nFind two numbers multiplying to +6 and adding to -5: (-2) and (-3).\n(x - 2)(x - 3) = 0 -> x = 2 or x = 3."
            },
            {
              heading: "The Quadratic Formula",
              body: "When factoring isn't obvious, x = (-b +/- sqrt(b^2 - 4ac)) / (2a) works for every quadratic equation.",
              example: "For 2x^2 + 3x - 2 = 0:\na = 2, b = 3, c = -2\nx = (-3 +/- sqrt(9 + 16)) / 4 = (-3 +/- 5) / 4 -> x = 0.5 or -2."
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: What are the roots of x^2 - 9 = 0?",
            options: ["x = 3 only", "x = -3 and 3", "x = 9 and -9", "No real roots"],
            correctIndex: 1,
            explanation: "Difference of squares: (x - 3)(x + 3) = 0 gives x = 3 and x = -3."
          }
        },
        {
          id: "math-quad-2",
          title: "The Discriminant & Parabola Vertex",
          duration: "9 min",
          adaptiveNotes: {
            easy: "Remember: positive discriminant = 2 real roots, zero = 1 root, negative = 0 real roots.",
            medium: "Use x_vertex = -b / (2a) to locate the axis of symmetry quickly.",
            hard: "Combine vertex form y = a(x - h)^2 + k with optimization word problems."
          },
          sections: [
            {
              heading: "What the Discriminant (b^2 - 4ac) Tells You",
              body: "The expression D = b^2 - 4ac under the square root determines how many times the parabola crosses the x-axis: D > 0 gives 2 distinct real roots, D = 0 gives 1 repeated real root, and D < 0 gives 2 complex roots.",
              example: "x^2 + 4x + 5 = 0 -> D = 16 - 20 = -4 (< 0), so no real roots."
            },
            {
              heading: "Vertex & Minimum/Maximum Value",
              body: "A parabola opens upward if a > 0 (vertex is minimum) and downward if a < 0 (vertex is maximum). Its x-coordinate is h = -b / (2a).",
              example: "f(x) = -x^2 + 6x - 5 -> h = -6 / (2 * -1) = 3.\nf(3) = -9 + 18 - 5 = 4 -> Maximum is 4 at (3, 4)."
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: How many real roots does x^2 - 6x + 9 = 0 have?",
            options: ["0 real roots", "1 repeated real root", "2 distinct real roots", "3 real roots"],
            correctIndex: 1,
            explanation: "D = (-6)^2 - 4(1)(9) = 36 - 36 = 0, meaning 1 repeated real root (x = 3)."
          }
        }
      ],
      questions: [
        { id: "mq-e1", difficulty: "easy", prompt: "Factor x^2 + 7x + 10 = 0 and find the roots.", options: ["x = -2, -5", "x = 2, 5", "x = -1, -10", "x = 2, -5"], correctIndex: 0, hint: "Find two numbers that multiply to 10 and add to 7.", explanation: "(x + 2)(x + 5) = 0, so x = -2 and x = -5." },
        { id: "mq-e2", difficulty: "easy", prompt: "Which direction does y = -3x^2 + 2x + 1 open?", options: ["Upward", "Downward", "Left", "Right"], correctIndex: 1, hint: "Check the sign of coefficient a.", explanation: "Since a = -3 < 0, the parabola opens downward." },
        { id: "mq-e3", difficulty: "easy", prompt: "What is the vertex of y = (x - 4)^2 + 2?", options: ["(-4, 2)", "(4, 2)", "(4, -2)", "(2, 4)"], correctIndex: 1, hint: "Vertex form is y = a(x - h)^2 + k with vertex (h, k).", explanation: "Matching y = (x - 4)^2 + 2 to y = a(x - h)^2 + k gives h = 4, k = 2." },
        { id: "mq-m1", difficulty: "medium", prompt: "Find the discriminant of 2x^2 - 5x + 3 = 0.", options: ["1", "49", "-1", "25"], correctIndex: 0, hint: "Compute D = b^2 - 4ac.", explanation: "D = (-5)^2 - 4(2)(3) = 25 - 24 = 1." },
        { id: "mq-m2", difficulty: "medium", prompt: "What is the maximum height of a ball modeled by h(t) = -5t^2 + 20t + 2?", options: ["20", "22", "18", "2"], correctIndex: 1, hint: "Find t = -b / (2a) first, then evaluate h(t).", explanation: "t = -20 / (2 * -5) = 2 seconds. h(2) = -5(4) + 20(2) + 2 = 22." },
        { id: "mq-m3", difficulty: "medium", prompt: "Solve 2x^2 + 5x - 3 = 0.", options: ["x = 0.5, -3", "x = -0.5, 3", "x = 1, -1.5", "x = 2, -3"], correctIndex: 0, hint: "Factor as (2x - 1)(x + 3) = 0.", explanation: "(2x - 1)(x + 3) = 0 gives x = 1/2 = 0.5 and x = -3." },
        { id: "mq-h1", difficulty: "hard", prompt: "For what values of k does x^2 + kx + 9 = 0 have no real solutions?", options: ["-6 < k < 6", "k > 6 or k < -6", "k = 6 only", "-3 < k < 3"], correctIndex: 0, hint: "Set the discriminant b^2 - 4ac < 0.", explanation: "k^2 - 4(1)(9) < 0 -> k^2 < 36 -> -6 < k < 6." },
        { id: "mq-h2", difficulty: "hard", prompt: "If r and s are roots of x^2 - 7x + 10 = 0, what is r^2 + s^2?", options: ["49", "29", "20", "39"], correctIndex: 1, hint: "Use Vieta's formulas: r + s = 7 and rs = 10, with r^2 + s^2 = (r + s)^2 - 2rs.", explanation: "r^2 + s^2 = (7)^2 - 2(10) = 49 - 20 = 29." },
        { id: "mq-h3", difficulty: "hard", prompt: "A rectangle has perimeter 24 cm. What is its maximum possible area?", options: ["24 cm^2", "36 cm^2", "48 cm^2", "32 cm^2"], correctIndex: 1, hint: "Write Area A(w) = w(12 - w) and find its vertex.", explanation: "2l + 2w = 24 -> l = 12 - w. A(w) = -w^2 + 12w has maximum at w = 6, giving Area = 6 * 6 = 36 cm^2." }
      ]
    },
    {
      id: "math-prob",
      subjectId: "math",
      order: 3,
      title: "Probability & Combinatorics",
      description: "Count outcomes with permutations and combinations, and compute conditional probabilities.",
      estimatedMinutes: 16,
      lessons: [
        {
          id: "math-prob-1",
          title: "Permutations vs. Combinations",
          duration: "8 min",
          adaptiveNotes: {
            easy: "Ask yourself: 'Does order matter?' Position/ranking = Permutation; Team/committee = Combination.",
            medium: "Always divide by r! when switching from P(n, r) to C(n, r).",
            hard: "Use complementary counting (Total - Unwanted) for 'at least one' problems."
          },
          sections: [
            {
              heading: "Order Matters vs. Order Doesn't",
              body: "Permutations P(n, r) = n! / (n - r)! count ordered arrangements (e.g., 1st, 2nd, 3rd place). Combinations C(n, r) = n! / (r!(n - r)!) count unordered selections (e.g., choosing 3 pizza toppings).",
              example: "From 5 students, choose a President & VP: P(5, 2) = 5 * 4 = 20.\nChoose a 2-person cleanup team: C(5, 2) = (5 * 4) / 2 = 10."
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: How many ways can 3 books be chosen from 6 books (order doesn't matter)?",
            options: ["18", "20", "120", "720"],
            correctIndex: 1,
            explanation: "C(6, 3) = (6 * 5 * 4) / (3 * 2 * 1) = 20."
          }
        },
        {
          id: "math-prob-2",
          title: "Independent Events & Conditional Probability",
          duration: "8 min",
          adaptiveNotes: {
            easy: "P(A and B) multiplies probabilities; P(A or B) adds them (minus overlap).",
            medium: "In conditional probability P(A|B), shrink the denominator to outcomes where B happened.",
            hard: "Draw a probability tree for sequential draws without replacement."
          },
          sections: [
            {
              heading: "Conditional Probability P(A | B)",
              body: "P(A | B) = P(A and B) / P(B) represents the probability of event A occurring given that event B has already occurred.",
              example: "A bag has 3 red and 2 blue marbles. Drawing 2 without replacement:\nP(1st is red) = 3/5.\nGiven 1st was red, P(2nd is red) = 2/4 = 1/2.\nP(both red) = (3/5)*(1/2) = 3/10."
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: Two fair coins are flipped. What is P(at least one head)?",
            options: ["1/4", "1/2", "3/4", "1"],
            correctIndex: 2,
            explanation: "1 - P(no heads) = 1 - (1/2 * 1/2) = 1 - 1/4 = 3/4."
          }
        }
      ],
      questions: [
        { id: "mp-e1", difficulty: "easy", prompt: "A fair 6-sided die is rolled. What is the probability of rolling an even number?", options: ["1/6", "1/3", "1/2", "2/3"], correctIndex: 2, hint: "Count how many sides are even out of 6.", explanation: "Even sides are {2, 4, 6}, which is 3/6 = 1/2." },
        { id: "mp-e2", difficulty: "easy", prompt: "How many ways can 3 runners finish in 1st, 2nd, and 3rd place?", options: ["3", "6", "9", "27"], correctIndex: 1, hint: "Compute 3! = 3 * 2 * 1.", explanation: "3! = 6 ordered arrangements." },
        { id: "mp-e3", difficulty: "easy", prompt: "If P(Rain) = 0.35, what is P(No Rain)?", options: ["0.35", "0.55", "0.65", "0.75"], correctIndex: 2, hint: "Complementary probabilities sum to 1.", explanation: "1 - 0.35 = 0.65." },
        { id: "mp-m1", difficulty: "medium", prompt: "How many 3-person committees can be formed from 7 candidates?", options: ["21", "35", "210", "343"], correctIndex: 1, hint: "Order doesn't matter in a committee, so use C(7, 3).", explanation: "C(7, 3) = (7 * 6 * 5) / (3 * 2 * 1) = 35." },
        { id: "mp-m2", difficulty: "medium", prompt: "A bag holds 4 green and 6 yellow balls. Two are drawn without replacement. What is P(both green)?", options: ["16/100", "2/15", "4/15", "1/5"], correctIndex: 1, hint: "Multiply (4/10) * (3/9).", explanation: "(4/10) * (3/9) = 12/90 = 2/15." },
        { id: "mp-m3", difficulty: "medium", prompt: "Given P(A) = 0.5, P(B) = 0.4, and P(A and B) = 0.2, what is P(A or B)?", options: ["0.9", "0.7", "0.6", "0.3"], correctIndex: 1, hint: "Use inclusion-exclusion: P(A) + P(B) - P(A and B).", explanation: "0.5 + 0.4 - 0.2 = 0.7." },
        { id: "mp-h1", difficulty: "hard", prompt: "How many distinct permutations can be made from the letters of 'LOOP'?", options: ["24", "12", "6", "4"], correctIndex: 1, hint: "Divide 4! by the factorial of repeated letters (two O's).", explanation: "4! / 2! = 24 / 2 = 12 distinct arrangements." },
        { id: "mp-h2", difficulty: "hard", prompt: "A fair die is rolled twice. Given that the sum is 7, what is the probability that the first roll was a 4?", options: ["1/6", "1/36", "1/5", "1/12"], correctIndex: 0, hint: "List all pairs summing to 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1).", explanation: "There are 6 pairs summing to 7, and exactly 1 of them has first roll 4: (4,3). So 1/6." },
        { id: "mp-h3", difficulty: "hard", prompt: "If 3 fair coins are flipped, what is the probability of getting at least 2 heads?", options: ["1/4", "3/8", "1/2", "5/8"], correctIndex: 2, hint: "Count outcomes with 2 heads (C(3,2)=3) plus 3 heads (C(3,3)=1) out of 8.", explanation: "(3 + 1) / 8 = 4/8 = 1/2." }
      ]
    },

    // ==================== SCIENCE ====================
    {
      id: "sci-motion",
      subjectId: "science",
      order: 1,
      title: "Laws of Motion & Forces",
      description: "Explore Newton's three laws, net force acceleration, momentum, and friction.",
      estimatedMinutes: 15,
      lessons: [
        {
          id: "sci-motion-1",
          title: "Newton's Three Laws of Motion",
          duration: "8 min",
          adaptiveNotes: {
            easy: "1st Law = Inertia (keep doing what you're doing). 2nd Law = F = ma. 3rd Law = Equal & opposite pairs.",
            medium: "Always find NET force (sum of opposing forces) before applying a = F_net / m.",
            hard: "Action-reaction forces act on DIFFERENT objects, which is why they don't cancel out."
          },
          sections: [
            {
              heading: "1st Law (Inertia) & 2nd Law (F = ma)",
              body: "An object keeps constant velocity unless acted upon by a net external force. When a net force acts on mass m, it produces acceleration a = F_net / m (measured in m/s^2).",
              example: "A 10 kg cart pushed with 35 N right and 5 N friction left:\nF_net = 35 - 5 = 30 N\na = 30 / 10 = 3 m/s^2."
            },
            {
              heading: "3rd Law: Action-Reaction Pairs",
              body: "For every force object A exerts on object B, object B exerts an equal-magnitude, opposite-direction force on object A.",
              example: "A rocket pushes exhaust gases downward; the gases push the rocket upward with equal force."
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: What net force accelerates a 4 kg box at 5 m/s^2?",
            options: ["0.8 N", "9 N", "20 N", "1.25 N"],
            correctIndex: 2,
            explanation: "Using F = m * a = 4 kg * 5 m/s^2 = 20 N."
          }
        },
        {
          id: "sci-motion-2",
          title: "Gravity, Normal Force & Friction",
          duration: "7 min",
          adaptiveNotes: {
            easy: "Mass (kg) stays constant everywhere; Weight (W = mg) depends on gravity.",
            medium: "Static friction is usually stronger than kinetic (sliding) friction.",
            hard: "On a flat surface, maximum friction is f = mu * m * g."
          },
          sections: [
            {
              heading: "Weight vs. Mass & Friction",
              body: "Weight is gravitational force W = mg (with g ~ 9.8 m/s^2 on Earth). Friction opposes relative motion between surfaces and is proportional to the normal force N: f_k = mu_k * N.",
              example: "A 5 kg block on Earth has weight W = 5 * 9.8 = 49 N.\nIf mu_k = 0.2, kinetic friction = 0.2 * 49 = 9.8 N."
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: If you travel to the Moon (lower gravity), what changes?",
            options: ["Your mass only", "Your weight only", "Both mass and weight", "Neither changes"],
            correctIndex: 1,
            explanation: "Mass measures matter (unchanged), while weight W = mg decreases because Moon's g is smaller."
          }
        }
      ],
      questions: [
        { id: "sm-e1", difficulty: "easy", prompt: "What is the SI unit of force?", options: ["Joule", "Watt", "Newton", "Pascal"], correctIndex: 2, hint: "Named after Sir Isaac Newton.", explanation: "Force is measured in Newtons (N), where 1 N = 1 kg*m/s^2." },
        { id: "sm-e2", difficulty: "easy", prompt: "Which law explains why passengers lurch forward when a car brakes suddenly?", options: ["Newton's 1st Law (Inertia)", "Newton's 2nd Law", "Newton's 3rd Law", "Law of Conservation of Charge"], correctIndex: 0, hint: "Objects in motion tend to stay in motion.", explanation: "Inertia (Newton's 1st Law) causes your body to keep moving forward until restrained." },
        { id: "sm-e3", difficulty: "easy", prompt: "Calculate the force needed to accelerate a 6 kg mass at 3 m/s^2.", options: ["2 N", "9 N", "18 N", "3 N"], correctIndex: 2, hint: "Use F = m * a.", explanation: "F = 6 * 3 = 18 N." },
        { id: "sm-m1", difficulty: "medium", prompt: "A 10 kg object is pulled right with 50 N while friction resists with 20 N. What is its acceleration?", options: ["5 m/s^2", "3 m/s^2", "7 m/s^2", "2 m/s^2"], correctIndex: 1, hint: "First find net force = applied force - friction.", explanation: "F_net = 50 - 20 = 30 N. a = 30 / 10 = 3 m/s^2." },
        { id: "sm-m2", difficulty: "medium", prompt: "If the net force on an object doubles and its mass is halved, what happens to its acceleration?", options: ["Doubles", "Quadruples", "Stays the same", "Halves"], correctIndex: 1, hint: "Plug 2F and m/2 into a = F/m.", explanation: "a_new = (2F) / (m/2) = 4(F/m), so acceleration quadruples." },
        { id: "sm-m3", difficulty: "medium", prompt: "A 2 kg puck slides across ice at constant 8 m/s. What is the net force acting on it?", options: ["16 N", "4 N", "0 N", "8 N"], correctIndex: 2, hint: "Constant velocity means zero acceleration.", explanation: "Because velocity is constant, a = 0, so F_net = m * 0 = 0 N." },
        { id: "sm-h1", difficulty: "hard", prompt: "A 4 kg block rests on a horizontal floor (g = 10 m/s^2, kinetic friction mu = 0.25). What horizontal force keeps it moving at constant speed?", options: ["10 N", "40 N", "16 N", "25 N"], correctIndex: 0, hint: "Constant speed requires applied force equal to kinetic friction f_k = mu * m * g.", explanation: "N = mg = 40 N. f_k = 0.25 * 40 = 10 N. Applied force must equal 10 N for net force = 0." },
        { id: "sm-h2", difficulty: "hard", prompt: "A 1,000 kg car accelerates from 0 to 20 m/s in 4 seconds. What average net force acted on it?", options: ["2,500 N", "5,000 N", "20,000 N", "4,000 N"], correctIndex: 1, hint: "Find acceleration a = (v_f - v_i) / t first.", explanation: "a = 20 / 4 = 5 m/s^2. F = 1000 * 5 = 5,000 N." },
        { id: "sm-h3", difficulty: "hard", prompt: "An elevator of mass 500 kg accelerates upward at 2 m/s^2 (g = 10 m/s^2). What is the cable tension?", options: ["4,000 N", "5,000 N", "6,000 N", "1,000 N"], correctIndex: 2, hint: "T - mg = ma, so T = m(g + a).", explanation: "T = 500 * (10 + 2) = 6,000 N." }
      ]
    },
    {
      id: "sci-chem",
      subjectId: "science",
      order: 2,
      title: "Atomic Structure & Chemical Bonding",
      description: "Understand protons, valence shells, periodic trends, and ionic vs. covalent bonds.",
      estimatedMinutes: 16,
      lessons: [
        {
          id: "sci-chem-1",
          title: "Subatomic Particles & Valence Electrons",
          duration: "8 min",
          adaptiveNotes: {
            easy: "Atomic number = protons. In a neutral atom, protons = electrons.",
            medium: "Valence electrons (outermost shell) control how an atom reacts.",
            hard: "Group numbers (main groups) tell you valence electron count directly."
          },
          sections: [
            {
              heading: "Atomic Number vs. Mass Number",
              body: "Protons (+1) define the element's atomic number Z. Neutrons (0) add mass without charge (Mass number A = protons + neutrons). Electrons (-1) occupy energy shells around the nucleus.",
              example: "Carbon-12: Z = 6 -> 6 protons, 6 electrons, 12 - 6 = 6 neutrons.\nElectron shells: 2 in inner shell, 4 valence electrons."
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: An atom has 11 protons and 12 neutrons. What is its mass number?",
            options: ["11", "12", "23", "1"],
            correctIndex: 2,
            explanation: "Mass number = protons + neutrons = 11 + 12 = 23 (Sodium-23)."
          }
        },
        {
          id: "sci-chem-2",
          title: "Ionic vs. Covalent Bonding",
          duration: "8 min",
          adaptiveNotes: {
            easy: "Ionic = electron transfer (metal + nonmetal). Covalent = electron sharing (nonmetals).",
            medium: "Atoms bond to reach a stable octet (8 valence electrons).",
            hard: "Differences in electronegativity distinguish nonpolar covalent from polar covalent bonds."
          },
          sections: [
            {
              heading: "Transferring vs. Sharing Electrons",
              body: "Ionic bonds form when a metal transfers electrons to a nonmetal, creating oppositely charged ions held by electrostatic attraction (like Na+ and Cl- in NaCl). Covalent bonds form when nonmetals share electron pairs (like H2O or CO2).",
              example: "Na (1 valence e-) + Cl (7 valence e-) -> Na+ Cl- (Ionic)\nO + 2 H -> H2O sharing pairs (Polar Covalent)."
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: Which compound is held together primarily by ionic bonds?",
            options: ["CH4 (methane)", "MgCl2 (magnesium chloride)", "CO2 (carbon dioxide)", "N2 (nitrogen gas)"],
            correctIndex: 1,
            explanation: "Magnesium (metal) + Chlorine (nonmetal) forms an ionic compound MgCl2."
          }
        }
      ],
      questions: [
        { id: "sc-e1", difficulty: "easy", prompt: "Which subatomic particle carries a negative electric charge?", options: ["Proton", "Neutron", "Electron", "Nucleus"], correctIndex: 2, hint: "It orbits outside the nucleus.", explanation: "Electrons carry a -1 charge; protons are +1 and neutrons are 0." },
        { id: "sc-e2", difficulty: "easy", prompt: "How many electrons can the first (innermost) electron shell hold?", options: ["2", "4", "8", "18"], correctIndex: 0, hint: "Think of Helium (atomic number 2).", explanation: "The 1st energy level holds at most 2 electrons." },
        { id: "sc-e3", difficulty: "easy", prompt: "What type of bond involves sharing electrons between nonmetals?", options: ["Ionic bond", "Covalent bond", "Metallic bond", "Hydrogen bond"], correctIndex: 1, hint: "'Co-' means together/sharing.", explanation: "Covalent bonds share valence electron pairs." },
        { id: "sc-m1", difficulty: "medium", prompt: "Oxygen has atomic number 8. How many valence electrons does a neutral oxygen atom have?", options: ["2", "4", "6", "8"], correctIndex: 2, hint: "2 electrons go in the first shell; the rest are in the second shell.", explanation: "8 total electrons: 2 in shell 1, leaving 6 valence electrons in shell 2." },
        { id: "sc-m2", difficulty: "medium", prompt: "Isotopes of the same element always have the same number of:", options: ["Neutrons", "Mass number", "Protons", "Atomic mass"], correctIndex: 2, hint: "What defines which element an atom is?", explanation: "Isotopes share the same proton count (atomic number) but differ in neutrons." },
        { id: "sc-m3", difficulty: "medium", prompt: "Why are Noble Gases (Group 18) generally unreactive?", options: ["They have no protons", "Their outer valence shell is full", "They are all metals", "They have zero mass"], correctIndex: 1, hint: "Think of the octet rule.", explanation: "A full valence shell (2 for He, 8 for others) makes them chemically stable." },
        { id: "sc-h1", difficulty: "hard", prompt: "An ion X^2+ has 18 electrons and 20 neutrons. What is the mass number of atom X?", options: ["38", "40", "36", "42"], correctIndex: 1, hint: "A +2 ion lost 2 electrons, so neutral X had 20 protons.", explanation: "18 electrons with +2 charge means 20 protons. Mass = 20 protons + 20 neutrons = 40 (Calcium-40)." },
        { id: "sc-h2", difficulty: "hard", prompt: "How many covalent bonds (shared electron pairs) are in a single nitrogen molecule (N2)?", options: ["1 (single)", "2 (double)", "3 (triple)", "4 (quadruple)"], correctIndex: 2, hint: "Each N has 5 valence electrons and needs 3 more for an octet.", explanation: "Each N shares 3 electrons, forming a strong triple covalent bond." },
        { id: "sc-h3", difficulty: "hard", prompt: "Which bond is the MOST polar covalent among the following?", options: ["H-H", "C-H", "O-H", "N-N"], correctIndex: 2, hint: "Look for the largest electronegativity difference between nonmetals.", explanation: "Oxygen is strongly electronegative compared to hydrogen, making O-H strongly polar." }
      ]
    },
    {
      id: "sci-bio",
      subjectId: "science",
      order: 3,
      title: "Cellular Biology & Genetics",
      description: "Study cell organelles, mitosis vs. meiosis, DNA base pairing, and Punnett squares.",
      estimatedMinutes: 16,
      lessons: [
        {
          id: "sci-bio-1",
          title: "Cell Organelles & Mitosis",
          duration: "8 min",
          adaptiveNotes: {
            easy: "Mitochondria = ATP energy; Ribosomes = proteins; Nucleus = DNA control center.",
            medium: "Mitosis produces 2 identical diploid cells; Meiosis produces 4 haploid gametes.",
            hard: "Remember PMAT order (Prophase, Metaphase, Anaphase, Telophase) and DNA replication in S-phase."
          },
          sections: [
            {
              heading: "Key Organelles & Division",
              body: "Eukaryotic cells compartmentalize tasks: mitochondria generate ATP via cellular respiration, chloroplasts perform photosynthesis in plants, and ribosomes synthesize proteins. Mitosis ensures exact chromosome copies split into two identical daughter cells.",
              example: "Mitosis: 1 diploid (2n) cell -> 2 identical diploid (2n) cells.\nMeiosis: 1 diploid (2n) cell -> 4 genetically unique haploid (n) cells."
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: During which phase of mitosis do chromosomes line up along the cell's equator?",
            options: ["Prophase", "Metaphase", "Anaphase", "Telophase"],
            correctIndex: 1,
            explanation: "M for Middle = Metaphase!"
          }
        },
        {
          id: "sci-bio-2",
          title: "DNA Base Pairing & Mendelian Punnett Squares",
          duration: "8 min",
          adaptiveNotes: {
            easy: "DNA pairs: A with T, C with G. Dominant allele (T) masks recessive allele (t).",
            medium: "Crossing two heterozygotes (Tt x Tt) always gives a 3:1 dominant-to-recessive phenotype ratio.",
            hard: "Distinguish genotype ratio (1:2:1) from phenotype ratio (3:1)."
          },
          sections: [
            {
              heading: "Genotypes, Phenotypes & Inheritance",
              body: "DNA uses four nitrogenous bases: Adenine (A) pairs with Thymine (T), and Cytosine (C) pairs with Guanine (G). In Mendelian genetics, homozygous dominant (AA) and heterozygous (Aa) display the dominant trait, while only homozygous recessive (aa) shows the recessive trait.",
              example: "Cross: Aa x Aa\nPunnett outcomes: AA (25%), Aa (50%), aa (25%)\nPhenotype ratio: 75% dominant : 25% recessive."
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: If a DNA strand reads 5'-ATCG-3', what is its complementary strand?",
            options: ["3'-ATCG-5'", "3'-TAGC-5'", "3'-CGAT-5'", "3'-UAGC-5'"],
            correctIndex: 1,
            explanation: "A pairs with T, T with A, C with G, and G with C -> TAGC."
          }
        }
      ],
      questions: [
        { id: "sb-e1", difficulty: "easy", prompt: "Which organelle is responsible for producing most of a cell's ATP energy?", options: ["Golgi apparatus", "Mitochondrion", "Lysosome", "Vacuole"], correctIndex: 1, hint: "Often called the powerhouse of the cell.", explanation: "Mitochondria carry out aerobic respiration to produce ATP." },
        { id: "sb-e2", difficulty: "easy", prompt: "In DNA, Adenine (A) always pairs with:", options: ["Cytosine (C)", "Guanine (G)", "Thymine (T)", "Uracil (U)"], correctIndex: 2, hint: "In DNA (not RNA), A pairs with T.", explanation: "In double-stranded DNA, A pairs with T and C pairs with G." },
        { id: "sb-e3", difficulty: "easy", prompt: "Which organelle builds proteins by translating mRNA?", options: ["Ribosome", "Centriole", "Peroxisome", "Cell wall"], correctIndex: 0, hint: "Found free in cytoplasm and on rough ER.", explanation: "Ribosomes assemble amino acids into proteins." },
        { id: "sb-m1", difficulty: "medium", prompt: "Crossing two heterozygous tall pea plants (Tt x Tt), what fraction of offspring are expected to be short (tt)?", options: ["0%", "25%", "50%", "75%"], correctIndex: 1, hint: "Fill out a 2x2 Punnett square for T, t by T, t.", explanation: "The outcomes are TT, Tt, Tt, tt -> 1 out of 4 (25%) is tt." },
        { id: "sb-m2", difficulty: "medium", prompt: "How does meiosis differ from mitosis?", options: ["Meiosis produces 2 identical cells", "Meiosis halves the chromosome number to produce 4 gametes", "Meiosis occurs only in bacteria", "Mitosis creates genetic variation"], correctIndex: 1, hint: "Gametes (sperm/egg) must be haploid (n).", explanation: "Meiosis divides twice to yield 4 genetically diverse haploid gametes." },
        { id: "sb-m3", difficulty: "medium", prompt: "During which stage of mitosis are sister chromatids pulled apart to opposite poles?", options: ["Prophase", "Metaphase", "Anaphase", "Telophase"], correctIndex: 2, hint: "A for Apart!", explanation: "In Anaphase, spindle fibers pull sister chromatids apart." },
        { id: "sb-h1", difficulty: "hard", prompt: "If 22% of bases in a double-stranded DNA sample are Guanine (G), what percentage are Thymine (T)?", options: ["22%", "28%", "44%", "56%"], correctIndex: 1, hint: "Chargaff's rule: G = C and A = T, and A + T + G + C = 100%.", explanation: "G = 22% so C = 22% (44% total). Remaining 56% splits equally between A and T -> 28% T." },
        { id: "sb-h2", difficulty: "hard", prompt: "In a cross between Bb and bb, what is the probability of having 2 heterozygous (Bb) offspring in a row?", options: ["1/2", "1/4", "1/8", "1/16"], correctIndex: 1, hint: "Each birth is independent with P(Bb) = 1/2.", explanation: "P(Bb) = 1/2 per child. For two independent events: (1/2) * (1/2) = 1/4." },
        { id: "sb-h3", difficulty: "hard", prompt: "Which process occurs in RNA transcription that differs from DNA replication?", options: ["Uracil pairs with Adenine instead of Thymine", "DNA polymerase builds both strands", "Ribosomes unwind the DNA", "No hydrogen bonds form"], correctIndex: 0, hint: "RNA uses U instead of T.", explanation: "During transcription, RNA polymerase pairs U (Uracil) with DNA's A." }
      ]
    },

    // ==================== COMPUTER SCIENCE ====================
    {
      id: "cs-algo",
      subjectId: "cs",
      order: 1,
      title: "Algorithms & Time Complexity",
      description: "Analyze Big-O growth rates, compare linear vs. binary search, and understand sorting.",
      estimatedMinutes: 16,
      lessons: [
        {
          id: "cs-algo-1",
          title: "Big-O Notation & Asymptotic Growth",
          duration: "8 min",
          adaptiveNotes: {
            easy: "Big-O measures how runtime grows as input size n gets huge—drop constants like 2n -> O(n).",
            medium: "Single loop = O(n), nested loops over n = O(n^2), halving input each step = O(log n).",
            hard: "Watch for loops where the inner index doubles or doesn't depend on n."
          },
          sections: [
            {
              heading: "Common Complexity Tiers",
              body: "From fastest to slowest growth: O(1) Constant (array index lookup) < O(log n) Logarithmic (binary search) < O(n) Linear (single loop) < O(n log n) Linearithmic (merge sort) < O(n^2) Quadratic (nested loops).",
              example: "function sumArray(arr) {\n  let total = 0;            // O(1)\n  for (let x of arr) {      // runs n times\n    total += x;\n  }\n  return total;             // Total: O(n)\n}"
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: What is the Big-O complexity of accessing arr[42] in an array of size n?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
            correctIndex: 0,
            explanation: "Direct array index lookup takes constant time O(1) regardless of n."
          }
        },
        {
          id: "cs-algo-2",
          title: "Binary Search & Efficient Sorting",
          duration: "8 min",
          adaptiveNotes: {
            easy: "Binary search only works if the array is already sorted!",
            medium: "Each comparison in binary search eliminates half of the remaining candidates.",
            hard: "Merge sort guarantees O(n log n) worst-case, whereas naive QuickSort can degrade to O(n^2)."
          },
          sections: [
            {
              heading: "Divide and Conquer",
              body: "Binary search checks the middle element of a sorted array and discards half the search space each step, taking at most log2(n) steps. For 1,000,000 items, linear search takes up to 1,000,000 steps while binary search takes at most 20!",
              example: "Sorted: [3, 8, 12, 19, 25, 31, 40], target = 31\n1) mid = 19 (< 31) -> search right half [25, 31, 40]\n2) mid = 31 -> Found in 2 steps!"
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: What prerequisite MUST hold before running binary search on a list?",
            options: ["All numbers must be positive", "The list must be sorted", "Length must be a power of 2", "No duplicate values allowed"],
            correctIndex: 1,
            explanation: "Binary search relies on sorted order to safely discard half the list."
          }
        }
      ],
      questions: [
        { id: "ca-e1", difficulty: "easy", prompt: "Which Big-O notation represents constant time complexity?", options: ["O(n)", "O(1)", "O(log n)", "O(n^2)"], correctIndex: 1, hint: "Runtime does not grow with input size n.", explanation: "O(1) means constant time regardless of input size." },
        { id: "ca-e2", difficulty: "easy", prompt: "What is required to use Binary Search on an array?", options: ["The array must be sorted", "The array must have odd length", "Elements must be strings", "The array must be empty"], correctIndex: 0, hint: "How do you know whether to go left or right?", explanation: "Binary search requires a sorted array." },
        { id: "ca-e3", difficulty: "easy", prompt: "What is the worst-case time complexity of scanning an unsorted list of n items?", options: ["O(1)", "O(log n)", "O(n)", "O(n!)"], correctIndex: 2, hint: "You may have to inspect every single item.", explanation: "Linear search inspects up to n items: O(n)." },
        { id: "ca-m1", difficulty: "medium", prompt: "At most how many comparisons does Binary Search need for a sorted array of 1,024 elements?", options: ["10 or 11", "512", "100", "1,024"], correctIndex: 0, hint: "2^10 = 1,024.", explanation: "log2(1024) = 10, so at most ~10-11 comparisons." },
        { id: "ca-m2", difficulty: "medium", prompt: "What is the time complexity of two nested loops each running from 0 to n?", options: ["O(2n)", "O(n log n)", "O(n^2)", "O(2^n)"], correctIndex: 2, hint: "n iterations times n inner iterations.", explanation: "n * n = n^2, so O(n^2)." },
        { id: "ca-m3", difficulty: "medium", prompt: "Which sorting algorithm guarantees O(n log n) time in its worst case?", options: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Selection Sort"], correctIndex: 2, hint: "It splits the array in half recursively and merges.", explanation: "Merge Sort always runs in O(n log n) time." },
        { id: "ca-h1", difficulty: "hard", prompt: "What is the time complexity of: for (i = 1; i < n; i *= 2) { sum += i; }?", options: ["O(n)", "O(log n)", "O(n log n)", "O(sqrt(n))"], correctIndex: 1, hint: "i doubles every iteration: 1, 2, 4, 8, ...", explanation: "Doubling i reaches n in log2(n) steps, so the loop is O(log n)." },
        { id: "ca-h2", difficulty: "hard", prompt: "Why does QuickSort have O(n^2) worst-case time complexity?", options: ["When pivot repeatedly picks the smallest or largest element", "When the array has prime length", "Because it uses too much memory", "When all elements are unique"], correctIndex: 0, hint: "Think about unbalanced partitions of size 0 and n-1.", explanation: "Choosing an extreme pivot on an already sorted array creates n unbalanced partitions: O(n^2)." },
        { id: "ca-h3", difficulty: "hard", prompt: "Simplify T(n) = 5n^2 + 300n + 9000 in Big-O notation.", options: ["O(n^2 + n)", "O(5n^2)", "O(n^2)", "O(n)"], correctIndex: 2, hint: "Keep only the dominant term and drop constant coefficients.", explanation: "n^2 dominates lower-order terms and constants are dropped: O(n^2)." }
      ]
    },
    {
      id: "cs-ds",
      subjectId: "cs",
      order: 2,
      title: "Data Structures & Recursion",
      description: "Compare stacks, queues, hash maps, binary trees, and base cases in recursion.",
      estimatedMinutes: 17,
      lessons: [
        {
          id: "cs-ds-1",
          title: "Stacks, Queues & Hash Tables",
          duration: "8 min",
          adaptiveNotes: {
            easy: "Stack = LIFO (plate stack). Queue = FIFO (ticket line). Hash Map = instant key->value lookup.",
            medium: "Undo/redo and browser back history use Stacks; print jobs and BFS use Queues.",
            hard: "Hash maps achieve O(1) average lookup, though collisions can degrade worst-case to O(n)."
          },
          sections: [
            {
              heading: "Choosing the Right Structure",
              body: "Stacks support push/pop at the top (Last-In, First-Out). Queues enqueue at the rear and dequeue at the front (First-In, First-Out). Hash tables map keys via a hash function for O(1) average insert and lookup.",
              example: "Stack push(1), push(2), pop() -> returns 2\nQueue enqueue(1), enqueue(2), dequeue() -> returns 1"
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: Which data structure models an 'Undo' feature in a text editor?",
            options: ["Queue (FIFO)", "Stack (LIFO)", "Binary Heap", "Adjacency Matrix"],
            correctIndex: 1,
            explanation: "The most recent action is undone first -> Last-In, First-Out (Stack)."
          }
        },
        {
          id: "cs-ds-2",
          title: "Recursion & Binary Trees",
          duration: "9 min",
          adaptiveNotes: {
            easy: "Every recursive function needs a base case to stop calling itself.",
            medium: "Binary Search Trees keep smaller values left and larger values right.",
            hard: "In-order traversal (Left -> Root -> Right) of a BST visits nodes in sorted order."
          },
          sections: [
            {
              heading: "Base Case + Recursive Step",
              body: "Recursion solves a problem by reducing it to a smaller version of itself until hitting a base case. Without a reachable base case, the call stack overflows.",
              example: "function fact(n) {\n  if (n <= 1) return 1;        // Base case\n  return n * fact(n - 1);      // Recursive step\n}"
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: What happens if a recursive function is missing its base case?",
            options: ["It runs in O(1)", "It returns null automatically", "Infinite recursion / Stack Overflow", "It converts into a Queue"],
            correctIndex: 2,
            explanation: "Without a stopping condition, calls accumulate until the call stack overflows."
          }
        }
      ],
      questions: [
        { id: "cd-e1", difficulty: "easy", prompt: "Which rule describes a Stack?", options: ["FIFO (First-In, First-Out)", "LIFO (Last-In, First-Out)", "Random access", "Priority sorted"], correctIndex: 1, hint: "Think of a stack of cafeteria trays.", explanation: "The last item pushed onto a stack is the first popped off (LIFO)." },
        { id: "cd-e2", difficulty: "easy", prompt: "What prevents a recursive function from running forever?", options: ["A for-loop", "A base case", "A global variable", "A hash key"], correctIndex: 1, hint: "The stopping condition.", explanation: "A base case terminates recursion." },
        { id: "cd-e3", difficulty: "easy", prompt: "Which structure is best for serving customer support tickets in arrival order?", options: ["Stack", "Queue", "Binary Tree", "Graph"], correctIndex: 1, hint: "First come, first served.", explanation: "A Queue follows FIFO (First-In, First-Out)." },
        { id: "cd-m1", difficulty: "medium", prompt: "What is the average-case lookup time complexity of a Hash Table?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], correctIndex: 0, hint: "Hashing jumps straight to the bucket index.", explanation: "With a good hash function, lookup is O(1) on average." },
        { id: "cd-m2", difficulty: "medium", prompt: "Which traversal of a Binary Search Tree outputs keys in ascending sorted order?", options: ["Pre-order", "In-order", "Post-order", "Level-order"], correctIndex: 1, hint: "Visit Left subtree, then Root, then Right subtree.", explanation: "In-order traversal (Left, Node, Right) visits BST values in sorted order." },
        { id: "cd-m3", difficulty: "medium", prompt: "Which data structure is used by Breadth-First Search (BFS) on a graph?", options: ["Stack", "Queue", "Priority Heap", "Linked List only"], correctIndex: 1, hint: "BFS explores neighbors level-by-level in discovery order.", explanation: "BFS uses a Queue to visit nodes level by level." },
        { id: "cd-h1", difficulty: "hard", prompt: "What is the minimum height of a binary tree containing 15 nodes (counting root at height 0)?", options: ["2", "3", "4", "15"], correctIndex: 1, hint: "A complete binary tree of height h holds up to 2^(h+1) - 1 nodes.", explanation: "2^(3+1) - 1 = 15 nodes, so height 3 holds all 15 nodes." },
        { id: "cd-h2", difficulty: "hard", prompt: "Evaluating f(4) for f(n) = (n <= 1 ? 1 : f(n-1) + f(n-2)) returns:", options: ["3", "5", "8", "4"], correctIndex: 1, hint: "Trace f(2)=2, f(3)=3, f(4)=f(3)+f(2).", explanation: "f(0)=1, f(1)=1, f(2)=2, f(3)=3, f(4)=5." },
        { id: "cd-h3", difficulty: "hard", prompt: "A balanced Binary Search Tree has n nodes. What is its search time complexity?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], correctIndex: 1, hint: "Height of a balanced binary tree is proportional to log2(n).", explanation: "Each comparison descends one level of height O(log n)." }
      ]
    },
    {
      id: "cs-web",
      subjectId: "cs",
      order: 3,
      title: "Web & Databases Fundamentals",
      description: "Understand HTTP methods & status codes, REST APIs, primary/foreign keys, and SQL.",
      estimatedMinutes: 15,
      lessons: [
        {
          id: "cs-web-1",
          title: "HTTP Lifecycle, Methods & Status Codes",
          duration: "7 min",
          adaptiveNotes: {
            easy: "GET reads data, POST creates, PUT/PATCH updates, DELETE removes.",
            medium: "2xx = Success, 4xx = Client Error (404 Not Found, 401 Unauthorized), 5xx = Server Error.",
            hard: "Understand idempotency: repeating GET, PUT, or DELETE leaves server state the same, unlike POST."
          },
          sections: [
            {
              heading: "How Clients & Servers Talk",
              body: "When your browser requests a resource, it sends an HTTP request with a method (GET, POST, etc.), headers, and optional JSON body. The server replies with a status code: 200 OK, 201 Created, 400 Bad Request, 404 Not Found, or 500 Internal Server Error.",
              example: "POST /api/students -> 201 Created\nGET /api/students/999 -> 404 Not Found"
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: Which HTTP status code indicates a resource was NOT found?",
            options: ["200", "301", "404", "500"],
            correctIndex: 2,
            explanation: "404 Not Found is the standard 4xx client error for missing resources."
          }
        },
        {
          id: "cs-web-2",
          title: "Relational Databases & SQL Queries",
          duration: "8 min",
          adaptiveNotes: {
            easy: "SELECT picks columns, FROM chooses the table, WHERE filters rows.",
            medium: "Primary Keys uniquely identify rows; Foreign Keys link tables together.",
            hard: "Use GROUP BY with aggregates (COUNT, AVG) and JOINs to combine normalized tables."
          },
          sections: [
            {
              heading: "Keys, Joins & SQL Basics",
              body: "Relational databases store structured data in tables. A Primary Key uniquely identifies each record, while a Foreign Key references another table's primary key to prevent data duplication.",
              example: "SELECT name, score\nFROM quiz_results\nWHERE subject = 'cs' AND score >= 80\nORDER BY score DESC;"
            }
          ],
          checkQuestion: {
            prompt: "Quick Check: Which SQL clause filters rows BEFORE grouping?",
            options: ["ORDER BY", "WHERE", "SELECT", "LIMIT"],
            correctIndex: 1,
            explanation: "WHERE filters individual rows based on conditions."
          }
        }
      ],
      questions: [
        { id: "cw-e1", difficulty: "easy", prompt: "Which HTTP method is used to retrieve data without modifying it?", options: ["POST", "GET", "DELETE", "PATCH"], correctIndex: 1, hint: "Your browser sends this when loading a webpage.", explanation: "GET retrieves resources safely without side effects." },
        { id: "cw-e2", difficulty: "easy", prompt: "What does HTTP status code 200 mean?", options: ["Not Found", "OK (Success)", "Server Error", "Unauthorized"], correctIndex: 1, hint: "2xx codes indicate success.", explanation: "200 OK indicates the request succeeded." },
        { id: "cw-e3", difficulty: "easy", prompt: "In SQL, which keyword selects all columns from a table?", options: ["ALL", "*", "EVERY", "#"], correctIndex: 1, hint: "SELECT ___ FROM users;", explanation: "The asterisk (*) selects all columns." },
        { id: "cw-m1", difficulty: "medium", prompt: "What is the role of a Foreign Key in a relational database?", options: ["Encrypt passwords", "Link a row to a Primary Key in another table", "Delete duplicate columns", "Speed up CSS rendering"], correctIndex: 1, hint: "It enforces referential integrity between tables.", explanation: "A Foreign Key connects a record in one table to a Primary Key in another." },
        { id: "cw-m2", difficulty: "medium", prompt: "Which HTTP status code specifically indicates 'Unauthorized' (missing or invalid authentication)?", options: ["400", "401", "404", "502"], correctIndex: 1, hint: "Compare 401 vs 404.", explanation: "401 Unauthorized means authentication is required or failed." },
        { id: "cw-m3", difficulty: "medium", prompt: "Which SQL statement sorts query results from highest to lowest score?", options: ["SORT BY score HIGH", "ORDER BY score DESC", "GROUP BY score DESC", "FILTER score MAX"], correctIndex: 1, hint: "DESC stands for descending.", explanation: "ORDER BY score DESC sorts from highest to lowest." },
        { id: "cw-h1", difficulty: "hard", prompt: "Which HTTP methods are considered idempotent (repeating the exact request produces the same server state)?", options: ["POST only", "GET, PUT, and DELETE", "POST and PATCH", "None of them"], correctIndex: 1, hint: "Creating a duplicate resource with POST is NOT idempotent.", explanation: "GET, PUT, and DELETE are idempotent; calling POST twice typically creates two records." },
        { id: "cw-h2", difficulty: "hard", prompt: "In SQL, which clause filters aggregated groups created by GROUP BY?", options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"], correctIndex: 1, hint: "WHERE filters rows; another keyword filters groups.", explanation: "HAVING filters grouped results (e.g., HAVING COUNT(*) > 3)." },
        { id: "cw-h3", difficulty: "hard", prompt: "What does an INNER JOIN return when combining Table A and Table B?", options: ["All rows from A even without matches", "Only rows with matching join keys in both A and B", "All rows from both tables", "Only unmatched rows"], correctIndex: 1, hint: "Think of set intersection.", explanation: "INNER JOIN returns only rows where the join condition matches in both tables." }
      ]
    }
  ];

  function getSubject(subjectId) {
    return subjects.find(function (s) { return s.id === subjectId; }) || subjects[0];
  }

  function getTopic(topicId) {
    return topics.find(function (t) { return t.id === topicId; });
  }

  function getTopicsBySubject(subjectId) {
    if (!subjectId || subjectId === "all") return topics;
    return topics.filter(function (t) { return t.subjectId === subjectId; });
  }

  return {
    subjects: subjects,
    topics: topics,
    getSubject: getSubject,
    getTopic: getTopic,
    getTopicsBySubject: getTopicsBySubject
  };
})();
