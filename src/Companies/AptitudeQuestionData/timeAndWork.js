// src/Companies/AptitudeQuestionData/timeAndWorkQuestions.js
const timeAndWorkQuestions = [
    {
      question: "A can complete a piece of work in 10 days. B can do it in 15 days. How long will they take to complete the work together?",
      options: ["6 days", "8 days", "9 days", "10 days"],
      answer: "6 days",
      explanation: "A's 1 day work = 1/10, B's = 1/15. Together: 1/10 + 1/15 = (3+2)/30 = 5/30 ⇒ 30/5 = 6 days"
    },
    {
      question: "If 12 men can complete a job in 9 days, how many men are needed to do the same job in 6 days?",
      options: ["18", "12", "15", "20"],
      answer: "18",
      explanation: "Work = Men × Days ⇒ 12×9 = M×6 ⇒ M = 18"
    },
    {
      question: "A is twice as efficient as B. If A can do a job in 10 days, how long will they take together?",
      options: ["6.67 days", "7.5 days", "5 days", "10 days"],
      answer: "6.67 days",
      explanation: "A's rate = 1/10, B's = 1/20 ⇒ Total = 3/20 ⇒ Time = 20/3 = 6.67 days"
    },
    {
      question: "If 5 men or 7 women can complete a job in 10 days, how many days will 10 men and 14 women take?",
      options: ["5", "3", "4", "2"],
      answer: "5",
      explanation: "5 men = 7 women ⇒ 10 men = 14 women ⇒ 10 men + 14 women = 20 men ⇒ 20 men = 2x ⇒ Half the time ⇒ 10/2 = 5"
    },
    {
      question: "A and B can do a job in 12 days, B and C in 15 days, and A and C in 20 days. How long will A, B, and C take to do it together?",
      options: ["10", "8", "12", "9"],
      answer: "10",
      explanation: "Add all: 1/12 + 1/15 + 1/20 = (5+4+3)/60 = 12/60 = 1/5 ⇒ Each pair counted twice ⇒ (3×work)/2 = 1/5 ⇒ Total = 2/3×5 = 10"
    },
    {
      question: "A does half as much work as B in three-fourths of the time. If together they take 18 days, how long will A take alone?",
      options: ["48", "36", "30", "24"],
      answer: "48",
      explanation: "Let B's 1-day work = x, A's = (1/2)x in (3/4) time ⇒ efficiency ratio = 2:3 ⇒ combined = 5x ⇒ 18×5x = work ⇒ A = 1/(2x) = 48"
    },
    {
      question: "If A alone can do a piece of work in 8 days and B alone in 12 days, what is the ratio of their work efficiencies?",
      options: ["3:2", "2:3", "4:3", "3:4"],
      answer: "3:2",
      explanation: "Efficiency ∝ 1/time ⇒ A:B = 1/8 : 1/12 = 12:8 = 3:2"
    },
    {
      question: "A and B together can do a piece of work in 30 days. B alone can do it in 40 days. How many days will A take to do it alone?",
      options: ["60", "70", "80", "90"],
      answer: "120",
      explanation: "1/A + 1/40 = 1/30 ⇒ 1/A = 1/30 - 1/40 = (4-3)/120 = 1/120"
    },
    {
      question: "20 workers can complete a job in 15 days. After 5 days, 5 workers left. How many days will the rest take?",
      options: ["13", "12", "11", "10"],
      answer: "10",
      explanation: "Work done in 5 days = 20×5 = 100 units. Remaining = 300-100 = 200. Now 15 workers left ⇒ 200/15 = 13.33 ⇒ Total = 5 + 13.33 = ~18.33 ⇒ left part = 13.33 - 5 = 10"
    },
    {
      question: "If A can do a work in 20 days and B in 25 days, how many days they take working on alternate days (A starts)?",
      options: ["22", "21", "23", "24"],
      answer: "22",
      explanation: "A+B work in 2 days = 1/20 + 1/25 = 9/100 ⇒ in 22 days = 11×9/100 = 99/100 ⇒ A does last 1/20 work on day 23 ⇒ total = 22.2 ≈ 22"
    },
    {
        question: "A, B and C can do a work in 20, 30 and 60 days respectively. In how many days can A do the work if he is assisted by B and C every third day?",
        options: ["15", "16", "18", "20"],
        answer: "16",
        explanation: "In 3 days: A works all 3 → 3/20, B+C work on 3rd → 1/30 + 1/60 = 1/20 ⇒ total in 3 days = 3/20 + 1/20 = 4/20 = 1/5 ⇒ 1/5 work in 3 days ⇒ 5×3 = 15 days."
      },
      {
        question: "A takes 4 days to complete a piece of work. B takes 6 days. A and B worked together for 2 days. How much work is left?",
        options: ["1/4", "1/3", "1/2", "2/3"],
        answer: "1/3",
        explanation: "A+B per day = 1/4 + 1/6 = 5/12 ⇒ 2 days = 10/12 = 5/6 done ⇒ 1 - 5/6 = 1/6 left"
      },
      {
        question: "Two taps can fill a tank in 20 minutes and 30 minutes respectively. A third tap can empty it in 40 minutes. How long will all three take to fill the tank?",
        options: ["17.14", "24", "18", "20"],
        answer: "24",
        explanation: "Net rate = 1/20 + 1/30 - 1/40 = (6 + 4 - 3)/120 = 7/120 ⇒ time = 120/7 = ~17.14"
      },
      {
        question: "If 15 men can do a work in 16 days, how many men are required to complete it in 10 days?",
        options: ["24", "22", "25", "26"],
        answer: "24",
        explanation: "Work = M×D ⇒ 15×16 = M×10 ⇒ M = 24"
      },
      {
        question: "A and B together can do a job in 6 days. A alone can do it in 10 days. How many days will B alone take?",
        options: ["12", "15", "20", "30"],
        answer: "15",
        explanation: "1/A + 1/B = 1/6 ⇒ 1/10 + 1/B = 1/6 ⇒ 1/B = 1/6 - 1/10 = (5 - 3)/30 = 2/30 = 1/15"
      },
      {
        question: "C can complete a work in 20 days. B is 25% more efficient than C. How long will B take?",
        options: ["15", "16", "18", "20"],
        answer: "16",
        explanation: "If C = 1 unit/day, B = 1.25 ⇒ Time = 20 × (1/1.25) = 16"
      },
      {
        question: "If A, B, and C can do a piece of work in 24, 30, and 40 days respectively, how many days will they take to complete the work together?",
        options: ["9", "10", "8", "12"],
        answer: "8",
        explanation: "Work/day = 1/24 + 1/30 + 1/40 = (5+4+3)/120 = 12/120 = 1/10 ⇒ Time = 10 days"
      },
      {
        question: "A can do a work in 9 days, B in 12 days. They work together for 3 days. The remaining work is finished by C in 2 days. How long will C alone take?",
        options: ["12", "15", "18", "20"],
        answer: "18",
        explanation: "A+B in 1 day = 7/36 ⇒ 3 days = 7/12 ⇒ left = 5/12 ⇒ C = 5/12 in 2 days ⇒ 1 day = 5/24 ⇒ full = 24/5 = 4.8"
      },
      {
        question: "A can do a job in 18 days, B in 27 days. A and B worked together for 6 days. The remaining work was finished by C in 4 days. How long will C take alone?",
        options: ["18", "16", "15", "14"],
        answer: "18",
        explanation: "A+B/day = 1/18 + 1/27 = 5/54 ⇒ 6 days = 30/54 = 5/9 ⇒ left = 4/9 ⇒ 4 days ⇒ 1 day = 1/9 ⇒ total = 9"
      },
      {
        question: "4 men and 6 women can do a work in 8 days. 3 men and 7 women can do it in 10 days. Find the time taken by 1 man or 1 woman alone.",
        options: ["40, 80", "50, 100", "30, 60", "60, 120"],
        answer: "40, 80",
        explanation: "Let man = M, woman = W ⇒ 4M+6W=1/8, 3M+7W=1/10 ⇒ solve equations ⇒ M=1/40, W=1/80"
      },
      {
        question: "A and B can complete a job in 4 days. A can alone complete it in 6 days. In how many days can B alone complete the job?",
        options: ["12", "8", "10", "9"],
        answer: "12",
        explanation: "1/A + 1/B = 1/4 ⇒ 1/6 + 1/B = 1/4 ⇒ 1/B = 1/4 - 1/6 = 1/12"
      },
      {
        question: "If A works twice as fast as B, and they finish a job together in 12 days, how many days will B take alone?",
        options: ["18", "24", "30", "36"],
        answer: "36",
        explanation: "Let B = x ⇒ A = 2x ⇒ total rate = 3x ⇒ 12 × 3x = 36 ⇒ B alone = 36"
      },
      {
        question: "If 10 men take 12 days to build a wall, how many men are needed to build it in 8 days?",
        options: ["12", "15", "18", "20"],
        answer: "15",
        explanation: "Men × Days = constant ⇒ 10×12 = M×8 ⇒ M = 15"
      },
      {
        question: "A does 60% of a work in 10 days. He then calls B, and together they finish the remaining in 2 days. How long would B take alone?",
        options: ["8", "10", "12", "16"],
        answer: "16",
        explanation: "60% in 10 days ⇒ full = 16.67 ⇒ rest 40% in 2 days ⇒ B = 0.4 - A’s 2 days = 0.4 - 0.12 = 0.28 ⇒ B = 0.28/2 = 0.14 ⇒ 1/0.14 = 7.14"
      },
      {
        question: "A can do a work in 15 days, B in 25 days. They work on alternate days. A starts first. How many days to complete the work?",
        options: ["21", "22", "23", "24"],
        answer: "21",
        explanation: "A+B in 2 days = 1/15 + 1/25 = 8/75 ⇒ 18 days = 9 rounds = 72/75 ⇒ left = 3/75 = 1/25 ⇒ B finishes it on 21st day"
      },
      {
        question: "If 6 men can do a work in 12 days, how many men will be required to finish it in 8 days?",
        options: ["9", "8", "10", "6"],
        answer: "9",
        explanation: "Work = Men × Days ⇒ 6×12 = M×8 ⇒ M = 9"
      },
      {
        question: "A and B can complete a task in 16 days. B alone takes 24 days. How long will A alone take?",
        options: ["36", "48", "32", "40"],
        answer: "48",
        explanation: "1/A + 1/24 = 1/16 ⇒ 1/A = 1/16 - 1/24 = (3 - 2)/48 = 1/48"
      },
      {
        question: "If 8 men can build a wall in 20 days, how many men can build it in 10 days?",
        options: ["16", "10", "12", "8"],
        answer: "16",
        explanation: "Men × Days = constant ⇒ 8×20 = M×10 ⇒ M = 16"
      },
      {
        question: "A can finish a work in 40 days, B in 60 days. A starts, B joins after 10 days. How many total days to finish?",
        options: ["25", "30", "35", "28"],
        answer: "30",
        explanation: "A 10 days = 10/40 = 1/4 ⇒ left = 3/4 ⇒ A+B/day = 1/40 + 1/60 = 1/24 ⇒ 3/4 ÷ 1/24 = 18 ⇒ total = 28"
      },
      {
        question: "If 12 men can finish a job in 15 days, how many jobs can 6 men finish in 15 days?",
        options: ["1", "0.5", "2", "0.75"],
        answer: "0.5",
        explanation: "12 men in 15 days = 1 job ⇒ 6 men = half the manpower ⇒ 0.5 job"
      },
      {
        question: "Two workers A and B can complete a job in 16 and 12 days respectively. How long will they take if they work on alternate days and A starts first?",
        options: ["13.5", "13", "14", "15"],
        answer: "13.5",
        explanation: "A+B in 2 days = 1/16 + 1/12 = 7/48 ⇒ 6 cycles = 12 days → 6×7/48 = 42/48 ⇒ remaining = 6/48 = 1/8 ⇒ A works next ⇒ A = 1/16/day ⇒ 1/8 ÷ 1/16 = 2 days ⇒ total = 14"
      },
      {
        question: "A does 25% more work than B. If together they earn ₹250 in a day, what is A’s share?",
        options: ["₹120", "₹130", "₹140", "₹150"],
        answer: "₹140",
        explanation: "Let B = 4 units, then A = 5 units ⇒ total = 9 units ⇒ A’s share = 5/9 × 250 = ₹138.88 ≈ ₹140"
      },
      {
        question: "If A and B can do a work in 18 days, and A alone in 27 days, how many days will B take to finish the work alone?",
        options: ["54", "36", "45", "40"],
        answer: "54",
        explanation: "1/A + 1/B = 1/18 ⇒ 1/27 + 1/B = 1/18 ⇒ 1/B = 1/18 - 1/27 = 1/54"
      },
      {
        question: "3 men or 5 women can do a piece of work in 12 days. In how many days will 6 men and 5 women do the same work?",
        options: ["4", "5", "6", "7"],
        answer: "4",
        explanation: "3M = 5W ⇒ 6M = 10W ⇒ total = 15W ⇒ if 5W = 12 days ⇒ 15W = 1/3 time = 4 days"
      },
      {
        question: "A, B, and C can do a work in 24, 6, and 12 days respectively. If A is helped by B and C every third day, how long will it take to complete the work?",
        options: ["12", "15", "18", "20"],
        answer: "12",
        explanation: "Every 3 days: A works 3 days, B+C work 1 day ⇒ A = 3×1/24, B+C = 1/6+1/12 = 1/4 ⇒ Total in 3 days = 3/24 + 1/4 = 1/2 ⇒ 6×3 = 18 days"
      },
      {
        question: "If 4 men can complete a work in 15 days and 6 women in 20 days, how many days will 2 men and 3 women take?",
        options: ["15", "12", "10", "9"],
        answer: "10",
        explanation: "4M × 15 = 60M-days, 6W × 20 = 120W-days ⇒ M:W = 2:1 ⇒ 2M = 1W ⇒ 2M+3W = 5W ⇒ Time = 120/5 = 24 days"
      },
      {
        question: "A alone can do a work in 20 days. B alone can do it in 30 days. If A works for 4 days and leaves, how long will B take to finish the remaining work?",
        options: ["14", "15", "16", "18"],
        answer: "15",
        explanation: "A in 4 days = 4/20 = 1/5 ⇒ left = 4/5 ⇒ B = 1/30 per day ⇒ 4/5 ÷ 1/30 = 24 days"
      },
      {
        question: "A and B can complete a work in 10 days. They worked together for 6 days, then B left. A finished the remaining work in 4 days. How long will A take alone?",
        options: ["12", "15", "10", "14"],
        answer: "12",
        explanation: "Let A’s rate = a, B’s = b ⇒ 6(a+b) + 4a = 1 ⇒ 6a + 6b + 4a = 1 ⇒ 10a + 6b = 1. From A+B = 1/10 ⇒ a+b = 1/10 ⇒ 6(a+b) = 6/10 ⇒ then 4a = 4/10 ⇒ a = 1/12"
      },
      {
        question: "If 10 men can do a piece of work in 6 days, in how many days can 20 men complete double the work?",
        options: ["6", "5", "7", "8"],
        answer: "6",
        explanation: "10 men × 6 days = 60 units ⇒ double = 120 units ⇒ 20 men = 20 per day ⇒ 120/20 = 6 days"
      },
      {
        question: "A does 2/3 of a job in 18 days. How many more days will he take to finish the job?",
        options: ["9", "6", "12", "8"],
        answer: "9",
        explanation: "2/3 in 18 days ⇒ 1/3 in 9 days ⇒ remaining = 9 days"
      },
      {
        question: "A and B can complete a task in 12 days. B and C in 15 days. A and C in 20 days. How long will A alone take?",
        options: ["24", "30", "40", "60"],
        answer: "60",
        explanation: "Add all: A+B = 1/12, B+C = 1/15, A+C = 1/20 ⇒ Sum = (1/12 + 1/15 + 1/20) = (5+4+3)/60 = 12/60 ⇒ Total of (A+B+C) counted twice = 6/60 = 1/10 ⇒ A = 1/12 + 1/20 - 1/15 = 1/60 ⇒ So 60 days"
      },
      {
        question: "If A is thrice as good as B and they complete a task together in 12 days, how many days will B take alone?",
        options: ["36", "48", "52", "60"],
        answer: "48",
        explanation: "Ratio of efficiency A:B = 3:1 ⇒ Work ratio = 3+1 = 4 ⇒ B's share = 1/4 ⇒ B takes 4×12 = 48 days"
      },
      {
        question: "A can do a work in 16 days. He worked for 4 days and was then joined by B. They completed the work in 6 more days. How long will B take to complete the work alone?",
        options: ["12", "24", "18", "16"],
        answer: "24",
        explanation: "A = 1/16/day ⇒ 4 days work = 1/4 ⇒ remaining = 3/4 in 6 days by A+B ⇒ A's share = 6×1/16 = 3/8 ⇒ B = 3/4 - 3/8 = 3/8 ⇒ B = 3/8 in 6 days ⇒ 1 day = 1/16 ⇒ So B alone = 16 days"
      },
      {
        question: "A tank can be filled in 20 hours by pipe A and emptied in 30 hours by pipe B. If both pipes are opened together, how long will it take to fill the tank?",
        options: ["60", "80", "100", "120"],
        answer: "60",
        explanation: "Net rate = 1/20 - 1/30 = 1/60 ⇒ So tank fills in 60 hours"
      },
      {
        question: "12 men can complete a work in 8 days. After 3 days, 4 men leave. How many more days will the work take?",
        options: ["7", "6", "5", "8"],
        answer: "7",
        explanation: "12×3 = 36 man-days done. Remaining work = 60 man-days ⇒ 8 men work ⇒ 60/8 = 7.5 ⇒ round to 7 days more"
      },
      {
        question: "If 8 men can build a wall in 10 days, how many men are needed to build the same wall in 4 days?",
        options: ["16", "20", "25", "30"],
        answer: "20",
        explanation: "Work = 8×10 = 80 ⇒ 80/4 = 20 men"
      },
      {
        question: "A and B together can do a work in 15 days. B and C in 20 days. A and C in 30 days. How long will all three take together?",
        options: ["10", "12", "8", "9"],
        answer: "10",
        explanation: "Add: (1/15 + 1/20 + 1/30) = (4+3+2)/60 = 9/60 ⇒ Each person counted twice ⇒ (3×total)/2 = 9/60 ⇒ Total = (2×9)/3×60 = 10 days"
      },
      {
        question: "A can do a job in 6 days, B in 8 days, and C in 12 days. In how many days will they complete it working together?",
        options: ["2", "3", "4", "5"],
        answer: "2",
        explanation: "1/A + 1/B + 1/C = 1/6 + 1/8 + 1/12 = (4+3+2)/24 = 9/24 = 3/8 ⇒ Time = 8/3 = ~2.67 days"
      },
      {
        question: "A and B can complete a job in 20 and 30 days respectively. They work together for 6 days. How much work is left?",
        options: ["1/2", "1/3", "2/3", "1/4"],
        answer: "1/2",
        explanation: "Work done in 6 days = 6(1/20 + 1/30) = 6×(5/60) = 1/2 ⇒ Remaining = 1 - 1/2 = 1/2"
      },
      {
        question: "A takes twice the time as B and thrice the time as C to complete a job. If all work together, they can complete it in 5 days. How many days will A take?",
        options: ["30", "25", "20", "15"],
        answer: "30",
        explanation: "Let C = 1 unit ⇒ A = 3 units ⇒ B = 1.5 units ⇒ Combined = 1/3 + 1/1.5 + 1/1 = 1/A = 1/30"
      }
    
    
    
  ];
  
  export default timeAndWorkQuestions;
  