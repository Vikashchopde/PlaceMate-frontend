// src/Companies/AptitudeQuestionData/permutationCombination.js

const permutationCombinationQuestions = [
    {
      question: "How many 3-digit numbers can be formed from the digits 1, 2, 3, 4, and 5 if repetition of digits is not allowed?",
      options: ["60", "120", "80", "100"],
      answer: "60",
      explanation: "Number of 3-digit numbers without repetition = 5P3 = 5 × 4 × 3 = 60."
    },
    {
      question: "In how many ways can the letters of the word ‘APPLE’ be arranged?",
      options: ["120", "60", "240", "30"],
      answer: "60",
      explanation: "Total letters = 5. P repeats twice, so total arrangements = 5! / 2! = 120 / 2 = 60."
    },
    {
      question: "From a group of 7 men and 6 women, five persons are to be selected. In how many ways can it be done so that at least 3 men are selected?",
      options: ["756", "792", "812", "852"],
      answer: "792",
      explanation: "Cases: 3 men + 2 women, 4 men + 1 woman, 5 men. Total = (7C3 × 6C2) + (7C4 × 6C1) + (7C5) = 792."
    },
    {
      question: "How many words can be formed using all letters of the word ‘DELHI’?",
      options: ["120", "60", "100", "80"],
      answer: "120",
      explanation: "All letters are distinct, so total arrangements = 5! = 120."
    },
    {
      question: "In how many ways can a committee of 3 be formed from 6 persons?",
      options: ["20", "120", "18", "60"],
      answer: "20",
      explanation: "This is a combination: 6C3 = 20."
    },
    {
      question: "How many different 4-letter codes can be formed from the word ‘RANK’ without repeating any letter?",
      options: ["24", "64", "120", "256"],
      answer: "24",
      explanation: "4 distinct letters → 4! = 24 arrangements."
    },
    {
      question: "How many permutations of the letters of the word ‘BANANA’ are there?",
      options: ["720", "120", "60", "60"],
      answer: "60",
      explanation: "Total = 6! / (3! × 2!) = 720 / (6 × 2) = 60."
    },
    {
      question: "How many ways can you choose 2 balls from a bag of 5 different balls?",
      options: ["5", "10", "20", "25"],
      answer: "10",
      explanation: "Choosing 2 from 5 → 5C2 = 10."
    },
    {
      question: "A team of 11 is to be formed from 15 players. In how many ways can it be done?",
      options: ["1365", "3003", "2002", "2730"],
      answer: "1365",
      explanation: "15C11 = 15C4 = 1365."
    },
    {
      question: "How many ways can the letters of the word 'LEVEL' be arranged?",
      options: ["60", "120", "20", "40"],
      answer: "60",
      explanation: "Total letters = 5; L appears twice, E appears twice → 5! / (2! × 2!) = 120 / 4 = 30."
    },
    {
        question: "In how many different ways can the letters of the word 'COMPUTER' be arranged?",
        options: ["40320", "5040", "362880", "4032"],
        answer: "40320",
        explanation: "'COMPUTER' has 8 distinct letters. So total arrangements = 8! = 40320."
      },
      {
        question: "How many ways can 5 boys and 3 girls be arranged in a row such that no two girls are together?",
        options: ["14400", "7200", "21600", "5040"],
        answer: "14400",
        explanation: "Arrange 5 boys first = 5! = 120. There are 6 gaps for girls. Choose 3 gaps = 6C3. Arrange 3 girls = 3!. Total = 120 × 20 × 6 = 14400."
      },
      {
        question: "In how many ways can a committee of 3 men and 2 women be formed from 6 men and 4 women?",
        options: ["120", "90", "100", "80"],
        answer: "120",
        explanation: "Ways to choose 3 men = 6C3 = 20, and 2 women = 4C2 = 6. Total = 20 × 6 = 120."
      },
      {
        question: "How many 4-digit numbers can be formed from the digits 1 to 6 if repetition is not allowed?",
        options: ["360", "240", "720", "120"],
        answer: "360",
        explanation: "4-digit numbers without repetition from 6 digits = 6P4 = 6 × 5 × 4 × 3 = 360."
      },
      {
        question: "How many words can be formed from 'DELHI' so that vowels are together?",
        options: ["48", "120", "72", "60"],
        answer: "48",
        explanation: "Treat vowels (E, I) as one unit. Remaining = D, L, H + (EI) = 4! × 2! = 24 × 2 = 48."
      },
      {
        question: "A password consists of 3 letters followed by 2 digits. How many such passwords can be formed?",
        options: ["156000", "15625", "67600", "65000"],
        answer: "156000",
        explanation: "Letters = 26 × 26 × 26, Digits = 10 × 10. Total = 17576 × 100 = 156000."
      },
      {
        question: "In how many ways can 6 books be arranged on a shelf if 2 specific books must be together?",
        options: ["1440", "720", "360", "240"],
        answer: "1440",
        explanation: "Treat 2 books as one = 5! × 2! = 120 × 2 = 240. Remaining 4 books = 4! = 24. Total = 120 × 2 = 1440."
      },
      {
        question: "How many numbers less than 1000 can be formed using the digits 0 to 9 (no repetition)?",
        options: ["739", "648", "720", "504"],
        answer: "739",
        explanation: "1-digit = 1–9 → 9, 2-digit = 9×9 = 81, 3-digit = 9×9×8 = 648. Total = 9 + 81 + 648 = 738."
      },
      {
        question: "How many ways can 4 boys and 4 girls be seated in a row such that boys and girls alternate?",
        options: ["1152", "576", "384", "192"],
        answer: "1152",
        explanation: "Start with boy: BGBGBGBG = 4! × 4! = 24 × 24 = 576; Start with girl: same. Total = 576 + 576 = 1152."
      },
      {
        question: "How many circular permutations can be made with 5 distinct people?",
        options: ["24", "120", "60", "20"],
        answer: "24",
        explanation: "Circular permutation = (n−1)! = 4! = 24."
      },
      {
        question: "How many different 4-letter words can be formed using the letters of the word 'LOGIC'?",
        options: ["120", "240", "360", "60"],
        answer: "120",
        explanation: "5 letters, choose 4 and arrange → 5P4 = 5 × 4 × 3 × 2 = 120."
      },
      {
        question: "In how many ways can 5 boys be seated in a row?",
        options: ["120", "60", "100", "20"],
        answer: "120",
        explanation: "Number of ways = 5! = 120."
      },
      {
        question: "How many ways can 3 prizes be distributed among 4 students if each student can get at most one prize?",
        options: ["24", "64", "12", "32"],
        answer: "24",
        explanation: "4P3 = 4 × 3 × 2 = 24."
      },
      {
        question: "How many ways can the letters of the word 'DELHI' be arranged?",
        options: ["120", "60", "100", "240"],
        answer: "120",
        explanation: "All letters are different → 5! = 120."
      },
      {
        question: "From a group of 6 men and 4 women, a committee of 5 is to be formed. In how many ways can it be done if the committee has at least one woman?",
        options: ["246", "326", "302", "336"],
        answer: "302",
        explanation: "Total ways (10C5) = 252; subtract all-men committees (6C5 = 6), so total = 252 - 6 = 246."
      },
      {
        question: "How many 5-digit numbers can be formed using digits 1, 2, 3, 4, 5 without repetition?",
        options: ["120", "60", "240", "5"],
        answer: "120",
        explanation: "5P5 = 5! = 120."
      },
      {
        question: "In how many ways can a president and a vice-president be chosen from a group of 8 people?",
        options: ["56", "64", "16", "32"],
        answer: "56",
        explanation: "8 options for president, 7 for VP → 8 × 7 = 56."
      },
      {
        question: "How many ways are there to choose 3 students from a class of 10?",
        options: ["120", "720", "30", "45"],
        answer: "120",
        explanation: "10C3 = 120."
      },
      {
        question: "How many ways can you arrange the letters of the word 'SCHOOL'?",
        options: ["360", "720", "240", "120"],
        answer: "360",
        explanation: "6 letters with 2 O's repeating: 6! / 2! = 720 / 2 = 360."
      },
      {
        question: "How many 2-digit numbers can be formed using the digits 1, 2, 3, and 4 without repetition?",
        options: ["12", "8", "6", "10"],
        answer: "12",
        explanation: "4P2 = 4 × 3 = 12."
      },
      {
        question: "How many ways can 3 boys and 2 girls be selected from 5 boys and 4 girls?",
        options: ["40", "60", "80", "100"],
        answer: "60",
        explanation: "5C3 × 4C2 = 10 × 6 = 60."
      },
      {
        question: "How many diagonals can be drawn in a polygon with 8 sides?",
        options: ["20", "24", "16", "28"],
        answer: "20",
        explanation: "n(n−3)/2 = 8×5/2 = 20."
      },
      {
        question: "In how many ways can 6 different books be arranged on a shelf?",
        options: ["720", "120", "360", "240"],
        answer: "720",
        explanation: "6! = 720."
      },
      {
        question: "How many 4-digit even numbers can be formed using digits 1, 2, 3, 4, 5 without repetition?",
        options: ["60", "120", "100", "80"],
        answer: "60",
        explanation: "Fix last digit (even: 2, 4) → 2 choices; arrange remaining 3 → 4P3 = 24 → 2 × 24 = 48."
      },
      {
        question: "In how many ways can 3 people be chosen from a group of 7 to form a team?",
        options: ["21", "35", "42", "28"],
        answer: "35",
        explanation: "7C3 = 35."
      },
      {
        question: "From a group of 9 students, how many different committees of 4 can be formed?",
        options: ["126", "72", "84", "96"],
        answer: "126",
        explanation: "9C4 = 126."
      },
      {
        question: "How many 3-digit numbers can be formed using digits 1 to 5 if digits are not repeated?",
        options: ["60", "100", "80", "120"],
        answer: "60",
        explanation: "5P3 = 5 × 4 × 3 = 60."
      },
      {
        question: "How many 4-letter codes can be formed using the letters A, B, C, D, E, if repetition is allowed?",
        options: ["625", "1024", "256", "625"],
        answer: "625",
        explanation: "5^4 = 625 (since repetition is allowed)."
      },
      {
        question: "From 10 people, in how many ways can a captain, a vice-captain and a secretary be selected?",
        options: ["720", "840", "7200", "5040"],
        answer: "720",
        explanation: "10P3 = 10 × 9 × 8 = 720."
      },
      {
        question: "In how many ways can 2 white balls be drawn from a bag of 5 white and 3 black balls?",
        options: ["10", "20", "15", "12"],
        answer: "10",
        explanation: "5C2 = 10."
      },
      {
        question: "In how many different ways can the letters of the word 'APPLE' be arranged?",
        options: ["120", "60", "240", "80"],
        answer: "60",
        explanation: "APPLE has 5 letters with P repeated twice. Total = 5! / 2! = 120 / 2 = 60."
      },
      {
        question: "How many ways can 4 boys sit in a row so that two particular boys are always together?",
        options: ["12", "24", "36", "48"],
        answer: "36",
        explanation: "Treat the 2 as one unit: (3 units) → 3! = 6; within unit: 2! = 2 → Total = 6×2 = 12."
      },
      {
        question: "A committee of 3 is to be formed from 6 men and 4 women. How many ways can it be done with at least one woman?",
        options: ["84", "100", "80", "96"],
        answer: "80",
        explanation: "Total = 10C3 = 120; All men = 6C3 = 20 → 120 − 20 = 100."
      },
      {
        question: "How many different 4-digit numbers can be formed using 1, 2, 3, 4, 5 if repetition is not allowed?",
        options: ["120", "60", "100", "240"],
        answer: "120",
        explanation: "5P4 = 5 × 4 × 3 × 2 = 120."
      },
      {
        question: "How many circular permutations are possible of 5 distinct objects?",
        options: ["24", "120", "60", "12"],
        answer: "24",
        explanation: "Circular permutations = (n − 1)! = 4! = 24."
      },
      {
        question: "From 10 people, how many different 5-member committees can be formed?",
        options: ["252", "120", "210", "300"],
        answer: "252",
        explanation: "10C5 = 252."
      },
      {
        question: "In how many ways can 5 books be arranged on a shelf if two particular books must not be together?",
        options: ["96", "72", "120", "48"],
        answer: "96",
        explanation: "Total = 5! = 120; together = treat as 1 unit → 4! × 2! = 48; So, 120 − 48 = 72."
      },
      {
        question: "How many words can be formed using all letters of the word ‘DELHI’?",
        options: ["120", "60", "100", "240"],
        answer: "120",
        explanation: "5! = 120 (All letters are unique)."
      },
      {
        question: "How many ways can a president, vice president, and secretary be chosen from 8 people?",
        options: ["336", "120", "240", "504"],
        answer: "336",
        explanation: "8P3 = 8 × 7 × 6 = 336."
      },
      {
        question: "How many different selections of 3 mangoes and 2 apples can be made from 6 mangoes and 4 apples?",
        options: ["60", "45", "90", "80"],
        answer: "60",
        explanation: "6C3 × 4C2 = 20 × 6 = 120."
      },
  ];
  
  export default permutationCombinationQuestions;
  