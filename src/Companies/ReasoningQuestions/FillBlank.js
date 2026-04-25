// Fill in the Blanks Questions (Q1–Q10)
const fillInTheBlanksQuestions1 = [
    {
      question: "She ____ going to the market when it started raining.",
      options: ["is", "was", "were", "be"],
      answer: "was",
      explanation: "Past continuous tense requires 'was'."
    },
    {
      question: "I have lived in this city ____ 2010.",
      options: ["for", "since", "from", "by"],
      answer: "since",
      explanation: "'Since' is used with a starting point of time."
    },
    {
      question: "He is very good ____ playing chess.",
      options: ["in", "at", "on", "with"],
      answer: "at",
      explanation: "Correct preposition is 'good at'."
    },
    {
      question: "The sun ____ in the east.",
      options: ["rise", "rises", "rising", "rose"],
      answer: "rises",
      explanation: "General facts use simple present tense."
    },
    {
      question: "Neither the teacher nor the students ____ present in the hall.",
      options: ["was", "were", "are", "is"],
      answer: "were",
      explanation: "When 'neither...nor' refers to plural subject, use 'were'."
    },
    {
      question: "Please wait here ____ I come back.",
      options: ["when", "until", "before", "after"],
      answer: "until",
      explanation: "'Until' indicates waiting up to a point in time."
    },
    {
      question: "This is the boy ____ won the first prize.",
      options: ["who", "whom", "whose", "which"],
      answer: "who",
      explanation: "Relative pronoun 'who' refers to a person (subject)."
    },
    {
      question: "If I ____ rich, I would travel the world.",
      options: ["am", "was", "were", "be"],
      answer: "were",
      explanation: "Unreal conditional uses 'were' for all persons."
    },
    {
      question: "The train has already ____ the station.",
      options: ["left", "leave", "leaving", "leaves"],
      answer: "left",
      explanation: "Perfect tense requires past participle 'left'."
    },
    {
      question: "There isn’t ____ milk left in the fridge.",
      options: ["some", "any", "few", "much"],
      answer: "any",
      explanation: "In negatives, 'any' is used."
    },
    {
        question: "She is interested ____ learning new languages.",
        options: ["in", "on", "at", "with"],
        answer: "in",
        explanation: "The phrase is 'interested in'."
      },
      {
        question: "I ____ him yesterday at the railway station.",
        options: ["see", "saw", "seen", "seeing"],
        answer: "saw",
        explanation: "Past tense of 'see' is 'saw'."
      },
      {
        question: "My father has been working here ____ ten years.",
        options: ["since", "for", "from", "by"],
        answer: "for",
        explanation: "'For' is used with a duration of time."
      },
      {
        question: "The opposite of 'brave' is ____.",
        options: ["fear", "fearful", "cowardly", "timid"],
        answer: "timid",
        explanation: "Correct antonym is 'timid'."
      },
      {
        question: "Ravi is taller ____ his brother.",
        options: ["then", "than", "to", "from"],
        answer: "than",
        explanation: "Comparisons use 'than'."
      },
      {
        question: "The book is ____ the table.",
        options: ["on", "over", "in", "at"],
        answer: "on",
        explanation: "Correct preposition is 'on the table'."
      },
      {
        question: "If it rains, we ____ cancel the picnic.",
        options: ["will", "shall", "would", "were"],
        answer: "will",
        explanation: "Future conditional uses 'will'."
      },
      {
        question: "They have been friends ____ childhood.",
        options: ["for", "since", "from", "by"],
        answer: "since",
        explanation: "'Since' is used with a starting point."
      },
      {
        question: "I am not used ____ spicy food.",
        options: ["to eat", "to eating", "for eat", "in eating"],
        answer: "to eating",
        explanation: "'Used to' is followed by a gerund (verb+ing)."
      },
      {
        question: "The baby is crying because it is ____.",
        options: ["hunger", "hungry", "hungrily", "hungers"],
        answer: "hungry",
        explanation: "Adjective 'hungry' describes the state."
      },
      {
        question: "He could not complete the work ____ he was ill.",
        options: ["because", "so", "as", "since"],
        answer: "because",
        explanation: "Cause is expressed with 'because'."
      },
      {
        question: "She sings ____ than her sister.",
        options: ["sweet", "sweeter", "sweetest", "most sweet"],
        answer: "sweeter",
        explanation: "Comparative degree is needed."
      },
      {
        question: "A committee ____ been formed to investigate the issue.",
        options: ["have", "has", "had", "having"],
        answer: "has",
        explanation: "'Committee' is singular, so 'has' is correct."
      },
      {
        question: "Please switch ____ the lights when you leave.",
        options: ["off", "on", "up", "down"],
        answer: "off",
        explanation: "'Switch off' means to turn off."
      },
      {
        question: "He was absent ____ school yesterday.",
        options: ["in", "to", "from", "at"],
        answer: "from",
        explanation: "Correct phrase is 'absent from'."
      },
      {
        question: "There are many stars ____ the sky.",
        options: ["in", "on", "at", "over"],
        answer: "in",
        explanation: "The correct phrase is 'in the sky'."
      },
      {
        question: "He is looking forward ____ the holidays.",
        options: ["to", "for", "at", "on"],
        answer: "to",
        explanation: "'Looking forward to' is the correct expression."
      },
      {
        question: "She prefers tea ____ coffee.",
        options: ["than", "over", "from", "to"],
        answer: "to",
        explanation: "The correct structure is 'prefer X to Y'."
      },
      {
        question: "The little boy was afraid ____ the dark.",
        options: ["from", "to", "of", "for"],
        answer: "of",
        explanation: "The correct phrase is 'afraid of'."
      },
      {
        question: "Honesty is the best ____.",
        options: ["policy", "police", "polish", "politics"],
        answer: "policy",
        explanation: "The proverb is 'Honesty is the best policy'."
      },
      {
        question: "The sun rises ____ the east.",
        options: ["on", "at", "in", "from"],
        answer: "in",
        explanation: "The correct phrase is 'in the east'."
      },
      {
        question: "He congratulated me ____ my success.",
        options: ["on", "for", "at", "to"],
        answer: "on",
        explanation: "The phrase is 'congratulate on'."
      },
      {
        question: "I am fond ____ playing cricket.",
        options: ["for", "to", "of", "in"],
        answer: "of",
        explanation: "'Fond of' is the correct usage."
      },
      {
        question: "She is very good ____ mathematics.",
        options: ["in", "on", "at", "for"],
        answer: "at",
        explanation: "The phrase is 'good at'."
      },
      {
        question: "We should not rely too much ____ luck.",
        options: ["on", "in", "at", "with"],
        answer: "on",
        explanation: "Correct phrase is 'rely on'."
      },
      {
        question: "He is famous ____ his honesty.",
        options: ["for", "to", "in", "with"],
        answer: "for",
        explanation: "The phrase is 'famous for'."
      },
      {
        question: "There is a bridge ____ the river.",
        options: ["in", "on", "over", "across"],
        answer: "over",
        explanation: "'Over the river' is correct usage."
      },
      {
        question: "I prefer reading books ____ watching TV.",
        options: ["to", "than", "over", "from"],
        answer: "to",
        explanation: "The correct phrase is 'prefer X to Y'."
      },
      {
        question: "He was accused ____ theft.",
        options: ["for", "in", "of", "to"],
        answer: "of",
        explanation: "The phrase is 'accused of'."
      },
      {
        question: "The teacher was pleased ____ the students' performance.",
        options: ["at", "with", "on", "to"],
        answer: "with",
        explanation: "The phrase is 'pleased with'."
      }
  ];
  

  export default fillInTheBlanksQuestions1;