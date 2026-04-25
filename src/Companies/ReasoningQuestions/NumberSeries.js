// src/data/reasoning/numberSeriesQuestions.js
const numberSeriesQuestions = [
    {
        question: "What comes next in the series: 2, 4, 8, 16, ?",
        options: ["18", "24", "32", "20"],
        answer: "32",
        explanation: "It's a power of 2 series: 2×2=4, 4×2=8, 8×2=16, 16×2=32",
      },
      {
        question: "What is the missing number in the series: 5, 11, 17, ?, 29",
        options: ["21", "23", "25", "27"],
        answer: "23",
        explanation: "Series increases by 6: 5+6=11, 11+6=17, 17+6=23",
      },
      {
        question: "Find the missing number: 81, 27, 9, 3, ?",
        options: ["1", "0", "2", "4"],
        answer: "1",
        explanation: "Each term is divided by 3: 81/3=27, 27/3=9...",
      },
      {
        question: "What comes next: 3, 6, 18, 72, ?",
        options: ["144", "216", "288", "360"],
        answer: "360",
        explanation: "Multiply by 2, 3, 4, 5: 3×2=6, 6×3=18, 18×4=72, 72×5=360",
      },
      {
        question: "Find the next term: 1, 4, 9, 16, ?",
        options: ["25", "36", "20", "30"],
        answer: "25",
        explanation: "These are perfect squares: 1², 2², 3², 4², 5²=25",
      },
      {
        question: "Find the next number: 100, 96, 92, 88, ?",
        options: ["82", "80", "84", "86"],
        answer: "84",
        explanation: "Each number decreases by 4",
      },
      {
        question: "Complete the series: 2, 6, 12, 20, ?",
        options: ["28", "30", "32", "36"],
        answer: "30",
        explanation: "Pattern: +4, +6, +8, +10...",
      },
      {
        question: "Find the missing term: 13, 16, 19, 22, ?",
        options: ["24", "25", "26", "28"],
        answer: "25",
        explanation: "Constant addition of 3 each time",
      },
      {
        question: "What comes next: 1, 3, 7, 15, 31, ?",
        options: ["62", "63", "64", "61"],
        answer: "63",
        explanation: "2ⁿ - 1 pattern: 2¹-1=1, 2²-1=3, ..., 2⁶-1=63",
      },
      {
        question: "Find the next in the series: 0, 1, 1, 2, 3, 5, 8, ?",
        options: ["13", "12", "14", "15"],
        answer: "13",
        explanation: "Fibonacci series: next number is sum of previous two",
      },
      {
        question: "What comes next: 7, 14, 28, 56, ?",
        options: ["84", "96", "112", "100"],
        answer: "112",
        explanation: "Each number is multiplied by 2: 7×2=14, 14×2=28..."
      },
      {
        question: "Find the missing number: 121, 144, 169, ?, 225",
        options: ["184", "196", "200", "212"],
        answer: "196",
        explanation: "All are perfect squares: 11², 12², 13², 14², 15²"
      },
      {
        question: "Complete the series: 2, 3, 5, 8, 12, 17, ?",
        options: ["22", "23", "24", "25"],
        answer: "23",
        explanation: "Pattern: +1, +2, +3, +4, +5..."
      },
      {
        question: "What comes next: 90, 80, 70, ?, 50",
        options: ["60", "55", "65", "45"],
        answer: "60",
        explanation: "Decreasing by 10"
      },
      {
        question: "Find the next term: 3, 9, 27, ?, 243",
        options: ["54", "81", "108", "72"],
        answer: "81",
        explanation: "Multiplying by 3 each time"
      },
      {
        question: "What comes next: 1, 4, 10, 20, 35, ?",
        options: ["46", "54", "55", "56"],
        answer: "56",
        explanation: "Pattern: +3, +6, +10, +15, +21 (add triangular numbers)"
      },
      {
        question: "What is the next number: 2, 5, 10, 17, 26, ?",
        options: ["36", "37", "38", "39"],
        answer: "37",
        explanation: "Add odd numbers: +3, +5, +7, +9, +11..."
      },
      {
        question: "Find the missing number: 0, 6, 24, 60, 120, ?",
        options: ["150", "180", "210", "216"],
        answer: "210",
        explanation: "Pattern: n³ - n"
      },
      {
        question: "Next in the series: 6, 11, 21, 36, ?",
        options: ["55", "56", "57", "58"],
        answer: "56",
        explanation: "Add: +5, +10, +15, +20"
      },
      {
        question: "What comes next: 2, 3, 5, 7, 11, 13, ?",
        options: ["15", "16", "17", "18"],
        answer: "17",
        explanation: "Prime numbers"
      },
      {
        question: "Find the next number: 0, 1, 8, 27, 64, ?",
        options: ["100", "125", "121", "90"],
        answer: "125",
        explanation: "Perfect cubes: 0³, 1³, 2³, 3³, 4³, 5³"
      },
      {
        question: "Next in series: 9, 18, 36, 72, ?",
        options: ["124", "132", "144", "128"],
        answer: "144",
        explanation: "Each term ×2"
      },
      {
        question: "Find the missing term: 40, 35, 30, ?, 20",
        options: ["26", "25", "24", "27"],
        answer: "25",
        explanation: "Decreasing by 5 each time"
      },
      {
        question: "Next term in: 1, 2, 6, 24, ?",
        options: ["60", "96", "100", "120"],
        answer: "120",
        explanation: "Factorials: 1!, 2!, 3!, 4!, 5!"
      },
      {
        question: "What comes next: 10, 14, 28, 32, 64, ?",
        options: ["68", "128", "70", "132"],
        answer: "68",
        explanation: "×2 then +4 alternately"
      },
      {
        question: "Complete the series: 1, 2, 4, 7, 11, ?",
        options: ["16", "15", "14", "17"],
        answer: "16",
        explanation: "Pattern: +1, +2, +3, +4, +5"
      },
      {
        question: "Find the missing number: 8, 6, 9, 23, 87, ?",
        options: ["430", "452", "543", "423"],
        answer: "452",
        explanation: "×1+1, ×2+3, ×3+5, ×4+7, ×5+9"
      },
      {
        question: "What comes next: 30, 28, 24, 18, ?",
        options: ["10", "11", "12", "14"],
        answer: "10",
        explanation: "Subtracted by 2, 4, 6, 8..."
      },
      {
        question: "Find the next term: 4, 18, 100, ?",
        options: ["350", "400", "500", "600"],
        answer: "600",
        explanation: "Pattern: ×4+2, ×5+10, ×6+40, ×7+100"
      },
      {
        question: "What comes next: 2, 12, 30, 56, ?",
        options: ["90", "100", "120", "140"],
        answer: "90",
        explanation: "n³ + n: 1³+1=2, 2³+2=10, 3³+3=30, 4³+4=68..."
      },

  ];
  
  export default numberSeriesQuestions;
  