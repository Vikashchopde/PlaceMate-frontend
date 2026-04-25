const ratioProportionQuestions = [
    {
      question: "Divide ₹1800 between A and B in the ratio 3:2.",
      options: ["₹1080 and ₹720", "₹1200 and ₹600", "₹1000 and ₹800", "₹1100 and ₹700"],
      answer: "₹1080 and ₹720",
      explanation: "3 + 2 = 5 parts. A gets (3/5)*1800 = ₹1080, B gets ₹720."
    },
    {
      question: "The ratio of two numbers is 4:5. If their sum is 180, find the numbers.",
      options: ["80 and 100", "72 and 108", "60 and 75", "40 and 50"],
      answer: "80 and 100",
      explanation: "4x + 5x = 180 ⇒ x = 20. Numbers = 4x, 5x = 80, 100."
    },
    {
      question: "If A:B = 2:3 and B:C = 4:5, then A:C = ?",
      options: ["8:15", "2:5", "3:5", "4:5"],
      answer: "8:15",
      explanation: "A:B = 2:3, B:C = 4:5 → Make B same ⇒ A:B = 8:12, B:C = 12:15 → A:C = 8:15"
    },
    {
      question: "What number must be added to both terms of the ratio 3:4 to make it equal to 4:5?",
      options: ["1", "2", "3", "5"],
      answer: "2",
      explanation: "(3 + x)/(4 + x) = 4/5 → Cross-multiply → 5(3+x) = 4(4+x) → x = 2"
    },
    {
      question: "The incomes of A and B are in the ratio 5:3 and their expenses in the ratio 9:5. If each saves ₹400, then A’s income is:",
      options: ["₹2000", "₹3000", "₹2500", "₹4000"],
      answer: "₹3000",
      explanation: "Let incomes = 5x, 3x; expenses = 9y, 5y → 5x - 9y = 400 and 3x - 5y = 400 → Solve to get x = 600 → A’s income = 5x = ₹3000"
    },
    {
      question: "A and B are in the ratio 7:9. If each is increased by 6, the ratio becomes 8:10. Find the original values.",
      options: ["21 and 27", "28 and 36", "14 and 18", "35 and 45"],
      answer: "28 and 36",
      explanation: "(7x + 6)/(9x + 6) = 8/10 → Solve → x = 4 → A = 28, B = 36"
    },
    {
      question: "If 3A = 2B = 4C, then what is the ratio A:B:C?",
      options: ["4:6:3", "2:3:1.5", "4:3:6", "1/2:1/3:1/4"],
      answer: "4:6:3",
      explanation: "Take LCM: 3A = 2B = 4C = K ⇒ A = K/3, B = K/2, C = K/4 ⇒ Multiply all by 12 ⇒ A:B:C = 4:6:3"
    },
    {
      question: "Two numbers are in the ratio 5:7. If their difference is 24, what are the numbers?",
      options: ["60 and 84", "50 and 74", "40 and 64", "30 and 54"],
      answer: "60 and 84",
      explanation: "7x - 5x = 24 ⇒ x = 12 ⇒ Numbers = 5x, 7x = 60, 84"
    },
    {
      question: "The ratio of ages of A and B is 4:5. After 8 years, it becomes 5:6. Find their present ages.",
      options: ["32 and 40", "24 and 30", "40 and 50", "36 and 45"],
      answer: "32 and 40",
      explanation: "(4x + 8)/(5x + 8) = 5/6 → Solve → x = 8 ⇒ Ages = 32 and 40"
    },
    {
      question: "In a college, the ratio of boys to girls is 3:2. If there are 120 more boys than girls, how many students are there in total?",
      options: ["600", "720", "540", "480"],
      answer: "600",
      explanation: "Let boys = 3x, girls = 2x ⇒ 3x - 2x = 120 ⇒ x = 120 ⇒ Total = 5x = 600"
    },
    {
        question: "What is the simplest form of the ratio 72:108?",
        options: ["3:4", "2:3", "4:3", "6:9"],
        answer: "2:3",
        explanation: "GCD of 72 and 108 is 36, so 72 ÷ 36 : 108 ÷ 36 = 2:3."
      },
      {
        question: "If a:b = 2:3 and b:c = 4:5, then what is a:c?",
        options: ["8:15", "2:5", "3:5", "4:7"],
        answer: "8:15",
        explanation: "a:b = 2:3, b:c = 4:5 → Multiply: (2×4):(3×5) = 8:15."
      },
      {
        question: "Divide ₹400 between A and B in the ratio 3:5.",
        options: ["₹150 and ₹250", "₹120 and ₹280", "₹200 and ₹200", "₹300 and ₹100"],
        answer: "₹150 and ₹250",
        explanation: "Total parts = 3 + 5 = 8; A = (3/8)×400 = ₹150, B = ₹250."
      },
      {
        question: "If 5:9 = x:27, then find x.",
        options: ["10", "15", "12", "18"],
        answer: "15",
        explanation: "5/9 = x/27 → x = (5×27)/9 = 15."
      },
      {
        question: "Two numbers are in the ratio 7:9. If their sum is 64, find the numbers.",
        options: ["28 and 36", "32 and 32", "24 and 40", "30 and 34"],
        answer: "28 and 36",
        explanation: "7x + 9x = 64 → x = 4 → 7x=28, 9x=36."
      },
      {
        question: "If a:b = 3:4 and b:c = 5:6, then a:b:c is?",
        options: ["15:20:24", "6:8:10", "3:4:6", "9:12:16"],
        answer: "15:20:24",
        explanation: "a:b = 3:4, b:c = 5:6 → LCM of b = 20 → a=15, b=20, c=24."
      },
      {
        question: "The ratio of ages of A and B is 4:5. After 6 years, the ratio becomes 5:6. Find A’s present age.",
        options: ["20", "24", "30", "36"],
        answer: "24",
        explanation: "Let A=4x, B=5x → (4x+6)/(5x+6) = 5/6 → x=6 → A=24."
      },
      {
        question: "If x:y = 2:3, then (2x + 3y):(3x + 2y) is?",
        options: ["13:12", "12:13", "11:13", "10:11"],
        answer: "13:12",
        explanation: "Let x=2k, y=3k → (4k + 9k):(6k + 6k) = 13k:12k = 13:12."
      },
      {
        question: "In a school, the ratio of boys to girls is 5:3. If there are 200 students, how many are girls?",
        options: ["75", "80", "120", "100"],
        answer: "75",
        explanation: "Total parts = 5+3 = 8; Girls = (3/8)×200 = 75."
      },
      {
        question: "A and B earn in the ratio 3:4. If A’s income is increased by 25% and B’s income is increased by 20%, what is the new ratio?",
        options: ["15:19", "15:20", "12:16", "4:5"],
        answer: "15:20",
        explanation: "Let A=3x, B=4x → A’s new = 3x×1.25 = 3.75x, B’s new = 4.8x → 15:20."
      },
      {
        question: "Divide ₹360 in the ratio 3:4.",
        options: ["₹120, ₹240", "₹150, ₹210", "₹135, ₹225", "₹160, ₹200"],
        answer: "₹135, ₹225",
        explanation: "Total parts = 3+4 = 7; ₹360 × (3/7) = ₹135 and ₹360 × (4/7) = ₹225"
      },
      {
        question: "If a:b = 2:3 and b:c = 4:5, find a:c.",
        options: ["8:15", "2:5", "3:5", "4:9"],
        answer: "8:15",
        explanation: "a:b = 2:3, b:c = 4:5; LCM of b = 12 → a:b = 8:12, b:c = 12:15 → a:c = 8:15"
      },
      {
        question: "A sum of money is divided among A, B, and C in the ratio 5:6:7. If the total amount is ₹3600, find B’s share.",
        options: ["₹800", "₹900", "₹1000", "₹1200"],
        answer: "₹900",
        explanation: "Total parts = 18; B’s share = ₹3600 × (6/18) = ₹1200"
      },
      {
        question: "If the ratio of boys to girls in a class is 3:2 and there are 30 boys, how many girls are there?",
        options: ["10", "15", "20", "25"],
        answer: "20",
        explanation: "3 parts = 30 boys → 1 part = 10 → 2 parts = 20 girls"
      },
      {
        question: "If x:y = 5:2, then (3x + 2y):(2x + 3y) is:",
        options: ["19:16", "21:14", "16:19", "14:21"],
        answer: "19:16",
        explanation: "Put x = 5, y = 2 → (3x+2y):(2x+3y) = (15+4):(10+6) = 19:16"
      },
      {
        question: "The ratio of two numbers is 7:5 and their difference is 24. What is the smaller number?",
        options: ["60", "84", "48", "120"],
        answer: "60",
        explanation: "Let the numbers be 7x and 5x → 7x - 5x = 2x = 24 → x = 12 → smaller = 5x = 60"
      },
      {
        question: "If a:b = 3:4, b:c = 2:5, then a:b:c is:",
        options: ["3:4:10", "6:8:20", "3:2:5", "2:3:5"],
        answer: "6:8:20",
        explanation: "a:b = 3:4, b:c = 2:5 → make b same → LCM(4,2)=4 → a:b = 6:8, b:c = 8:20 → a:b:c = 6:8:20"
      },
      {
        question: "Two numbers are in the ratio 9:5. If their LCM is 405, find the numbers.",
        options: ["45, 25", "81, 45", "36, 20", "72, 40"],
        answer: "81, 45",
        explanation: "Let numbers be 9x and 5x → LCM = (9x×5x)/HCF → Try x=9: 81 and 45 → LCM(81,45) = 405"
      },
      {
        question: "If a:b = 7:9, then (2a - b):(2b - a) = ?",
        options: ["5:11", "11:5", "7:9", "1:1"],
        answer: "5:11",
        explanation: "a = 7, b = 9 → (2a - b):(2b - a) = (14 - 9):(18 - 7) = 5:11"
      },
      {
        question: "A mixture contains milk and water in the ratio 5:1. How much water should be added to 30 liters of this mixture to make the ratio 5:2?",
        options: ["3 liters", "4 liters", "5 liters", "6 liters"],
        answer: "6 liters",
        explanation: "Milk = 25, Water = 5 → Let x be added: (25)/(5+x) = 5/2 → x = 6"
      },
      {
        question: "If 3x = 4y, then what is the ratio of x : y?",
        options: ["4:3", "3:4", "1:2", "2:1"],
        answer: "4:3",
        explanation: "3x = 4y ⇒ x/y = 4/3 ⇒ x:y = 4:3"
      },
      {
        question: "A sum of money is divided among A, B, and C in the ratio 2:3:5. If C gets ₹500, how much did A get?",
        options: ["₹100", "₹200", "₹250", "₹400"],
        answer: "₹200",
        explanation: "Total parts = 2+3+5 = 10, C gets 5 parts ⇒ 1 part = ₹100 ⇒ A gets 2×₹100 = ₹200"
      },
      {
        question: "The ratio of boys to girls in a class is 5:3. If there are 40 students in total, how many are girls?",
        options: ["15", "20", "25", "30"],
        answer: "15",
        explanation: "Total ratio = 5+3 = 8, Girls = (3/8)×40 = 15"
      },
      {
        question: "If a:b = 2:3 and b:c = 4:5, what is a:c?",
        options: ["8:15", "2:5", "3:5", "4:6"],
        answer: "8:15",
        explanation: "a:b = 2:3, b:c = 4:5; Make b common by LCM ⇒ a:b = 8:12, b:c = 12:15 ⇒ a:c = 8:15"
      },
      {
        question: "Two numbers are in the ratio 3:4. If their sum is 112, what are the numbers?",
        options: ["48 and 64", "42 and 70", "50 and 62", "46 and 66"],
        answer: "48 and 64",
        explanation: "Sum of ratio = 3+4=7, each part = 112/7 = 16 ⇒ 3×16 = 48, 4×16 = 64"
      },
      {
        question: "If a:b = 1:2 and b:c = 3:4, then a:c = ?",
        options: ["3:8", "1:4", "3:6", "2:7"],
        answer: "3:8",
        explanation: "a:b = 1:2, b:c = 3:4 ⇒ make b same: a:b = 3:6, b:c = 6:8 ⇒ a:c = 3:8"
      },
      {
        question: "If the ratio of the ages of A and B is 4:5 and after 10 years it becomes 5:6, what is A's present age?",
        options: ["40", "30", "20", "25"],
        answer: "40",
        explanation: "Let ages be 4x & 5x ⇒ After 10 yrs: (4x+10)/(5x+10)=5/6 ⇒ Solve ⇒ x=10 ⇒ A=40"
      },
      {
        question: "If 5A = 4B, what is the ratio of A to B?",
        options: ["4:5", "5:4", "1:2", "2:1"],
        answer: "4:5",
        explanation: "5A = 4B ⇒ A/B = 4/5 ⇒ A:B = 4:5"
      },
      {
        question: "In what ratio must ₹3600 be divided between A and B so that A gets twice as much as B?",
        options: ["2:1", "3:1", "1:2", "1:3"],
        answer: "2:1",
        explanation: "A = 2B ⇒ A:B = 2:1"
      },
      {
        question: "A and B earn ₹300 and ₹400 respectively. Find the ratio of their earnings.",
        options: ["3:4", "4:3", "2:3", "1:2"],
        answer: "3:4",
        explanation: "Ratio = 300:400 = 3:4"
      },
      {
        question: "The ratio of two numbers is 4:5. If their sum is 81, what is the greater number?",
        options: ["36", "45", "48", "40"],
        answer: "45",
        explanation: "Let the numbers be 4x and 5x. Then, 4x + 5x = 81 → 9x = 81 → x = 9 → Greater number = 5x = 45."
      },
      {
        question: "If a:b = 3:4 and b:c = 5:6, then a:c = ?",
        options: ["3:5", "15:24", "5:8", "4:5"],
        answer: "15:24",
        explanation: "a:b = 3:4, b:c = 5:6. Make 'b' same in both: a:b = 15:20, b:c = 20:24. So, a:c = 15:24."
      },
      {
        question: "Divide Rs. 1200 in the ratio 2:3:5.",
        options: ["240, 360, 600", "300, 300, 600", "240, 400, 560", "200, 400, 600"],
        answer: "240, 360, 600",
        explanation: "Sum of ratio = 10. Parts: (2/10)*1200 = 240, (3/10)*1200 = 360, (5/10)*1200 = 600."
      },
      {
        question: "What number must be added to both terms of the ratio 3:4 to make it equal to 4:5?",
        options: ["1", "2", "3", "5"],
        answer: "1",
        explanation: "(3 + x)/(4 + x) = 4/5 → Cross multiply: 5(3 + x) = 4(4 + x) → 15 + 5x = 16 + 4x → x = 1."
      },
      {
        question: "If 5A = 3B, what is A:B?",
        options: ["3:5", "5:3", "3:2", "2:3"],
        answer: "3:5",
        explanation: "5A = 3B → A/B = 3/5 → A:B = 3:5."
      },
      {
        question: "A mixture contains alcohol and water in the ratio 3:2. How much water should be added to 20 liters of the mixture to make the ratio 1:1?",
        options: ["2 liters", "4 liters", "5 liters", "6 liters"],
        answer: "4 liters",
        explanation: "Alcohol = 12L, Water = 8L → Add x: 12 / (8 + x) = 1 → x = 4."
      },
      {
        question: "If A:B = 2:3 and B:C = 4:5, find A:B:C.",
        options: ["8:12:15", "2:4:5", "6:8:10", "4:6:5"],
        answer: "8:12:15",
        explanation: "Make B same: A:B = 8:12, B:C = 12:15 → A:B:C = 8:12:15."
      },
      {
        question: "A sum of Rs. 800 is divided among A, B, and C in the ratio 1/2 : 1/3 : 1/4. What is C’s share?",
        options: ["Rs. 200", "Rs. 300", "Rs. 150", "Rs. 250"],
        answer: "Rs. 150",
        explanation: "LCM of 2,3,4 = 12 → A:B:C = 6:4:3 → Total = 13 → C’s share = (3/13)*800 = Rs. 150."
      },
      {
        question: "A man divides his property in the ratio 5:7. If the larger part is Rs. 84,000, what is the total property?",
        options: ["Rs. 1,44,000", "Rs. 1,26,000", "Rs. 1,20,000", "Rs. 1,12,000"],
        answer: "Rs. 1,44,000",
        explanation: "Larger part = 7x = 84000 → x = 12000 → Total = 12x = Rs. 1,44,000."
      },
      {
        question: "In a recipe, the ratio of flour to sugar is 3:2. If 750g of sugar is used, how much flour is needed?",
        options: ["1050g", "1100g", "1125g", "1150g"],
        answer: "1125g",
        explanation: "Flour/Sugar = 3/2 → Flour = (3/2)*750 = 1125g."
      },
      {
        question: "The ratio of boys to girls in a class is 3:5. If there are 24 boys, how many girls are there?",
        options: ["30", "36", "40", "45"],
        answer: "40",
        explanation: "3x = 24 → x = 8 → girls = 5x = 40"
      },
      {
        question: "If a:b = 2:3 and b:c = 4:5, then a:c = ?",
        options: ["8:15", "2:5", "3:4", "5:6"],
        answer: "8:15",
        explanation: "a:b = 2:3, b:c = 4:5 → LCM of b = 12 → a:b:c = 8:12:15 → a:c = 8:15"
      },
      {
        question: "Divide ₹1200 between A and B in the ratio 2:3.",
        options: ["₹400 and ₹800", "₹480 and ₹720", "₹500 and ₹700", "₹600 and ₹600"],
        answer: "₹480 and ₹720",
        explanation: "Total parts = 2+3=5 → A = 2/5×1200 = ₹480, B = ₹720"
      },
      {
        question: "If 3x = 4y, find x : y.",
        options: ["3:4", "4:3", "1:2", "2:1"],
        answer: "4:3",
        explanation: "3x = 4y → x/y = 4/3 → x:y = 4:3"
      },
      {
        question: "The ratio of the angles of a triangle is 2:3:4. Find the angles.",
        options: ["20°, 30°, 40°", "40°, 60°, 80°", "30°, 60°, 90°", "45°, 60°, 75°"],
        answer: "40°, 60°, 80°",
        explanation: "2x + 3x + 4x = 180 → x = 20 → angles = 40°, 60°, 80°"
      },
      {
        question: "Two numbers are in the ratio 5:7. If the difference is 24, find the numbers.",
        options: ["50, 74", "60, 84", "40, 64", "30, 54"],
        answer: "60, 84",
        explanation: "7x - 5x = 24 → x = 12 → numbers = 5×12=60, 7×12=84"
      },
      {
        question: "If x:y = 2:3 and y:z = 5:6, then x:y:z = ?",
        options: ["10:15:18", "2:3:5", "1:2:3", "5:6:9"],
        answer: "10:15:18",
        explanation: "x:y = 2:3, y:z = 5:6 → LCM of y = 15 → x = 10, y = 15, z = 18"
      },
      {
        question: "A mixture contains milk and water in the ratio 7:2. What part of the mixture is water?",
        options: ["1/3", "2/9", "7/9", "2/5"],
        answer: "2/9",
        explanation: "Total parts = 7+2 = 9 → water = 2/9"
      },
      {
        question: "In what ratio must ₹720 be divided between A and B so that A’s share is double of B’s?",
        options: ["1:2", "2:1", "3:2", "2:3"],
        answer: "2:1",
        explanation: "Let B = x, then A = 2x → Total = 3x → x = 240 → A:B = 480:240 = 2:1"
      },
      {
        question: "The ratio of ages of A and B is 4:5. After 5 years, the ratio becomes 5:6. Find the present ages.",
        options: ["20, 25", "30, 35", "40, 45", "24, 30"],
        answer: "20, 25",
        explanation: "4x + 5 / 5x + 5 = 5/6 → cross-multiply → x = 5 → A = 20, B = 25"
      },
  ];

  export default ratioProportionQuestions;