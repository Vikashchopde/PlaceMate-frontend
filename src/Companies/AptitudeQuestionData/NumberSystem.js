// src/data/aptitude/numberSystemQuestions.js
const numberSystemQuestions = [
    {
        question: "Which of the following is a prime number?",
        options: ["517", "533", "559", "571"],
        answer: "571",
        explanation: "571 has only two factors: 1 and 571, so it's prime."
        },
        {
        question: "Which of the following is NOT a twin prime pair?",
        options: ["(3, 5)", "(11, 13)", "(17, 19)", "(13, 17)"],
        answer: "(13, 17)",
        explanation: "Twin primes differ by 2. 13 and 17 differ by 4."
        },
        {
        question: "Find the remainder when 47² is divided by 6.",
        options: ["1", "2", "4", "3"],
        answer: "1",
        explanation: "47² = 2209; 2209 % 6 = 1."
        },
        {
        question: "What is the smallest number that when divided by 5, 6 and 7 leaves remainder 1?",
        options: ["106", "211", "211", "211"],
        answer: "211",
        explanation: "LCM of 5, 6, 7 is 210. Smallest such number is 210 + 1 = 211."
        },
        {
        question: "If a number when divided by 6 gives remainder 4, what will be the remainder when 2 times that number is divided by 6?",
        options: ["2", "4", "0", "1"],
        answer: "2",
        explanation: "Let number = 6k + 4 ⇒ 2 × number = 12k + 8 ⇒ 8 % 6 = 2."
        },
        {
        question: "How many prime numbers are there between 1 and 70?",
        options: ["16", "18", "19", "20"],
        answer: "19",
        explanation: "There are 19 primes between 1 and 70."
        },
        {
        question: "What is the units digit of 7^83?",
        options: ["3", "7", "9", "1"],
        answer: "3",
        explanation: "Units digit of powers of 7: 7, 9, 3, 1 → cycle of 4. 83 % 4 = 3 → 3rd in cycle is 3."
        },
        {
        question: "What is the greatest number that divides 43, 91, and 183 leaving the same remainder?",
        options: ["13", "17", "23", "19"],
        answer: "17",
        explanation: "Take differences: 91–43=48, 183–91=92, 183–43=140 → HCF(48, 92, 140) = 17."
        },
        {
        question: "Is 289 a prime number?",
        options: ["Yes", "No", "Cannot say", "Only if divisible by 17"],
        answer: "No",
        explanation: "289 = 17 × 17, so it’s not prime."
        },
        {
        question: "What is the decimal equivalent of binary number 11011?",
        options: ["27", "29", "31", "35"],
        answer: "27",
        explanation: "11011 = 1×2⁴ + 1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 16+8+0+2+1 = 27."
        },
        {
        question: "Find the smallest 5-digit number divisible by 88.",
        options: ["10010", "10032", "10021", "10044"],
        answer: "10032",
        explanation: "10000 ÷ 88 = 113.63 ⇒ Next multiple = 114 × 88 = 10032."
        },
        {
        question: "What is the remainder when 39² is divided by 5?",
        options: ["1", "2", "4", "3"],
        answer: "1",
        explanation: "39² = 1521; 1521 % 5 = 1."
        },
        {
        question: "What is the LCM of 15, 25, and 30?",
        options: ["150", "300", "450", "600"],
        answer: "150",
        explanation: "LCM = highest power of all primes in each: 2×3×5² = 150."
        },
        {
        question: "Which of the following numbers is a palindrome?",
        options: ["12321", "12331", "12421", "12525"],
        answer: "12321",
        explanation: "It reads same forward and backward."
        },
        {
        question: "What is the sum of the first 10 odd numbers?",
        options: ["100", "81", "121", "49"],
        answer: "100",
        explanation: "Sum = n² = 10² = 100."
        },
        {
        question: "Find the greatest 3-digit number exactly divisible by 7, 9, and 12.",
        options: ["987", "972", "936", "999"],
        answer: "972",
        explanation: "LCM = 252 → 252 × 3 = 756, 252 × 4 = 1008 → closest under 1000 = 252×3 = 756."
        },
        {
            question: "Which number is divisible by 9?",
            options: ["3213", "4213", "1234", "2313"],
            answer: "3213",
            explanation: "Sum of digits of 3213 is 9 (3+2+1+3=9) ⇒ divisible by 9."
          },
          {
            question: "What is the binary equivalent of decimal 25?",
            options: ["11001", "10101", "11101", "10011"],
            answer: "11001",
            explanation: "25 ÷ 2 → binary is 11001."
          },
          {
            question: "Which is not a co-prime pair?",
            options: ["(5, 9)", "(7, 20)", "(12, 16)", "(9, 25)"],
            answer: "(12, 16)",
            explanation: "GCD of 12 and 16 is 4 ≠ 1."
          },
          {
            question: "What is the sum of first 20 natural numbers?",
            options: ["190", "200", "210", "220"],
            answer: "210",
            explanation: "Sum = n(n+1)/2 = 20×21/2 = 210."
          },
          {
            question: "How many 3-digit numbers are divisible by 4?",
            options: ["225", "224", "223", "226"],
            answer: "225",
            explanation: "From 100 to 996 ⇒ (996–100)/4 + 1 = 225."
          },
          {
            question: "What is the highest power of 2 in 100!",
            options: ["97", "94", "96", "98"],
            answer: "97",
            explanation: "Use Legendre's formula: [100/2] + [100/4] + ... = 97."
          },
          {
            question: "If a number leaves remainder 2 when divided by 5, what will be the remainder when its square is divided by 5?",
            options: ["4", "3", "2", "1"],
            answer: "4",
            explanation: "Let number = 5k+2 → square = 25k²+20k+4 ⇒ remainder = 4."
          },
          {
            question: "How many 2-digit numbers are divisible by 7?",
            options: ["12", "13", "14", "15"],
            answer: "13",
            explanation: "From 14 to 98 ⇒ (98–14)/7 + 1 = 13."
          },
          {
            question: "What is the smallest number which when divided by 8, 9 and 12 leaves remainder 1 in each case?",
            options: ["288", "289", "290", "291"],
            answer: "289",
            explanation: "LCM(8,9,12)=72 ⇒ 72×4+1=289."
          },
          {
            question: "Which number is divisible by 11?",
            options: ["484", "495", "121", "143"],
            answer: "121",
            explanation: "11×11 = 121."
          },
          {
            question: "Which of these numbers is NOT a perfect square?",
            options: ["121", "144", "169", "178"],
            answer: "178",
            explanation: "178 is not a perfect square."
          },
          {
            question: "What is the cube root of 512?",
            options: ["7", "8", "9", "10"],
            answer: "8",
            explanation: "8³ = 512."
          },
          {
            question: "Which of the following is a factor of 120 but not a multiple of 6?",
            options: ["10", "12", "30", "60"],
            answer: "10",
            explanation: "10 is a factor of 120 but not a multiple of 6."
          },
          {
            question: "How many even numbers are there between 1 and 100?",
            options: ["49", "50", "51", "52"],
            answer: "50",
            explanation: "From 2 to 100 inclusive ⇒ (100–2)/2 + 1 = 50."
          },
          {
            question: "Which number is a multiple of both 3 and 4?",
            options: ["10", "12", "14", "16"],
            answer: "12",
            explanation: "LCM of 3 and 4 is 12."
          },
          {
            question: "Which of these is a prime number?",
            options: ["87", "91", "97", "99"],
            answer: "97",
            explanation: "97 has no factors other than 1 and 97."
          },
          {
            question: "What is the number of zeroes at the end of 1000!",
            options: ["248", "249", "250", "251"],
            answer: "249",
            explanation: "Number of 5s in factorization = 1000/5 + 1000/25 + ... = 249."
          },
          {
            question: "How many digits are there in 2^10?",
            options: ["3", "4", "5", "6"],
            answer: "4",
            explanation: "2^10 = 1024 ⇒ 4 digits."
          },
          {
            question: "Which number is divisible by both 2 and 3 but not by 4?",
            options: ["12", "18", "24", "30"],
            answer: "18",
            explanation: "18 ÷ 2 = 9, 18 ÷ 3 = 6, 18 ÷ 4 = 4.5 → not divisible."
          },
          {
            question: "If N is divisible by 9 and 6, which of the following must divide N?",
            options: ["3", "18", "12", "36"],
            answer: "18",
            explanation: "LCM of 6 and 9 is 18."
          },
          {
            question: "Find the last digit of 9^99.",
            options: ["1", "9", "7", "3"],
            answer: "9",
            explanation: "Units digit of powers of 9 cycles as 9, 1 → 99 is odd ⇒ last digit = 9."
          },
          {
            question: "Which of the following is not a factor of 144?",
            options: ["8", "12", "24", "20"],
            answer: "20",
            explanation: "144 ÷ 20 = 7.2 → not a factor."
          },
          {
            question: "Find the remainder when 5^100 is divided by 6.",
            options: ["1", "5", "3", "4"],
            answer: "1",
            explanation: "5² = 25, 25 % 6 = 1; ⇒ 5^100 = (25)^50 ⇒ remainder is 1."
          },
          {
            question: "If a number is divisible by both 2 and 5, which number must also divide it?",
            options: ["10", "15", "20", "25"],
            answer: "10",
            explanation: "LCM of 2 and 5 is 10."
          },
          {
            question: "What is the total number of 2-digit numbers divisible by 3?",
            options: ["30", "31", "29", "32"],
            answer: "30",
            explanation: "From 12 to 99 ⇒ (99–12)/3 + 1 = 30."
          },
          {
            question: "What is the product of the first 4 prime numbers?",
            options: ["210", "30", "77", "231"],
            answer: "210",
            explanation: "First 4 primes: 2, 3, 5, 7 ⇒ Product = 2×3×5×7 = 210."
          },
          {
            question: "If 2x + 3 is divisible by 5, which of the following is true for x = 1?",
            options: ["Divisible", "Not divisible", "Remainder is 1", "Remainder is 3"],
            answer: "Remainder is 0",
            explanation: "2×1 + 3 = 5 ⇒ divisible by 5."
          },
          {
            question: "How many three-digit numbers are divisible by 11?",
            options: ["81", "82", "80", "79"],
            answer: "81",
            explanation: "From 110 to 990 ⇒ (990 - 110)/11 + 1 = 81."
          },
          {
            question: "If a number is divisible by 4 and 6, what is the smallest such number?",
            options: ["12", "18", "24", "36"],
            answer: "12",
            explanation: "LCM of 4 and 6 is 12."
          },
          {
            question: "What is the sum of digits of the number 2^5?",
            options: ["5", "7", "10", "8"],
            answer: "8",
            explanation: "2^5 = 32 ⇒ 3 + 2 = 5."
          }
            
    // Add 40+ more similar questions here
    ];
    
    export default numberSystemQuestions;
    