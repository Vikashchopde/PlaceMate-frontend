const dataInterpretationQuestions = [
    {
      question: "A shopkeeper sold 1200 units in January and 1800 units in February. What was the percentage increase?",
      options: ["50%", "33.33%", "60%", "25%"],
      answer: "50%",
      explanation: "Increase = 1800 - 1200 = 600. Percentage increase = (600 / 1200) × 100 = 50%."
    },
    {
      question: "If the total sales in a week are 2100 units and Monday’s sales were 300 units, what percentage of total sales occurred on Monday?",
      options: ["15%", "12.5%", "14.28%", "10%"],
      answer: "14.28%",
      explanation: "Percentage = (300 / 2100) × 100 = 14.28%."
    },
    {
      question: "A company’s profit increased from ₹2 lakhs to ₹5 lakhs. What is the percentage increase?",
      options: ["150%", "200%", "250%", "100%"],
      answer: "150%",
      explanation: "Increase = ₹3 lakhs. Percentage = (3 / 2) × 100 = 150%."
    },
    {
      question: "If a pie chart shows that 72° represents Science students, what is the percentage of Science students?",
      options: ["20%", "25%", "18%", "15%"],
      answer: "20%",
      explanation: "Percentage = (72 / 360) × 100 = 20%."
    },
    {
      question: "If a student got 60 marks out of 75 in Math and 72 out of 90 in English, in which subject did the student score better percentage?",
      options: ["Math", "English", "Equal", "Cannot determine"],
      answer: "English",
      explanation: "Math = 60/75 = 80%, English = 72/90 = 80%. Equal."
    },
    {
      question: "A survey shows 40% people like Tea, 50% like Coffee, and 10% like both. What percent like neither?",
      options: ["0%", "10%", "20%", "30%"],
      answer: "20%",
      explanation: "Total = 40 + 50 - 10 = 80%, so 100 - 80 = 20% like neither."
    },
    {
      question: "In a bar graph, a company’s income rose from ₹2M to ₹3.5M in a year. What is the percentage rise?",
      options: ["75%", "70%", "50%", "65%"],
      answer: "75%",
      explanation: "Increase = ₹1.5M. Percentage = (1.5 / 2) × 100 = 75%."
    },
    {
      question: "If a pie chart represents 600 students and 90° is labeled Arts, how many students study Arts?",
      options: ["150", "180", "120", "200"],
      answer: "150",
      explanation: "(90 / 360) × 600 = 150 students."
    },
    {
      question: "A table shows yearly data of expenses. If the average of 5 years is ₹60000 and one year is ₹75000, what is the sum of other four years?",
      options: ["₹225000", "₹240000", "₹300000", "₹200000"],
      answer: "₹225000",
      explanation: "Total = ₹60000×5 = ₹300000. Remaining = 300000 - 75000 = ₹225000."
    },
    {
      question: "If 60% students passed in Math, 80% in Science, and 50% in both, what percentage passed in at least one?",
      options: ["90%", "100%", "70%", "60%"],
      answer: "90%",
      explanation: "At least one = 60 + 80 - 50 = 90%."
    },
  
    // Continue for 40 more questions in the same format:
    {
      question: "If 30% of students in a school are girls, and total students are 800, how many are girls?",
      options: ["240", "300", "200", "250"],
      answer: "240",
      explanation: "30% of 800 = 0.3 × 800 = 240."
    },
    {
      question: "If average marks in 5 subjects is 70, what is the total of marks in all subjects?",
      options: ["350", "300", "400", "280"],
      answer: "350",
      explanation: "Average × Number = 70 × 5 = 350."
    },
    {
      question: "In a pie chart of 360°, English represents 108°. What is the percentage?",
      options: ["30%", "35%", "40%", "25%"],
      answer: "30%",
      explanation: "(108 / 360) × 100 = 30%."
    },
    {
      question: "If the revenue increased by 25% this year from ₹80000, what is the new revenue?",
      options: ["₹100000", "₹95000", "₹105000", "₹110000"],
      answer: "₹100000",
      explanation: "Increase = 25% of ₹80000 = ₹20000, so total = ₹100000."
    },
    {
      question: "A bar graph shows 3 products. If product A sold 1200 units and is 40% of total, what is the total?",
      options: ["3000", "2500", "4000", "2800"],
      answer: "3000",
      explanation: "1200 = 40%, so 100% = 1200 / 0.4 = 3000."
    },
    {
      question: "If the number of visitors increases by 20% each year from 1000, what is the number after 2 years?",
      options: ["1440", "1500", "1400", "1250"],
      answer: "1440",
      explanation: "Year 1: 1000×1.2 = 1200, Year 2: 1200×1.2 = 1440."
    },
    {
      question: "In a bar graph, if Product A = 25%, B = 35%, C = 40%, what is the ratio A:B:C?",
      options: ["5:7:8", "1:2:3", "3:4:5", "5:6:7"],
      answer: "5:7:8",
      explanation: "A:B:C = 25:35:40 = 5:7:8."
    },
    {
      question: "If 25% of students failed, what percent passed?",
      options: ["75%", "85%", "50%", "65%"],
      answer: "75%",
      explanation: "100% - 25% = 75%."
    },
    {
      question: "If the average salary is ₹40000 and 5 employees work, what is the total salary?",
      options: ["₹200000", "₹150000", "₹220000", "₹250000"],
      answer: "₹200000",
      explanation: "40000 × 5 = ₹200000."
    },
    {
      question: "If 3 sectors of a pie chart are 60°, 90°, and 150°, what is the fourth sector in degrees?",
      options: ["60°", "30°", "90°", "45°"],
      answer: "60°",
      explanation: "Total = 360°, so 360 - (60+90+150) = 60°."
    },
    {
        question: "A company’s profits increased from ₹2,00,000 to ₹2,50,000 in a year. What is the percentage increase?",
        options: ["20%", "25%", "30%", "40%"],
        answer: "25%",
        explanation: "Increase = ₹50,000. % Increase = (50,000 / 2,00,000) × 100 = 25%."
      },
      {
        question: "In a bar graph showing the population of 5 cities, City A has 20% of total population of 1,00,000. What is City A’s population?",
        options: ["20,000", "15,000", "25,000", "30,000"],
        answer: "20,000",
        explanation: "20% of 1,00,000 = 20,000."
      },
      {
        question: "If a pie chart shows 72° for a department, what percentage of total is this?",
        options: ["20%", "25%", "15%", "30%"],
        answer: "20%",
        explanation: "Percentage = (72/360) × 100 = 20%."
      },
      {
        question: "A student scored 72, 68, 80, 76 and 84 in 5 subjects. What is the average score?",
        options: ["76", "75", "78", "74"],
        answer: "76",
        explanation: "Sum = 380, Average = 380/5 = 76."
      },
      {
        question: "In a pie chart, the sales for April is 90°, and total annual sales is ₹3,60,000. What is April’s sales?",
        options: ["₹90,000", "₹60,000", "₹1,00,000", "₹75,000"],
        answer: "₹90,000",
        explanation: "Sales = (90/360) × 3,60,000 = ₹90,000."
      },
      {
        question: "If a company's revenue in Q1 was ₹40 lakh, Q2 ₹50 lakh, Q3 ₹45 lakh, Q4 ₹65 lakh, what is the average quarterly revenue?",
        options: ["₹50 lakh", "₹52.5 lakh", "₹48 lakh", "₹55 lakh"],
        answer: "₹50 lakh",
        explanation: "Total = 200 lakh, Average = 200/4 = ₹50 lakh."
      },
      {
        question: "A line graph shows the sales in January = ₹2000 and February = ₹2600. What is the percentage increase?",
        options: ["30%", "25%", "20%", "15%"],
        answer: "30%",
        explanation: "Increase = ₹600. % = (600/2000) × 100 = 30%."
      },
      {
        question: "In a survey, 1200 students chose languages: Hindi 300, English 400, Tamil 500. What % chose Tamil?",
        options: ["41.67%", "33.33%", "50%", "45%"],
        answer: "41.67%",
        explanation: "500/1200 × 100 = 41.67%."
      },
      {
        question: "If total marks in a chart is 600 and Math contributes 150, what percentage is that?",
        options: ["25%", "20%", "30%", "15%"],
        answer: "25%",
        explanation: "150/600 × 100 = 25%."
      },
      {
        question: "A student’s marks increased from 65 to 78. What is the % increase?",
        options: ["20%", "18%", "25%", "15%"],
        answer: "20%",
        explanation: "(13/65) × 100 = 20%."
      },
      {
        question: "A bar chart shows books sold over 4 months: 80, 90, 110, 120. What is the total books sold?",
        options: ["400", "390", "370", "360"],
        answer: "400",
        explanation: "Total = 80+90+110+120 = 400."
      },
      {
        question: "A pie chart shows 120° for IT department. What fraction of the whole is this?",
        options: ["1/3", "1/4", "1/5", "1/2"],
        answer: "1/3",
        explanation: "120°/360° = 1/3."
      },
      {
        question: "In a graph, profit in Jan is ₹15,000, in Feb is ₹18,000. What is the increase?",
        options: ["₹3,000", "₹2,000", "₹1,500", "₹2,500"],
        answer: "₹3,000",
        explanation: "18,000 - 15,000 = ₹3,000."
      },
      {
        question: "A student's score dropped from 85 to 68. What is the % decrease?",
        options: ["20%", "15%", "25%", "20.5%"],
        answer: "20%",
        explanation: "(17/85) × 100 ≈ 20%."
      },
      {
        question: "If total exports are ₹5,00,000 and electronics are 40%, what is electronics export?",
        options: ["₹2,00,000", "₹2,50,000", "₹3,00,000", "₹1,50,000"],
        answer: "₹2,00,000",
        explanation: "40% of ₹5,00,000 = ₹2,00,000."
      },
      {
        question: "If in a pie chart, one sector is 108°, what % does it represent?",
        options: ["30%", "28%", "32%", "35%"],
        answer: "30%",
        explanation: "(108/360) × 100 = 30%."
      },
      {
        question: "In a survey of 1000 people, 600 preferred Tea. What % preferred tea?",
        options: ["60%", "55%", "65%", "70%"],
        answer: "60%",
        explanation: "600/1000 × 100 = 60%."
      },
      {
        question: "If total expenditure is ₹2,40,000 and rent is 1/4, find rent.",
        options: ["₹60,000", "₹50,000", "₹70,000", "₹55,000"],
        answer: "₹60,000",
        explanation: "1/4 of ₹2,40,000 = ₹60,000."
      },
      {
        question: "If income increased from ₹90,000 to ₹1,08,000, what is % increase?",
        options: ["20%", "18%", "15%", "25%"],
        answer: "20%",
        explanation: "Increase = ₹18,000 → (18,000/90,000)×100 = 20%."
      },
      {
        question: "From a pie chart, Food = 90°, Rent = 60°, Others = 210°. What % is Rent?",
        options: ["16.67%", "20%", "25%", "30%"],
        answer: "16.67%",
        explanation: "60°/360° × 100 = 16.67%."
      },
      {
        question: "A table shows employee count: 2019 = 150, 2020 = 180. Increase is?",
        options: ["30", "25", "20", "35"],
        answer: "30",
        explanation: "180 - 150 = 30."
      },
      {
        question: "If item sales in 4 quarters: Q1=₹4000, Q2=₹5000, Q3=₹5500, Q4=₹6500. Total sales?",
        options: ["₹21,000", "₹22,000", "₹20,000", "₹23,000"],
        answer: "₹21,000",
        explanation: "Sum = ₹21,000."
      },
      {
        question: "If 30% of a pie chart is Education, and total budget is ₹10,00,000, what is the education budget?",
        options: ["₹3,00,000", "₹2,50,000", "₹3,50,000", "₹4,00,000"],
        answer: "₹3,00,000",
        explanation: "30% of ₹10,00,000 = ₹3,00,000."
      },
      {
        question: "If monthly sales are: Jan=200, Feb=180, Mar=220. What is average sales?",
        options: ["200", "210", "190", "195"],
        answer: "200",
        explanation: "Total = 600, Average = 600/3 = 200."
      },
      {
        question: "In a bar graph, height of A = 8 cm, B = 6 cm. What is the ratio A:B?",
        options: ["4:3", "3:2", "5:3", "2:1"],
        answer: "4:3",
        explanation: "8:6 = 4:3."
      },
      {
        question: "If 60% prefer online shopping and total surveyed = 500, how many is that?",
        options: ["300", "250", "350", "400"],
        answer: "300",
        explanation: "60% of 500 = 300."
      },
      {
        question: "A pie chart has Travel = 54°, Total Budget = ₹3,60,000. Travel expenses?",
        options: ["₹54,000", "₹45,000", "₹60,000", "₹27,000"],
        answer: "₹54,000",
        explanation: "(54/360)×3,60,000 = ₹54,000."
      },
      {
        question: "If graph shows year-wise profit: 2022 = ₹80k, 2023 = ₹1L, % change?",
        options: ["25%", "20%", "30%", "15%"],
        answer: "25%",
        explanation: "Increase = ₹20k → (20k/80k)×100 = 25%."
      },
      {
        question: "If a student’s marks are 70, 85, 65, 90. What is average?",
        options: ["77.5", "80", "76", "72"],
        answer: "77.5",
        explanation: "Sum = 310, Avg = 310/4 = 77.5."
      },
      {
        question: "Bar graph shows A=120, B=150, C=130. What is the highest?",
        options: ["B", "C", "A", "All same"],
        answer: "B",
        explanation: "150 is highest among the values."
      },
  
    // You can continue this pattern for 30 more questions.
  ];
  
  export default dataInterpretationQuestions