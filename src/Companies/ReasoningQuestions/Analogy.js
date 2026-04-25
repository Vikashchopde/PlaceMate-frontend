const analogyQuestions = [
    {
      question: `Bird : Fly :: Fish : ?`,
      options: ["Swim", "Water", "Scale", "Gills"],
      answer: "Swim",
      explanation: `"Birds Fly" → "Fish Swim"`
    },
    {
      question: `Painter : Brush :: Writer : ?`,
      options: ["Book", "Paper", "Pen", "Notebook"],
      answer: "Pen",
      explanation: `"Painter uses Brush" → "Writer uses Pen"`
    },
    {
      question: `Heart : Circulation :: Lungs : ?`,
      options: ["Air", "Breathing", "Oxygen", "Filtering"],
      answer: "Breathing",
      explanation: `"Heart does Circulation" → "Lungs do Breathing"`
    },
    {
      question: `Knife : Cut :: Pen : ?`,
      options: ["Write", "Paper", "Ink", "Draw"],
      answer: "Write",
      explanation: `"Knife is used to Cut" → "Pen is used to Write"`
    },
    {
      question: `Car : Road :: Train : ?`,
      options: ["Driver", "Track", "Speed", "Station"],
      answer: "Track",
      explanation: `"Car moves on Road" → "Train moves on Track"`
    },
    {
      question: `Eyes : See :: Ears : ?`,
      options: ["Hear", "Sense", "Feel", "Think"],
      answer: "Hear",
      explanation: `"Eyes help us See" → "Ears help us Hear"`
    },
    {
      question: `Doctor : Hospital :: Teacher : ?`,
      options: ["Classroom", "School", "Books", "Student"],
      answer: "School",
      explanation: `"Doctor works in Hospital" → "Teacher works in School"`
    },
    {
      question: `Fire : Heat :: Ice : ?`,
      options: ["Snow", "Cold", "Cool", "Frozen"],
      answer: "Cold",
      explanation: `"Fire gives Heat" → "Ice gives Cold"`
    },
    {
      question: `Dog : Bark :: Cat : ?`,
      options: ["Purr", "Meow", "Roar", "Howl"],
      answer: "Meow",
      explanation: `"Dog Barks" → "Cat Meows"`
    },
    {
      question: `Clock : Time :: Thermometer : ?`,
      options: ["Weather", "Heat", "Temperature", "Degree"],
      answer: "Temperature",
      explanation: `"Clock measures Time" → "Thermometer measures Temperature"`
    },
    {
        question: `Book : Reading :: Fork : ?`,
        options: ["Drawing", "Writing", "Eating", "Cooking"],
        answer: "Eating",
        explanation: `"Book is used for Reading" → "Fork is used for Eating"`
      },
      {
        question: `Sugar : Sweet :: Lemon : ?`,
        options: ["Yellow", "Sour", "Juice", "Citrus"],
        answer: "Sour",
        explanation: `"Sugar tastes Sweet" → "Lemon tastes Sour"`
      },
      {
        question: `Candle : Wax :: Pencil : ?`,
        options: ["Wood", "Lead", "Ink", "Paper"],
        answer: "Lead",
        explanation: `"Candle is made of Wax" → "Pencil is made of Lead"`
      },
      {
        question: `Tree : Forest :: Star : ?`,
        options: ["Sky", "Constellation", "Sun", "Galaxy"],
        answer: "Galaxy",
        explanation: `"Trees form a Forest" → "Stars form a Galaxy"`
      },
      {
        question: `Foot : Shoe :: Hand : ?`,
        options: ["Ring", "Glove", "Watch", "Fingers"],
        answer: "Glove",
        explanation: `"Foot wears a Shoe" → "Hand wears a Glove"`
      },
      {
        question: `Smile : Happiness :: Cry : ?`,
        options: ["Tears", "Pain", "Sadness", "Eyes"],
        answer: "Sadness",
        explanation: `"Smile indicates Happiness" → "Cry indicates Sadness"`
      },
      {
        question: `Ship : Ocean :: Car : ?`,
        options: ["Land", "Garage", "Speed", "Wheel"],
        answer: "Land",
        explanation: `"Ship moves in Ocean" → "Car moves on Land"`
      },
      {
        question: `Tailor : Clothes :: Carpenter : ?`,
        options: ["Tools", "Wood", "Furniture", "Hammer"],
        answer: "Furniture",
        explanation: `"Tailor makes Clothes" → "Carpenter makes Furniture"`
      },
      {
        question: `Bee : Honey :: Cow : ?`,
        options: ["Milk", "Grass", "Farm", "Animal"],
        answer: "Milk",
        explanation: `"Bee produces Honey" → "Cow produces Milk"`
      },
      {
        question: `Knife : Sharp :: Cotton : ?`,
        options: ["Soft", "White", "Warm", "Natural"],
        answer: "Soft",
        explanation: `"Knife is Sharp" → "Cotton is Soft"`
      },
      {
        question: `Eyes : Vision :: Tongue : ?`,
        options: ["Speak", "Taste", "Sound", "Saliva"],
        answer: "Taste",
        explanation: `"Eyes help in Vision" → "Tongue helps in Taste"`
      },
      {
        question: `Clock : Seconds :: Calendar : ?`,
        options: ["Dates", "Hours", "Time", "Numbers"],
        answer: "Dates",
        explanation: `"Clock measures Seconds" → "Calendar shows Dates"`
      },
      {
        question: `Word : Sentence :: Page : ?`,
        options: ["Book", "Chapter", "Paragraph", "Note"],
        answer: "Book",
        explanation: `"Words form a Sentence" → "Pages form a Book"`
      },
      {
        question: `Hand : Palm :: Foot : ?`,
        options: ["Sole", "Toe", "Ankle", "Leg"],
        answer: "Sole",
        explanation: `"Palm is part of Hand" → "Sole is part of Foot"`
      },
      {
        question: `Oxygen : Respiration :: Carbon Dioxide : ?`,
        options: ["Photosynthesis", "Exhale", "Breath", "Plant"],
        answer: "Photosynthesis",
        explanation: `"Oxygen used in Respiration" → "CO₂ used in Photosynthesis"`
      },
      {
        question: `Farmer : Plough :: Soldier : ?`,
        options: ["Gun", "Shoes", "War", "Discipline"],
        answer: "Gun",
        explanation: `"Farmer uses Plough" → "Soldier uses Gun"`
      },
      {
        question: `Book : Author :: Painting : ?`,
        options: ["Brush", "Canvas", "Painter", "Art"],
        answer: "Painter",
        explanation: `"Book is made by Author" → "Painting is made by Painter"`
      },
      {
        question: `Eyes : Blind :: Ears : ?`,
        options: ["Deaf", "Mute", "Noise", "Silence"],
        answer: "Deaf",
        explanation: `"No eyes → Blind" → "No ears → Deaf"`
      },
      {
        question: `Fire : Smoke :: Rain : ?`,
        options: ["Drop", "Umbrella", "Water", "Mud"],
        answer: "Mud",
        explanation: `"Fire produces Smoke" → "Rain produces Mud"`
      },
      {
        question: `King : Throne :: Judge : ?`,
        options: ["Bench", "Court", "Hammer", "Law"],
        answer: "Bench",
        explanation: `"King sits on Throne" → "Judge sits on Bench"`
      },
      {
        question: `Knife : Cut :: Pen : ?`,
        options: ["Ink", "Paper", "Write", "Notebook"],
        answer: "Write",
        explanation: `"Knife is used to Cut" → "Pen is used to Write"`
      },
      {
        question: `Cup : Coffee :: Bowl : ?`,
        options: ["Spoon", "Soup", "Plate", "Glass"],
        answer: "Soup",
        explanation: `"Cup holds Coffee" → "Bowl holds Soup"`
      },
      {
        question: `Battery : Power :: Earphones : ?`,
        options: ["Music", "Phone", "Mic", "Wire"],
        answer: "Music",
        explanation: `"Battery gives Power" → "Earphones give Music"`
      },
      {
        question: `Teacher : School :: Doctor : ?`,
        options: ["Patient", "Medicine", "Hospital", "Nurse"],
        answer: "Hospital",
        explanation: `"Teacher works in School" → "Doctor works in Hospital"`
      },
      {
        question: `Engine : Train :: Heart : ?`,
        options: ["Blood", "Body", "Life", "Lungs"],
        answer: "Body",
        explanation: `"Engine drives Train" → "Heart drives Body"`
      },
      {
        question: `Lock : Key :: Problem : ?`,
        options: ["Clue", "Hint", "Answer", "Solution"],
        answer: "Solution",
        explanation: `"Key opens Lock" → "Solution solves Problem"`
      },
      {
        question: `Lion : Pride :: Fish : ?`,
        options: ["Group", "Swim", "Shoal", "School"],
        answer: "School",
        explanation: `"Group of Lions = Pride" → "Group of Fish = School"`
      },
      {
        question: `Laptop : Computer :: Mobile : ?`,
        options: ["Communication", "Tablet", "Phone", "Call"],
        answer: "Phone",
        explanation: `"Laptop is a type of Computer" → "Mobile is a type of Phone"`
      },
      {
        question: `Cobbler : Shoes :: Tailor : ?`,
        options: ["Stitching", "Scissors", "Cloth", "Clothes"],
        answer: "Clothes",
        explanation: `"Cobbler makes Shoes" → "Tailor makes Clothes"`
      },
      {
        question: `Voice : Sound :: Touch : ?`,
        options: ["Feel", "Sense", "Skin", "Texture"],
        answer: "Feel",
        explanation: `"Voice is heard through Sound" → "Touch is felt through Feel"`
      }
  ];
  
  export default analogyQuestions;