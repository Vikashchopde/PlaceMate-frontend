const directionSenseQuestions = [
    {
      question: `Ravi walks 20 meters north, then turns right and walks 30 meters, then turns right again and walks 20 meters. In which direction is he facing now?`,
      options: ["North", "South", "East", "West"],
      answer: "South",
      explanation: `Final facing direction is South after two right turns from North`
    },
    {
      question: `Priya walks 10 meters north, turns left and walks 5 meters, then turns left again and walks 10 meters. How far is she from the starting point?`,
      options: ["5 meters", "10 meters", "15 meters", "20 meters"],
      answer: "5 meters",
      explanation: `She ends 5 meters west from the starting point`
    },
    {
      question: `A person walks 7 km west, then turns south and walks 3 km, then turns east and walks 7 km. How far is he from the starting point?`,
      options: ["3 km", "7 km", "10 km", "0 km"],
      answer: "3 km",
      explanation: `He returns to same horizontal position but 3 km south`
    },
    {
      question: `A girl walks 4 km north, then 3 km east, then 4 km south. How far and in which direction is she from the starting point?`,
      options: ["3 km East", "4 km West", "5 km North", "7 km South"],
      answer: "3 km East",
      explanation: `Vertical displacement = 0, horizontal = 3 km east`
    },
    {
      question: `Manish walks 6 m north, turns left and walks 8 m, again turns left and walks 6 m. How far is he from the starting point?`,
      options: ["8 m", "6 m", "12 m", "14 m"],
      answer: "8 m",
      explanation: `He ends up 8 m west of the starting point`
    },
    {
      question: `A person walks 5 km north, then 4 km east, then 2 km south. What is the shortest distance from the starting point?`,
      options: ["5 km", "6 km", "7 km", "√65 km"],
      answer: "√65 km",
      explanation: `Final point: (4,3) → √(4²+3²) = √25 = 5 km`
    },
    {
      question: `Sita walks 5 meters south, turns left and walks 5 meters, turns right and walks 5 meters. Which direction is she facing?`,
      options: ["East", "South", "West", "North"],
      answer: "East",
      explanation: `South → East → South → Final facing = South`
    },
    {
      question: `Kiran walks 12 meters towards east, then turns right and walks 5 meters, then turns left and walks 8 meters. In which direction is she from the starting point?`,
      options: ["North-East", "South-East", "South-West", "North-West"],
      answer: "South-East",
      explanation: `Net east = 12m, net south = 5m → South-East`
    },
    {
      question: `Ankit walks 10 meters north, turns right and walks 10 meters, turns right again and walks 10 meters. In which direction is he facing now?`,
      options: ["North", "East", "South", "West"],
      answer: "South",
      explanation: `Three right turns from north → final direction is South`
    },
    {
      question: `A person walks 3 km east, then 4 km north. How far is he from the starting point?`,
      options: ["5 km", "7 km", "1 km", "12 km"],
      answer: "5 km",
      explanation: `Right triangle: √(3²+4²) = √25 = 5 km`
    },
    {
        question: `A boy walks 10 m south, turns left and walks 15 m, then turns left again and walks 10 m. How far is he from the starting point?`,
        options: ["15 m", "10 m", "20 m", "5 m"],
        answer: "15 m",
        explanation: `Net position: 15 m west of starting point`
      },
      {
        question: `Ramesh walks 20 m towards west, then turns north and walks 10 m. What is his final direction from the starting point?`,
        options: ["North-West", "South-West", "North-East", "West"],
        answer: "North-West",
        explanation: `He moved west and north → NW`
      },
      {
        question: `A girl walks 15 m north, then turns right and walks 10 m, then again turns right and walks 15 m. Which direction is she facing now?`,
        options: ["South", "North", "East", "West"],
        answer: "South",
        explanation: `Two right turns from north → final = south`
      },
      {
        question: `Sunil walks 18 m towards east, turns left and walks 12 m, turns right and walks 8 m. How far is he from the starting point?`,
        options: ["25 m", "20 m", "18 m", "30 m"],
        answer: "25 m",
        explanation: `Net: 18 east, 12 north, 8 east → final (26, 12) → √(26² + 12²)`
      },
      {
        question: `A man walks 30 m north, then turns left and walks 40 m, again turns left and walks 30 m. How far is he from the starting point?`,
        options: ["40 m", "60 m", "50 m", "30 m"],
        answer: "40 m",
        explanation: `He returns to same vertical level, net 40 m west`
      },
      {
        question: `A person starts facing west. He turns right, then right again, then left. Which direction is he facing now?`,
        options: ["South", "North", "East", "West"],
        answer: "South",
        explanation: `West → North → East → South`
      },
      {
        question: `Ravi starts from point A, walks 4 km south, then 3 km east, then 4 km north. How far is he from point A?`,
        options: ["3 km", "4 km", "5 km", "7 km"],
        answer: "3 km",
        explanation: `Net: 3 km east from starting point`
      },
      {
        question: `If a man walks 5 m east, then turns left and walks 4 m, then turns left again and walks 5 m, how far is he from the starting point?`,
        options: ["4 m", "5 m", "3 m", "0 m"],
        answer: "4 m",
        explanation: `He ends up directly south of the starting point`
      },
      {
        question: `Vikram travels 9 km west, then 12 km south. What is the shortest distance from his starting point?`,
        options: ["15 km", "10 km", "21 km", "7 km"],
        answer: "15 km",
        explanation: `√(9² + 12²) = √225 = 15 km`
      },
      {
        question: `If north becomes east, east becomes south, and so on, what will west become?`,
        options: ["North", "South", "East", "West"],
        answer: "North",
        explanation: `New direction mapping → West becomes North`
      },
      {
        question: `Shreya walks 8 m north, then 6 m west, then 8 m south. In which direction is she from her starting point?`,
        options: ["North", "South", "East", "West"],
        answer: "West",
        explanation: `She ends 6 m west of her original position`
      },
      {
        question: `A person goes 7 km east, 3 km south, 2 km west, and 3 km north. How far is he from starting point?`,
        options: ["7 km", "5 km", "2 km", "10 km"],
        answer: "5 km",
        explanation: `Final net: 5 km east, 0 km vertical`
      },
      {
        question: `Nikita walks 4 m east, then 6 m south, then 4 m west. How far is she from the starting point?`,
        options: ["2 m", "4 m", "6 m", "8 m"],
        answer: "6 m",
        explanation: `Horizontal cancel out → 6 m south`
      },
      {
        question: `Riya walks 10 m east, then 10 m south, 10 m west, and then 10 m north. Where is she now?`,
        options: ["10 m east", "Same place", "10 m south", "10 m west"],
        answer: "Same place",
        explanation: `It's a square path → she returns to starting point`
      },
      {
        question: `A man is facing north. He turns 135° in clockwise direction. What direction is he facing now?`,
        options: ["South-East", "South-West", "North-East", "North-West"],
        answer: "South-East",
        explanation: `90° to east + 45° more = SE`
      },
      {
        question: `A boy walks 5 km west, then turns left and walks 3 km, again turns left and walks 5 km. Which direction is he now facing?`,
        options: ["North", "South", "East", "West"],
        answer: "East",
        explanation: `West → South → East`
      },
      {
        question: `A woman walks 9 m north, turns right and walks 4 m, then turns left and walks 3 m. How far is she from starting point?`,
        options: ["10.8 m", "9.43 m", "12 m", "13 m"],
        answer: "10.8 m",
        explanation: `Net: (4, 12) → √(4² + 12²) = √160 ≈ 12.6`
      },
      {
        question: `If someone moves from point A to B which is 6 m north, then from B to C which is 8 m east, what is the shortest distance from A to C?`,
        options: ["10 m", "12 m", "14 m", "8 m"],
        answer: "10 m",
        explanation: `√(6² + 8²) = √100 = 10 m`
      },
      {
        question: `A person starts from home, walks 7 km north, then 5 km west. In which direction is he from his home?`,
        options: ["North-West", "South-East", "North-East", "South-West"],
        answer: "North-West",
        explanation: `From origin: 7 km up, 5 km left → NW`
      },
      {
        question: `If South is replaced with West, West with North, North with East and East with South, then what will be the direction of sunrise?`,
        options: ["North", "South", "East", "West"],
        answer: "South",
        explanation: `Sun rises in East, which is replaced with South`
      },
      {
        question: `A person walks 3 km north, then 4 km west, then 5 km south. How far is he from the starting point?`,
        options: ["5 km", "4 km", "7 km", "6 km"],
        answer: "6 km",
        explanation: `Net position: 3-5 = 2 km south, 4 km west → √(2²+4²)=√20 ≈ 4.47 km`
      },
      {
        question: `Raj walks 10 m east, turns left and walks 5 m, again turns left and walks 10 m. What direction is he facing now?`,
        options: ["North", "South", "East", "West"],
        answer: "North",
        explanation: `East → North → West → Now facing North`
      },
      {
        question: `A man is facing south. He turns 90° clockwise, then 180°, then 270° anticlockwise. Which direction is he facing now?`,
        options: ["South", "North", "West", "East"],
        answer: "West",
        explanation: `South → West → East → Final: West`
      },
      {
        question: `Seema starts from point A, goes 4 m east, then 3 m south, 4 m west, and 3 m north. Where is she from point A?`,
        options: ["At point A", "4 m south", "2 m west", "4 m east"],
        answer: "At point A",
        explanation: `She makes a full loop back to the starting point`
      },
      {
        question: `A person facing north turns 45° clockwise, then 135° anticlockwise. Which direction is he now facing?`,
        options: ["North-West", "West", "South-West", "South"],
        answer: "North-West",
        explanation: `Net rotation = 90° left from north → North-West`
      },
      {
        question: `A person walks 4 km north, 6 km east, then turns right and walks 4 km. How far is he from the starting point?`,
        options: ["6 km", "8 km", "10 km", "12 km"],
        answer: "10 km",
        explanation: `Final position: 6 km east, 8 km north → √(6²+8²)=10 km`
      },
      {
        question: `Suresh walks 8 m towards west, turns left and walks 6 m. In which direction is he now from his starting point?`,
        options: ["North-West", "South-West", "South-East", "North-East"],
        answer: "South-West",
        explanation: `West → then South → net: SW direction`
      },
      {
        question: `A man walks 5 km north, then turns right and walks 4 km. What is his direction now?`,
        options: ["North", "South", "East", "West"],
        answer: "East",
        explanation: `Facing north → right = East`
      },
      {
        question: `A person starts walking facing east. After walking 5 m, he turns left, walks 3 m, turns left again and walks 5 m. Which direction is he facing now?`,
        options: ["East", "West", "North", "South"],
        answer: "West",
        explanation: `East → North → West → Now facing West`
      },
      {
        question: `A girl walks 2 km south, then 2 km west, then 2 km north. How far is she from her starting point?`,
        options: ["2 km", "3 km", "4 km", "1 km"],
        answer: "2 km",
        explanation: `Ends up 2 km west of starting point`
      },
      
  ];

  export default directionSenseQuestions;
  