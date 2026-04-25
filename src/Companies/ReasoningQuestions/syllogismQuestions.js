const syllogismQuestions = [
    {
      question: "Statements: All apples are fruits. All fruits are healthy. Conclusions: I. All apples are healthy. II. Some fruits are apples.",
      options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
      answer: "Both follow",
      explanation: "I follows by chain rule. II is valid as all apples are fruits"
    },
    {
      question: "Statements: No pen is a pencil. All pencils are erasers. Conclusions: I. No pen is an eraser. II. Some erasers are not pens.",
      options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
      answer: "Only II follows",
      explanation: "No link from pen to eraser directly; II is logically possible"
    },
    {
      question: "Statements: Some books are papers. All papers are files. Conclusions: I. Some files are books. II. All books are files.",
      options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
      answer: "Only I follows",
      explanation: "Books → papers → files. So, some books → some files"
    },
    {
      question: "Statements: All boys are students. Some students are intelligent. Conclusions: I. All intelligent are students. II. Some boys are intelligent.",
      options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
      answer: "Neither follows",
      explanation: "No direct link between boys and intelligence"
    },
    {
      question: "Statements: Some engineers are doctors. No doctor is a pilot. Conclusions: I. Some engineers are not pilots. II. No engineer is a pilot.",
      options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
      answer: "Neither follows",
      explanation: "No valid conclusion can be drawn"
    },
    {
      question: "Statements: All tables are chairs. Some chairs are furniture. Conclusions: I. All tables are furniture. II. Some furniture are chairs.",
      options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
      answer: "Only II follows",
      explanation: "Furniture and chairs have overlap; but tables may or may not be furniture"
    },
    {
      question: "Statements: All birds are animals. No animal is reptile. Conclusions: I. Some reptiles are birds. II. No bird is reptile.",
      options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
      answer: "Only II follows",
      explanation: "Birds are animals → no animal is reptile → no bird is reptile"
    },
    {
      question: "Statements: Some pens are blue. All blue things are beautiful. Conclusions: I. Some pens are beautiful. II. All pens are blue.",
      options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
      answer: "Only I follows",
      explanation: "Some pens → blue → beautiful → some pens are beautiful"
    },
    {
      question: "Statements: Some mobiles are cameras. All cameras are lenses. Conclusions: I. All lenses are cameras. II. Some mobiles are lenses.",
      options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
      answer: "Only II follows",
      explanation: "Cameras → lenses; mobiles → some → cameras → some mobiles are lenses"
    },
    {
      question: "Statements: No fruit is vegetable. All vegetables are healthy. Conclusions: I. Some fruits are not healthy. II. No fruit is healthy.",
      options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
      answer: "Neither follows",
      explanation: "Fruits not related to healthy in statements; no valid conclusion"
    },
    {
        question: "Statements: All flowers are plants. Some plants are trees. Conclusions: I. Some trees are definitely plants. II. All flowers are trees.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only I follows",
        explanation: "Some plants are trees → I is possible. No relation between flowers and trees → II doesn't follow"
      },
      {
        question: "Statements: All teachers are writers. Some writers are poets. Conclusions: I. Some teachers are poets. II. Some poets are writers.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only II follows",
        explanation: "Poets ← some writers. No direct link between teachers and poets"
      },
      {
        question: "Statements: All pens are instruments. Some instruments are gadgets. Conclusions: I. Some gadgets are pens. II. Some instruments are pens.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only II follows",
        explanation: "All pens → instruments → some instruments are pens. No link to gadgets"
      },
      {
        question: "Statements: No A is B. All B are C. Conclusions: I. Some C are not A. II. No C is A.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only I follows",
        explanation: "No A is B, but B ⊆ C → some C may not be A"
      },
      {
        question: "Statements: Some books are novels. Some novels are comics. Conclusions: I. Some books are comics. II. All comics are books.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Neither follows",
        explanation: "No definite connection between books and comics"
      },
      {
        question: "Statements: All cups are plates. No plate is a spoon. Conclusions: I. No cup is a spoon. II. Some plates are not cups.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only I follows",
        explanation: "Cups ⊆ plates; plates ∩ spoons = Ø → cups ∩ spoons = Ø"
      },
      {
        question: "Statements: Some roads are highways. All highways are freeways. Conclusions: I. Some roads are freeways. II. All roads are freeways.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only I follows",
        explanation: "Some roads → highways → freeways"
      },
      {
        question: "Statements: All singers are artists. No artist is blind. Conclusions: I. Some singers are blind. II. No singer is blind.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only II follows",
        explanation: "Singers ⊆ artists; artists ∩ blind = Ø → singers ∩ blind = Ø"
      },
      {
        question: "Statements: Some doctors are surgeons. No surgeon is a dentist. Conclusions: I. Some doctors are not dentists. II. No doctor is a dentist.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Neither follows",
        explanation: "Doctors ∩ surgeons; no link to dentist for doctors"
      },
      {
        question: "Statements: All metals are elements. Some elements are gases. Conclusions: I. Some metals are gases. II. All gases are metals.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Neither follows",
        explanation: "No direct connection between metals and gases"
      },
      {
        question: "Statements: Some pencils are sharp. Some sharp things are knives. Conclusions: I. Some pencils are knives. II. Some knives are pencils.",
        options: ["Both follow", "Only I follows", "Only II follows", "Neither follows"],
        answer: "Neither follows",
        explanation: "No link between pencils and knives"
      },
      {
        question: "Statements: All humans are animals. Some animals are wild. Conclusions: I. Some humans are wild. II. Some wild things are animals.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only II follows",
        explanation: "Wild ⊆ animals → II valid; no direct link to humans"
      },
      {
        question: "Statements: All actors are dancers. Some dancers are singers. Conclusions: I. Some actors are singers. II. All singers are dancers.",
        options: ["Only II follows", "Both follow", "Neither follows", "Only I follows"],
        answer: "Only II follows",
        explanation: "Singers ⊆ dancers → II valid; no actor–singer direct link"
      },
      {
        question: "Statements: No man is kind. All kind are honest. Conclusions: I. No honest person is a man. II. Some honest are not men.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only II follows",
        explanation: "Kind ⊆ honest; man ∩ kind = Ø → some honest are not men"
      },
      {
        question: "Statements: All buses are vehicles. No car is a bus. Conclusions: I. Some vehicles are not cars. II. All vehicles are buses.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only I follows",
        explanation: "Buses ⊆ vehicles; no bus = car → some vehicles not cars"
      },
      {
        question: "Statements: All A are B. Some B are C. All C are D. Conclusions: I. Some D are B. II. Some A are D.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Both follow",
        explanation: "Chain: A → B → C → D → both conclusions valid"
      },
      {
        question: "Statements: Some oranges are fruits. All fruits are juicy. Conclusions: I. All oranges are juicy. II. Some oranges are juicy.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only II follows",
        explanation: "Some oranges → fruits → juicy → some oranges are juicy"
      },
      {
        question: "Statements: All stars are planets. Some planets are moons. Conclusions: I. Some stars are moons. II. All moons are planets.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Neither follows",
        explanation: "No direct star–moon relation; moons ⊆ planets not given"
      },
      {
        question: "Statements: All windows are doors. All doors are walls. Conclusions: I. Some windows are walls. II. All windows are walls.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Both follow",
        explanation: "Windows ⊆ doors ⊆ walls → both conclusions valid"
      },
      {
        question: "Statements: No tiger is a lion. All lions are cats. Conclusions: I. No tiger is a cat. II. Some cats are not tigers.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only II follows",
        explanation: "Lions ⊆ cats; tigers ∩ lions = Ø → some cats ≠ tigers"
      },
      {
        question: "Statements: All keys are locks. All locks are doors. Conclusions: I. All keys are doors. II. Some doors are keys.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Both follow",
        explanation: "Keys ⊆ locks ⊆ doors → both I and II are logically valid"
      },
      {
        question: "Statements: No fruit is a vegetable. Some vegetables are green. Conclusions: I. No fruit is green. II. Some green things are not fruits.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only II follows",
        explanation: "No direct link between fruits and green; II is a possibility"
      },
      {
        question: "Statements: Some boys are men. All men are strong. Conclusions: I. Some boys are strong. II. All boys are strong.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only I follows",
        explanation: "Some boys → men → strong → I is true; II can't be guaranteed"
      },
      {
        question: "Statements: All engineers are graduates. Some graduates are women. Conclusions: I. Some women are engineers. II. Some engineers are women.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Neither follows",
        explanation: "No direct connection between engineers and women"
      },
      {
        question: "Statements: No dog is a cat. All cats are animals. Conclusions: I. No dog is an animal. II. Some animals are cats.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only II follows",
        explanation: "Cats ⊆ animals → II is valid; dogs may or may not be animals"
      },
      {
        question: "Statements: All tables are wooden. Some wooden items are brown. Conclusions: I. Some tables are brown. II. All brown things are tables.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Neither follows",
        explanation: "No direct link between tables and brown color"
      },
      {
        question: "Statements: Some laptops are computers. No computer is mobile. Conclusions: I. Some mobiles are laptops. II. No laptop is mobile.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Neither follows",
        explanation: "No definite connection between laptops and mobiles"
      },
      {
        question: "Statements: All painters are artists. All artists are creative. Conclusions: I. All painters are creative. II. Some creative people are painters.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Both follow",
        explanation: "Painters ⊆ artists ⊆ creative → both I and II follow"
      },
      {
        question: "Statements: Some drivers are workers. All workers are humans. Conclusions: I. All drivers are humans. II. Some drivers are humans.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only II follows",
        explanation: "Drivers ∩ workers → workers ⊆ humans → some drivers are humans"
      },
      {
        question: "Statements: Some actors are musicians. All musicians are talented. Conclusions: I. Some actors are talented. II. All actors are talented.",
        options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
        answer: "Only I follows",
        explanation: "Some actors → musicians → talented → some actors are talented"
      },
  ];
  
  export default syllogismQuestions;