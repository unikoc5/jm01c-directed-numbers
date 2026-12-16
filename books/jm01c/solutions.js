/**
 * Worked solutions for JM01 (C) Directed Numbers, following the teacher's ANS.
 * Basic step buttons only: one column under the question number.
 */

import { t, pin } from "../../engine/authoring.js";

export const SOLUTIONS = [
  {
    id: "q1",
    boxes: [
      { steps: [
        t("The difference $= 34 - (-8) = \\underline{42^\\circ\\text{C}}$"),
      ] },
    ],
  },
  {
    id: "q2",
    boxes: [
      { steps: [
        t("Difference $= 87 - (-25)$"),
        t("$= 87 + 25 = \\underline{112^\\circ\\text{C}}$"),
      ] },
    ],
  },
  {
    id: "q3",
    boxes: [
      { steps: [
        t("(a) Temperature in Hong Kong $= -7 + 13 = \\underline{+6^\\circ\\text{C}}$"),
        t("(b) Difference $= (6 - 2) - (-7 + 5) = 4 - (-2) = \\underline{+6^\\circ\\text{C}}$"),
      ] },
    ],
  },
  {
    id: "q4",
    boxes: [
      { steps: [
        t("The distance fallen $= 946 - (-184) = \\underline{1130\\,\\text{m}}$"),
      ] },
    ],
  },
  {
    id: "q5",
    boxes: [
      { steps: [
        t("Original distance $= 10 - (-15) = \\underline{25\\,\\text{m}}$"),
        t("Bird: $10 - 5 = 5\\,\\text{m}$ above sea level."),
        t("Fish: $-15 - 2 = -17\\,\\text{m}$."),
        t("New distance $= 5 - (-17) = \\underline{22\\,\\text{m}}$"),
      ] },
    ],
  },
  {
    id: "q6",
    boxes: [
      { steps: [
        t("(a) Jenny is $+50\\,\\text{m}$. Jason is $-30\\,\\text{m}$."),
        t("(b)(i) Jason will arrive first."),
        t("(b)(ii) Jason walks $30\\,\\text{m}$ while Jenny walks $15\\,\\text{m}$."),
        t("Jenny is at $+50 - 15 = \\underline{+35\\,\\text{m}}$."),
      ] },
    ],
  },
  {
    id: "q7",
    boxes: [
      { steps: [
        t("(a) Gain $= 150 \\times 2000 - 350\\,000 = -50\\,000$"),
        t("The loss is $\\underline{\\$50\\,000}$."),
        t("(b) July to November"),
        t("$= 40\\,000 + 50\\,000 - 100\\,000 - 35\\,000 - 5\\,000 = -50\\,000$"),
        t("Total loss $= 50\\,000 + 50\\,000 = \\underline{\\$100\\,000}$."),
      ] },
    ],
  },
  {
    id: "q8",
    boxes: [
      { left: 40, w: 274, steps: [
          t("(a)(i) $(+20) \\times 120 = \\underline{+\\$2400}$"),
          t("(ii) $(-35) \\times 150 = \\underline{-\\$5250}$"),
        ] },
      { left: 325, w: 253, steps: [
          t("(iii) $(+5) \\times 100 = \\underline{+\\$500}$"),
          t("(b) $2400 + (-5250) + 500 = -2350$"),
          t("There is a loss of $\\underline{\\$2350}$."),
        ] },
    ],
  },
  {
    id: "q9",
    boxes: [
      { steps: [
        t("(a) Silvia $= 2(45 - 10) + 10(-1) = \\underline{+60}$"),
        t("(b) Simon $= 2(12) + (50 - 12)(-1) = \\underline{-14}$"),
      ] },
    ],
  },
  {
    id: "q10",
    boxes: [
      { steps: [
        t("Correct $= 6$, incorrect $= 12 - 6 = 6$, blank $= 15 - 12 = 3$"),
        t("Score $= 5(6) + (-3)(6) + (-2)(3)$"),
        t("$= 30 - 18 - 6 = \\underline{6}$"),
      ] },
    ],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: [
        pin(64, 318, 560, 340, "(a) $39.7 - 0.3 - 0.5 - 0.7 = 38.2^\\circ\\text{C}$"),
        pin(64, 340, 560, 366, "It fell into the low grade zone at $11{:}30$ a.m."),
        pin(64, 408, 560, 430, "(b)(i) $38.2 - 0.3 - 0.2 = 37.7^\\circ\\text{C}$"),
        pin(64, 430, 560, 454, "(ii) $37.7 + 0.5 + 0.7 + 0.9 = 39.8^\\circ\\text{C}$"),
        pin(64, 498, 560, 518, "(c) Lowest $37.7^\\circ\\text{C}$ is still above $37.2^\\circ\\text{C}$."),
        pin(64, 518, 560, 538, "At $2{:}00$ p.m. it is $39.8^\\circ\\text{C}$, higher than at $10{:}00$ a.m."),
        pin(64, 538, 560, 560, "The medicine was not effective."),
      ],
    }],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: [
        pin(271.0, 736.0, 577.0, 755.0, "(i) correct: $2$"),
        pin(271.0, 756.0, 577.0, 775.0, "(ii) incorrect: $2$"),
        pin(271.0, 776.0, 577.0, 795.0, "(iii) no answer: $1$"),
        pin(271.0, 796.0, 577.0, 814.0, "(b) Marks $= (+2)\\times 2 + (-1)\\times 2 + 0\\times 1$  $= 4 - 2 = \\underline{2}$"),
      ],
    }],
  },
  {
    id: "q13",
    boxes: [
      { steps: [
        t("Wrong: $9$ in the first attempt, $5$ in the second."),
        t("Total $= [11 \\times 10 + (-5) \\times 9] + [4 \\times 7 + (-5) \\times 5]$"),
        t("$= 65 + 3 = \\underline{68}$"),
      ] },
    ],
  },
  {
    id: "q14",
    boxes: [
      { steps: [
        t("Austen $= 20 \\times 2 + 3 \\times 5 = 40 + 15 = 55$"),
        t("Newton $= 16 \\times 2 + 5 \\times 5 + 4 \\times (-3) = 32 + 25 - 12 = 45$"),
        t("Austen's point $(55) > $ Newton's point $(45)$."),
        t("Austen has the higher house point."),
      ] },
    ],
  },
  {
    id: "q15",
    boxes: [
      { left: 255, w: 323, steps: [
          t("(a) Maximum $= (+6) \\times 12 = \\underline{72}$"),
          t("Minimum $= (-8) \\times 12 = \\underline{-96}$"),
        ] },
      { left: 40, w: 216, steps: [
          t("(b)(i) James $= (+4)\\times 3 + (+6)\\times 2 + (+4)\\times 3 + (-8)\\times 4$"),
          t("$= 12 + 12 + 12 - 32 = \\underline{4}$"),
          t("(ii) Ken or Leo at most $= (-8)\\times 5 + (+6)\\times 7 = -40 + 42 = 2$"),
          t("$2 < 4$, so James wins."),
        ] },
    ],
  },
  {
    id: "q16",
    boxes: [
      { steps: [
        t("(a) Difference $= (-4) - (-6) = \\underline{2}$"),
        t("(b) $= (-2) + 24 \\times (+2) + (-100)$"),
        t("$= -2 + 48 - 100$"),
        t("$= \\underline{-54}$"),
      ] },
    ],
  },
  {
    id: "q17",
    boxes: [
      { left: 273, w: 305, steps: [
          t("(a)(i) Jack $= |(300) - (-200)| + |(700) - (-200)|$"),
          t("$= 500 + 900 = \\underline{1400\\,\\text{m}}$"),
          t("(ii) Tommy $= |(700) - (-500)| = \\underline{1200\\,\\text{m}}$"),
        ] },
      { left: 40, w: 234, steps: [
          t("(b)(i) Jack: $\\frac{1400}{1.4} = 1000\\,\\text{s}$"),
          t("Tommy: $\\frac{1200}{0.8} = 1500\\,\\text{s}$"),
          t("Jack arrives first."),
          t("(ii) Tommy still has $500\\,\\text{s}$, and walks $0.8 \\times 500 = 400\\,\\text{m}$."),
          t("He is $\\underline{400\\,\\text{m}}$ from the cinema."),
        ] },
    ],
  }
];

const UNDER = {
  "q1": [6, 229, 1],
  "q2": [6, 363, 1],
  "q3": [6, 491, 1],
  "q4": [6, 673, 1],
  "q5": [6, 91, 1],
  "q6": [6, 274, 1],
  "q7": [6, 502, 1],
  "q8": [6, 85, 1],
  "q9": [6, 365, 1],
  "q10": [6, 570, 1],
  "q11": [6, 140, 1],
  "q12": [6, 595, 1],
  "q13": [6, 88, 1],
  "q14": [6, 438, 1],
  "q15": [6, 80, 1],
  "q16": [6, 540, 1],
  "q17": [6, 98, 1]
};

for (const s of SOLUTIONS) {
  const spec = UNDER[s.id];
  s.ctlAt = [spec[0], spec[1]];
  s.ctlRows = 4;
  if (spec[2] && spec[2] < 1) s.ctlScale = spec[2];
  if (!s.boxes[0].bare) s.pack = true;
}
