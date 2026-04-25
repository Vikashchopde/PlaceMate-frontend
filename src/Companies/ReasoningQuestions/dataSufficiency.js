const dataSufficiencyQuestions = [
    {
      question: `What is the value of x?  
  I. x² = 49  
  II. x is a positive integer.`,
      options: [
        "Statement I alone is sufficient",
        "Statement II alone is sufficient",
        "Both I and II together are sufficient",
        "Neither I nor II is sufficient"
      ],
      answer: "Both I and II together are sufficient",
      explanation: `Statement I gives x = ±7.  
  Statement II tells x is a positive integer.  
  Together → x = 7.`
    },
    {
        question: `Is x an even number?  
    I. x is divisible by 2.  
    II. x is a multiple of 4.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Only I sufficient",
        explanation: `Divisible by 2 confirms even number.  
    II is sufficient too but I alone is enough.`
      },
      {
        question: `What is the value of y?  
    I. y² - 4y + 4 = 0  
    II. y is a positive number.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Both sufficient",
        explanation: `I gives (y-2)² = 0 → y = 2.  
    II confirms it's positive. Together sufficient.`
      },
      {
        question: `Is A older than B?  
    I. B was born in 2005.  
    II. A was born in 2004.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Both sufficient",
        explanation: `A is born earlier → A is older.`
      },
      {
        question: `Is the number prime?  
    I. It has only 2 factors.  
    II. It is greater than 1.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Both sufficient",
        explanation: `Prime numbers have 2 factors and are > 1 → both needed.`
      },
      {
        question: `What is the area of the rectangle?  
    I. Length is 10 cm.  
    II. Breadth is 5 cm.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Both sufficient",
        explanation: `Area = length × breadth → need both values.`
      },
      {
        question: `Is 784 a perfect square?  
    I. √784 = 28.  
    II. 28 × 28 = 784.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Either I or II sufficient"
        ],
        answer: "Either I or II sufficient",
        explanation: `Either statement alone confirms it's a perfect square.`
      },
      {
        question: `What is the average of 3 numbers: x, y, z?  
    I. x + y + z = 90  
    II. x = y = z`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Only I sufficient",
        explanation: `Average = sum ÷ 3 → Statement I is enough.`
      },
      {
        question: `Is the number divisible by 6?  
    I. The number is even.  
    II. The number is divisible by 3.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Both sufficient",
        explanation: `Divisibility by 6 requires divisibility by 2 and 3 → need both.`
      },
      {
        question: `Is the sum of two angles 90°?  
    I. One angle is 30°.  
    II. The other angle is 60°.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Both sufficient",
        explanation: `30 + 60 = 90 → both needed.`
      },
      {
        question: `Is a triangle right-angled?  
    I. One angle is 90°.  
    II. All sides are equal.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Only I sufficient",
        explanation: `Statement I directly proves right angle. II implies equilateral, not necessarily right.`
      },
      {
        question: `Is x > y?  
    I. x = y + 2  
    II. y = 5`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Both sufficient",
        explanation: `I gives relation, II gives value → x = 7 > 5`
      },
      {
        question: `What is the perimeter of a square?  
    I. One side is 6 cm.  
    II. Area is 36 cm².`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Either I or II sufficient"
        ],
        answer: "Either I or II sufficient",
        explanation: `Side = 6 in both → perimeter = 4 × side`
      },
      {
        question: `What is the value of a 2-digit number?  
    I. The sum of digits is 9.  
    II. The number is divisible by 9.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Neither sufficient",
        explanation: `Many numbers satisfy both separately and together.`
      },
      {
        question: `Is the number even?  
    I. The unit digit is 8.  
    II. The number is divisible by 4.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Either I or II sufficient"
        ],
        answer: "Either I or II sufficient",
        explanation: `Even digit confirms even; divisible by 4 ⇒ even`
      },
      {
        question: `Is x divisible by 9?  
    I. Sum of digits of x is 27.  
    II. x ends in 0.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Only II sufficient"
        ],
        answer: "Only I sufficient",
        explanation: `If digit sum is 27 ⇒ divisible by 9; II irrelevant`
      },
      {
        question: `What is the value of p²?  
    I. p = 7  
    II. p + 3 = 10`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Either I or II sufficient"
        ],
        answer: "Either I or II sufficient",
        explanation: `Both I and II lead to p = 7 ⇒ p² = 49`
      },
      {
        question: `Is z a negative number?  
    I. z² = 25  
    II. z < 0`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Only II sufficient"
        ],
        answer: "Only II sufficient",
        explanation: `I gives z = ±5 → can’t determine sign; II confirms negative`
      },
      {
        question: `Is it Monday today?  
    I. Day after tomorrow is Wednesday.  
    II. Yesterday was Sunday.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Either I or II sufficient"
        ],
        answer: "Either I or II sufficient",
        explanation: `Both imply today is Monday`
      },
      {
        question: `Is a number a multiple of 8?  
    I. The last three digits of the number are 000.  
    II. It is divisible by both 2 and 4.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Only II sufficient"
        ],
        answer: "Only I sufficient",
        explanation: `If last 3 digits = 000 → divisible by 8`
      },
      {
        question: `What is the total cost of 3 pens and 2 pencils?  
    I. One pen costs ₹10.  
    II. Two pencils cost ₹6.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Both sufficient",
        explanation: `Need both pen and pencil prices to calculate total`
      },
      {
        question: `Is the triangle isosceles?  
    I. Two sides are equal.  
    II. Two angles are equal.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Either I or II sufficient"
        ],
        answer: "Either I or II sufficient",
        explanation: `Both individually prove isosceles triangle`
      },
      {
        question: `Is x greater than 10?  
    I. x² > 100  
    II. x is positive`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Both sufficient",
        explanation: `I: x² > 100 ⇒ x > 10 or x < -10; II confirms x > 10`
      },
      {
        question: `Is number 481 divisible by 3?  
    I. Sum of digits = 13  
    II. 481 is odd`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Only I sufficient",
        explanation: `Divisibility rule for 3 depends on digit sum = 13 ⇒ not divisible`
      },
      {
        question: `Is A the niece of B?  
    I. A is the daughter of B’s brother.  
    II. A is a girl.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Both sufficient",
        explanation: `I gives family relation, II confirms gender`
      },
      {
        question: `Is the number a multiple of both 3 and 5?  
    I. It ends in 5.  
    II. The digit sum is 12.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Neither sufficient",
        explanation: `Need both conditions to be true to confirm divisibility by 15`
      },
      {
        question: `Is x² = 49?  
    I. x is 7.  
    II. x² = 49`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Either I or II sufficient"
        ],
        answer: "Either I or II sufficient",
        explanation: `Both confirm same fact independently`
      },
      {
        question: `What is the value of y³?  
    I. y = 2  
    II. y² = 4 and y > 0`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Either I or II sufficient"
        ],
        answer: "Either I or II sufficient",
        explanation: `Both give y = 2 → y³ = 8`
      },
      {
        question: `Is x an integer?  
    I. x² = 49  
    II. x is rational`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Only I sufficient",
        explanation: `I gives x = ±7 ⇒ integer; II alone not sufficient`
      },
      {
        question: `Is the number a leap year?  
    I. It is divisible by 4 but not by 100.  
    II. It is divisible by 400.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Either I or II sufficient"
        ],
        answer: "Either I or II sufficient",
        explanation: `Leap year rule: either of the two conditions works`
      },
      {
        question: `What is the speed of the car?  
    I. Distance = 120 km  
    II. Time = 2 hours`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Both sufficient",
        explanation: `Speed = distance / time → need both values`
      },
      {
        question: `What is the sum of three consecutive even numbers?  
    I. The middle number is 12.  
    II. The average of the three numbers is 12.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Either I or II sufficient"
        ],
        answer: "Either I or II sufficient",
        explanation: `If middle number or average = 12 → numbers = 10, 12, 14 → sum = 36`
      },
      {
        question: `Is Ramesh taller than Suresh?  
    I. Ramesh is 6 feet tall.  
    II. Suresh is shorter than 6 feet.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Both statements together are sufficient"
        ],
        answer: "Both statements together are sufficient",
        explanation: `Together, we can compare height and conclude`
      },
      {
        question: `What is the value of x + y?  
    I. x = 10, y = 5  
    II. x + y = 15`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Either I or II sufficient"
        ],
        answer: "Either I or II sufficient",
        explanation: `Either gives full sum directly`
      },
      {
        question: `Is the number divisible by 2 and 5?  
    I. It ends in 0.  
    II. It is an even number.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Only II sufficient"
        ],
        answer: "Only I sufficient",
        explanation: `Ending in 0 ensures divisibility by both 2 and 5`
      },
      {
        question: `Is z > 100?  
    I. z = x + y  
    II. x = 40, y = 70`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Only II sufficient"
        ],
        answer: "Both sufficient",
        explanation: `I gives relation; II gives values ⇒ z = 110 > 100`
      },
      {
        question: `What is the area of the circle?  
    I. Radius = 7 cm  
    II. Diameter = 14 cm`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Either I or II sufficient"
        ],
        answer: "Either I or II sufficient",
        explanation: `Radius or diameter gives area: πr²`
      },
      {
        question: `Is A the father of B?  
    I. A is parent of B.  
    II. A is male.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Both sufficient",
        explanation: `Parent + male ⇒ father`
      },
      {
        question: `What is the value of a 2-digit number?  
    I. Units digit is 5.  
    II. Number is divisible by 5.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Neither sufficient",
        explanation: `Many numbers satisfy both; exact value not known`
      },
      {
        question: `Is the number a cube of an integer?  
    I. Cube root of number is 4.  
    II. Number = 64.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Either I or II sufficient"
        ],
        answer: "Either I or II sufficient",
        explanation: `I ⇒ number = 64; II gives number directly ⇒ both sufficient`
      },
      {
        question: `Is the figure a square?  
    I. All four sides are equal.  
    II. All four angles are right angles.`,
        options: [
          "Only I sufficient",
          "Only II sufficient",
          "Both sufficient",
          "Neither sufficient"
        ],
        answer: "Both sufficient",
        explanation: `Square requires both equal sides and 90° angles`
      },
  ];
  
  export default dataSufficiencyQuestions;