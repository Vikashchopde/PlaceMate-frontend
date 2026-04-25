const logicalStatementQuestions = [
    {
      question: "If all roses are flowers and some flowers fade quickly, which of the following is true?",
      options: [
        "All roses fade quickly",
        "Some flowers that fade quickly may be roses",
        "No rose fades quickly",
        "None of these"
      ],
      answer: "Some flowers that fade quickly may be roses",
      explanation: "Since roses ⊆ flowers and some flowers fade quickly, roses can be part of that set."
    },
    {
      question: "If 'All managers are leaders' and 'Some leaders are not strict', what follows?",
      options: [
        "Some managers are not strict",
        "All leaders are managers",
        "No manager is strict",
        "None of these"
      ],
      answer: "None of these",
      explanation: "No direct relation between managers and strictness can be established."
    },
    {
      question: "If 'Either John studies or he fails', and John does not fail, then?",
      options: [
        "John studies",
        "John does not study",
        "Both are possible",
        "Cannot be determined"
      ],
      answer: "John studies",
      explanation: "Either-or condition: If he doesn’t fail → the only possibility left is he studies."
    },
    {
      question: "If 'All laptops are computers' and 'Some computers are tablets', what can be concluded?",
      options: [
        "Some laptops are tablets",
        "All tablets are laptops",
        "Some tablets are computers",
        "None of these"
      ],
      answer: "Some tablets are computers",
      explanation: "Given that some computers are tablets → direct valid conclusion."
    },
    {
      question: "If 'Either it rains or I will go for a walk', and it rains, then?",
      options: [
        "I will go for a walk",
        "I will not go for a walk",
        "Cannot be determined",
        "Both are true"
      ],
      answer: "I will not go for a walk",
      explanation: "Either-or condition excludes the second option when the first is true."
    },
    {
      question: "If 'No bird is a mammal' and 'All mammals are animals', what can we say?",
      options: [
        "No bird is an animal",
        "All animals are birds",
        "Some animals are not birds",
        "Cannot be determined"
      ],
      answer: "Some animals are not birds",
      explanation: "Since mammals ⊆ animals and mammals ∩ birds = Ø → some animals (mammals) are not birds."
    },
    {
      question: "If 'Some boys are intelligent' and 'All intelligent are hardworking', what follows?",
      options: [
        "Some boys are hardworking",
        "All boys are hardworking",
        "Some hardworking are boys",
        "Both I and III"
      ],
      answer: "Both I and III",
      explanation: "Some boys → intelligent → hardworking. So both I and III follow."
    },
    {
      question: "If 'All cats are animals' and 'All animals are wild', what conclusion can we draw?",
      options: [
        "Some animals are cats",
        "All cats are wild",
        "Some wild are cats",
        "Both II and III"
      ],
      answer: "Both II and III",
      explanation: "Cats ⊆ animals ⊆ wild → all cats are wild and some wild are cats."
    },
    {
      question: "If 'Either A is true or B is true', and A is true, then?",
      options: [
        "B is definitely false",
        "B may be true",
        "Both are true",
        "Neither is true"
      ],
      answer: "B is definitely false",
      explanation: "Exclusive either-or condition: if A is true, B cannot be true."
    },
    {
      question: "If 'All books are papers' and 'Some papers are journals', what follows?",
      options: [
        "All books are journals",
        "Some journals are books",
        "Some papers are books",
        "None of these"
      ],
      answer: "Some papers are books",
      explanation: "All books ⊆ papers → hence, some papers are books."
    },
    {
        question: "If 'Some actors are singers' and 'All singers are dancers', what can be concluded?",
        options: ["Some actors are dancers", "All actors are dancers", "Some dancers are actors", "Both I and III"],
        answer: "Both I and III",
        explanation: "Actors ∩ singers ⊆ dancers → some actors are dancers and some dancers are actors."
      },
      {
        question: "If 'No student is lazy' and 'Some students are brilliant', what follows?",
        options: ["Some brilliant are not lazy", "All brilliant are lazy", "Some lazy are students", "None of these"],
        answer: "Some brilliant are not lazy",
        explanation: "Students ∩ brilliant; students ∩ lazy = Ø → brilliant ∩ lazy = Ø for those students."
      },
      {
        question: "If 'All men are mortal' and 'Socrates is a man', then?",
        options: ["Socrates is mortal", "Socrates is immortal", "Socrates may or may not be mortal", "None of these"],
        answer: "Socrates is mortal",
        explanation: "Classic syllogism: All men ⊆ mortal; Socrates ⊆ men → Socrates ⊆ mortal."
      },
      {
        question: "If 'Either the train is late or I miss the exam', and I did not miss the exam, then?",
        options: ["The train was late", "The train was on time", "Both are true", "Cannot be determined"],
        answer: "The train was late",
        explanation: "Exclusive either-or → if one is false, the other must be true."
      },
      {
        question: "If 'All A are B' and 'No B is C', what can we conclude?",
        options: ["No A is C", "Some A are C", "All C are A", "None of these"],
        answer: "No A is C",
        explanation: "A ⊆ B and B ∩ C = Ø → A ∩ C = Ø."
      },
      {
        question: "If 'Some pens are pencils' and 'No pencil is an eraser', then?",
        options: ["Some pens are not erasers", "All pens are erasers", "Some erasers are pens", "None of these"],
        answer: "Some pens are not erasers",
        explanation: "Pencils ⊆ ¬erasers; pens ∩ pencils exist → those pens are not erasers."
      },
      {
        question: "If 'All apples are fruits' and 'Some fruits are bananas', then?",
        options: ["Some apples are bananas", "All bananas are fruits", "Some fruits are apples", "Both II and III"],
        answer: "Both II and III",
        explanation: "Apples ⊆ fruits, bananas ⊆ fruits → some fruits are apples; all bananas ⊆ fruits."
      },
      {
        question: "If 'Some politicians are honest' and 'All honest are respected', what follows?",
        options: ["Some politicians are respected", "All politicians are respected", "Some respected are politicians", "Both I and III"],
        answer: "Both I and III",
        explanation: "Politicians ∩ honest ⊆ respected → some politicians are respected; some respected are politicians."
      },
      {
        question: "If 'Either Ram goes to Delhi or Shyam goes to Mumbai', and Shyam went to Mumbai, then?",
        options: ["Ram did not go to Delhi", "Ram also went to Delhi", "Ram may or may not have gone", "Cannot be determined"],
        answer: "Ram did not go to Delhi",
        explanation: "Exclusive either-or condition → only one can happen."
      },
      {
        question: "If 'All cars are vehicles' and 'Some vehicles are bikes', then?",
        options: ["Some cars are bikes", "All bikes are cars", "Some vehicles are cars", "Both I and III"],
        answer: "Some vehicles are cars",
        explanation: "Cars ⊆ vehicles → so, some vehicles (cars) are cars."
      },
      {
        question: "If 'All computers are machines' and 'No machine is perfect', then?",
        options: ["No computer is perfect", "Some computers are perfect", "All computers are perfect", "Cannot be determined"],
        answer: "No computer is perfect",
        explanation: "Computers ⊆ machines; machines ∩ perfect = Ø → computers ∩ perfect = Ø."
      },
      {
        question: "If 'Some girls are doctors' and 'All doctors are intelligent', what follows?",
        options: ["Some girls are intelligent", "All girls are intelligent", "Some intelligent are girls", "Both I and III"],
        answer: "Both I and III",
        explanation: "Girls ∩ doctors ⊆ intelligent → I and III follow."
      },
      {
        question: "If 'No A is B' and 'All C are A', then?",
        options: ["No C is B", "All B are A", "Some B are not C", "None of these"],
        answer: "No C is B",
        explanation: "C ⊆ A and A ∩ B = Ø → C ∩ B = Ø."
      },
      {
        question: "If 'Either Sita sings or Gita dances', and Gita did not dance, then?",
        options: ["Sita sings", "Sita does not sing", "Both are false", "Cannot be determined"],
        answer: "Sita sings",
        explanation: "Exclusive either-or → if one is false, the other must be true."
      },
      {
        question: "If 'Some mobiles are smart' and 'All smart are costly', then?",
        options: ["Some mobiles are costly", "All mobiles are costly", "Some costly are mobiles", "Both I and III"],
        answer: "Both I and III",
        explanation: "Mobiles ∩ smart ⊆ costly → I and III follow."
      },
      {
        question: "If 'All teachers are educated' and 'Some educated are rich', then?",
        options: ["Some teachers are rich", "Some rich are educated", "All rich are teachers", "Only II follows"],
        answer: "Only II follows",
        explanation: "Some educated ⊆ rich → II follows; no direct teacher–rich link."
      },
      {
        question: "If 'No soldier is coward' and 'Some soldiers are brave', then?",
        options: ["All brave are not cowards", "Some brave are not cowards", "Some brave are soldiers", "Both II and III"],
        answer: "Both II and III",
        explanation: "Soldiers ∩ brave; soldiers ∩ coward = Ø → both II and III follow."
      },
      {
        question: "If 'All stars are suns' and 'All suns are galaxies', then?",
        options: ["Some stars are galaxies", "All stars are galaxies", "Some galaxies are stars", "Both II and III"],
        answer: "Both II and III",
        explanation: "Stars ⊆ suns ⊆ galaxies → II and III follow."
      },
      {
        question: "If 'Either Ramesh is at home or Suresh is in office', and Ramesh is not at home, then?",
        options: ["Suresh is in office", "Suresh is not in office", "Both are true", "Cannot be determined"],
        answer: "Suresh is in office",
        explanation: "Exclusive either-or → if one is false, the other must be true."
      },
      {
        question: "If 'Some books are novels' and 'All novels are interesting', then?",
        options: ["Some books are interesting", "All books are interesting", "Some interesting are books", "Both I and III"],
        answer: "Both I and III",
        explanation: "Books ∩ novels ⊆ interesting → both I and III follow."
      },
      {
        question: "If 'No mango is an apple' and 'All apples are fruits', what can be said?",
        options: ["No mango is fruit", "Some fruits are not mangoes", "All fruits are apples", "None of these"],
        answer: "Some fruits are not mangoes",
        explanation: "Apples ⊆ fruits; mango ∩ apple = Ø → some fruits (apples) ≠ mangoes."
      },
      {
        question: "If 'All children are students' and 'Some students are brilliant', then?",
        options: ["Some children are brilliant", "All brilliant are children", "Some brilliant are students", "Both I and III"],
        answer: "Both I and III",
        explanation: "Children ⊆ students; students ∩ brilliant → I and III follow."
      },
      {
        question: "If 'Some flowers are red' and 'All red are beautiful', then?",
        options: ["Some flowers are beautiful", "All flowers are beautiful", "Some beautiful are flowers", "Both I and III"],
        answer: "Both I and III",
        explanation: "Flowers ∩ red ⊆ beautiful → I and III follow."
      },
      {
        question: "If 'All buses are vehicles' and 'No vehicle is a cycle', then?",
        options: ["No bus is cycle", "All cycles are vehicles", "Some buses are cycles", "None of these"],
        answer: "No bus is cycle",
        explanation: "Buses ⊆ vehicles; vehicles ∩ cycle = Ø → buses ∩ cycle = Ø."
      },
      {
        question: "If 'Either Sun rises or Moon shines', and Sun does not rise, then?",
        options: ["Moon shines", "Moon does not shine", "Both shine", "Cannot be determined"],
        answer: "Moon shines",
        explanation: "Exclusive either-or → one must be true if the other is false."
      },
      {
        question: "If 'All A are B' and 'Some B are C', then?",
        options: ["Some A are C", "All C are A", "Some C are B", "Only III follows"],
        answer: "Only III follows",
        explanation: "Some B ⊆ C → III follows; no direct A–C link."
      },
      {
        question: "If 'No dog is cat' and 'All cats are animals', what follows?",
        options: ["No dog is animal", "Some animals are cats", "All animals are dogs", "Both I and II"],
        answer: "Some animals are cats",
        explanation: "Cats ⊆ animals → II follows; no dog–animal relation."
      },
      {
        question: "If 'Some students are tall' and 'Some tall are athletes', then?",
        options: ["Some students are athletes", "Some athletes are students", "Some tall are students", "Only III follows"],
        answer: "Only III follows",
        explanation: "Students ∩ tall and tall ∩ athletes exist separately; only III is definite."
      },
      {
        question: "If 'All cars are fast' and 'No fast thing is cheap', then?",
        options: ["No car is cheap", "All cheap are cars", "Some cars are cheap", "None of these"],
        answer: "No car is cheap",
        explanation: "Cars ⊆ fast; fast ∩ cheap = Ø → cars ∩ cheap = Ø."
      },
      {
        question: "If 'Some papers are books' and 'Some books are novels', then?",
        options: ["Some papers are novels", "All novels are papers", "Some books are papers", "Only III follows"],
        answer: "Only III follows",
        explanation: "Some papers ⊆ books → III follows; no direct paper–novel link."
      },   
  ];
  

 export default logicalStatementQuestions;