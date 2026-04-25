const profitLossQuestions = [
    {
      question: "A man buys a toy for ₹600 and sells it for ₹750. What is the profit percentage?",
      options: ["20%", "25%", "30%", "15%"],
      answer: "25%",
      explanation: "Profit = 750 - 600 = ₹150; (150/600)*100 = 25% profit."
    },
    {
      question: "If a loss of 20% is incurred on selling an article for ₹800, what was the cost price?",
      options: ["₹1000", "₹950", "₹900", "₹850"],
      answer: "₹1000",
      explanation: "Let CP = x; x - 20% of x = 800 → 0.8x = 800 → x = 1000."
    },
    {
      question: "An item is sold for ₹450 at a profit of 12.5%. What was the cost price?",
      options: ["₹400", "₹420", "₹430", "₹440"],
      answer: "₹400",
      explanation: "Let CP = x; x + 12.5% of x = 450 → 1.125x = 450 → x = 400."
    },
    {
      question: "Selling price of an item is ₹540 and loss is 10%. What is the cost price?",
      options: ["₹600", "₹580", "₹590", "₹550"],
      answer: "₹600",
      explanation: "SP = 90% of CP → 0.9x = 540 → x = 600."
    },
    {
      question: "If a trader sells an item at a 15% loss which he had bought for ₹1200, what is the selling price?",
      options: ["₹1020", "₹1000", "₹1050", "₹990"],
      answer: "₹1020",
      explanation: "SP = 85% of ₹1200 = (85/100)*1200 = ₹1020."
    },
    {
      question: "By selling an article for ₹960, a man loses 4%. Find the cost price.",
      options: ["₹1000", "₹950", "₹970", "₹980"],
      answer: "₹1000",
      explanation: "SP = 96% of CP → 0.96x = 960 → x = 1000."
    },
    {
      question: "Profit earned by selling an article for ₹820 is equal to the loss incurred by selling it for ₹670. What is the cost price?",
      options: ["₹745", "₹750", "₹720", "₹760"],
      answer: "₹745",
      explanation: "Let CP = x; 820 - x = x - 670 → 2x = 1490 → x = 745."
    },
    {
      question: "An article is sold at a profit of 10%. If it had been sold for ₹20 more, the profit would have been 15%. Find the cost price.",
      options: ["₹400", "₹380", "₹420", "₹440"],
      answer: "₹400",
      explanation: "Let CP = x; 10% of x + 20 = 15% of x → 0.1x + 20 = 0.15x → x = 400."
    },
    {
      question: "If the cost price of 20 pens is equal to the selling price of 16 pens, what is the profit percentage?",
      options: ["25%", "20%", "30%", "35%"],
      answer: "25%",
      explanation: "CP of 1 pen = x; SP of 1 pen = (20x/16) = 1.25x → 25% profit."
    },
    {
      question: "A person sold an article for ₹1080 and gained 20%. Find the cost price.",
      options: ["₹880", "₹900", "₹850", "₹870"],
      answer: "₹900",
      explanation: "SP = 120% of CP → 1.2x = 1080 → x = 900."
    },
    {
        question: "A man bought an article for ₹400 and sold it for ₹500. Find the profit percentage.",
        options: ["20%", "25%", "30%", "35%"],
        answer: "25%",
        explanation: "Profit = 500 - 400 = ₹100; (100/400)*100 = 25%."
      },
      {
        question: "If the selling price is ₹240 and the loss is 20%, what was the cost price?",
        options: ["₹300", "₹280", "₹250", "₹200"],
        answer: "₹300",
        explanation: "CP = SP / (1 - Loss%) = 240 / 0.8 = ₹300."
      },
      {
        question: "An item was sold for ₹1,200 with a profit of 20%. Find the cost price.",
        options: ["₹960", "₹1,000", "₹1,050", "₹990"],
        answer: "₹1,000",
        explanation: "CP = SP / (1 + Profit%) = 1200 / 1.2 = ₹1000."
      },
      {
        question: "If a man sells an article at a loss of 10%, which he bought for ₹1,500, what is the selling price?",
        options: ["₹1,350", "₹1,400", "₹1,370", "₹1,380"],
        answer: "₹1,350",
        explanation: "SP = CP × (1 - Loss%) = 1500 × 0.9 = ₹1350."
      },
      {
        question: "A shopkeeper buys 10 pens for ₹150 and sells them at ₹20 each. What is the profit percentage?",
        options: ["20%", "25%", "30%", "33.33%"],
        answer: "33.33%",
        explanation: "SP = ₹200; Profit = 200 - 150 = ₹50; (50/150)×100 = 33.33%."
      },
      {
        question: "If a trader gains 20% by selling an article for ₹600, what is the cost price?",
        options: ["₹480", "₹500", "₹520", "₹550"],
        answer: "₹500",
        explanation: "CP = SP / (1 + Profit%) = 600 / 1.2 = ₹500."
      },
      {
        question: "A loss of 5% was incurred by selling an article for ₹950. Find the cost price.",
        options: ["₹1,000", "₹970", "₹980", "₹990"],
        answer: "₹1,000",
        explanation: "CP = SP / (1 - Loss%) = 950 / 0.95 = ₹1000."
      },
      {
        question: "If cost price is ₹400 and profit is 10%, then the selling price is?",
        options: ["₹420", "₹430", "₹440", "₹450"],
        answer: "₹440",
        explanation: "SP = CP × (1 + Profit%) = 400 × 1.1 = ₹440."
      },
      {
        question: "A seller marked an item at ₹750 and gave a discount of 20%. Find the selling price.",
        options: ["₹600", "₹620", "₹580", "₹650"],
        answer: "₹600",
        explanation: "SP = 750 - (20% of 750) = 750 - 150 = ₹600."
      },
      {
        question: "An article was bought at ₹1,200 and sold at ₹1,500. What is the profit percentage?",
        options: ["20%", "25%", "30%", "35%"],
        answer: "25%",
        explanation: "Profit = 1500 - 1200 = ₹300; (300/1200)×100 = 25%."
      },
      {
        question: "A man buys an article for ₹2500 and sells it at a loss of 4%. What is the selling price?",
        options: ["₹2400", "₹2450", "₹2390", "₹2375"],
        answer: "₹2400",
        explanation: "Loss = 4% of 2500 = ₹100, so SP = 2500 - 100 = ₹2400."
      },
      {
        question: "If a man sells an article at 10% profit, which he bought for ₹5400, what is the selling price?",
        options: ["₹5940", "₹5840", "₹5900", "₹6000"],
        answer: "₹5940",
        explanation: "Profit = 10% of 5400 = ₹540, SP = 5400 + 540 = ₹5940."
      },
      {
        question: "A vendor sells an item at 20% profit. If the cost price was ₹300, find the selling price.",
        options: ["₹320", "₹350", "₹360", "₹380"],
        answer: "₹360",
        explanation: "Profit = 20% of 300 = ₹60; SP = 300 + 60 = ₹360."
      },
      {
        question: "An article is sold at ₹540 after allowing a discount of 10%. Find the marked price.",
        options: ["₹600", "₹580", "₹590", "₹620"],
        answer: "₹600",
        explanation: "Let MP be x; x - 10% of x = 540 → 0.9x = 540 → x = ₹600."
      },
      {
        question: "A man earns 25% profit by selling a shirt for ₹500. What was the cost price?",
        options: ["₹400", "₹420", "₹440", "₹450"],
        answer: "₹400",
        explanation: "CP = SP / (1 + Profit%) = 500 / 1.25 = ₹400."
      },
      {
        question: "A trader sells an item at 15% loss. If the cost price is ₹850, find the selling price.",
        options: ["₹722.5", "₹750", "₹740", "₹765"],
        answer: "₹722.5",
        explanation: "Loss = 15% of 850 = ₹127.5; SP = 850 - 127.5 = ₹722.5."
      },
      {
        question: "If the cost price of 12 pens is equal to the selling price of 10 pens, what is the profit percent?",
        options: ["16.67%", "20%", "25%", "15%"],
        answer: "20%",
        explanation: "SP of 1 pen = CP of 1.2 pens → profit% = (0.2/1)×100 = 20%."
      },
      {
        question: "On selling an article for ₹930, a shopkeeper suffers a loss of 7%. What was the cost price?",
        options: ["₹1000", "₹980", "₹950", "₹960"],
        answer: "₹1000",
        explanation: "CP = SP / (1 - loss%) = 930 / 0.93 = ₹1000."
      },
      {
        question: "An article is marked at ₹1500 and sold for ₹1200. What is the discount percentage?",
        options: ["15%", "20%", "25%", "30%"],
        answer: "20%",
        explanation: "Discount = 1500 - 1200 = ₹300; % = (300/1500)×100 = 20%."
      },
      {
        question: "If profit% and loss% on two items are equal, and the selling prices are also equal, then overall result is:",
        options: ["Loss", "Profit", "No profit no loss", "Can't say"],
        answer: "Loss",
        explanation: "Equal profit and loss % on same SP always results in overall loss."
      },
      {
        question: "A man buys a chair for ₹500 and sells it for ₹600. Find the profit percentage.",
        options: ["10%", "15%", "20%", "25%"],
        answer: "20%",
        explanation: "Profit = 600 - 500 = ₹100; (100/500)*100 = 20%"
      },
      {
        question: "If the cost price of 15 articles is equal to the selling price of 10 articles, what is the profit percentage?",
        options: ["40%", "50%", "60%", "66.67%"],
        answer: "50%",
        explanation: "Let CP of 1 article = ₹1; CP of 15 = ₹15; SP of 10 = ₹15 ⇒ SP of 1 = ₹1.5 ⇒ Profit = 0.5 ⇒ (0.5/1)*100 = 50%"
      },
      {
        question: "A man sells two articles for ₹500 each. On one he gains 25% and on the other he loses 25%. What is the overall gain/loss?",
        options: ["Gain 6.25%", "Loss 6.25%", "Gain 12.5%", "No profit no loss"],
        answer: "Loss 6.25%",
        explanation: "This is a classic case: overall loss = (x²/100)% = (25²/100)% = 6.25%"
      },
      {
        question: "If a product is sold at a 10% loss instead of a 10% gain, the seller loses ₹20 more. What is the cost price?",
        options: ["₹100", "₹200", "₹250", "₹300"],
        answer: "₹200",
        explanation: "Difference in % = 20%; 20% of CP = 20 ⇒ CP = 100"
      },
      {
        question: "A man buys an article at 20% discount on the marked price and sells it at 10% premium on the marked price. What is his profit %?",
        options: ["20%", "30%", "37.5%", "40%"],
        answer: "37.5%",
        explanation: "Let MP = ₹100; CP = ₹80; SP = ₹110 ⇒ Profit = ₹30 ⇒ (30/80)*100 = 37.5%"
      },
      {
        question: "By selling an article for ₹144, a man gains 20%. What is the cost price?",
        options: ["₹100", "₹110", "₹120", "₹130"],
        answer: "₹120",
        explanation: "CP = SP / (1 + Gain%) = 144 / 1.2 = ₹120"
      },
      {
        question: "The cost price of an article is ₹240. To gain 25%, at what price should it be sold?",
        options: ["₹250", "₹260", "₹270", "₹300"],
        answer: "₹300",
        explanation: "SP = CP × (1 + Gain%) = 240 × 1.25 = ₹300"
      },
      {
        question: "A shopkeeper marks an article at ₹600 and allows a discount of 20%. He still makes a profit of 20%. Find the cost price.",
        options: ["₹400", "₹420", "₹450", "₹480"],
        answer: "₹400",
        explanation: "SP = 600 × 0.8 = ₹480; Profit = 20% ⇒ CP = 480 / 1.2 = ₹400"
      },
      {
        question: "If an article is sold at a loss of 10%, and its cost price is ₹500, what is the selling price?",
        options: ["₹450", "₹460", "₹470", "₹480"],
        answer: "₹450",
        explanation: "SP = CP × (1 - Loss%) = 500 × 0.9 = ₹450"
      },
      {
        question: "A man gains 5% by selling a watch for ₹840. What would be the gain/loss % if it were sold for ₹800?",
        options: ["Loss 1%", "Loss 2%", "Loss 3%", "Loss 4%"],
        answer: "Loss 1%",
        explanation: "CP = 840 / 1.05 = ₹800; selling at ₹800 = no gain/loss"
      },
      {
        question: "A man buys a chair for ₹720 and sells it at a loss of 25%. What is the selling price?",
        options: ["₹540", "₹600", "₹650", "₹680"],
        answer: "₹540",
        explanation: "25% of 720 = 180; Selling Price = 720 - 180 = ₹540"
      },
      {
        question: "If an article is sold at a gain of 15% instead of a loss of 15%, it would have fetched ₹48 more. Find the cost price.",
        options: ["₹160", "₹180", "₹200", "₹220"],
        answer: "₹160",
        explanation: "Difference = 15% + 15% = 30% of CP; So, 30% of CP = ₹48 → CP = ₹160"
      },
      {
        question: "An article is sold for ₹500 at a profit of 25%. What is the cost price?",
        options: ["₹375", "₹400", "₹425", "₹450"],
        answer: "₹400",
        explanation: "CP = SP / (1 + Profit%) = 500 / 1.25 = ₹400"
      },
      {
        question: "If the cost price of 15 articles is equal to the selling price of 12 articles, find the profit percentage.",
        options: ["20%", "25%", "30%", "35%"],
        answer: "25%",
        explanation: "Profit% = (3/12) × 100 = 25%"
      },
      {
        question: "A man gains 20% by selling a chair for ₹240. What is the cost price?",
        options: ["₹190", "₹200", "₹210", "₹220"],
        answer: "₹200",
        explanation: "CP = SP / (1 + Profit%) = 240 / 1.20 = ₹200"
      },
      {
        question: "A shopkeeper allows a discount of 10% and still gains 20%. Find the marked price of an article whose cost price is ₹450.",
        options: ["₹500", "₹600", "₹625", "₹675"],
        answer: "₹625",
        explanation: "Let MP be x → SP = x - 10% = 0.9x → 0.9x = 450 × 1.20 = 540 → x = 600"
      },
      {
        question: "A trader marks his goods 20% above the cost price and allows a discount of 10%. What is the profit or loss percent?",
        options: ["8%", "10%", "12%", "15%"],
        answer: "8%",
        explanation: "Net gain = 20% - (10% of 120%) = 20% - 12% = 8%"
      },
      {
        question: "If a product is sold at a 10% profit and the cost price is ₹900, what is the selling price?",
        options: ["₹990", "₹950", "₹1000", "₹980"],
        answer: "₹990",
        explanation: "SP = CP × (1 + Profit%) = 900 × 1.10 = ₹990"
      },
      {
        question: "A person sells two similar items — one at 20% gain and another at 20% loss. What is the overall gain or loss percentage?",
        options: ["No gain, no loss", "2% gain", "4% loss", "4% gain"],
        answer: "4% loss",
        explanation: "Overall Loss = (20² / 100)% = 400 / 100 = 4%"
      },
      {
        question: "A man sells an article at a loss of 10%. If he had sold it for ₹60 more, he would have gained 5%. What is the cost price?",
        options: ["₹400", "₹500", "₹600", "₹700"],
        answer: "₹400",
        explanation: "Difference in % = 15%; So, 15% of CP = ₹60 → CP = 60 / 0.15 = ₹400"
      },
      {
        question: "If the cost price of 15 articles is equal to the selling price of 12 articles, what is the profit percentage?",
        options: ["20%", "25%", "30%", "15%"],
        answer: "25%",
        explanation: "SP of 12 = CP of 15 ⇒ SP per unit = 15/12 × CP ⇒ Profit% = (15-12)/12 × 100 = 25%"
      },
      {
        question: "A shopkeeper sells an article at a loss of 10%. If the selling price is Rs. 450, what was the cost price?",
        options: ["Rs. 500", "Rs. 475", "Rs. 460", "Rs. 490"],
        answer: "Rs. 500",
        explanation: "SP = 90% of CP ⇒ CP = 450 × 100/90 = Rs. 500"
      },
      {
        question: "If an article is sold at 25% profit, then its selling price is Rs. 250. What is the cost price?",
        options: ["Rs. 200", "Rs. 220", "Rs. 225", "Rs. 240"],
        answer: "Rs. 200",
        explanation: "SP = CP × 1.25 ⇒ CP = 250 / 1.25 = Rs. 200"
      },
      {
        question: "What is the profit percentage if a product is bought for Rs. 800 and sold for Rs. 1000?",
        options: ["20%", "25%", "30%", "15%"],
        answer: "25%",
        explanation: "Profit = 1000 - 800 = 200; Profit% = 200/800 × 100 = 25%"
      },
      {
        question: "If a man buys 10 kg of sugar at Rs. 15 per kg and sells it at Rs. 18 per kg, what is his profit percentage?",
        options: ["15%", "18%", "20%", "25%"],
        answer: "20%",
        explanation: "Profit per kg = 3; Profit% = 3/15 × 100 = 20%"
      },
      {
        question: "A fruit seller bought apples at Rs. 25 per dozen and sold them at Rs. 30 per dozen. Find the profit percentage.",
        options: ["16.67%", "20%", "25%", "18%"],
        answer: "20%",
        explanation: "Profit = 5; Profit% = 5/25 × 100 = 20%"
      },
      {
        question: "A person bought a watch for Rs. 1200 and sold it for Rs. 900. What is the loss percentage?",
        options: ["20%", "25%", "30%", "15%"],
        answer: "25%",
        explanation: "Loss = 300; Loss% = 300/1200 × 100 = 25%"
      },
      {
        question: "Selling price of an article is Rs. 680 and the loss is 15%. What is the cost price?",
        options: ["Rs. 800", "Rs. 775", "Rs. 720", "Rs. 700"],
        answer: "Rs. 800",
        explanation: "SP = 85% of CP ⇒ CP = 680 × 100/85 = Rs. 800"
      },
      {
        question: "If a shopkeeper sells goods worth Rs. 1000 at 10% profit, what is the cost price?",
        options: ["Rs. 900", "Rs. 950", "Rs. 920", "Rs. 870"],
        answer: "Rs. 909.09",
        explanation: "SP = 110% of CP ⇒ CP = 1000 × 100/110 = Rs. 909.09"
      },
      {
        question: "An article is sold for Rs. 540 at a loss of 10%. What should be the selling price to gain 10%?",
        options: ["Rs. 660", "Rs. 648", "Rs. 600", "Rs. 660"],
        answer: "Rs. 660",
        explanation: "CP = 540 × 100/90 = 600; New SP = 600 × 110/100 = Rs. 660"
      },
  ];

  export default profitLossQuestions;