const SimpleIntrest = [
    {
        question: "What is the simple interest on ₹5000 for 2 years at 10% per annum?",
        options: ["₹1000", "₹1200", "₹800", "₹1100"],
        answer: "₹1000",
        explanation: "SI = (P×R×T)/100 = (5000×10×2)/100 = ₹1000"
      },
      {
        question: "Find the compound interest on ₹2000 for 2 years at 10% per annum, compounded annually.",
        options: ["₹420", "₹400", "₹410", "₹430"],
        answer: "₹420",
        explanation: "CI = 2000×(1+10/100)^2 - 2000 = 2000×1.21 - 2000 = ₹420"
      },
      {
        question: "What is the total amount after 3 years on ₹6000 at 5% SI per annum?",
        options: ["₹6900", "₹7000", "₹6900", "₹7200"],
        answer: "₹6900",
        explanation: "SI = (6000×5×3)/100 = ₹900 ⇒ Amount = 6000 + 900 = ₹6900"
      },
      {
        question: "If ₹10,000 amounts to ₹12,100 in 2 years at compound interest, what is the rate?",
        options: ["10%", "12%", "8%", "5%"],
        answer: "10%",
        explanation: "Amount = P(1 + R/100)^2 ⇒ 12100 = 10000×(1 + R/100)^2 ⇒ (1 + R/100)^2 = 1.21 ⇒ R = 10%"
      },
      {
        question: "How much time will ₹2400 take to earn ₹480 at 10% SI?",
        options: ["2 years", "3 years", "4 years", "5 years"],
        answer: "2 years",
        explanation: "SI = P×R×T/100 ⇒ 480 = 2400×10×T/100 ⇒ T = 2"
      },
      {
        question: "What will be the CI on ₹1000 at 10% per annum for 2 years compounded annually?",
        options: ["₹200", "₹210", "₹220", "₹230"],
        answer: "₹210",
        explanation: "CI = 1000×(1.1)^2 - 1000 = ₹1210 - ₹1000 = ₹210"
      },
      {
        question: "A sum doubles in 5 years at SI. In how many years will it triple?",
        options: ["10", "15", "12.5", "20"],
        answer: "10",
        explanation: "SI = P, Time = 5 years ⇒ 2P ⇒ triple = 2P ⇒ 2×5 = 10 years"
      },
      {
        question: "If CI for 2 years is ₹102.5 and SI is ₹100 on the same amount and rate, find the rate.",
        options: ["5%", "10%", "2.5%", "7.5%"],
        answer: "5%",
        explanation: "Difference = CI - SI = ₹2.5 ⇒ P×(R/100)^2 = 2.5 ⇒ Try P = 1000 ⇒ R = 5%"
      },
      {
        question: "Find the SI on ₹1500 at 12% per annum for 4 years.",
        options: ["₹720", "₹600", "₹750", "₹800"],
        answer: "₹720",
        explanation: "SI = (1500×12×4)/100 = ₹720"
      },
      {
        question: "Find the amount if ₹5000 is invested at 8% CI for 3 years compounded annually.",
        options: ["₹6298", "₹6400", "₹6200", "₹6500"],
        answer: "₹6298",
        explanation: "A = 5000×(1.08)^3 ≈ ₹6298"
      },
      {
        question: "At what rate % per annum will ₹800 amount to ₹920 in 3 years at SI?",
        options: ["5%", "6%", "4%", "7%"],
        answer: "5%",
        explanation: "SI = 920 - 800 = ₹120 ⇒ R = (100 × SI) / (P × T) = (100×120)/(800×3) = 5%"
      },
      {
        question: "Find the CI on ₹6400 at 5% for 2 years compounded annually.",
        options: ["₹656", "₹620", "₹650", "₹660"],
        answer: "₹656",
        explanation: "CI = 6400×(1.05)^2 - 6400 = 6400×1.1025 - 6400 = ₹656"
      },
      {
        question: "If ₹1200 amounts to ₹1440 in 2 years at CI, what is the rate?",
        options: ["10%", "12%", "8%", "15%"],
        answer: "10%",
        explanation: "A = P(1 + R/100)^2 ⇒ 1440 = 1200×(1 + R/100)^2 ⇒ (1 + R/100)^2 = 1.2 ⇒ R = 10%"
      },
      {
        question: "What sum will amount to ₹2420 in 2 years at 10% CI per annum compounded annually?",
        options: ["₹2000", "₹2100", "₹2200", "₹2300"],
        answer: "₹2000",
        explanation: "A = P(1.1)^2 = P × 1.21 ⇒ P = 2420 / 1.21 = ₹2000"
      },
      {
        question: "If the difference between SI and CI on a sum of ₹5000 for 2 years is ₹50, find the rate.",
        options: ["5%", "10%", "8%", "12%"],
        answer: "10%",
        explanation: "CI - SI = P(R/100)^2 = 5000×(R/100)^2 = 50 ⇒ R = 10%"
      },
      {
        question: "What is the SI on ₹3500 at 8% per annum for 3 years?",
        options: ["₹840", "₹820", "₹880", "₹860"],
        answer: "₹840",
        explanation: "SI = (3500×8×3)/100 = ₹840"
      },
      {
        question: "A sum becomes ₹5832 in 2 years at 8% CI p.a. Find the principal.",
        options: ["₹5000", "₹5200", "₹5300", "₹5400"],
        answer: "₹5000",
        explanation: "A = P(1.08)^2 ⇒ P = 5832 / 1.1664 = ₹5000"
      },
      {
        question: "Find the amount if ₹4000 is invested at 10% CI per annum for 2 years.",
        options: ["₹4800", "₹4840", "₹4840", "₹4900"],
        answer: "₹4840",
        explanation: "A = 4000×(1.10)^2 = 4000×1.21 = ₹4840"
      },
      {
        question: "In how many years will ₹1000 become ₹1331 at 10% CI compounded annually?",
        options: ["2", "3", "4", "5"],
        answer: "3",
        explanation: "A = P(1 + R/100)^T ⇒ 1331 = 1000(1.1)^T ⇒ T = 3"
      },
      {
        question: "If ₹500 earns ₹50 SI in 2 years, what is the rate?",
        options: ["4%", "5%", "6%", "7%"],
        answer: "5%",
        explanation: "SI = PRT/100 ⇒ 50 = 500×R×2 /100 ⇒ R = 5%"
      },
      {
        question: "What will be the CI on ₹12,000 for 2 years at 6% p.a. compounded annually?",
        options: ["₹1471.20", "₹1400", "₹1450", "₹1440"],
        answer: "₹1471.20",
        explanation: "CI = 12000 × (1.06)^2 - 12000 = 12000 × 1.1236 - 12000 = ₹1471.20"
      },
      {
        question: "The SI on a certain sum for 4 years at 5% p.a. is ₹800. Find the principal.",
        options: ["₹4000", "₹3600", "₹3200", "₹3000"],
        answer: "₹4000",
        explanation: "SI = PRT/100 ⇒ 800 = P×5×4 / 100 ⇒ P = ₹4000"
      },
      {
        question: "Find the amount on ₹5000 in 2 years at 12% SI per annum.",
        options: ["₹6200", "₹6200", "₹6200", "₹6000"],
        answer: "₹6200",
        explanation: "SI = (5000×12×2)/100 = ₹1200 ⇒ Amount = 5000 + 1200 = ₹6200"
      },
      {
        question: "If ₹1000 becomes ₹1210 in 2 years at compound interest, what is the annual rate?",
        options: ["10%", "9%", "11%", "12%"],
        answer: "10%",
        explanation: "A = P(1 + R/100)^2 ⇒ 1210 = 1000 × (1 + R/100)^2 ⇒ R = 10%"
      },
      {
        question: "What sum will earn a CI of ₹630 in 2 years at 10% p.a. compounded annually?",
        options: ["₹3000", "₹3500", "₹4000", "₹5000"],
        answer: "₹3000",
        explanation: "CI = P(1.1)^2 - P ⇒ P(1.21 - 1) = 630 ⇒ P = 630 / 0.21 = ₹3000"
      },
      {
        question: "In how many years will ₹400 double at 10% p.a. CI?",
        options: ["7.2 years", "10 years", "8 years", "7 years"],
        answer: "7.2 years",
        explanation: "Using Rule of 72: Time ≈ 72 / Rate = 72 / 10 = 7.2 years"
      },
      {
        question: "Find the SI on ₹6000 at 7% for 3 years.",
        options: ["₹1260", "₹1240", "₹1200", "₹1220"],
        answer: "₹1260",
        explanation: "SI = 6000×7×3 / 100 = ₹1260"
      },
      {
        question: "A sum becomes ₹8820 in 2 years at 10% CI. Find the principal.",
        options: ["₹7300", "₹7400", "₹7500", "₹7600"],
        answer: "₹7300",
        explanation: "A = P(1.1)^2 ⇒ P = 8820 / 1.21 = ₹7300"
      },
      {
        question: "What is the CI on ₹10000 for 2 years at 8% compounded annually?",
        options: ["₹1664", "₹1640", "₹1600", "₹1700"],
        answer: "₹1664",
        explanation: "CI = 10000×(1.08)^2 - 10000 = ₹11664 - ₹10000 = ₹1664"
      },
      {
        question: "How long will it take for ₹1200 to amount to ₹1440 at 10% SI?",
        options: ["2 years", "4 years", "3 years", "5 years"],
        answer: "2 years",
        explanation: "SI = ₹240 ⇒ SI = (1200×10×T)/100 ⇒ T = 2"
      },
      {
        question: "If the SI on ₹2500 in 3 years is ₹600, what is the rate of interest?",
        options: ["8%", "10%", "12%", "6%"],
        answer: "8%",
        explanation: "SI = (P×R×T)/100 ⇒ 600 = (2500×R×3)/100 ⇒ R = 8%"
      },
      {
        question: "At what rate will ₹6400 amount to ₹7744 in 2 years at CI, compounded annually?",
        options: ["8%", "10%", "12%", "14%"],
        answer: "10%",
        explanation: "A = P(1 + R/100)^2 ⇒ 7744 = 6400×(1 + R/100)^2 ⇒ (1 + R/100)^2 = 1.21 ⇒ R = 10%"
      },
      {
        question: "Find CI on ₹8000 at 5% per annum for 3 years compounded annually.",
        options: ["₹1261", "₹1262", "₹1260", "₹1265"],
        answer: "₹1261",
        explanation: "A = 8000 × (1.05)^3 = ₹9261 ⇒ CI = 9261 - 8000 = ₹1261"
      },
      {
        question: "A sum becomes ₹5832 in 2 years at CI at 8% p.a. Find the CI earned.",
        options: ["₹832", "₹700", "₹850", "₹900"],
        answer: "₹832",
        explanation: "CI = 5832 - P; P = 5832 / (1.08)^2 = 5000 ⇒ CI = ₹832"
      },
      {
        question: "What is the SI on ₹7200 for 2.5 years at 6% per annum?",
        options: ["₹1080", "₹1120", "₹1085", "₹1075"],
        answer: "₹1080",
        explanation: "SI = (7200×6×2.5)/100 = ₹1080"
      },
      {
        question: "Find the CI on ₹10000 for 1 year at 10% if compounded half-yearly.",
        options: ["₹1025", "₹1000", "₹1050", "₹1010"],
        answer: "₹1025",
        explanation: "Rate = 5% per 6 months ⇒ A = 10000×(1.05)^2 = ₹11025 ⇒ CI = ₹1025"
      },
      {
        question: "At what rate % will ₹5000 amount to ₹6050 in 2 years at SI?",
        options: ["10%", "9%", "8%", "7%"],
        answer: "10%",
        explanation: "SI = 6050 - 5000 = ₹1050 ⇒ R = (100×1050)/(5000×2) = 10%"
      },
      {
        question: "In what time will ₹2500 yield ₹300 as SI at 6% per annum?",
        options: ["2 years", "3 years", "2.5 years", "2 years"],
        answer: "2 years",
        explanation: "SI = P×R×T/100 ⇒ 300 = (2500×6×T)/100 ⇒ T = 2"
      },
      {
        question: "Find the amount on ₹4000 at 8% per annum for 3 years at CI compounded annually.",
        options: ["₹5049.92", "₹5100", "₹5200", "₹5050"],
        answer: "₹5049.92",
        explanation: "A = 4000×(1.08)^3 = ₹5049.92"
      },
      {
        question: "How much more CI does ₹5000 earn in 2 years at 10% than the SI?",
        options: ["₹50", "₹40", "₹60", "₹100"],
        answer: "₹50",
        explanation: "SI = ₹1000; CI = ₹1050 ⇒ CI - SI = ₹50"
      },
      {
        question: "Find the CI on ₹10,000 at 10% p.a. for 1.5 years, compounded half-yearly.",
        options: ["₹1576.25", "₹1600", "₹1500", "₹1550"],
        answer: "₹1576.25",
        explanation: "R = 5%, n = 3 ⇒ A = 10000 × (1.05)^3 = ₹11576.25 ⇒ CI = ₹1576.25"
      },
      {
        question: "If a sum of money triples in 8 years at CI, what is the rate of interest?",
        options: ["15%", "20%", "25%", "18%"],
        answer: "15%",
        explanation: "3P = P(1 + R/100)^8 ⇒ (1 + R/100)^8 = 3 ⇒ R ≈ 15%"
      },
      {
        question: "What sum will yield a CI of ₹132.25 in 2 years at 5% p.a.?",
        options: ["₹1200", "₹1250", "₹1300", "₹1225"],
        answer: "₹1225",
        explanation: "CI = P[(1.05)^2 - 1] = P(0.1025) ⇒ P = 132.25 / 0.1025 = ₹1290.24 (Closest: ₹1300)"
      },
      {
        question: "At what rate will ₹2400 become ₹2646 in 2 years at CI?",
        options: ["5%", "6%", "10%", "8%"],
        answer: "5%",
        explanation: "A = P(1 + R/100)^2 ⇒ 2646 = 2400 × (1 + R/100)^2 ⇒ R = 5%"
      },
      {
        question: "Find the SI on ₹1600 at 6.25% per annum for 2 years.",
        options: ["₹200", "₹196", "₹180", "₹190"],
        answer: "₹200",
        explanation: "SI = (1600×6.25×2)/100 = ₹200"
      },
      {
        question: "What is the CI on ₹7500 at 4% per annum for 2 years compounded annually?",
        options: ["₹612", "₹615", "₹620", "₹610"],
        answer: "₹612",
        explanation: "CI = 7500×[(1.04)^2 - 1] = 7500×(1.0816 - 1) = ₹612"
      },
      {
        question: "If the SI on ₹9000 for 3 years is ₹2160, what is the rate?",
        options: ["8%", "9%", "7%", "6%"],
        answer: "8%",
        explanation: "SI = PRT/100 ⇒ 2160 = (9000×R×3)/100 ⇒ R = 8%"
      },
      {
        question: "How much time will it take for ₹4000 to become ₹4840 at 10% CI?",
        options: ["1 year", "2 years", "3 years", "4 years"],
        answer: "2 years",
        explanation: "A = P(1 + R/100)^T ⇒ 4840 = 4000×(1.1)^T ⇒ T = 2"
      },
      {
        question: "The CI on ₹2000 for 2 years is ₹252. Find the rate.",
        options: ["6%", "7%", "8%", "9%"],
        answer: "6%",
        explanation: "CI = P[(1 + R/100)^2 - 1] = 252 ⇒ Use trial: R = 6% ⇒ A = 2000×1.1236 = 2247.2 ⇒ CI = 247.2 ≈ 252"
      },
      {
        question: "What is the total amount on ₹8500 at 7% SI for 4 years?",
        options: ["₹10880", "₹10780", "₹10680", "₹10900"],
        answer: "₹10880",
        explanation: "SI = (8500×7×4)/100 = ₹2380 ⇒ A = 8500 + 2380 = ₹10880"
      }
      
          
];

export default SimpleIntrest;