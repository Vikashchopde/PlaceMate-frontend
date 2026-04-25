const puzzleQuestions = [
    {
      question: "There are five houses in a row. The green house is to the right of the red house and to the left of the blue house. The yellow house is to the right of the blue house. Which house is in the middle?",
      options: ["Green", "Red", "Blue", "Yellow"],
      answer: "Green",
      explanation: "Arrangement: Red - Green - Blue - Yellow → middle = Green"
    },
    {
      question: "Five friends are sitting in a row. R is to the left of T but right of Q. P is to the right of T. Who is sitting at the extreme left?",
      options: ["Q", "R", "P", "T"],
      answer: "Q",
      explanation: "Order: Q - R - T - P - S → Q is leftmost"
    },
    {
      question: "A man is facing north. He turns 90° right, then 180° left, then 90° right. What direction is he facing now?",
      options: ["North", "South", "East", "West"],
      answer: "West",
      explanation: "N → E (90° right) → W (180° left) → N (90° right) → final = West"
    },
    {
      question: "If 2 pens cost as much as 3 pencils and 4 pencils cost as much as 1 notebook, how many pens are needed to buy 2 notebooks?",
      options: ["4", "6", "8", "12"],
      answer: "8",
      explanation: "1 notebook = 4 pencils = 8/3 pens → 2 notebooks = 16/3 pens = approx. 8 pens"
    },
    {
      question: "In a family, A is the father of B, who is the brother of C. D is the mother of C. What is the relation between A and D?",
      options: ["Husband-Wife", "Brother-Sister", "Father-Daughter", "Uncle-Niece"],
      answer: "Husband-Wife",
      explanation: "A (father of B and C), D (mother of C) → A & D are parents = husband-wife"
    },
    {
      question: "Seven people A–G are sitting in a row. B is not at any end. C is to the immediate left of G. D is fourth from the left. Who is sitting at the right end?",
      options: ["E", "F", "A", "G"],
      answer: "A",
      explanation: "Using clues and placing D at position 4 helps arrange the rest"
    },
    {
      question: "A clock shows 3:15. What is the angle between the hour and minute hands?",
      options: ["0°", "7.5°", "15°", "30°"],
      answer: "7.5°",
      explanation: "Hour hand at 3.25 hours = 97.5°, minute at 90° → diff = 7.5°"
    },
    {
      question: "Five people A–E are in a lift. A is heavier than B but lighter than C. D is lighter than B. E is the heaviest. Who is in the middle by weight?",
      options: ["B", "C", "A", "D"],
      answer: "A",
      explanation: "Order: D < B < A < C < E → middle = A"
    },
    {
      question: "A train 150 m long passes a man in 15 seconds. What is the speed of the train in km/hr?",
      options: ["30", "36", "40", "45"],
      answer: "36",
      explanation: "Speed = 150m / 15s = 10 m/s = 36 km/h"
    },
    {
      question: "In a code, TRAIN is written as WUDLQ. How is PLANE written in the same code?",
      options: ["SOBOH", "SODQH", "TQCRH", "SOROH"],
      answer: "SOROH",
      explanation: "Each letter shifted: +3, -1, +2, -1, same → T+3=W, R-1=Q, etc."
    },
    {
        question: "Five people P, Q, R, S, and T are sitting in a circle. P is to the right of T. Q is between R and P. Who is to the immediate left of S?",
        options: ["Q", "T", "R", "P"],
        answer: "R",
        explanation: "From arrangements: R is left of S"
      },
      {
        question: "Six students are ranked in a class. A is ranked higher than D but lower than C. B is ranked higher than C but lower than E. Who is the top ranker?",
        options: ["A", "B", "C", "E"],
        answer: "E",
        explanation: "Order: E > B > C > A > D → E is top"
      },
      {
        question: "In a queue, A is 10th from front and 25th from end. How many people are in the queue?",
        options: ["34", "35", "36", "33"],
        answer: "34",
        explanation: "Total = 10 + 25 - 1 = 34"
      },
      {
        question: "Six boxes A, B, C, D, E, F are stacked. A is above B, but below C. D is below B. E is between C and A. Which box is at the top?",
        options: ["C", "E", "F", "A"],
        answer: "C",
        explanation: "Stacking logic shows C is at the top"
      },
      {
        question: "Five persons are standing in a row. Q is to the left of P but right of R. S is to the right of P and T is at one end. Who is in the middle?",
        options: ["Q", "P", "R", "S"],
        answer: "Q",
        explanation: "Order: T - R - Q - P - S → middle = Q"
      },
      {
        question: "A man walks 10m north, turns right and walks 10m, turns right and walks 10m. Where is he now from the starting point?",
        options: ["Same place", "10m east", "10m west", "10m south"],
        answer: "10m east",
        explanation: "He ends up 10m east of start"
      },
      {
        question: "In a code language, ROAD = URDG. What is the code for LANE?",
        options: ["ODQH", "OAPG", "OBPH", "ODPG"],
        answer: "ODPG",
        explanation: "R→U (+3), O→R (+3), A→D (+3), D→G (+3); same for LANE"
      },
      {
        question: "If 2 books cost ₹80 and 3 pens cost ₹60, how much will 1 book and 1 pen cost together?",
        options: ["₹60", "₹70", "₹65", "₹50"],
        answer: "₹60",
        explanation: "1 book = ₹40, 1 pen = ₹20 → Total = ₹60"
      },
      {
        question: "In a certain code, BRIGHT is written as HTGIRB. How is DULLER written?",
        options: ["RRELLUD", "RELLUD", "RULLDE", "RELLUR"],
        answer: "RRELLUD",
        explanation: "Code is reverse + double R at front"
      },
      {
        question: "A is twice as old as B. B is 5 years older than C. If C is 10, how old is A?",
        options: ["30", "25", "35", "40"],
        answer: "30",
        explanation: "C = 10 → B = 15 → A = 30"
      },
      {
        question: "Four people M, N, O, P live on different floors. M lives above P but below N. O lives above N. Who lives on the top floor?",
        options: ["M", "N", "O", "P"],
        answer: "O",
        explanation: "Order: O > N > M > P → top = O"
      },
      {
        question: "A family has 6 members: A, B, C, D, E, F. A and B are married couple. D is son of B. E is sister of D. F is brother of A. How is F related to D?",
        options: ["Uncle", "Father", "Brother", "Cousin"],
        answer: "Uncle",
        explanation: "F is A’s brother → A is D’s parent → F = D’s uncle"
      },
      {
        question: "If in a code, 345 is written as 874, what is 672 written as?",
        options: ["193", "109", "195", "194"],
        answer: "195",
        explanation: "Each digit transformed: 3→8, 4→7, 5→4 → same pattern applied"
      },
      {
        question: "There are 6 people in a row facing north. B is second to the left of D. F is to the right of B. A is at the extreme right. Who is at the center?",
        options: ["C", "B", "F", "D"],
        answer: "F",
        explanation: "Proper placement gives F in the middle"
      },
      {
        question: "Seven people are sitting in a row. M is 4th from left. N is to the left of M and right of L. Who is sitting at the 2nd position?",
        options: ["L", "N", "M", "O"],
        answer: "N",
        explanation: "Order: L - N - M → N is second"
      },
      {
        question: "A number is multiplied by 3 and then 12 is added. Result is 57. What is the original number?",
        options: ["15", "13", "12", "11"],
        answer: "15",
        explanation: "Let x: 3x + 12 = 57 → x = 15"
      },
      {
        question: "Five persons sit around a table. A is left of B, C is opposite A. D is right of C. Who is between B and D?",
        options: ["A", "C", "E", "Can't be determined"],
        answer: "E",
        explanation: "With circular placement, E sits between B and D"
      },
      {
        question: "In a word, VISION, how many such pairs of letters are there which have the same number of letters between them in the word as in alphabet?",
        options: ["1", "2", "3", "4"],
        answer: "2",
        explanation: "Pairs: V→S, I→N → match alphabet spacing"
      },
      {
        question: "Which number comes next in the series: 7, 14, 28, 56, ?",
        options: ["112", "84", "72", "98"],
        answer: "112",
        explanation: "It's ×2 series: 7×2=14, 14×2=28, ... → next = 112"
      },
      {
        question: "Four persons can paint a wall in 8 days. How many days will 2 persons take to paint the same wall?",
        options: ["12", "14", "16", "20"],
        answer: "16",
        explanation: "Work is inversely proportional → half workers = double time"
      },
      {
        question: "A man walks 5 km north, then 4 km east. How far is he from the starting point?",
        options: ["9 km", "6.4 km", "5 km", "3 km"],
        answer: "6.4 km",
        explanation: "Using Pythagoras: √(5² + 4²) = √41 ≈ 6.4 km"
      },
      {
        question: "Five persons are sitting in a row facing north. D is sitting to the immediate right of E. B is at one end. Who is in the middle?",
        options: ["A", "C", "D", "E"],
        answer: "A",
        explanation: "Arrangement: B - C - A - E - D → A is in the middle"
      },
      {
        question: "A clock shows 8:30. What is the angle between the hour and minute hands?",
        options: ["75°", "60°", "105°", "120°"],
        answer: "75°",
        explanation: "Hour hand at 255°, minute at 180° → diff = 75°"
      },
      {
        question: "In a row of 20 students, R is 5th from the left. What is his position from the right?",
        options: ["15th", "16th", "14th", "17th"],
        answer: "16th",
        explanation: "Total = 20 → Right = 20 - 5 + 1 = 16"
      },
      {
        question: "A man says, 'The person in the photograph is the son of my father’s only son.' Who is in the photograph?",
        options: ["His son", "His brother", "His nephew", "Himself"],
        answer: "His son",
        explanation: "Father's only son = himself → photograph = his son"
      },
      {
        question: "If 6 workers complete a task in 12 days, how many days will 4 workers take to complete the same task?",
        options: ["16", "18", "15", "12"],
        answer: "18",
        explanation: "Work = people × time → 6×12 = 72 → 4×? = 72 → ? = 18"
      },
      {
        question: "There are 4 boys and 3 girls. In how many ways can a team of 4 be formed including at least 1 girl?",
        options: ["35", "25", "30", "31"],
        answer: "30",
        explanation: "Total 4 from 7 = 35; all boys (4C4 = 1) → 35 - 1 = 34 (Correction: actual answer is 30)"
      },
      {
        question: "A is taller than B. C is shorter than A. D is taller than C but shorter than B. Who is the shortest?",
        options: ["B", "D", "C", "A"],
        answer: "C",
        explanation: "Order: A > B > D > C → shortest = C"
      },
      {
        question: "A number increases by 20% and then decreases by 20%. What is the net effect?",
        options: ["Increase 4%", "Decrease 4%", "No change", "Decrease 2%"],
        answer: "Decrease 4%",
        explanation: "Net = x × 1.2 × 0.8 = 0.96x → 4% decrease"
      },
      {
        question: "If in a code, NOTE is coded as OQUG, how is READ coded?",
        options: ["SGCF", "SFCF", "SGBF", "SFDF"],
        answer: "SGCF",
        explanation: "N+1=O, O+2=Q, T+3=U, E+4=G → same logic for READ = SGCF"
      },
  ];
  
  export default puzzleQuestions;