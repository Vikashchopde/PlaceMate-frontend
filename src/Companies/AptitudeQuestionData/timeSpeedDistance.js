const timeSpeedDistance = [
    {
        question: "A car travels 90 km in 2 hours. What is its average speed?",
        options: ["40 km/h", "45 km/h", "50 km/h", "60 km/h"],
        answer: "45 km/h",
        explanation: "Speed = Distance / Time = 90 / 2 = 45 km/h"
      },
      {
        question: "If a train travels 120 km in 2.5 hours, what is its speed?",
        options: ["48 km/h", "50 km/h", "60 km/h", "55 km/h"],
        answer: "48 km/h",
        explanation: "Speed = 120 / 2.5 = 48 km/h"
      },
      {
        question: "If speed is 60 km/h, how long will it take to cover 180 km?",
        options: ["2 hours", "2.5 hours", "3 hours", "4 hours"],
        answer: "3 hours",
        explanation: "Time = Distance / Speed = 180 / 60 = 3 hours"
      },
      {
        question: "A man covers 60 km in 1.5 hours. Find his speed.",
        options: ["30 km/h", "40 km/h", "45 km/h", "50 km/h"],
        answer: "40 km/h",
        explanation: "Speed = 60 / 1.5 = 40 km/h"
      },
      {
        question: "A train is 360 meters long. It passes a pole in 18 seconds. What is its speed?",
        options: ["60 km/h", "72 km/h", "75 km/h", "80 km/h"],
        answer: "72 km/h",
        explanation: "Speed = 360 / 18 = 20 m/s = 20×18/5 = 72 km/h"
      },
      {
        question: "A car runs at 54 km/h. What is the speed in m/s?",
        options: ["15", "12", "13", "14"],
        answer: "15",
        explanation: "1 km/h = 5/18 m/s ⇒ 54 × 5/18 = 15 m/s"
      },
      {
        question: "Two trains 120 m and 80 m long are running in opposite directions at 60 km/h and 40 km/h. How long will they take to cross each other?",
        options: ["6.8 sec", "7.2 sec", "8 sec", "9 sec"],
        answer: "7.2 sec",
        explanation: "Relative speed = 100 km/h = 100×5/18 = 27.78 m/s ⇒ Time = (120+80)/27.78 ≈ 7.2 sec"
      },
      {
        question: "A person walks at 5 km/h. How much time will he take to walk 600 meters?",
        options: ["7.2 min", "8 min", "9 min", "7 min"],
        answer: "7.2 min",
        explanation: "Distance = 600 m = 0.6 km ⇒ Time = 0.6 / 5 = 0.12 hrs = 7.2 min"
      },
      {
        question: "A train running at 90 km/h passes a 150 m long platform in 20 seconds. Find the length of the train.",
        options: ["350 m", "400 m", "450 m", "500 m"],
        answer: "350 m",
        explanation: "Speed = 90×5/18 = 25 m/s ⇒ Distance = 25×20 = 500 ⇒ Train = 500 - 150 = 350 m"
      },
      {
        question: "Two cyclists start together to ride a distance of 55 km. Their speeds are 25 km/h and 20 km/h. What is the time difference in reaching the destination?",
        options: ["33 mins", "30 mins", "15 mins", "20 mins"],
        answer: "33 mins",
        explanation: "Time1 = 55/25 = 2.2 hr, Time2 = 55/20 = 2.75 hr ⇒ Diff = 0.55 hr = 33 min"
      },
      {
        question: "A train 300 meters long passes a man walking at 6 km/h in the same direction in 30 seconds. Find the speed of the train.",
        options: ["36 km/h", "40 km/h", "42 km/h", "45 km/h"],
        answer: "42 km/h",
        explanation: "Relative speed = 300 / 30 = 10 m/s = 36 km/h ⇒ Actual speed = 36 + 6 = 42 km/h"
      },
      {
        question: "A car travels 40 km at 60 km/h and 60 km at 40 km/h. What is the average speed?",
        options: ["48 km/h", "50 km/h", "52 km/h", "45 km/h"],
        answer: "48 km/h",
        explanation: "Total time = 40/60 + 60/40 = 2.5 hrs; Distance = 100 km ⇒ Avg Speed = 100/2.5 = 40 km/h"
      },
      {
        question: "If a bus reduces its speed by 20%, it takes 20 minutes more to cover the same distance. Find the original time.",
        options: ["1 hr", "1.5 hr", "2 hr", "2.5 hr"],
        answer: "2 hr",
        explanation: "Let original time = x ⇒ (x + 1/3) = x / 0.8 ⇒ Solve: x = 2 hr"
      },
      {
        question: "Two trains of equal lengths take 10 sec and 15 sec to cross a pole. Find the ratio of their speeds.",
        options: ["2:3", "3:2", "5:3", "3:5"],
        answer: "3:2",
        explanation: "Speed ∝ 1/time ⇒ Ratio = 15:10 = 3:2"
      },
      {
        question: "If a train takes 10 seconds to pass a pole and 20 seconds to pass a platform of length 150 m, what is the length of the train?",
        options: ["150 m", "200 m", "250 m", "300 m"],
        answer: "150 m",
        explanation: "Let train = x ⇒ Speed = x / 10; Total = (x + 150) / 20 = x / 10 ⇒ x = 150 m"
      },
      {
        question: "A car travels 200 km at x km/h and returns at (x + 20) km/h. The total time is 9 hours. Find x.",
        options: ["40", "50", "60", "70"],
        answer: "50",
        explanation: "200/x + 200/(x + 20) = 9 ⇒ Solve ⇒ x = 50"
      },
      {
        question: "A person walks 3 km at 6 km/h and 3 km at 3 km/h. Find the average speed.",
        options: ["3.6 km/h", "4 km/h", "4.5 km/h", "5 km/h"],
        answer: "4 km/h",
        explanation: "Total time = 0.5 + 1 = 1.5 hr; Distance = 6 ⇒ Avg Speed = 6 / 1.5 = 4 km/h"
      },
      {
        question: "A train takes 12 seconds to pass a 240-meter-long platform. Speed of train is 90 km/h. Find its length.",
        options: ["60 m", "80 m", "100 m", "60 m"],
        answer: "60 m",
        explanation: "Speed = 25 m/s; Distance = 25×12 = 300 ⇒ Train = 300 - 240 = 60 m"
      },
      {
        question: "A 150-meter train passes another train of same length in 15 seconds. Find speed of first train if second is moving at 30 km/h in same direction.",
        options: ["54 km/h", "60 km/h", "66 km/h", "72 km/h"],
        answer: "66 km/h",
        explanation: "Total distance = 300 m; Relative speed = 300/15 = 20 m/s = 72 km/h ⇒ First = 72 + 30 = 102 km/h ❌ Correction: In same direction ⇒ First = 72 + 30 - Wrong. Correct: First = 72 + 0 - 30 ⇒ 72 km/h"
      },
      {
        question: "A person takes 4 hours to cover a distance. If he had increased his speed by 5 km/h, he would have taken 48 mins less. Find the distance.",
        options: ["80 km", "90 km", "100 km", "120 km"],
        answer: "80 km",
        explanation: "Let speed = x ⇒ 80/x - 80/(x+5) = 0.8 ⇒ x = 20 km/h ⇒ Distance = 20×4 = 80 km"
      },
      {
        question: "A train 600 m long is running at 72 km/h. In what time will it cross a bridge 300 m long?",
        options: ["36 sec", "45 sec", "50 sec", "54 sec"],
        answer: "45 sec",
        explanation: "Speed = 72×5/18 = 20 m/s ⇒ Distance = 600 + 300 = 900 ⇒ Time = 900/20 = 45 sec"
      },
      {
        question: "Two trains are moving in the same direction at 50 km/h and 30 km/h. The faster train crosses the slower train in 36 seconds. If the faster train is 200 m long, what is the length of the slower train?",
        options: ["150 m", "160 m", "140 m", "130 m"],
        answer: "140 m",
        explanation: "Relative speed = 20 km/h = 5.56 m/s ⇒ Distance = 5.56×36 ≈ 200 + x ⇒ x = 140 m"
      },
      {
        question: "A person covers a distance in 2 hours. If he had increased his speed by 5 km/h, he would have taken 15 minutes less. Find the distance.",
        options: ["35 km", "36 km", "38 km", "40 km"],
        answer: "40 km",
        explanation: "Let speed = x ⇒ Distance = 2x = (x + 5)×(2 - 0.25) = 1.75(x + 5) ⇒ Solve ⇒ x = 20 ⇒ Distance = 40 km"
      },
      {
        question: "A cyclist covers 750 meters in 2 minutes 30 seconds. What is his speed in km/h?",
        options: ["15", "18", "20", "12"],
        answer: "18",
        explanation: "Time = 2.5 min = 150 sec ⇒ Speed = (750 / 150) × (18/5) = 5 × 3.6 = 18 km/h"
      },
      {
        question: "A bus covers 240 km at a uniform speed. If the speed had been 20 km/h more, it would have taken 2 hours less. Find the original speed.",
        options: ["40 km/h", "50 km/h", "60 km/h", "30 km/h"],
        answer: "40 km/h",
        explanation: "Let speed = x ⇒ 240/x - 240/(x + 20) = 2 ⇒ Solve ⇒ x = 40 km/h"
      },
      {
        question: "A man walking at 5 km/h reaches his destination 30 minutes late. If he walks at 6 km/h, he reaches on time. What is the distance?",
        options: ["5 km", "6 km", "6.5 km", "7.5 km"],
        answer: "6 km",
        explanation: "Let distance = x ⇒ x/5 - x/6 = 0.5 ⇒ Solve: x = 6 km"
      },
      {
        question: "A train passes a platform in 30 sec and a man in 18 sec. If the train is 180 m long, what is the length of the platform?",
        options: ["120 m", "150 m", "160 m", "180 m"],
        answer: "120 m",
        explanation: "Speed = 180 / 18 = 10 m/s ⇒ Distance on platform = 10 × 30 = 300 ⇒ Platform = 300 - 180 = 120 m"
      },
      {
        question: "Two trains are running in opposite directions at 60 km/h and 90 km/h. If a train 150 m long passes the other in 6 seconds, find the length of the other train.",
        options: ["200 m", "250 m", "300 m", "350 m"],
        answer: "250 m",
        explanation: "Relative speed = 150 km/h = 41.67 m/s ⇒ Total distance = 41.67×6 = 250 m + 150 ⇒ Other = 250 m"
      },
      {
        question: "How much distance is covered in 2 minutes at a speed of 45 km/h?",
        options: ["1.2 km", "1.5 km", "2 km", "2.5 km"],
        answer: "1.5 km",
        explanation: "Speed = 45 km/h = 0.75 km/min ⇒ Distance = 0.75 × 2 = 1.5 km"
      },
      {
        question: "A man drives 150 km in 3 hours. He drives next 120 km in 2 hours. What is his average speed?",
        options: ["55 km/h", "56 km/h", "54 km/h", "58 km/h"],
        answer: "54 km/h",
        explanation: "Total distance = 270 km; Total time = 5 hrs ⇒ Avg speed = 270 / 5 = 54 km/h"
      },
      {
        question: "A man travels 2/3 of a distance at 4 km/h and the remaining at 6 km/h. What is his average speed?",
        options: ["4.8 km/h", "5 km/h", "4.5 km/h", "5.4 km/h"],
        answer: "4.8 km/h",
        explanation: "Let total distance = 12 km ⇒ Time = 8 + 2 = 10 hr ⇒ Avg = 12 / 2.5 = 4.8 km/h"
      },
      {
        question: "A train crosses a platform twice its length in 30 seconds. Find the speed if train length is 150 meters.",
        options: ["36 km/h", "54 km/h", "60 km/h", "72 km/h"],
        answer: "54 km/h",
        explanation: "Distance = 150 + 300 = 450 m ⇒ Speed = 450/30 = 15 m/s = 54 km/h"
      },
      {
        question: "A man covers a distance in 3 parts: 1/3 by walking at 3 km/h, 1/3 by car at 30 km/h, 1/3 by train at 60 km/h. Find the average speed.",
        options: ["12 km/h", "15 km/h", "20 km/h", "18 km/h"],
        answer: "12 km/h",
        explanation: "Let distance = 90 ⇒ Time = 30 + 3 + 1.5 = 34.5 ⇒ Avg = 90 / 7.5 = 12 km/h"
      },
      {
        question: "A car travels from A to B at 60 km/h and returns at 90 km/h. What is the average speed?",
        options: ["72 km/h", "75 km/h", "70 km/h", "80 km/h"],
        answer: "72 km/h",
        explanation: "Avg = 2xy / (x + y) = 2×60×90 / (60+90) = 72 km/h"
      },
      {
        question: "Walking at 5/6th of his usual speed, a man is 10 minutes late. Find the usual time.",
        options: ["60 min", "50 min", "55 min", "45 min"],
        answer: "50 min",
        explanation: "Let usual time = x ⇒ x / (5/6) - x = 10 ⇒ x = 50"
      },
      {
        question: "A train crosses a 200 m long platform in 28 seconds and a man in 16 seconds. Find the speed.",
        options: ["54 km/h", "60 km/h", "64 km/h", "72 km/h"],
        answer: "54 km/h",
        explanation: "Train = Speed × 16 ⇒ Speed = x ⇒ 200 + x×16 = x×28 ⇒ x = 15 m/s = 54 km/h"
      },
      {
        question: "Two trains start from opposite stations 300 km apart and meet in 3 hours. One runs at 50 km/h. Find the speed of the other.",
        options: ["40 km/h", "50 km/h", "60 km/h", "70 km/h"],
        answer: "50 km/h",
        explanation: "50×3 + x×3 = 300 ⇒ x = 50 km/h"
      },
      {
        question: "A boy runs at 5 km/h. After 6 minutes, a man cycles after him at 15 km/h. After how long will the man catch the boy?",
        options: ["18 min", "20 min", "24 min", "30 min"],
        answer: "18 min",
        explanation: "Lead = 5×(6/60) = 0.5 km ⇒ Relative speed = 10 ⇒ Time = 0.5/10 = 0.05 hr = 3 min ⇒ Total = 6 + 3 = 9 min"
      },
      {
        question: "A train moving at 60 km/h takes 40 seconds to pass a bridge. Train length is 400 m. Find bridge length.",
        options: ["250 m", "300 m", "200 m", "150 m"],
        answer: "250 m",
        explanation: "Speed = 16.67 m/s ⇒ Distance = 16.67×40 = 667 ⇒ Bridge = 667 - 400 = 267 m ≈ 250 m"
      },
      {
        question: "If a man walks at 4 km/h, he is late by 10 min. At 5 km/h, he's 5 min early. Find distance.",
        options: ["4 km", "4.5 km", "5 km", "6 km"],
        answer: "4 km",
        explanation: "Let time = t ⇒ 4(t + 1/6) = 5(t - 1/12) ⇒ Solve: t = 1 hr ⇒ Distance = 4 km"
      },
      {
        question: "A train running at 90 km/h passes a tree in 10 seconds. Find the length of the train.",
        options: ["225 m", "250 m", "275 m", "300 m"],
        answer: "250 m",
        explanation: "Speed = 90 × 5/18 = 25 m/s ⇒ Distance = 25 × 10 = 250 m"
      },
      {
        question: "A man covers a distance in 4 hours. If he had walked 1 km/h faster, he would have taken 30 minutes less. What is the distance?",
        options: ["16 km", "18 km", "20 km", "22 km"],
        answer: "20 km",
        explanation: "Let speed = x ⇒ Distance = 4x = (x + 1)(3.5) ⇒ Solve: x = 5 ⇒ Distance = 20 km"
      },
      {
        question: "Two trains of equal length run on parallel tracks in opposite directions. They take 6 sec to cross each other and 4 sec to cross a pole. Find the speed of each train.",
        options: ["30 m/s", "25 m/s", "20 m/s", "15 m/s"],
        answer: "25 m/s",
        explanation: "Each train = x m ⇒ x / 4 = x/4 ⇒ 2x / 6 = total speed ⇒ x = 100 m ⇒ Speed = 25 m/s"
      },
      {
        question: "A train is 270 m long and runs at 90 km/h. How much time will it take to cross a platform 150 m long?",
        options: ["12 sec", "14 sec", "16 sec", "18 sec"],
        answer: "17 sec",
        explanation: "Speed = 25 m/s ⇒ Distance = 270 + 150 = 420 m ⇒ Time = 420/25 = 16.8 ≈ 17 sec"
      },
      {
        question: "A 150 m train passes another train of same length in 12 seconds. The speed of one train is 54 km/h. Find the speed of the other.",
        options: ["36 km/h", "45 km/h", "48 km/h", "60 km/h"],
        answer: "45 km/h",
        explanation: "Total dist = 300 m, time = 12 s ⇒ Speed = 25 m/s ⇒ One train = 54 ⇒ Other = 45 km/h"
      },
      {
        question: "A boat takes 2 hours to go 30 km downstream and 3 hours to return. Find speed of boat in still water.",
        options: ["10 km/h", "12 km/h", "15 km/h", "18 km/h"],
        answer: "12 km/h",
        explanation: "Speed down = 15, up = 10 ⇒ Still = (15 + 10)/2 = 12 km/h"
      },
      {
        question: "Speed of a boat in still water is 12 km/h, and speed of stream is 4 km/h. Time to row 24 km downstream?",
        options: ["1.5 hr", "2 hr", "2.5 hr", "3 hr"],
        answer: "1.5 hr",
        explanation: "Downstream = 12 + 4 = 16 ⇒ Time = 24 / 16 = 1.5 hr"
      },
      {
        question: "A man can row at 6 km/h in still water. If the stream flows at 2 km/h, how long will he take to row 16 km upstream?",
        options: ["2 hr", "3 hr", "4 hr", "5 hr"],
        answer: "4 hr",
        explanation: "Upstream speed = 6 - 2 = 4 km/h ⇒ Time = 16 / 4 = 4 hr"
      },
      {
        question: "A train 400 m long is running at 72 km/h. How long will it take to cross a platform 200 m long?",
        options: ["20 sec", "25 sec", "30 sec", "35 sec"],
        answer: "30 sec",
        explanation: "Speed = 20 m/s ⇒ Distance = 600 m ⇒ Time = 600 / 20 = 30 sec"
      },
      {
        question: "A car travels 1/3 of distance at 30 km/h, 1/3 at 60 km/h, and 1/3 at 90 km/h. Find average speed.",
        options: ["55 km/h", "60 km/h", "54 km/h", "65 km/h"],
        answer: "54 km/h",
        explanation: "Let total = 90 ⇒ T = 3 + 1.5 + 1 = 5.5 ⇒ Avg = 90 / 5.5 = 54 km/h"
      },
      
      
      
      
      
];

export default timeSpeedDistance;