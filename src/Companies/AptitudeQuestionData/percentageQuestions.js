// src/data/aptitude/percentageQuestions.js
const percentageQuestions = [
    {
      question: "What is 25% of 160?",
      options: ["30", "35", "40", "45"],
      answer: "40",
      explanation: "25% of 160 = (25/100) * 160 = 40",
    },
    {
      question: "A number is increased by 20% and then decreased by 20%. What is the net change?",
      options: ["No change", "Decrease by 4%", "Increase by 4%", "Decrease by 2%"],
      answer: "Decrease by 4%",
      explanation:
        "Let the number be 100. Increased by 20% → 120, Decreased by 20% → 120 - 24 = 96 → Net decrease is 4%",
    },
    {
      question: "A student scored 40% marks and failed by 20 marks. If the passing marks are 120, what are the maximum marks?",
      options: ["300", "350", "400", "280"],
      answer: "350",
      explanation: "40% = 120 - 20 = 100 marks ⇒ 40% = 100 ⇒ 100/0.4 = 250"
    },
    {
      question: "A’s salary is 25% more than B’s. By what percent is B’s salary less than A’s?",
      options: ["20%", "25%", "30%", "33.33%"],
      answer: "20%",
      explanation: "Let B = 100, A = 125 ⇒ diff = 25 ⇒ % less = (25/125)*100 = 20%"
    },
    {
      question: "Price of a shirt is increased by 20% and then decreased by 25%. What is the net percentage change?",
      options: ["5% decrease", "10% decrease", "5% increase", "10% increase"],
      answer: "10% decrease",
      explanation: "Net % change = (a - b - ab/100) = (20 - 25 - 5) = -10%"
    },
    {
      question: "In an exam, 60% students passed in Maths and 70% in English. If 10% failed in both, what % passed in at least one?",
      options: ["80%", "90%", "95%", "100%"],
      answer: "90%",
      explanation: "Failed both = 10% ⇒ passed at least one = 100% - 10% = 90%"
    },
    {
      question: "A’s income is 60% of B’s and B’s income is 75% of C’s. What is A’s income as a % of C’s?",
      options: ["45%", "50%", "55%", "60%"],
      answer: "45%",
      explanation: "A = 60% of B, B = 75% of C ⇒ A = 0.6 × 0.75 = 0.45 ⇒ 45%"
    },
    {
      question: "The population of a city increased by 20% and then decreased by 20%. What is the net change?",
      options: ["Increase 4%", "No change", "Decrease 4%", "Decrease 2%"],
      answer: "Decrease 4%",
      explanation: "Net change = - (a²/100) = - (20² / 100) = -4%"
    },
    {
      question: "If the price of sugar is increased by 25%, by how much percent should consumption be reduced to keep expenditure same?",
      options: ["20%", "25%", "30%", "33.33%"],
      answer: "20%",
      explanation: "Required reduction = [25 / (100 + 25)] × 100 = 20%"
    },
    {
      question: "If 30% of A = 40% of B, what is A : B?",
      options: ["2:3", "3:4", "4:3", "3:2"],
      answer: "4:3",
      explanation: "30A = 40B ⇒ A/B = 40/30 = 4/3"
    },
    {
      question: "A man spends 80% of his income. If his income increases by 25%, and his expenditure increases by 10%, what is the % increase in savings?",
      options: ["75%", "100%", "125%", "150%"],
      answer: "100%",
      explanation: "Let income = 100, spend = 80 ⇒ save = 20. New income = 125, spend = 88 ⇒ save = 37 ⇒ Increase = 17 ⇒ % = 85%"
    },
    {
      question: "The price of an article is increased by 10% and then decreased by 10%. What is the net change?",
      options: ["No change", "1% increase", "1% decrease", "2% decrease"],
      answer: "1% decrease",
      explanation: "Net % change = - (10² / 100) = -1%"
    },
    {
      question: "A number is increased by 20% and then the new number is decreased by 20%. What is the final percentage change?",
      options: ["No change", "4% decrease", "2% decrease", "4% increase"],
      answer: "4% decrease",
      explanation: "Net change = - (20² / 100) = -4%"
    },
    {
      question: "In a college, 60% of students are girls. 75% of the girls passed and 80% of the boys passed. What is the overall pass percentage?",
      options: ["76%", "77%", "78%", "79%"],
      answer: "77%",
      explanation: "Let total = 100 ⇒ Girls = 60, Boys = 40 ⇒ Passed = 60×0.75 + 40×0.8 = 45 + 32 = 77%"
    },
    {
      question: "If a number is 20% more than another, then the second number is how much less than the first?",
      options: ["20%", "16.66%", "25%", "33.33%"],
      answer: "16.66%",
      explanation: "Let 2nd = 100 ⇒ 1st = 120 ⇒ diff = 20 ⇒ % less = (20/120)*100 = 16.66%"
    },
    {
      question: "If A's salary is 25% more than B's and B's is 20% less than C's, then A's salary is how much % more than C's?",
      options: ["5%", "10%", "15%", "0%"],
      answer: "0%",
      explanation: "Let C = 100 ⇒ B = 80 ⇒ A = 80 + 25% of 80 = 100 ⇒ So A = C"
    },
    {
      question: "If 80% of A = 60% of B, then A:B is?",
      options: ["3:4", "4:3", "2:3", "3:2"],
      answer: "3:4",
      explanation: "80A = 60B ⇒ A/B = 60/80 = 3/4"
    },
    {
      question: "If the price of petrol increases by 25% and a man wants to increase his expenditure by only 10%, by what percent must he reduce his consumption?",
      options: ["12%", "15%", "20%", "30%"],
      answer: "12%",
      explanation: "Reduction = [(25 - 10)/125]*100 = 12%"
    },
    {
      question: "The population of a town increased by 10% in the first year and 20% in the second year. What is the total % increase in population?",
      options: ["30%", "32%", "28%", "35%"],
      answer: "32%",
      explanation: "Net % = 10 + 20 + (10×20)/100 = 32%"
    },
    {
      question: "If a man spends 70% of his income and his income increases by 20%, but expenditure increases by 10%, find the % increase in savings.",
      options: ["25%", "30%", "40%", "50%"],
      answer: "50%",
      explanation: "Let income = 100, spend = 70 ⇒ save = 30 ⇒ new income = 120, spend = 77 ⇒ save = 43 ⇒ increase = 13 ⇒ (13/30)*100 = 43%"
    },
    {
      question: "If a man gets a 10% increase in salary and now earns ₹55,000, what was his previous salary?",
      options: ["₹50,000", "₹48,000", "₹52,000", "₹53,000"],
      answer: "₹50,000",
      explanation: "Let original = x ⇒ x + 10%x = 55000 ⇒ x×1.1 = 55000 ⇒ x = 50000"
    },
    {
      question: "A shopkeeper gives 20% discount on MRP and still makes a profit of 25%. What is the cost price if MRP is ₹1000?",
      options: ["₹600", "₹640", "₹650", "₹700"],
      answer: "₹600",
      explanation: "Selling price = 1000 - 20% = ₹800 ⇒ CP = 800 / 1.25 = ₹640"
    },
    {
      question: "If 60% of a number is 120, what is the number?",
      options: ["180", "200", "150", "100"],
      answer: "200",
      explanation: "Let the number be x ⇒ 60% of x = 120 ⇒ (60/100)x = 120 ⇒ x = (120×100)/60 = 200"
    },
    {
      question: "In a class, 30% are boys. If there are 21 boys, what is the total number of students?",
      options: ["70", "60", "80", "50"],
      answer: "70",
      explanation: "30% of total = 21 ⇒ total = 21 × 100 / 30 = 70"
    },
    {
      question: "If A is 25% more than B, then B is what percent less than A?",
      options: ["25%", "20%", "15%", "10%"],
      answer: "20%",
      explanation: "Let B = 100 ⇒ A = 125 ⇒ diff = 25 ⇒ % less = 25/125 × 100 = 20%"
    },
    {
      question: "The price of a commodity is increased by 20%. By what percent must a consumer reduce the consumption to keep the expenditure constant?",
      options: ["20%", "16.66%", "25%", "15%"],
      answer: "16.66%",
      explanation: "Required % reduction = [20 / 120] × 100 = 16.66%"
    },
    {
      question: "What percentage of ₹200 is ₹50?",
      options: ["10%", "20%", "25%", "30%"],
      answer: "25%",
      explanation: "50/200 × 100 = 25%"
    },
    {
      question: "If the population of a town increases by 10% annually, what will be the population after 2 years if it is currently 100,000?",
      options: ["121000", "120000", "110000", "115000"],
      answer: "121000",
      explanation: "After 1 year: 100000×1.1 = 110000; 2nd year: 110000×1.1 = 121000"
    },
    {
      question: "A's salary is 20% less than B's. How much percent is B's salary more than A's?",
      options: ["25%", "20%", "30%", "15%"],
      answer: "25%",
      explanation: "Let B = 100 ⇒ A = 80 ⇒ B is 20 more ⇒ 20/80×100 = 25%"
    },
    {
      question: "A number is first increased by 20% and then reduced by 10%. What is the net change?",
      options: ["8% increase", "10% increase", "12% increase", "10% decrease"],
      answer: "8% increase",
      explanation: "Net % = 20 - 10 - (20×10)/100 = 8%"
    },
    {
      question: "The value of a machine depreciates by 20% every year. What will be its value after 2 years if its present value is ₹50,000?",
      options: ["₹32,000", "₹36,000", "₹40,000", "₹30,000"],
      answer: "₹32,000",
      explanation: "Value after 2 years = 50000×0.8×0.8 = ₹32,000"
    },
    {
      question: "In a test, a student got 80% marks. If the total marks were 250, how many marks did he get?",
      options: ["180", "200", "210", "220"],
      answer: "200",
      explanation: "80% of 250 = (80/100)×250 = 200"
    },
    {
      question: "In an election, a candidate got 55% of the total votes and won by 1,200 votes. What was the total number of votes?",
      options: ["20,000", "22,000", "24,000", "25,000"],
      answer: "24,000",
      explanation: "Victory margin = 55% - 45% = 10% ⇒ 10% = 1200 ⇒ total = 1200 × 100 / 10 = 12,000"
    },
    {
      question: "If the price of an article is increased by 25%, by what % must the quantity be reduced to keep expenditure same?",
      options: ["20%", "25%", "33.33%", "15%"],
      answer: "20%",
      explanation: "Required reduction = (25/125)×100 = 20%"
    },
    {
      question: "If 15% of A = 25% of B, then A : B is?",
      options: ["5:3", "3:5", "2:3", "3:2"],
      answer: "5:3",
      explanation: "15A = 25B ⇒ A/B = 25/15 = 5/3"
    },
    {
      question: "A man spends 40% of his salary on rent and 20% on groceries. If he spends ₹6,000 on rent, what is his salary?",
      options: ["₹15,000", "₹12,000", "₹10,000", "₹18,000"],
      answer: "₹15,000",
      explanation: "40% = ₹6000 ⇒ salary = 6000×100/40 = ₹15,000"
    },
    {
      question: "If 10% of a number is 40, what is the number?",
      options: ["300", "400", "500", "600"],
      answer: "400",
      explanation: "10% = 40 ⇒ number = 40×100/10 = 400"
    },
    {
      question: "If the population of a village is 5000 and increases by 10% per year, what will be the population after 1 year?",
      options: ["5500", "5200", "5300", "5000"],
      answer: "5500",
      explanation: "Population = 5000 + 10% of 5000 = 5000 + 500 = 5500"
    },
    {
      question: "A’s marks are 80% of B’s. If B got 150 marks, how many marks did A get?",
      options: ["110", "120", "125", "135"],
      answer: "120",
      explanation: "A = 80% of 150 = 0.8 × 150 = 120"
    },
    {
      question: "A man saves 20% of his income. If he saves ₹2,400, what is his income?",
      options: ["₹10,000", "₹12,000", "₹15,000", "₹8,000"],
      answer: "₹12,000",
      explanation: "20% = ₹2400 ⇒ income = 2400×100/20 = ₹12,000"
    },
    {
      question: "If 45 is 75% of a number, what is the number?",
      options: ["50", "55", "60", "65"],
      answer: "60",
      explanation: "Let number be x ⇒ 75% of x = 45 ⇒ x = 45 × 100 / 75 = 60"
    },
    {
      question: "If an article is sold at 20% loss and the SP is ₹480, find the CP.",
      options: ["₹600", "₹580", "₹500", "₹560"],
      answer: "₹600",
      explanation: "SP = 80% of CP ⇒ 480 = 0.8 × CP ⇒ CP = 480 / 0.8 = ₹600"
    },
    {
      question: "If 25% of a number is 75, what is 40% of that number?",
      options: ["120", "130", "110", "140"],
      answer: "120",
      explanation: "25% = 75 ⇒ number = 75 × 100 / 25 = 300 ⇒ 40% = 0.4 × 300 = 120"
    },
    {
      question: "What percent is 16 of 80?",
      options: ["10%", "20%", "25%", "30%"],
      answer: "20%",
      explanation: "16/80 × 100 = 20%"
    },
    {
      question: "The population of a town increased from 20,000 to 25,000. What is the percentage increase?",
      options: ["20%", "25%", "30%", "35%"],
      answer: "25%",
      explanation: "Change = 5000 ⇒ (5000/20000)×100 = 25%"
    },
    {
      question: "If a man spends 75% of his income and his income is ₹32,000, how much does he save?",
      options: ["₹6,000", "₹8,000", "₹7,000", "₹5,000"],
      answer: "₹8,000",
      explanation: "Spends = 75% = ₹24,000 ⇒ Savings = ₹32,000 - ₹24,000 = ₹8,000"
    },
    {
      question: "An article was sold for ₹480 at a profit of 20%. Find the cost price.",
      options: ["₹400", "₹420", "₹460", "₹440"],
      answer: "₹400",
      explanation: "CP = SP / 1.2 = 480 / 1.2 = ₹400"
    },
    {
      question: "A student scored 45%, 55%, and 65% in 3 subjects with equal weightage. What is the average percentage?",
      options: ["55%", "52%", "58%", "54%"],
      answer: "55%",
      explanation: "Avg = (45 + 55 + 65) / 3 = 165 / 3 = 55%"
    },
    {
      question: "If the salary of a man is increased by 10% and then again by 20%, what is the net increase?",
      options: ["32%", "30%", "28%", "22%"],
      answer: "32%",
      explanation: "Net % = 10 + 20 + (10×20)/100 = 32%"
    },
    {
      question: "A number is reduced by 10% and again reduced by 20%. What is the overall percentage decrease?",
      options: ["30%", "28%", "25%", "22%"],
      answer: "28%",
      explanation: "Net % decrease = 10 + 20 - (10×20)/100 = 30 - 2 = 28%"
    },
    
     
  ];
  
  export default percentageQuestions;
  