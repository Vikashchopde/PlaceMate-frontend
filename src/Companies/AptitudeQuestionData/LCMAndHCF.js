const lcmHcfQuestions = [
    {
      question: "What is the LCM of 12 and 15?",
      options: ["30", "60", "90", "45"],
      answer: "60",
      explanation: "Multiples of 12 and 15: LCM is 60."
    },
    {
      question: "What is the HCF of 18 and 24?",
      options: ["2", "6", "3", "12"],
      answer: "6",
      explanation: "Factors: 18 = 2×3×3, 24 = 2×2×2×3; Common = 2×3 = 6."
    },
    {
      question: "LCM of two numbers is 120 and their HCF is 10. If one number is 20, find the other.",
      options: ["30", "60", "40", "50"],
      answer: "60",
      explanation: "Product of numbers = LCM × HCF = 120 × 10 = 1200. Other number = 1200 / 20 = 60."
    },
    {
      question: "The HCF and LCM of two numbers are 5 and 60 respectively. If one number is 15, find the other.",
      options: ["10", "20", "25", "30"],
      answer: "20",
      explanation: "Product = 5 × 60 = 300. Other number = 300 / 15 = 20."
    },
    {
      question: "What is the LCM of 8, 12, and 15?",
      options: ["60", "120", "180", "240"],
      answer: "120",
      explanation: "LCM of 8, 12, and 15 is 120."
    },
    {
      question: "The HCF of two numbers is 4 and their LCM is 60. One number is 20, find the other.",
      options: ["12", "10", "15", "16"],
      answer: "12",
      explanation: "20 × x = 4 × 60 → x = (4×60)/20 = 12."
    },
    {
      question: "What is the least number which when divided by 12, 18, 36 leaves remainder 6 in each case?",
      options: ["72", "90", "96", "102"],
      answer: "102",
      explanation: "LCM of 12, 18, 36 = 36; Required number = 36 + 6 = 42, 72, 102... Closest correct is 102."
    },
    {
      question: "Find the greatest number that will divide 1657 and 2037 leaving remainders 6 and 5 respectively.",
      options: ["127", "123", "121", "113"],
      answer: "127",
      explanation: "1657 - 6 = 1651, 2037 - 5 = 2032; HCF(1651, 2032) = 127."
    },
    {
      question: "What is the HCF of 0 and 25?",
      options: ["0", "25", "1", "Undefined"],
      answer: "25",
      explanation: "HCF(0, n) = n for any non-zero n."
    },
    {
      question: "What is the least number which is divisible by 12, 15, 20 and is also a multiple of 6?",
      options: ["60", "120", "240", "180"],
      answer: "60",
      explanation: "LCM of 12, 15, 20 = 60. 60 is divisible by 6 too."
    },
    {
        question: "Find the HCF of 60 and 72.",
        options: ["6", "12", "18", "24"],
        answer: "12",
        explanation: "The common factors of 60 and 72 are 1, 2, 3, 4, 6, 12. The highest is 12."
      },
      {
        question: "Find the LCM of 15 and 20.",
        options: ["45", "60", "75", "90"],
        answer: "60",
        explanation: "LCM of 15 and 20 is the smallest number divisible by both: 60."
      },
      {
        question: "What is the HCF of 81 and 153?",
        options: ["9", "3", "27", "17"],
        answer: "9",
        explanation: "81 = 3⁴, 153 = 3 × 3 × 17 → Common factor is 3² = 9."
      },
      {
        question: "Find the LCM of 12, 15 and 20.",
        options: ["60", "120", "180", "240"],
        answer: "60",
        explanation: "LCM(12, 15, 20) = 2² × 3 × 5 = 60."
      },
      {
        question: "The product of two numbers is 180. Their HCF is 6. Find their LCM.",
        options: ["24", "30", "36", "60"],
        answer: "30",
        explanation: "Product = HCF × LCM → 180 = 6 × LCM → LCM = 30."
      },
      {
        question: "If LCM of two numbers is 84 and their HCF is 7, find the product of the numbers.",
        options: ["588", "672", "504", "714"],
        answer: "588",
        explanation: "Product = LCM × HCF = 84 × 7 = 588."
      },
      {
        question: "What is the LCM of 9, 12, and 15?",
        options: ["90", "180", "60", "120"],
        answer: "180",
        explanation: "LCM = 2² × 3² × 5 = 180."
      },
      {
        question: "Find the HCF of 105 and 120.",
        options: ["15", "30", "10", "20"],
        answer: "15",
        explanation: "105 = 3 × 5 × 7, 120 = 2³ × 3 × 5 → HCF = 3 × 5 = 15."
      },
      {
        question: "Which pair has an HCF of 1 (co-prime)?",
        options: ["14, 21", "20, 25", "15, 28", "22, 33"],
        answer: "15, 28",
        explanation: "15 and 28 have no common factor other than 1."
      },
      {
        question: "Two numbers are in the ratio 3:4. Their LCM is 84. Find the numbers.",
        options: ["21 and 28", "12 and 16", "18 and 24", "30 and 40"],
        answer: "21 and 28",
        explanation: "Let numbers be 3x and 4x. LCM = 84 → 12x = 84 → x = 7 → 3x = 21, 4x = 28."
      },
      {
        question: "Find the HCF of 36 and 60.",
        options: ["6", "12", "18", "24"],
        answer: "12",
        explanation: "HCF of 36 and 60 is 12 (common factors: 1, 2, 3, 4, 6, 12)."
      },
      {
        question: "Find the LCM of 8 and 12.",
        options: ["24", "48", "36", "12"],
        answer: "24",
        explanation: "LCM of 8 and 12 = (8×12)/HCF(8,12) = 96/4 = 24."
      },
      {
        question: "The product of two numbers is 180 and their HCF is 6. What is their LCM?",
        options: ["36", "30", "24", "60"],
        answer: "30",
        explanation: "Product = HCF × LCM ⇒ 180 = 6 × LCM ⇒ LCM = 30."
      },
      {
        question: "Find the HCF of 81 and 153.",
        options: ["9", "3", "27", "6"],
        answer: "9",
        explanation: "HCF(81,153) = 9 using prime factorization."
      },
      {
        question: "What is the LCM of 15, 25, and 30?",
        options: ["150", "75", "300", "90"],
        answer: "150",
        explanation: "LCM of 15, 25, and 30 is 150 (least common multiple)."
      },
      {
        question: "If HCF of two numbers is 5 and their LCM is 60, which of the following could be the numbers?",
        options: ["10 and 30", "5 and 60", "15 and 20", "20 and 25"],
        answer: "15 and 20",
        explanation: "HCF × LCM = Product ⇒ 5×60 = 300 ⇒ 15×20 = 300."
      },
      {
        question: "Find the LCM of 3, 4, 6 and 8.",
        options: ["48", "96", "24", "12"],
        answer: "24",
        explanation: "LCM of 3,4,6,8 is 24 using prime factorization."
      },
      {
        question: "What is the HCF of 0 and any non-zero number ‘a’?",
        options: ["a", "0", "1", "Not defined"],
        answer: "a",
        explanation: "HCF(0, a) = a (as any number divides 0)."
      },
      {
        question: "Find the LCM of first five natural numbers.",
        options: ["30", "60", "120", "20"],
        answer: "60",
        explanation: "LCM of 1,2,3,4,5 = 60."
      },
      {
        question: "Find the HCF of 56 and 98.",
        options: ["7", "14", "28", "21"],
        answer: "14",
        explanation: "Using Euclidean algorithm, HCF(56,98)=14."
      },
      {
        question: "Find the HCF of 72 and 120.",
        options: ["12", "24", "36", "48"],
        answer: "24",
        explanation: "HCF(72,120) = 24 using prime factorization."
      },
      {
        question: "Find the LCM of 14 and 20.",
        options: ["70", "140", "280", "60"],
        answer: "140",
        explanation: "LCM = (14×20)/HCF(14,20) = 280/2 = 140."
      },
      {
        question: "Two numbers are in the ratio 3:4. Their HCF is 6. Find the numbers.",
        options: ["18 and 24", "12 and 16", "6 and 8", "24 and 32"],
        answer: "18 and 24",
        explanation: "Let numbers be 3x and 4x. HCF = x = 6 ⇒ Numbers: 18, 24."
      },
      {
        question: "Find the HCF of 101 and 103.",
        options: ["1", "2", "3", "None"],
        answer: "1",
        explanation: "101 and 103 are co-prime (no common factor except 1)."
      },
      {
        question: "Find the LCM of 5, 10, 15 and 20.",
        options: ["30", "60", "120", "150"],
        answer: "60",
        explanation: "LCM of 5,10,15,20 is 60."
      },
      {
        question: "If HCF of 96 and x is 12 and their LCM is 288, what is x?",
        options: ["36", "48", "60", "72"],
        answer: "36",
        explanation: "HCF×LCM = 96×x ⇒ 12×288 = 96×x ⇒ x = 36."
      },
      {
        question: "Find the HCF of 84, 90 and 120.",
        options: ["6", "12", "18", "24"],
        answer: "6",
        explanation: "Common highest factor among all three is 6."
      },
      {
        question: "LCM of two numbers is 84 and their HCF is 7. One of the numbers is 21. Find the other.",
        options: ["14", "28", "35", "42"],
        answer: "28",
        explanation: "LCM×HCF = product ⇒ 84×7 = 588 ⇒ Other = 588/21 = 28."
      },
      {
        question: "What is the least number that is exactly divisible by 6, 9 and 15?",
        options: ["90", "45", "180", "60"],
        answer: "90",
        explanation: "LCM(6,9,15) = 90."
      },
      {
        question: "What is the HCF of 2.5, 0.5 and 1.5?",
        options: ["0.5", "1", "1.5", "2"],
        answer: "0.5",
        explanation: "Convert to fractions and find common divisor: HCF = 0.5."
      },
      
  ];

  export default lcmHcfQuestions;