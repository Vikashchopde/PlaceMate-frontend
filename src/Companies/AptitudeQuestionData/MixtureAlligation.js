const mixturesAlligationQuestions = [
    {
      question: "In what ratio must water be mixed with milk to gain 25% by selling the mixture at cost price?",
      options: ["1:3", "1:4", "4:1", "3:1"],
      answer: "1:3",
      explanation: "To gain 25%, milk must be 4 parts out of 5. Water:Milk = 1:3."
    },
    {
      question: "How many liters of water must be added to 20 liters of milk at ₹30/litre so the cost price becomes ₹20/litre?",
      options: ["10", "5", "15", "20"],
      answer: "10",
      explanation: "Using alligation: (30 - 20):(20 - 0) = 10:20 = 1:2 ⇒ Water = 10L."
    },
    {
      question: "A mixture contains milk and water in the ratio 5:1. 12 liters of water is added and the ratio becomes 5:2. Find the original quantity of milk.",
      options: ["30 L", "25 L", "60 L", "50 L"],
      answer: "30 L",
      explanation: "Let milk = 5x, water = x. After adding 12: 5x : (x+12) = 5:2 ⇒ x = 6 ⇒ Milk = 30L."
    },
    {
      question: "Two varieties of rice costing ₹10/kg and ₹15/kg are mixed. If the mixture is worth ₹12/kg, what is the ratio of the quantities mixed?",
      options: ["3:1", "2:3", "3:2", "1:3"],
      answer: "3:2",
      explanation: "Use alligation: (15 - 12):(12 - 10) = 3:2."
    },
    {
      question: "In what ratio should tea worth ₹60/kg be mixed with tea worth ₹80/kg so that the mixture costs ₹76/kg?",
      options: ["2:1", "3:1", "1:3", "1:2"],
      answer: "1:3",
      explanation: "Alligation: (80 - 76):(76 - 60) = 4:16 = 1:4 ⇒ 1:3 (costlier:cheaper)."
    },
    {
      question: "A jar contains 40 liters of milk. 4 liters of milk is taken out and replaced with water. This process is repeated 3 times. Find the amount of milk left.",
      options: ["29.16 L", "30 L", "28.2 L", "27.84 L"],
      answer: "29.16 L",
      explanation: "Use formula: Final Milk = 40×(1 - 4/40)^3 = 40×(0.9)^3 = 29.16 L."
    },
    {
      question: "How much pure alcohol must be added to 40 L of a 30% solution to make it a 50% solution?",
      options: ["16 L", "10 L", "20 L", "12 L"],
      answer: "16 L",
      explanation: "Alcohol in 40L = 12L. Let x = alcohol added. (12 + x)/(40 + x) = 0.5 ⇒ x = 16L."
    },
    {
      question: "A mixture of 60L has milk and water in ratio 2:1. How much water must be added to make the ratio 1:2?",
      options: ["60 L", "80 L", "90 L", "100 L"],
      answer: "90 L",
      explanation: "Milk = 40L, water = 20L. Let x be water added. (40)/(20 + x) = 1/2 ⇒ x = 90L."
    },
    {
      question: "How much water must be added to 25L of 80% acid solution to make it a 50% acid solution?",
      options: ["15 L", "20 L", "25 L", "30 L"],
      answer: "15 L",
      explanation: "Acid = 20L. Let x = water added ⇒ 20/(25 + x) = 0.5 ⇒ x = 15L."
    },
    {
      question: "A container has 90L of milk. 10L is removed and replaced with water. This is repeated twice. Find the final quantity of milk.",
      options: ["72.9 L", "72 L", "70 L", "73.6 L"],
      answer: "72.9 L",
      explanation: "Final Milk = 90×(1 - 10/90)^2 = 90×(0.888)^2 = 72.9 L."
    },
    {
        question: "In what ratio must water be mixed with milk to gain 25% by selling the mixture at cost price?",
        options: ["1 : 4", "1 : 5", "4 : 1", "5 : 1"],
        answer: "1 : 4",
        explanation: "Profit = (Gain / (100 + Gain)) = 25 / 125 = 1:5 (water:milk)."
      },
      {
        question: "A mixture of 40 litres of milk and water contains 10% water. How much water should be added to make it 20% in the mixture?",
        options: ["5 litres", "4 litres", "6 litres", "8 litres"],
        answer: "5 litres",
        explanation: "Milk = 36L, Water = 4L; Let x be water added: (4+x)/(40+x) = 0.2 → x = 5."
      },
      {
        question: "A container contains 30 liters of milk. 6 liters of milk are taken out and replaced with water. This process is repeated twice. What is the amount of milk left?",
        options: ["17.28 L", "18 L", "19.2 L", "20 L"],
        answer: "17.28 L",
        explanation: "Milk left = 30 × (1 - 6/30)³ = 30 × (4/5)³ = 17.28 L."
      },
      {
        question: "Two types of rice worth ₹10/kg and ₹15/kg are mixed. What is the ratio if the mixture is worth ₹12/kg?",
        options: ["3:1", "2:1", "1:2", "3:2"],
        answer: "3:2",
        explanation: "By alligation: (15-12):(12-10) = 3:2."
      },
      {
        question: "In what ratio should a 60% acid solution be mixed with 30% acid solution to get a 50% acid solution?",
        options: ["1:2", "2:1", "3:1", "1:1"],
        answer: "2:1",
        explanation: "By alligation: (60-50):(50-30) = 10:20 = 1:2 (reverse = 2:1)."
      },
      {
        question: "A mixture contains milk and water in the ratio 5:1. 12 liters of the mixture is replaced with water and the ratio becomes 3:1. Find the original quantity.",
        options: ["36 L", "30 L", "24 L", "48 L"],
        answer: "36 L",
        explanation: "Let total = x. Initial milk = 5x/6. After replacement: solve equations."
      },
      {
        question: "If 15 litres of a mixture contains milk and water in ratio 3:2, how much milk must be added to make the ratio 4:1?",
        options: ["3 L", "4 L", "5 L", "6 L"],
        answer: "6 L",
        explanation: "Milk = 9L, Water = 6L; Let x = milk added: (9+x)/6 = 4 → x = 6."
      },
      {
        question: "In a mixture of 70 L, milk and water are in the ratio 5:2. How much water must be added to make it 5:3?",
        options: ["10 L", "12 L", "14 L", "16 L"],
        answer: "10 L",
        explanation: "Milk = (5/7)×70 = 50L; To get 5:3 → total = 80 → 10L water added."
      },
      {
        question: "A 20 L solution contains acid and water in ratio 3:2. How much water should be added to make the ratio 1:1?",
        options: ["2 L", "3 L", "4 L", "5 L"],
        answer: "4 L",
        explanation: "Acid = 12 L, Water = 8 L. Let x be added: (8+x)=12 → x = 4."
      },
      {
        question: "From a 60 L mixture containing milk and water in 2:1 ratio, 15 L is taken out. What is the amount of water left?",
        options: ["15 L", "10 L", "12 L", "18 L"],
        answer: "10 L",
        explanation: "Initial water = 20L. 15L removed → water removed = 1/3 of 15 = 5L. Left = 15L."
      },
      {
        question: "A 20-litre mixture contains milk and water in the ratio 3:1. How much water should be added to make the ratio 2:1?",
        options: ["2 litres", "3 litres", "4 litres", "5 litres"],
        answer: "4 litres",
        explanation: "Milk = 15L, Water = 5L. Let x be the water added: (15)/(5+x) = 2/1 → x = 4."
      },
      {
        question: "In what ratio must a 25% acid solution be mixed with a 60% acid solution to get a 40% acid solution?",
        options: ["1:2", "2:1", "3:1", "4:3"],
        answer: "4:3",
        explanation: "Using alligation rule: (60-40):(40-25) = 20:15 = 4:3."
      },
      {
        question: "A vessel contains 60 litres of milk. 20 litres of milk is taken out and replaced with water. This process is repeated two more times. What is the amount of milk left in the vessel?",
        options: ["21.6 L", "24 L", "28.8 L", "30 L"],
        answer: "21.6 L",
        explanation: "Formula: Final qty = 60 × (1 - 20/60)³ = 60 × (2/3)³ = 21.6 L"
      },
      {
        question: "Two vessels contain milk and water in the ratio 7:3 and 5:3. In what ratio should the mixtures be mixed to get a new mixture in ratio 2:1?",
        options: ["1:2", "2:1", "3:2", "4:3"],
        answer: "1:2",
        explanation: "Use alligation with % of milk: (7/10 = 70%) & (5/8 = 62.5%), target 66.67%"
      },
      {
        question: "A container has 80 litres of milk. 20 litres are taken out and replaced with water. How much milk is left after 2 such operations?",
        options: ["51.2 L", "60 L", "64 L", "49.6 L"],
        answer: "51.2 L",
        explanation: "After 1st: 80 × 60/80 = 60L milk; After 2nd: 60 × 60/80 = 45L"
      },
      {
        question: "A 60 L solution contains 40% alcohol. How much pure alcohol should be added to make it 50%?",
        options: ["6 L", "8 L", "10 L", "12 L"],
        answer: "12 L",
        explanation: "Initial alcohol = 24 L. Let x be pure alcohol added: (24 + x)/(60 + x) = 0.5 → x = 12."
      },
      {
        question: "In what ratio should water be mixed with spirit to gain 25% by selling it at cost price?",
        options: ["1:3", "1:4", "1:5", "1:2"],
        answer: "1:4",
        explanation: "To gain 25%, water should be 1/5 of spirit, so ratio = 1:4."
      },
      {
        question: "A mixture of 40 L contains milk and water in the ratio 7:1. How much water must be added to make it 3:1?",
        options: ["2 L", "3 L", "4 L", "5 L"],
        answer: "5 L",
        explanation: "Milk = 35L, Water = 5L. (35)/(5 + x) = 3/1 → x = 5"
      },
      {
        question: "What is the mean price of a kg of sugar, if 2 kg at Rs. 4/kg and 3 kg at Rs. 6/kg are mixed?",
        options: ["5", "5.5", "4.8", "4.5"],
        answer: "5.2",
        explanation: "Mean price = (2×4 + 3×6) / (2+3) = (8+18)/5 = 5.2"
      },
      {
        question: "A milkman adds 1 litre of water to 4 litres of milk. What is the percentage of water in the mixture?",
        options: ["20%", "25%", "10%", "30%"],
        answer: "20%",
        explanation: "Total = 5 L, Water = 1 L → (1/5)×100 = 20%"
      },
      {
        question: "In what ratio must water be mixed with milk to gain 25% by selling it at cost price?",
        options: ["1:3", "1:4", "1:5", "1:6"],
        answer: "1:5",
        explanation: "Gain% = (Difference/Lower price) × 100 → Water:Milk = 1:5."
      },
      {
        question: "A 60 L mixture of milk and water contains 80% milk. How much water should be added to make it 60% milk?",
        options: ["10 L", "15 L", "20 L", "25 L"],
        answer: "20 L",
        explanation: "80% of 60 = 48 L milk. Let water added = x → 48/(12+x) = 60/100 → x = 20 L."
      },
      {
        question: "Two vessels contain milk and water in the ratio 3:1 and 5:3 respectively. Find the ratio in which they should be mixed to get a mixture of 4:2.",
        options: ["1:2", "2:1", "3:2", "4:3"],
        answer: "1:2",
        explanation: "Use alligation rule on milk concentration → (3/4):(5/8)::1:2."
      },
      {
        question: "40 L of a mixture contains milk and water in the ratio 7:1. How much water must be added to make the ratio 3:1?",
        options: ["5 L", "6 L", "7 L", "8 L"],
        answer: "6 L",
        explanation: "Milk = 35 L. Let x be water added → (35)/(5+x) = 3 → x = 6 L."
      },
      {
        question: "In what ratio must two mixtures (one with 6% acid and other with 12% acid) be mixed to get a 10% acid solution?",
        options: ["1:2", "1:1", "2:1", "2:3"],
        answer: "1:2",
        explanation: "Alligation rule: (10–6):(12–10) → 4:2 → 2:1 (reverse the ratio for quantities)."
      },
      {
        question: "A container has 60 L of milk. 12 L of milk is taken out and replaced with water. This process is repeated twice. Find the final quantity of milk.",
        options: ["34.56 L", "35.28 L", "36.45 L", "37.5 L"],
        answer: "34.56 L",
        explanation: "Final qty = 60×(1–12/60)^3 = 60×(4/5)^3 = 60×64/125 = 34.56 L."
      },
      {
        question: "Two mixtures contain milk and water in the ratio 4:1 and 3:2. What will be the ratio of milk to water if equal quantities of both are mixed?",
        options: ["17:8", "7:3", "5:2", "4:3"],
        answer: "17:8",
        explanation: "First: 4 L milk + 1 L water; Second: 3 L milk + 2 L water → Total: 7 L milk + 3 L water = 7:3."
      },
      {
        question: "20 L of mixture contains alcohol and water in the ratio 3:2. How much alcohol should be added to make the ratio 4:1?",
        options: ["4 L", "5 L", "6 L", "7 L"],
        answer: "6 L",
        explanation: "Alcohol = 12 L, Water = 8 L → (12+x)/8 = 4 → x = 6 L."
      },
      {
        question: "Two varieties of wheat costing Rs. 20/kg and Rs. 30/kg are mixed in the ratio 2:3. What is the price per kg of the mixture?",
        options: ["Rs. 24", "Rs. 25", "Rs. 26", "Rs. 27"],
        answer: "Rs. 26",
        explanation: "Weighted average = (20×2 + 30×3)/(2+3) = (40+90)/5 = Rs. 26."
      },
      {
        question: "How many liters of a 20% salt solution should be mixed with 60 L of 40% solution to get a 30% salt solution?",
        options: ["60 L", "40 L", "30 L", "20 L"],
        answer: "60 L",
        explanation: "Use alligation rule: (40–30):(30–20) → 10:10 = 1:1 → So, x = 60 L."
      },
  ];

  export default mixturesAlligationQuestions;
  