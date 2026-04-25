const mensurationQuestions = [
    {
      question: "What is the area of a circle with radius 7 cm?",
      options: ["154 cm²", "44 cm²", "77 cm²", "100 cm²"],
      answer: "154 cm²",
      explanation: "Area = πr² = (22/7) × 7 × 7 = 154 cm²"
    },
    {
      question: "What is the volume of a cube of side 5 cm?",
      options: ["125 cm³", "150 cm³", "100 cm³", "75 cm³"],
      answer: "125 cm³",
      explanation: "Volume = a³ = 5³ = 125 cm³"
    },
    {
      question: "Find the surface area of a sphere with radius 3 cm.",
      options: ["113.1 cm²", "124 cm²", "94.2 cm²", "132.6 cm²"],
      answer: "113.1 cm²",
      explanation: "Surface Area = 4πr² = 4 × 3.14 × 3 × 3 = 113.1 cm²"
    },
    {
      question: "What is the volume of a cylinder of radius 4 cm and height 10 cm?",
      options: ["502.4 cm³", "600 cm³", "400 cm³", "300 cm³"],
      answer: "502.4 cm³",
      explanation: "Volume = πr²h = 3.14 × 4 × 4 × 10 = 502.4 cm³"
    },
    {
      question: "What is the perimeter of a square with side 6 cm?",
      options: ["24 cm", "36 cm", "18 cm", "12 cm"],
      answer: "24 cm",
      explanation: "Perimeter = 4 × side = 4 × 6 = 24 cm"
    },
    {
      question: "What is the total surface area of a cuboid with dimensions 2 cm × 3 cm × 4 cm?",
      options: ["52 cm²", "94 cm²", "88 cm²", "100 cm²"],
      answer: "52 cm²",
      explanation: "TSA = 2(lb + bh + hl) = 2(6 + 12 + 8) = 2 × 26 = 52 cm²"
    },
    {
      question: "What is the area of a triangle with base 8 cm and height 5 cm?",
      options: ["20 cm²", "40 cm²", "30 cm²", "25 cm²"],
      answer: "20 cm²",
      explanation: "Area = (1/2) × base × height = (1/2) × 8 × 5 = 20 cm²"
    },
    {
      question: "Find the lateral surface area of a cone with radius 3 cm and slant height 5 cm.",
      options: ["47.1 cm²", "55 cm²", "60 cm²", "65 cm²"],
      answer: "47.1 cm²",
      explanation: "LSA = πrl = 3.14 × 3 × 5 = 47.1 cm²"
    },
    {
      question: "What is the area of a rectangle with length 12 cm and breadth 5 cm?",
      options: ["60 cm²", "65 cm²", "70 cm²", "75 cm²"],
      answer: "60 cm²",
      explanation: "Area = l × b = 12 × 5 = 60 cm²"
    },
    {
      question: "Find the volume of a cone with radius 3 cm and height 4 cm.",
      options: ["37.68 cm³", "45 cm³", "60 cm³", "40 cm³"],
      answer: "37.68 cm³",
      explanation: "Volume = (1/3)πr²h = (1/3) × 3.14 × 3² × 4 = 37.68 cm³"
    },
    {
        question: "What is the area of a circle with radius 7 cm?",
        options: ["154 cm²", "144 cm²", "164 cm²", "134 cm²"],
        answer: "154 cm²",
        explanation: "Area = πr² = 22/7 × 7 × 7 = 154 cm²"
      },
      {
        question: "What is the volume of a cube with edge length 5 cm?",
        options: ["125 cm³", "100 cm³", "150 cm³", "75 cm³"],
        answer: "125 cm³",
        explanation: "Volume of cube = a³ = 5³ = 125 cm³"
      },
      {
        question: "What is the surface area of a sphere with radius 3 cm?",
        options: ["113.04 cm²", "135.12 cm²", "120.22 cm²", "150.12 cm²"],
        answer: "113.04 cm²",
        explanation: "Surface Area = 4πr² = 4 × 3.14 × 9 = 113.04 cm²"
      },
      {
        question: "What is the volume of a cylinder with radius 3 cm and height 7 cm?",
        options: ["198 cm³", "220 cm³", "300 cm³", "280 cm³"],
        answer: "198 cm³",
        explanation: "Volume = πr²h = 3.14 × 9 × 7 ≈ 198 cm³"
      },
      {
        question: "What is the area of a triangle with base 8 cm and height 5 cm?",
        options: ["20 cm²", "30 cm²", "40 cm²", "50 cm²"],
        answer: "20 cm²",
        explanation: "Area = 1/2 × base × height = 1/2 × 8 × 5 = 20 cm²"
      },
      {
        question: "What is the perimeter of a rectangle with length 10 cm and breadth 4 cm?",
        options: ["28 cm", "26 cm", "20 cm", "32 cm"],
        answer: "28 cm",
        explanation: "Perimeter = 2(l + b) = 2(10 + 4) = 28 cm"
      },
      {
        question: "What is the area of a square with diagonal 10 cm?",
        options: ["50 cm²", "60 cm²", "70.71 cm²", "100 cm²"],
        answer: "50 cm²",
        explanation: "Area = 1/2 × diagonal² = 1/2 × 100 = 50 cm²"
      },
      {
        question: "What is the volume of a cone with radius 3 cm and height 4 cm?",
        options: ["37.68 cm³", "38.42 cm³", "39.27 cm³", "40 cm³"],
        answer: "37.68 cm³",
        explanation: "Volume = 1/3 πr²h = 1/3 × 3.14 × 9 × 4 = 37.68 cm³"
      },
      {
        question: "What is the total surface area of a cube with side 6 cm?",
        options: ["216 cm²", "144 cm²", "196 cm²", "120 cm²"],
        answer: "216 cm²",
        explanation: "TSA = 6a² = 6 × 36 = 216 cm²"
      },
      {
        question: "What is the curved surface area of a cylinder with radius 3 cm and height 5 cm?",
        options: ["94.2 cm²", "88.6 cm²", "92.4 cm²", "90 cm²"],
        answer: "94.2 cm²",
        explanation: "CSA = 2πrh = 2 × 3.14 × 3 × 5 = 94.2 cm²"
      },
      {
        question: "What is the area of a circle with radius 7 cm?",
        options: ["154 cm²", "144 cm²", "164 cm²", "134 cm²"],
        answer: "154 cm²",
        explanation: "Area = πr² = (22/7)×7×7 = 154 cm²."
      },
      {
        question: "Find the volume of a cube with side 5 cm.",
        options: ["100 cm³", "125 cm³", "150 cm³", "175 cm³"],
        answer: "125 cm³",
        explanation: "Volume = a³ = 5³ = 125 cm³."
      },
      {
        question: "The total surface area of a cube is 216 cm². What is its edge length?",
        options: ["6 cm", "4 cm", "5 cm", "3 cm"],
        answer: "6 cm",
        explanation: "TSA of cube = 6a² ⇒ 6a² = 216 ⇒ a² = 36 ⇒ a = 6 cm."
      },
      {
        question: "Find the lateral surface area of a cylinder with radius 4 cm and height 10 cm.",
        options: ["160 cm²", "240 cm²", "80 cm²", "320 cm²"],
        answer: "251.2 cm²",
        explanation: "LSA = 2πrh = 2×3.14×4×10 = 251.2 cm²."
      },
      {
        question: "A cone has radius 3 cm and height 4 cm. Find its volume.",
        options: ["12 cm³", "37.7 cm³", "50 cm³", "100 cm³"],
        answer: "37.7 cm³",
        explanation: "Volume = (1/3)πr²h = (1/3)×3.14×9×4 ≈ 37.7 cm³."
      },
      {
        question: "What is the area of a square of diagonal 10 cm?",
        options: ["100 cm²", "50 cm²", "75 cm²", "200 cm²"],
        answer: "50 cm²",
        explanation: "Area = 1/2 × d² = 1/2 × 100 = 50 cm²."
      },
      {
        question: "Find the curved surface area of a cone with slant height 10 cm and radius 7 cm.",
        options: ["220 cm²", "250 cm²", "300 cm²", "280 cm²"],
        answer: "220 cm²",
        explanation: "CSA = πrl = 22/7 × 7 × 10 = 220 cm²."
      },
      {
        question: "A sphere has radius 6 cm. What is its surface area?",
        options: ["452.16 cm²", "500 cm²", "400 cm²", "450 cm²"],
        answer: "452.16 cm²",
        explanation: "SA = 4πr² = 4×3.14×36 = 452.16 cm²."
      },
      {
        question: "The volume of a cylinder is 616 cm³ and its height is 14 cm. Find its radius.",
        options: ["3 cm", "4 cm", "5 cm", "6 cm"],
        answer: "3 cm",
        explanation: "V = πr²h ⇒ 616 = 22/7×r²×14 ⇒ r² = 9 ⇒ r = 3 cm."
      },
      {
        question: "Find the area of a triangle with base 12 cm and height 5 cm.",
        options: ["30 cm²", "60 cm²", "25 cm²", "20 cm²"],
        answer: "30 cm²",
        explanation: "Area = 1/2 × base × height = 1/2 × 12 × 5 = 30 cm²."
      },
      {
        question: "What is the area of a circle with radius 7 cm?",
        options: ["154 cm²", "144 cm²", "164 cm²", "134 cm²"],
        answer: "154 cm²",
        explanation: "Area = πr² = (22/7) × 7 × 7 = 154 cm²."
      },
      {
        question: "What is the volume of a cube of side 5 cm?",
        options: ["125 cm³", "150 cm³", "100 cm³", "175 cm³"],
        answer: "125 cm³",
        explanation: "Volume = a³ = 5³ = 125 cm³."
      },
      {
        question: "What is the surface area of a sphere with radius 3 cm?",
        options: ["113.04 cm²", "108 cm²", "120 cm²", "150 cm²"],
        answer: "113.04 cm²",
        explanation: "Surface area = 4πr² = 4 × 3.14 × 9 = 113.04 cm²."
      },
      {
        question: "What is the lateral surface area of a cylinder with radius 4 cm and height 7 cm?",
        options: ["176 cm²", "154 cm²", "192 cm²", "160 cm²"],
        answer: "176 cm²",
        explanation: "LSA = 2πrh = 2 × 3.14 × 4 × 7 = 176 cm²."
      },
      {
        question: "What is the volume of a cone with radius 3 cm and height 4 cm?",
        options: ["37.68 cm³", "40 cm³", "35 cm³", "39.12 cm³"],
        answer: "37.68 cm³",
        explanation: "Volume = (1/3)πr²h = (1/3) × 3.14 × 9 × 4 = 37.68 cm³."
      },
      {
        question: "What is the area of a trapezium with bases 8 cm and 6 cm, and height 5 cm?",
        options: ["35 cm²", "30 cm²", "40 cm²", "25 cm²"],
        answer: "35 cm²",
        explanation: "Area = (1/2) × (a + b) × h = (1/2) × (8 + 6) × 5 = 35 cm²."
      },
      {
        question: "What is the perimeter of a semicircle with radius 7 cm?",
        options: ["36.98 cm", "33 cm", "30.5 cm", "40 cm"],
        answer: "36.98 cm",
        explanation: "Perimeter = πr + 2r = 22/7 × 7 + 14 = 22 + 14 = 36 cm (approx 36.98 with decimals)."
      },
      {
        question: "What is the area of a sector with radius 6 cm and angle 60°?",
        options: ["18.84 cm²", "20 cm²", "22.5 cm²", "25 cm²"],
        answer: "18.84 cm²",
        explanation: "Area = (θ/360) × πr² = (60/360) × 3.14 × 36 = 18.84 cm²."
      },
      {
        question: "A cube has a surface area of 150 cm². What is the length of one side?",
        options: ["5 cm", "4 cm", "6 cm", "3 cm"],
        answer: "5 cm",
        explanation: "Surface area = 6a² ⇒ 6a² = 150 ⇒ a² = 25 ⇒ a = 5 cm."
      },
      {
        question: "What is the diagonal of a square of side 10 cm?",
        options: ["14.14 cm", "13 cm", "15 cm", "12.5 cm"],
        answer: "14.14 cm",
        explanation: "Diagonal = a√2 = 10 × 1.414 = 14.14 cm."
      }
  ];
  
  export default mensurationQuestions;