const readingComprehensionQuestions = [
    {
      passage: "The internet has transformed the way businesses operate. From e-commerce to digital marketing, companies now rely heavily on technology to reach their customers.",
      question: "What is the main idea of the passage?",
      options: [
        "The internet is harmful to businesses",
        "The internet has changed business operations",
        "Technology is not important for companies",
        "Digital marketing is disappearing"
      ],
      answer: "The internet has changed business operations",
      explanation: "The passage highlights how internet and technology have transformed business models."
    },
    {
      passage: "Renewable energy sources like solar and wind are gaining popularity as the world looks for sustainable alternatives to fossil fuels.",
      question: "Why are renewable energy sources gaining popularity?",
      options: [
        "They are cheaper than fossil fuels",
        "They are sustainable alternatives",
        "They are less efficient",
        "They are easier to use"
      ],
      answer: "They are sustainable alternatives",
      explanation: "The passage clearly mentions sustainability as the reason."
    },
    {
      passage: "The rise of remote work has allowed employees to balance their personal and professional lives more effectively, though it has also created challenges in communication.",
      question: "What is one challenge of remote work mentioned in the passage?",
      options: [
        "Increased salaries",
        "Reduced productivity",
        "Communication issues",
        "No work-life balance"
      ],
      answer: "Communication issues",
      explanation: "The passage highlights communication challenges as a drawback of remote work."
    },
    {
      passage: "Global warming is causing sea levels to rise, threatening coastal cities around the world.",
      question: "Which of the following is an effect of global warming mentioned?",
      options: [
        "Population growth",
        "Sea levels rising",
        "Increased employment",
        "Better climate"
      ],
      answer: "Sea levels rising",
      explanation: "The passage directly links global warming to rising sea levels."
    },
    {
      passage: "Reading books regularly helps improve vocabulary, concentration, and analytical skills.",
      question: "Which of the following is NOT mentioned as a benefit of reading?",
      options: [
        "Better vocabulary",
        "Improved concentration",
        "Enhanced analytical skills",
        "Better physical health"
      ],
      answer: "Better physical health",
      explanation: "The passage only mentions mental benefits of reading."
    },
    {
      passage: "Many companies are now using artificial intelligence to improve customer service and predict consumer behavior.",
      question: "How are companies using AI according to the passage?",
      options: [
        "To replace employees",
        "To improve customer service",
        "To reduce product quality",
        "To avoid technology"
      ],
      answer: "To improve customer service",
      explanation: "The passage highlights AI’s role in customer service and prediction."
    },
    {
      passage: "Water scarcity is becoming a major issue in many parts of the world due to climate change and population growth.",
      question: "Which two factors are causing water scarcity?",
      options: [
        "Climate change and population growth",
        "Technology and education",
        "Deforestation and tourism",
        "Industry and transport"
      ],
      answer: "Climate change and population growth",
      explanation: "The passage directly attributes water scarcity to these two factors."
    },
    {
      passage: "Online education platforms are giving students the flexibility to learn at their own pace, though lack of discipline can be a drawback.",
      question: "What is the drawback of online education mentioned?",
      options: [
        "High cost",
        "Lack of discipline",
        "Limited content",
        "Poor technology"
      ],
      answer: "Lack of discipline",
      explanation: "The passage mentions lack of discipline as the main drawback."
    },
    {
      passage: "Space exploration has led to technological innovations that have practical applications on Earth, such as satellite communication.",
      question: "What is one benefit of space exploration mentioned?",
      options: [
        "Satellite communication",
        "Increased pollution",
        "Global warming",
        "Fewer scientists"
      ],
      answer: "Satellite communication",
      explanation: "The passage gives satellite communication as an Earth benefit."
    },
    {
      passage: "Exercise not only helps maintain physical fitness but also reduces stress and improves mental health.",
      question: "According to the passage, exercise helps with?",
      options: [
        "Only physical health",
        "Only mental health",
        "Both physical and mental health",
        "Neither physical nor mental health"
      ],
      answer: "Both physical and mental health",
      explanation: "The passage clearly mentions both benefits of exercise."
    },
    {
        passage: "Electric vehicles are becoming popular as governments push for cleaner transportation to reduce air pollution.",
        question: "Why are electric vehicles gaining popularity?",
        options: ["They are faster", "They reduce air pollution", "They are cheaper", "They don’t need maintenance"],
        answer: "They reduce air pollution",
        explanation: "The passage highlights clean transportation as the reason."
      },
      {
        passage: "Social media has made it easier for people to connect globally, but it has also raised concerns about privacy.",
        question: "What concern is mentioned about social media?",
        options: ["High costs", "Privacy issues", "Limited reach", "No global impact"],
        answer: "Privacy issues",
        explanation: "The passage mentions privacy as a drawback."
      },
      {
        passage: "The invention of the printing press in the 15th century made books more accessible and spread knowledge widely.",
        question: "What was the major impact of the printing press?",
        options: ["It increased book prices", "It made books accessible", "It limited knowledge", "It reduced literacy"],
        answer: "It made books accessible",
        explanation: "The passage states that books became accessible and knowledge spread."
      },
      {
        passage: "Climate change is increasing the frequency of natural disasters such as floods, hurricanes, and wildfires.",
        question: "Which of these is NOT mentioned as a natural disaster caused by climate change?",
        options: ["Floods", "Hurricanes", "Wildfires", "Earthquakes"],
        answer: "Earthquakes",
        explanation: "The passage lists floods, hurricanes, wildfires but not earthquakes."
      },
      {
        passage: "Vaccines have played a crucial role in eradicating diseases like smallpox and controlling polio worldwide.",
        question: "Which disease was eradicated due to vaccines?",
        options: ["Polio", "Smallpox", "Malaria", "Covid-19"],
        answer: "Smallpox",
        explanation: "The passage directly states smallpox was eradicated."
      },
      {
        passage: "The Great Wall of China was originally built to protect Chinese states from invasions.",
        question: "Why was the Great Wall of China built?",
        options: ["For trade", "For tourism", "For protection", "For agriculture"],
        answer: "For protection",
        explanation: "The passage says it was built for defense against invasions."
      },
      {
        passage: "Teamwork in organizations improves efficiency, encourages creativity, and helps in achieving goals faster.",
        question: "Which of the following is NOT mentioned as a benefit of teamwork?",
        options: ["Efficiency", "Creativity", "Goal achievement", "Higher salary"],
        answer: "Higher salary",
        explanation: "The passage doesn’t mention salary."
      },
      {
        passage: "Plastic pollution is harming marine life, as animals mistake plastic for food and often die as a result.",
        question: "How does plastic pollution harm marine life?",
        options: ["By blocking sunlight", "By reducing oxygen", "By being mistaken as food", "By heating oceans"],
        answer: "By being mistaken as food",
        explanation: "The passage explains animals eat plastic mistaking it for food."
      },
      {
        passage: "Time management is a key skill that allows individuals to complete tasks efficiently and reduce stress.",
        question: "What is one benefit of time management?",
        options: ["More income", "Reduced stress", "More holidays", "Less work"],
        answer: "Reduced stress",
        explanation: "The passage mentions reduced stress as a benefit."
      },
      {
        passage: "Albert Einstein developed the theory of relativity, which revolutionized the understanding of space and time.",
        question: "What did Einstein develop?",
        options: ["Quantum theory", "Theory of relativity", "Theory of evolution", "Periodic table"],
        answer: "Theory of relativity",
        explanation: "The passage directly mentions Einstein’s contribution."
      }
    ];
    
    // Batch 3: Q21–Q30
    const readingComprehensionQuestions3 = [
      {
        passage: "The Industrial Revolution in the 18th century shifted economies from agriculture to manufacturing.",
        question: "What was the main shift during the Industrial Revolution?",
        options: ["From trade to farming", "From agriculture to manufacturing", "From manufacturing to agriculture", "From cities to villages"],
        answer: "From agriculture to manufacturing",
        explanation: "The passage highlights the economic shift."
      },
      {
        passage: "The Amazon rainforest, often called the 'lungs of the Earth,' produces a significant amount of the world’s oxygen.",
        question: "Why is the Amazon rainforest called the 'lungs of the Earth'?",
        options: ["It is very big", "It produces oxygen", "It is green", "It rains a lot"],
        answer: "It produces oxygen",
        explanation: "The passage links the Amazon to oxygen production."
      },
      {
        passage: "Mahatma Gandhi led India’s independence movement using non-violence and civil disobedience.",
        question: "What method did Gandhi use in the independence movement?",
        options: ["War", "Non-violence", "Military force", "Foreign aid"],
        answer: "Non-violence",
        explanation: "The passage says Gandhi used non-violence."
      },
      {
        passage: "Regular exercise improves cardiovascular health and strengthens muscles.",
        question: "Which of the following is NOT mentioned as a benefit of exercise?",
        options: ["Stronger muscles", "Better heart health", "Improved digestion", "Fitness"],
        answer: "Improved digestion",
        explanation: "The passage mentions only heart and muscles."
      },
      {
        passage: "Digital payments have become common, making transactions faster and reducing the need for cash.",
        question: "What is one advantage of digital payments?",
        options: ["Slower transactions", "More use of cash", "Faster transactions", "No security"],
        answer: "Faster transactions",
        explanation: "The passage highlights speed as a benefit."
      },
      {
        passage: "The ozone layer protects life on Earth by blocking harmful ultraviolet rays from the sun.",
        question: "What does the ozone layer block?",
        options: ["Infrared rays", "Ultraviolet rays", "X-rays", "Microwaves"],
        answer: "Ultraviolet rays",
        explanation: "The passage says it blocks UV rays."
      },
      {
        passage: "The Wright brothers are credited with inventing and flying the first powered airplane in 1903.",
        question: "What did the Wright brothers invent?",
        options: ["Helicopter", "Airplane", "Rocket", "Glider"],
        answer: "Airplane",
        explanation: "The passage mentions the first powered airplane."
      },
      {
        passage: "The Himalayas are the youngest mountain range in the world and still rising due to tectonic activity.",
        question: "Why are the Himalayas still rising?",
        options: ["Erosion", "Tectonic activity", "Volcanoes", "Glaciers"],
        answer: "Tectonic activity",
        explanation: "The passage states tectonic activity as the reason."
      },
      {
        passage: "Globalization has increased cultural exchange, trade, and the movement of people across borders.",
        question: "Which of these is NOT mentioned as an effect of globalization?",
        options: ["Cultural exchange", "Trade", "Tourism", "Movement of people"],
        answer: "Tourism",
        explanation: "The passage does not mention tourism."
      },
      {
        passage: "Photosynthesis is the process by which plants convert sunlight into energy, producing oxygen as a byproduct.",
        question: "What is the byproduct of photosynthesis?",
        options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
        answer: "Oxygen",
        explanation: "The passage states oxygen as a byproduct."
      },
      {
        passage: "Water scarcity is becoming a major issue as populations grow and freshwater resources shrink.",
        question: "What is causing water scarcity?",
        options: ["Excess rain", "Growing population and less freshwater", "Ocean pollution", "Cold weather"],
        answer: "Growing population and less freshwater",
        explanation: "The passage mentions population growth and shrinking resources."
      },
      {
        passage: "The internet has transformed education by providing online courses and easy access to knowledge.",
        question: "How has the internet changed education?",
        options: ["It reduced learning", "It increased fees", "It enabled online courses", "It removed schools"],
        answer: "It enabled online courses",
        explanation: "The passage highlights online learning."
      },
      {
        passage: "Mount Everest, the highest peak in the world, attracts climbers from across the globe.",
        question: "Why do climbers visit Mount Everest?",
        options: ["For farming", "For adventure", "For fishing", "For relaxation"],
        answer: "For adventure",
        explanation: "The passage states it attracts climbers for adventure."
      },
      {
        passage: "Renewable energy sources like solar and wind are sustainable and reduce dependence on fossil fuels.",
        question: "Which of the following is a renewable energy source?",
        options: ["Coal", "Oil", "Solar", "Gas"],
        answer: "Solar",
        explanation: "The passage mentions solar and wind as renewable sources."
      },
      {
        passage: "The Mona Lisa, painted by Leonardo da Vinci, is one of the most famous artworks in the world.",
        question: "Who painted the Mona Lisa?",
        options: ["Pablo Picasso", "Leonardo da Vinci", "Vincent van Gogh", "Michelangelo"],
        answer: "Leonardo da Vinci",
        explanation: "The passage directly names him as the painter."
      },
      {
        passage: "The human brain controls thinking, memory, emotions, and body movements.",
        question: "Which of these is NOT mentioned as a function of the brain?",
        options: ["Thinking", "Memory", "Emotions", "Digestion"],
        answer: "Digestion",
        explanation: "The passage does not include digestion."
      },
      {
        passage: "Mars is called the 'Red Planet' because of the iron oxide present on its surface.",
        question: "Why is Mars called the Red Planet?",
        options: ["Because of volcanoes", "Because of deserts", "Because of iron oxide", "Because of its size"],
        answer: "Because of iron oxide",
        explanation: "The passage says iron oxide gives Mars its red color."
      },
      {
        passage: "Democracy is a system of government where people elect their representatives through voting.",
        question: "What defines a democracy?",
        options: ["Rule by kings", "Rule by military", "People electing representatives", "Rule by rich people"],
        answer: "People electing representatives",
        explanation: "The passage describes democracy as rule through voting."
      },
      {
        passage: "The telephone, invented by Alexander Graham Bell, revolutionized communication.",
        question: "Who invented the telephone?",
        options: ["Thomas Edison", "Nikola Tesla", "Alexander Graham Bell", "James Watt"],
        answer: "Alexander Graham Bell",
        explanation: "The passage credits him with the invention."
      },
      {
        passage: "The Sahara Desert is the largest hot desert in the world, covering much of North Africa.",
        question: "Where is the Sahara Desert located?",
        options: ["South America", "Australia", "North Africa", "Asia"],
        answer: "North Africa",
        explanation: "The passage states Sahara is in North Africa."
      },
  ];

  export default readingComprehensionQuestions;