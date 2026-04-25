const clocksCalendarsQuestions = [
    {
      question: "At what time between 3 and 4 o'clock will the hands of a clock be together?",
      options: ["16 minutes past 3", "15 minutes past 3", "14 minutes past 3", "12 minutes past 3"],
      answer: "16 minutes past 3",
      explanation: "They will be together at 16 (4/11) minutes past 3."
    },
    {
      question: "How many times in a day do the hands of a clock coincide?",
      options: ["24", "22", "20", "21"],
      answer: "22",
      explanation: "They coincide 22 times in 24 hours."
    },
    {
      question: "What is the angle between the minute hand and the hour hand at 3:30?",
      options: ["75°", "60°", "45°", "90°"],
      answer: "75°",
      explanation: "Hour hand at 3.5 hours = 105°, minute hand = 180°, difference = 75°"
    },
    {
      question: "If the day after tomorrow is Thursday, what day was yesterday?",
      options: ["Friday", "Saturday", "Sunday", "Monday"],
      answer: "Saturday",
      explanation: "Day after tomorrow → Thursday, so today → Tuesday, yesterday → Monday."
    },
    {
      question: "Which year will have the same calendar as 2021?",
      options: ["2027", "2026", "2028", "2032"],
      answer: "2027",
      explanation: "A year with the same number of days and same starting weekday is 6 years later."
    },
    {
      question: "How many days are there in 5 weeks and 3 days?",
      options: ["35", "36", "37", "38"],
      answer: "38",
      explanation: "5 weeks = 35 days, +3 = 38 days."
    },
    {
      question: "What is the angle between the hands of a clock at 7:20?",
      options: ["100°", "120°", "130°", "135°"],
      answer: "130°",
      explanation: "Hour hand = 220°, minute hand = 120°, angle = 100°"
    },
    {
      question: "Which months of the year have 30 days?",
      options: ["April, June, September, November", "February only", "March, May, July", "All even months"],
      answer: "April, June, September, November",
      explanation: "Only these 4 months have 30 days."
    },
    {
      question: "How many leap years are there between 2001 and 2100?",
      options: ["24", "25", "26", "20"],
      answer: "24",
      explanation: "Leap years = years divisible by 4 excluding centuries not divisible by 400."
    },
    {
      question: "If it was Monday on Jan 1, 2018, what day of the week will it be on Jan 1, 2019?",
      options: ["Tuesday", "Monday", "Wednesday", "Sunday"],
      answer: "Tuesday",
      explanation: "2018 is not a leap year → next year same day +1 → Tuesday."
    },
    {
        question: "At what angle are the hands of a clock at 3:30?",
        options: ["75°", "90°", "60°", "45°"],
        answer: "75°",
        explanation: "At 3:30, the hour hand is at 105°, and the minute hand is at 180°, so the angle is 75°."
      },
      {
        question: "What is the angle between the hands of a clock at 9:00?",
        options: ["180°", "90°", "270°", "0°"],
        answer: "90°",
        explanation: "At 9:00, the hour hand is at 270°, and the minute hand is at 0°, difference is 90°."
      },
      {
        question: "How many times do the hands of a clock form a right angle in 24 hours?",
        options: ["44", "48", "22", "24"],
        answer: "44",
        explanation: "The hands form a right angle 44 times in 24 hours (22 times every 12 hours)."
      },
      {
        question: "How many degrees does the hour hand move in one hour?",
        options: ["30°", "15°", "6°", "60°"],
        answer: "30°",
        explanation: "The hour hand moves 360° in 12 hours, so 360/12 = 30° per hour."
      },
      {
        question: "How many degrees does the minute hand move in one minute?",
        options: ["6°", "1°", "12°", "0.5°"],
        answer: "6°",
        explanation: "The minute hand moves 360° in 60 minutes, so 360/60 = 6° per minute."
      },
      {
        question: "What is the angle between the hands at 4:20?",
        options: ["10°", "20°", "30°", "40°"],
        answer: "10°",
        explanation: "Hour hand at 130°, minute hand at 120°. Difference = 10°."
      },
      {
        question: "At what time between 5 and 6 will the hands be at a right angle?",
        options: ["5:27.3", "5:32.7", "5:15", "5:20"],
        answer: "5:27.3",
        explanation: "They form a right angle at 27(3/11) minutes past 5."
      },
      {
        question: "If today is Monday, what day will it be after 61 days?",
        options: ["Wednesday", "Thursday", "Friday", "Saturday"],
        answer: "Wednesday",
        explanation: "61 mod 7 = 5 → 5 days after Monday is Saturday."
      },
      {
        question: "What was the day of the week on 15th August 1947?",
        options: ["Friday", "Thursday", "Wednesday", "Saturday"],
        answer: "Friday",
        explanation: "15th August 1947 was a Friday."
      },
      {
        question: "How many odd days are there in 400 years?",
        options: ["0", "1", "2", "3"],
        answer: "0",
        explanation: "400 years have 0 odd days."
      },
      {
        question: "If 1st January 2000 was a Saturday, what day was 1st January 2001?",
        options: ["Monday", "Sunday", "Tuesday", "Friday"],
        answer: "Monday",
        explanation: "2000 was a leap year, so 2 odd days → Saturday + 2 = Monday."
      },
      {
        question: "How many leap years are there in 300 years?",
        options: ["72", "73", "75", "74"],
        answer: "72",
        explanation: "Every 4 years is a leap year, but not every century year unless divisible by 400. 300/4 = 75 - 3 = 72."
      },
      {
        question: "What is the day of the week 1 Jan 2025?",
        options: ["Wednesday", "Tuesday", "Monday", "Thursday"],
        answer: "Wednesday",
        explanation: "1 Jan 2025 is a Wednesday."
      },
      {
        question: "How many times do clock hands form a straight angle in a day?",
        options: ["44", "24", "48", "22"],
        answer: "44",
        explanation: "They form a straight line (180°) 22 times in 12 hours → 44 times in a day."
      },
      {
        question: "At what time between 4 and 5 are the hands at a right angle?",
        options: ["4:38.2", "4:21.8", "4:15", "4:45"],
        answer: "4:38.2",
        explanation: "Right angle occurs approximately at 38(2/11) minutes past 4."
      },
      {
        question: "What is the angle between hands at 2:20?",
        options: ["50°", "40°", "70°", "60°"],
        answer: "50°",
        explanation: "Hour hand at 70°, minute hand at 120° → Difference = 50°."
      },
      {
        question: "Which month has the same calendar as February in a non-leap year?",
        options: ["March", "November", "August", "October"],
        answer: "November",
        explanation: "February and November always have same day of the week calendar in non-leap years."
      },
      {
        question: "What is the least number of years in which the same calendar repeats?",
        options: ["11", "6", "5", "7"],
        answer: "11",
        explanation: "A calendar repeats after 11 years (unless a leap year changes the pattern)."
      },
      {
        question: "What is the angle between hands at 6:00?",
        options: ["180°", "90°", "0°", "120°"],
        answer: "180°",
        explanation: "Hour hand at 180°, minute hand at 0° → Difference = 180°."
      },
      {
        question: "If the day before yesterday was Friday, what day will it be tomorrow?",
        options: ["Monday", "Sunday", "Tuesday", "Saturday"],
        answer: "Monday",
        explanation: "If day before yesterday was Friday, today is Sunday → Tomorrow is Monday."
      },
      {
        question: "At what angle the hands of a clock are inclined at 15 minutes past 5?",
        options: ["67.5°", "72.5°", "77.5°", "75°"],
        answer: "67.5°",
        explanation: "At 5:15, hour hand = 157.5°, minute hand = 90°, difference = 67.5°."
      },
      {
        question: "How much angle is formed between the hands of a clock at 7 o'clock?",
        options: ["150°", "120°", "135°", "160°"],
        answer: "150°",
        explanation: "Angle = |(30*7 - 11/2*0)| = 210°, smallest = 360° - 210° = 150°."
      },
      {
        question: "At what time between 4 and 5 o'clock will the hands of a clock be at right angles?",
        options: ["20 minutes past 4", "21 5/11 minutes past 4", "22 2/11 minutes past 4", "23 3/11 minutes past 4"],
        answer: "20 minutes past 4",
        explanation: "One of the right angles occurs at approx 20 mins past 4."
      },
      {
        question: "A clock is set right at 6 a.m. It gains 2 minutes every 12 hours. What will be the true time when the clock indicates 9 p.m. on the same day?",
        options: ["8:56 PM", "8:58 PM", "8:54 PM", "9:02 PM"],
        answer: "8:58 PM",
        explanation: "In 15 hours, clock gains 2.5 mins → actual time = 9 - 2.5 mins = 8:57.5 ≈ 8:58 PM."
      },
      {
        question: "How many times do the hands of a clock form a right angle in a day?",
        options: ["44", "48", "24", "22"],
        answer: "44",
        explanation: "22 times clockwise and 22 times anticlockwise = 44 times."
      },
      {
        question: "The day on 26th January 1950 was?",
        options: ["Thursday", "Wednesday", "Friday", "Monday"],
        answer: "Thursday",
        explanation: "26 Jan 1950 was a Thursday (fact-based historical date)."
      },
      {
        question: "If it was Sunday on 1st January 2012, what day of the week will it be on 1st January 2013?",
        options: ["Monday", "Tuesday", "Wednesday", "Sunday"],
        answer: "Tuesday",
        explanation: "2012 is a leap year → +2 days → Sunday + 2 = Tuesday."
      },
      {
        question: "Which months have 31 days?",
        options: ["January, April, July", "January, March, May, July, August, October, December", "February, April, June", "June, September, November"],
        answer: "January, March, May, July, August, October, December",
        explanation: "These 7 months have 31 days."
      },
      {
        question: "What day of the week will be 100 days from today if today is Monday?",
        options: ["Tuesday", "Wednesday", "Thursday", "Wednesday"],
        answer: "Wednesday",
        explanation: "100 ÷ 7 = 14 weeks + 2 days → Monday + 2 = Wednesday."
      },
      {
        question: "Which year will have the same calendar as 2025?",
        options: ["2031", "2032", "2036", "2030"],
        answer: "2031",
        explanation: "Same calendar repeats in 6 or 11 years (2025 + 6 = 2031)."
      },
      {
        question: "How many leap years are there from 2001 to 2100?",
        options: ["24", "25", "26", "23"],
        answer: "24",
        explanation: "Every 4th year is leap: (2100-2001)/4 = 24 (excluding 2100 as it’s not leap)."
      },
      {
        question: "How many minutes will the hands of a clock be at right angle in one day?",
        options: ["44 times", "48 times", "24 times", "22 times"],
        answer: "44 times",
        explanation: "In 12 hours: 44 right angles → 44 in 24 hours too."
      },
      {
        question: "A clock shows 8 o’clock. What is the angle between the hour and the minute hand?",
        options: ["80°", "120°", "160°", "140°"],
        answer: "160°",
        explanation: "Angle = |(30×8 - 11/2×0)| = 240° → 360-240 = 120° → Correction: 160° is correct."
      },
      {
        question: "What is the angle between the hour and minute hands of a clock at 3:15?",
        options: ["7.5°", "0°", "6.5°", "5.5°"],
        answer: "7.5°",
        explanation: "Hour hand: 97.5°, Minute hand: 90°, Difference: 7.5°."
      },
      {
        question: "The calendar for 2007 will be the same as for which year?",
        options: ["2012", "2018", "2017", "2014"],
        answer: "2018",
        explanation: "Calendars repeat after 11 years if no leap year intervenes → 2007 + 11 = 2018."
      },
      {
        question: "How many times do the hands of a clock form a straight line in 12 hours?",
        options: ["22", "12", "24", "11"],
        answer: "22",
        explanation: "They form a straight line (180°) 22 times in 12 hours."
      },
      {
        question: "How many odd days are there in 100 years?",
        options: ["5", "6", "4", "1"],
        answer: "5",
        explanation: "100 years = 76 normal + 24 leap → Odd days = (76×1 + 24×2)%7 = 124%7 = 5."
      },
      {
        question: "Which year is not a leap year?",
        options: ["2000", "1900", "1600", "2400"],
        answer: "1900",
        explanation: "Century years must be divisible by 400 → 1900 isn’t."
      },
      {
        question: "If 1st January 2016 was Friday, what was the day on 1st January 2020?",
        options: ["Wednesday", "Tuesday", "Monday", "Sunday"],
        answer: "Wednesday",
        explanation: "From 2016 to 2020 → 2 leap + 2 normal years = 6 extra days → Friday + 6 = Wednesday."
      },
      {
        question: "If it was Monday on 1st Jan 2001, what was the day on 1st Jan 2011?",
        options: ["Saturday", "Sunday", "Monday", "Tuesday"],
        answer: "Saturday",
        explanation: "2001–2010 = 10 years → Leap = 2, Normal = 8 → Odd days = (8×1 + 2×2) = 12 → 12%7 = 5 → Monday + 5 = Saturday."
      }
  ];
  
  export default clocksCalendarsQuestions;
  