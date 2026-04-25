const bloodRelationsQuestions = [
    {
      question: "Pointing to a girl, Ravi said, 'She is the daughter of the only sister of my father.' How is the girl related to Ravi?",
      options: ["Cousin", "Niece", "Sister", "Aunt"],
      answer: "Cousin",
      explanation: "Ravi's father's sister = aunt → her daughter = cousin"
    },
    {
      question: "A is the father of B. B is the brother of C. C is the daughter of D. How is A related to D?",
      options: ["Husband", "Wife", "Father", "Father-in-law"],
      answer: "Husband",
      explanation: "C is daughter of D and A, so A is husband of D"
    },
    {
      question: "Introducing a man, a woman said, 'He is the only son of my mother's mother.' How is the man related to the woman?",
      options: ["Brother", "Uncle", "Cousin", "Nephew"],
      answer: "Uncle",
      explanation: "Mother's mother = grandmother → her only son = woman's uncle"
    },
    {
      question: "Pointing to a photograph, a woman said, 'He is the son of the daughter of the father of my uncle.' How is the man related to the woman?",
      options: ["Cousin", "Nephew", "Uncle", "Brother"],
      answer: "Cousin",
      explanation: "Father of uncle = grandfather → his daughter = aunt → her son = cousin"
    },
    {
      question: "A is the brother of B. C is the mother of A. D is the father of C. Then how is D related to B?",
      options: ["Grandfather", "Father", "Uncle", "Brother"],
      answer: "Grandfather",
      explanation: "D is mother C’s father → D is grandfather of B"
    },
    {
      question: "Pointing to a photograph, a man says, 'I have no brothers or sisters, but that man's father is my father's son.' Who is the man in the photo?",
      options: ["Son", "Nephew", "Father", "Cousin"],
      answer: "Son",
      explanation: "‘My father's son’ is the man himself → that man’s father = me → man in photo is my son"
    },
    {
      question: "Pointing to a girl, Vishal said, 'She is the daughter of my father's only daughter.' How is the girl related to Vishal?",
      options: ["Daughter", "Niece", "Sister", "Cousin"],
      answer: "Daughter",
      explanation: "Father’s only daughter = Vishal's sister → her daughter = niece (if Vishal is brother) BUT since he said 'my father's daughter' = Vishal himself → girl is his daughter"
    },
    {
      question: "X is Y's brother. Y is Z's husband. W is Z's mother. How is W related to X?",
      options: ["Mother-in-law", "Sister-in-law", "Aunt", "None of these"],
      answer: "Mother-in-law",
      explanation: "Z is Y's wife, W is Z's mother → W is Y’s mother-in-law → X is Y’s brother → W is also X’s mother-in-law"
    },
    {
      question: "Ravi said, 'My mother is the only daughter of your mother.' What is Ravi to that person?",
      options: ["Son", "Nephew", "Grandson", "Brother"],
      answer: "Son",
      explanation: "‘Your mother’s only daughter’ = your sister = Ravi's mother → Ravi is her son"
    },
    {
      question: "A man said to a woman, 'Your mother’s husband's sister is my aunt.' How is the woman related to the man?",
      options: ["Cousin", "Niece", "Sister", "Aunt"],
      answer: "Cousin",
      explanation: "Mother’s husband = father → his sister = woman’s aunt = man’s aunt → so woman is cousin"
    },
    {
        question: "Pointing to a man, Mira said, 'He is the son of my grandfather’s only son.' How is the man related to Mira?",
        options: ["Brother", "Cousin", "Uncle", "Father"],
        answer: "Brother",
        explanation: "Grandfather’s only son = Mira's father → his son = Mira’s brother"
      },
      {
        question: "Rahul said, 'That girl is the daughter of the woman who is the mother of the husband of my mother.' Who is the girl to Rahul?",
        options: ["Cousin", "Sister", "Aunt", "Niece"],
        answer: "Aunt",
        explanation: "Husband of my mother = father → his mother = grandmother → her daughter = aunt"
      },
      {
        question: "If A is the sister of B, and B is the father of C, how is A related to C?",
        options: ["Mother", "Aunt", "Sister", "Cousin"],
        answer: "Aunt",
        explanation: "A is B’s sister → B is C’s father → A is aunt"
      },
      {
        question: "Pointing to a photograph, a woman says, 'He is my daughter-in-law’s father’s son.' How is the man related to her?",
        options: ["Son", "Brother", "Cousin", "Brother-in-law"],
        answer: "Brother-in-law",
        explanation: "Daughter-in-law’s father’s son = daughter-in-law's uncle or brother → woman's brother-in-law"
      },
      {
        question: "A says, 'He is the husband of the only sister of my brother.' How is the man related to A?",
        options: ["Brother", "Brother-in-law", "Cousin", "Father"],
        answer: "Brother-in-law",
        explanation: "Only sister of A’s brother = A’s sister → her husband = brother-in-law"
      },
      {
        question: "Introducing a girl, a boy said, 'She is the daughter of the only daughter of my mother.' How is the girl related to the boy?",
        options: ["Niece", "Sister", "Cousin", "Daughter"],
        answer: "Niece",
        explanation: "Only daughter of my mother = sister → her daughter = niece"
      },
      {
        question: "Pointing to a lady, a man said, 'She is the wife of my mother's son.' How is the lady related to the man?",
        options: ["Mother", "Sister", "Sister-in-law", "Aunt"],
        answer: "Sister-in-law",
        explanation: "Mother's son = brother → his wife = sister-in-law"
      },
      {
        question: "A woman introduces a man as the son of the brother of her mother. How is the man related to the woman?",
        options: ["Cousin", "Uncle", "Brother", "Nephew"],
        answer: "Cousin",
        explanation: "Mother’s brother = maternal uncle → his son = cousin"
      },
      {
        question: "Pointing to a man, a woman said, 'His mother is the only daughter of my mother.' How is the man related to the woman?",
        options: ["Son", "Nephew", "Cousin", "Brother"],
        answer: "Son",
        explanation: "My mother’s only daughter = myself → her son = my son"
      },
      {
        question: "A’s father is B’s son. C is the father of A. How is B related to C?",
        options: ["Son", "Grandfather", "Brother", "Father-in-law"],
        answer: "Father",
        explanation: "B is A's grandfather → C is A's father → B is father of C"
      },
      {
        question: "Ramesh is the son of Rahul. Neha is the daughter of Rahul. What is the relation between Ramesh and Neha?",
        options: ["Cousins", "Brother-Sister", "Husband-Wife", "Uncle-Niece"],
        answer: "Brother-Sister",
        explanation: "Same father → brother and sister"
      },
      {
        question: "Pointing to a man, Anita said, 'He is the son of my father’s only son.' How is the man related to Anita?",
        options: ["Cousin", "Brother", "Son", "Nephew"],
        answer: "Son",
        explanation: "Father’s only son = Anita’s brother or herself → his son = her son"
      },
      {
        question: "If A is the mother of B and B is the father of C, how is A related to C?",
        options: ["Aunt", "Grandmother", "Mother", "Sister"],
        answer: "Grandmother",
        explanation: "A is B’s mother → B is C’s father → A is grandmother"
      },
      {
        question: "If 'P + Q' means P is the father of Q, and 'P × Q' means P is the sister of Q, then what does 'A + B × C' mean?",
        options: ["A is father of C", "A is uncle of C", "A is father of B and B is sister of C", "None of these"],
        answer: "A is father of B and B is sister of C",
        explanation: "'A + B' → A is father of B; 'B × C' → B is sister of C"
      },
      {
        question: "Kunal said, 'My grandfather’s only son is my father.' What is the relation of Kunal to his grandfather?",
        options: ["Son", "Grandson", "Nephew", "Cousin"],
        answer: "Grandson",
        explanation: "Grandfather’s only son = father → Kunal is grandson"
      },
      {
        question: "Pointing to a man, Reema said, 'He is the brother of the daughter of the wife of my husband.' How is the man related to Reema?",
        options: ["Brother", "Nephew", "Brother-in-law", "Son"],
        answer: "Son",
        explanation: "My husband’s wife = me → my daughter → her brother = my son"
      },
      {
        question: "If A is the brother of B, C is the mother of B and D is the father of C, how is D related to A?",
        options: ["Grandfather", "Uncle", "Father", "Brother"],
        answer: "Grandfather",
        explanation: "D → C’s father → B's and A’s grandfather"
      },
      {
        question: "If A is the son of B, B is the daughter of C, and C is the wife of D, how is A related to D?",
        options: ["Son", "Grandson", "Nephew", "Uncle"],
        answer: "Grandson",
        explanation: "C is wife of D → C’s daughter = B → A is B’s son → A is D’s grandson"
      },
      {
        question: "Pointing to a girl, Rahul said, 'She is the daughter of the father of my father's only son.' How is the girl related to Rahul?",
        options: ["Cousin", "Sister", "Daughter", "Aunt"],
        answer: "Sister",
        explanation: "Father’s only son = Rahul himself → his father’s daughter = his sister"
      },
      {
        question: "If A is the son of C, and C is the daughter of B, how is A related to B?",
        options: ["Grandson", "Son", "Nephew", "Brother"],
        answer: "Grandson",
        explanation: "B is C’s parent → C’s son A = B’s grandson"
      },
      {
        question: "If 'A + B' means A is the father of B and 'A - B' means A is the sister of B, then what does 'P - Q + R' mean?",
        options: [
          "P is sister of Q and Q is father of R",
          "P is sister of R",
          "P is sister of Q and Q is brother of R",
          "P is brother of Q"
        ],
        answer: "P is sister of Q and Q is father of R",
        explanation: "P - Q → P is sister of Q; Q + R → Q is father of R"
      },
      {
        question: "Pointing to a woman, Rohit said, 'She is the only daughter of the mother of my brother.' How is the woman related to Rohit?",
        options: ["Sister", "Cousin", "Aunt", "Niece"],
        answer: "Sister",
        explanation: "Mother of my brother = my mother → her only daughter = my sister"
      },
      {
        question: "Looking at a picture of a boy, Ramesh said, 'He is the son of the only son of my mother.' How is the boy related to Ramesh?",
        options: ["Nephew", "Son", "Cousin", "Brother"],
        answer: "Son",
        explanation: "Only son of my mother = Ramesh himself → his son = son"
      },
      {
        question: "Pointing to a man, Shikha said, 'He is the brother of the mother of my brother.' How is the man related to Shikha?",
        options: ["Uncle", "Father", "Grandfather", "Cousin"],
        answer: "Uncle",
        explanation: "Mother’s brother = maternal uncle"
      },
      {
        question: "A’s son B is the father of C and D. How is A related to D?",
        options: ["Grandfather", "Uncle", "Cousin", "Brother"],
        answer: "Grandfather",
        explanation: "A is B’s father → B is D’s father → A is grandfather"
      },
      {
        question: "If P is the brother of Q, and Q is the sister of R, and R is the father of S, how is Q related to S?",
        options: ["Sister", "Aunt", "Cousin", "Mother"],
        answer: "Aunt",
        explanation: "R is S’s father → R’s sister = S’s aunt (Q)"
      },
      {
        question: "A is the mother of B. C is the brother of A. D is the mother of C. What is D to B?",
        options: ["Grandmother", "Aunt", "Mother", "Sister"],
        answer: "Grandmother",
        explanation: "D is A’s and C’s mother → D is B’s grandmother"
      },
      {
        question: "Introducing a boy, a girl said, 'He is the son of the daughter of the father of my uncle.' How is the boy related to the girl?",
        options: ["Cousin", "Nephew", "Brother", "Uncle"],
        answer: "Cousin",
        explanation: "Father of uncle = grandfather → his daughter = girl’s aunt or mother → her son = cousin"
      },
      {
        question: "Pointing to a man, John said, 'His father is the only son of my grandfather.' How is the man related to John?",
        options: ["Brother", "Cousin", "Nephew", "Uncle"],
        answer: "Brother",
        explanation: "Grandfather’s only son = father → his son = brother"
      },
      {
        question: "If 'A * B' means A is the mother of B, 'A + B' means A is the father of B, 'A – B' means A is the sister of B, then what does 'P * Q + R' mean?",
        options: [
          "P is mother of Q and Q is father of R",
          "P is father of Q and R",
          "Q is father of R and P is sister of Q",
          "P is sister of R"
        ],
        answer: "P is mother of Q and Q is father of R",
        explanation: "P * Q → P is mother of Q; Q + R → Q is father of R"
      },
  ];

  export default bloodRelationsQuestions;
  