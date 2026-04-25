const seatingArrangementQuestions = [
    {
      question: "Five friends A, B, C, D, and E are sitting in a row. B is to the right of A but to the left of C. D is to the right of C but to the left of E. Who is sitting in the middle?",
      options: ["C", "B", "D", "A"],
      answer: "C",
      explanation: "Arrangement: A - B - C - D - E → middle person is C"
    },
    {
      question: "Six persons are sitting in a circle facing the center. A is between B and D. C is opposite A. E is to the left of B. Who is to the immediate right of C?",
      options: ["A", "E", "F", "D"],
      answer: "E",
      explanation: "Draw diagram with clues: E sits immediately right of C"
    },
    {
      question: "Seven people – A, B, C, D, E, F, G – are sitting in a row. C is to the immediate right of B and immediate left of D. A is at one end. Who is sitting at the other end?",
      options: ["G", "F", "E", "D"],
      answer: "G",
      explanation: "Arrangement: A - B - C - D ... G is at the opposite end"
    },
    {
      question: "Eight persons are sitting around a circular table facing the center. B is second to the left of A. C is opposite A. Who is to the immediate right of C?",
      options: ["D", "E", "F", "G"],
      answer: "D",
      explanation: "From placement, D sits immediately to the right of C"
    },
    {
      question: "Five persons are sitting in a row. P is sitting at one end. Q is sitting next to P. R is sitting next to Q but not in the middle. S is sitting at the other end. Who is in the middle?",
      options: ["Q", "T", "S", "R"],
      answer: "Q",
      explanation: "Arrangement: P - Q - R - T - S → Q is in the middle"
    },
    {
      question: "Six people are sitting in a row. A is to the left of B but to the right of C. D is to the right of B but to the left of E. Who is sitting in the middle?",
      options: ["B", "D", "C", "A"],
      answer: "B",
      explanation: "Arrangement: C - A - B - D - E - F → B is in the middle"
    },
    {
      question: "Four friends are sitting in a circle facing the center. A is to the right of B, C is to the left of D, who is to the left of A. Who is sitting opposite A?",
      options: ["B", "C", "D", "Can't be determined"],
      answer: "C",
      explanation: "Draw the circular arrangement: C ends up opposite A"
    },
    {
      question: "Eight people are sitting around a circle facing center. A is third to the right of B. C is second to the left of A. Who is opposite B?",
      options: ["C", "A", "D", "E"],
      answer: "C",
      explanation: "By placing positions, C comes opposite B"
    },
    {
      question: "In a row of five people, A is to the left of B, but to the right of C. D is to the left of C. Who is in the second position from the left?",
      options: ["C", "D", "A", "B"],
      answer: "C",
      explanation: "Order: D - C - A - B - E → second from left is C"
    },
    {
      question: "Six people P, Q, R, S, T, and U are sitting around a table. Q is second to the right of P. S is opposite Q. Who is to the immediate left of T?",
      options: ["U", "R", "P", "Q"],
      answer: "U",
      explanation: "Use circular arrangement logic to find U to the left of T"
    },
    {
        question: "Eight people A, B, C, D, E, F, G, and H are sitting in a circle facing the center. A is second to the right of H. B is immediate left of H. Who is to the immediate left of B?",
        options: ["C", "D", "F", "G"],
        answer: "G",
        explanation: "Use circular arrangement to place: G is immediate left of B"
      },
      {
        question: "Seven people are sitting in a row. P is to the right of Q but to the left of R. S is to the left of Q. Who is in the middle?",
        options: ["P", "Q", "R", "S"],
        answer: "P",
        explanation: "Arrange as: S - Q - P - R - ... → middle is P"
      },
      {
        question: "Six friends A, B, C, D, E, and F are sitting in a circle. D is second to the right of B. F is opposite D. Who is to the immediate left of F?",
        options: ["E", "C", "A", "B"],
        answer: "E",
        explanation: "Place each as per clues → E sits left of F"
      },
      {
        question: "Five students are sitting in a row. R is sitting next to M but not at any end. K is to the right of R. Who is at the extreme right?",
        options: ["K", "M", "R", "Can't be determined"],
        answer: "K",
        explanation: "Possible sequence: A - M - R - K - B → K is at extreme right"
      },
      {
        question: "In a circular seating, P is third to the right of Q. R is to the immediate left of P. Who is second to the left of Q?",
        options: ["P", "R", "S", "T"],
        answer: "R",
        explanation: "Place as per direction → R is second left of Q"
      },
      {
        question: "Eight people are sitting in a row facing north. A is third from left. B is to the right of A. Only two people sit between A and C. Where is C seated?",
        options: ["6th from left", "5th from left", "4th from left", "7th from left"],
        answer: "6th from left",
        explanation: "Position A at 3 → C is at position 6"
      },
      {
        question: "Five friends A, B, C, D and E are sitting in a row. D is to the left of E but right of B. A is to the right of E. Who is sitting at the center?",
        options: ["D", "E", "B", "C"],
        answer: "D",
        explanation: "Order: B - C - D - E - A → D is center"
      },
      {
        question: "Six people are sitting in a line. A is between D and F. B is to the left of D but right of C. Who is sitting at the extreme left?",
        options: ["C", "A", "B", "F"],
        answer: "C",
        explanation: "Arrange left to right: C - B - D - A - F - E → C is leftmost"
      },
      {
        question: "Seven people are sitting in a row. P sits third to the left of Q. R is at one end. If T is fourth to the right of R, who is in the center?",
        options: ["T", "P", "Q", "S"],
        answer: "P",
        explanation: "Position R at left → P ends up in middle"
      },
      {
        question: "In a circle of eight people, A sits opposite B. C is to the immediate left of A. Who is to the immediate right of B?",
        options: ["D", "E", "C", "F"],
        answer: "F",
        explanation: "Place A and B opposite → F is right of B"
      },
      {
        question: "Six people are sitting on a bench. A is to the left of B but right of D. E is at the right end. Who is second from left?",
        options: ["A", "B", "D", "C"],
        answer: "A",
        explanation: "Order: D - A - B - C - F - E → second = A"
      },
      {
        question: "In a row of 6 persons, C is between A and E. D is immediate right of E. F is to the right of D. Who is sitting at the right end?",
        options: ["F", "D", "A", "C"],
        answer: "F",
        explanation: "Final order: A - C - E - D - F → F is rightmost"
      },
      {
        question: "Eight people sit in a circle. H is to the immediate left of G. E sits opposite H. Who is to the immediate right of E?",
        options: ["A", "C", "B", "G"],
        answer: "A",
        explanation: "From layout: A is to E’s right"
      },
      {
        question: "Six people face north. B is 3rd to the right of A. D is 2nd to the left of A. Who is sitting between B and D?",
        options: ["C", "E", "F", "Can't be determined"],
        answer: "C",
        explanation: "Position them using logic → C is between B & D"
      },
      {
        question: "Five persons A, B, C, D, and E are sitting in a straight line. A is between C and D. C is not at any end. Who is sitting at the right end?",
        options: ["E", "D", "B", "Can't be determined"],
        answer: "E",
        explanation: "Arrange: B - C - A - D - E → rightmost = E"
      },
      {
        question: "Seven people A–G sit in a row. D is between A and C. F is right of G but left of B. Who sits exactly in the middle?",
        options: ["D", "C", "F", "G"],
        answer: "D",
        explanation: "After placing all, D is center"
      },
      {
        question: "In a circle of 6 friends, A is opposite D. B is to the right of A. Who is to the immediate left of D?",
        options: ["C", "E", "B", "F"],
        answer: "F",
        explanation: "Circle logic: F is left of D"
      },
      {
        question: "Eight people sit in a circle facing outward. If A is to the immediate right of B and second to the left of C, who is opposite A?",
        options: ["F", "D", "G", "E"],
        answer: "E",
        explanation: "Opposite facing needs reverse logic → E is opposite A"
      },
      {
        question: "Six friends are sitting in a line. E is between D and F. C is left of D but right of B. Who is in the middle?",
        options: ["D", "E", "C", "F"],
        answer: "E",
        explanation: "Final order: A - B - C - D - E - F → middle = E"
      },
      {
        question: "Five friends are sitting in a row. P is left of Q but right of R. S is right of Q and T is at the left end. Who is second from right?",
        options: ["S", "P", "Q", "R"],
        answer: "S",
        explanation: "Order: T - R - P - Q - S → S is second from right"
      },
      {
        question: "Eight friends A to H are sitting around a circular table. A is second to the right of H. B is opposite A. Who is to the immediate left of B?",
        options: ["C", "D", "E", "F"],
        answer: "C",
        explanation: "Placing A and H as per clues, B is opposite A, and C ends up left of B"
      },
      {
        question: "Six people are sitting in a line. A is fourth to the left of B. C is between A and B. D is to the immediate right of A. Who is sitting at the extreme left?",
        options: ["A", "D", "C", "Can't be determined"],
        answer: "A",
        explanation: "Positioning confirms A at extreme left"
      },
      {
        question: "Five friends P, Q, R, S, T sit in a circle facing center. P is to the immediate right of R. S is to the immediate left of T. Who is second to the right of Q?",
        options: ["T", "R", "S", "P"],
        answer: "T",
        explanation: "Arrangement: P → R → Q → T → S → P; 2nd right of Q is T"
      },
      {
        question: "Seven persons A to G are sitting in a row. C is to the immediate left of D. E is to the immediate right of B. A is at one end. Who is to the immediate left of F?",
        options: ["B", "D", "G", "E"],
        answer: "G",
        explanation: "Sequence built as: A - G - F - B - E - C - D"
      },
      {
        question: "Six friends sit around a circular table facing center. E is to the right of D. A is between E and F. Who is opposite A?",
        options: ["B", "D", "C", "E"],
        answer: "C",
        explanation: "Placement leads C to be opposite A"
      },
      {
        question: "Five people A to E are sitting in a row. C is between D and E. A is left of B but not next to it. Who is in the middle?",
        options: ["C", "D", "E", "A"],
        answer: "C",
        explanation: "Order: A - D - C - E - B → middle = C"
      },
      {
        question: "Eight persons are sitting in a circle. B is third to the left of A. D is to the right of B. C is opposite A. Who is second to the right of D?",
        options: ["C", "E", "F", "A"],
        answer: "F",
        explanation: "Circle placements show F is 2nd to the right of D"
      },
      {
        question: "Six persons A to F sit in a line facing north. D is third to the right of A. B is between A and C. E is at one end. Who sits at the center?",
        options: ["B", "C", "D", "A"],
        answer: "B",
        explanation: "Line-up: E - A - B - C - D - F → center is B"
      },
      {
        question: "In a row of five people, A is to the immediate right of C. B is to the immediate left of C. D is at one end. Who is in the middle?",
        options: ["C", "A", "B", "D"],
        answer: "C",
        explanation: "Order: D - B - C - A - E → middle = C"
      },
      {
        question: "Six friends P to U sit around a circle. Q is second to the left of P. T is to the right of R. S is opposite P. Who is to the immediate left of T?",
        options: ["R", "U", "Q", "S"],
        answer: "R",
        explanation: "After placing all: R is left of T"
      },
  ];
  
  export default seatingArrangementQuestions;