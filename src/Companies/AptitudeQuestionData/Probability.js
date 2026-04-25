// src/Companies/AptitudeQuestionData/Probability.js

const probabilityQuestions = [
    {
      question: "What is the probability of getting a head when a coin is tossed once?",
      options: ["1", "0", "1/2", "2"],
      answer: "1/2",
      explanation: "There are 2 outcomes (Head or Tail). Only 1 favorable (Head). So, P = 1/2."
    },
    {
      question: "What is the probability of getting an even number when a dice is thrown once?",
      options: ["1/6", "1/2", "2/3", "1/3"],
      answer: "1/2",
      explanation: "Even numbers on a dice = {2, 4, 6} ⇒ 3 favorable out of 6 ⇒ P = 3/6 = 1/2."
    },
    {
      question: "If two coins are tossed together, what is the probability of getting at least one head?",
      options: ["1/4", "1/2", "3/4", "1"],
      answer: "3/4",
      explanation: "Sample space: HH, HT, TH, TT. At least one head = HH, HT, TH ⇒ 3/4."
    },
    {
      question: "A card is drawn from a deck of 52 cards. What is the probability of getting a king?",
      options: ["1/13", "1/4", "1/52", "4/13"],
      answer: "1/13",
      explanation: "There are 4 kings in 52 cards ⇒ P = 4/52 = 1/13."
    },
    {
      question: "What is the probability of getting a 5 or a 6 on a single die roll?",
      options: ["1/6", "1/3", "1/2", "2/3"],
      answer: "1/3",
      explanation: "Favorable outcomes: {5, 6} ⇒ 2/6 = 1/3."
    },
    {
      question: "A bag has 3 red and 2 green balls. One is picked randomly. What is the probability of picking a red ball?",
      options: ["1/5", "2/5", "3/5", "4/5"],
      answer: "3/5",
      explanation: "Total = 5, Red = 3 ⇒ P = 3/5."
    },
    {
      question: "What is the probability of getting a tail when a coin is tossed 3 times?",
      options: ["1/2", "1/8", "7/8", "None"],
      answer: "7/8",
      explanation: "Total outcomes = 8. Only one (HHH) has no tail. So, 7 favorable ⇒ 7/8."
    },
    {
      question: "If a number is selected randomly from 1 to 10, what is the probability it is a prime?",
      options: ["2/5", "3/10", "1/2", "4/5"],
      answer: "2/5",
      explanation: "Primes between 1 and 10: 2, 3, 5, 7 ⇒ 4 out of 10 ⇒ 4/10 = 2/5."
    },
    {
      question: "A box contains 4 blue and 6 yellow balls. One ball is drawn. Probability of yellow?",
      options: ["3/5", "2/5", "1/2", "4/5"],
      answer: "3/5",
      explanation: "Total = 10, Yellow = 6 ⇒ P = 6/10 = 3/5."
    },
    {
      question: "What is the probability of getting a number less than 4 on a dice?",
      options: ["1/2", "1/3", "2/3", "5/6"],
      answer: "1/2",
      explanation: "Numbers < 4: {1, 2, 3} ⇒ 3/6 = 1/2."
    },
    {
        question: "A card is drawn from a well-shuffled pack of 52 cards. What is the probability of drawing a king or a queen?",
        options: ["1/13", "2/13", "1/26", "3/26"],
        answer: "2/13",
        explanation: "There are 4 kings and 4 queens in a deck. So, total favorable = 8 → 8/52 = 2/13"
      },
      {
        question: "Two dice are thrown simultaneously. What is the probability that the sum of the numbers is a multiple of 4?",
        options: ["1/4", "1/6", "5/18", "1/3"],
        answer: "5/18",
        explanation: "Possible sums that are multiple of 4 = 4, 8, 12 → (3+1)+(2+2)+(1+3) etc. Total such cases = 10 out of 36 → 10/36 = 5/18"
      },
      {
        question: "A bag contains 3 red, 5 green and 2 blue balls. One ball is drawn at random. What is the probability that it is not green?",
        options: ["1/2", "3/10", "2/5", "1/5"],
        answer: "1/2",
        explanation: "Total balls = 10, Green = 5 → Not green = 5 → 5/10 = 1/2"
      },
      {
        question: "If the probability of an event is 0.6, what is the probability of its complementary event?",
        options: ["0.4", "0.6", "0.5", "1.6"],
        answer: "0.4",
        explanation: "Complement = 1 - P(E) = 1 - 0.6 = 0.4"
      },
      {
        question: "A box contains 6 black and 4 white balls. One ball is drawn. What is the probability that it is white?",
        options: ["3/5", "2/5", "1/2", "2/3"],
        answer: "2/5",
        explanation: "White = 4, Total = 10 → 4/10 = 2/5"
      },
      {
        question: "What is the probability of getting at least one tail when a coin is tossed twice?",
        options: ["3/4", "1/4", "1/2", "1"],
        answer: "3/4",
        explanation: "Only (H,H) has no tail. Rest (H,T), (T,H), (T,T) have at least one tail → 3/4"
      },
      {
        question: "A card is drawn from a pack. What is the probability of getting a red face card?",
        options: ["3/26", "3/13", "2/13", "1/13"],
        answer: "3/26",
        explanation: "Red face cards: King, Queen, Jack of ♥ and ♦ = 6 cards → 6/52 = 3/26"
      },
      {
        question: "Two coins are tossed. What is the probability of getting both heads or both tails?",
        options: ["1/2", "1/4", "3/4", "1"],
        answer: "1/2",
        explanation: "Favorable: (H,H), (T,T) → 2/4 = 1/2"
      },
      {
        question: "What is the probability of getting a prime number when a die is thrown?",
        options: ["1/2", "1/3", "2/3", "5/6"],
        answer: "1/2",
        explanation: "Primes on die: 2, 3, 5 → 3/6 = 1/2"
      },
      {
        question: "If a card is drawn at random from a deck, what is the probability that it is not an ace?",
        options: ["1/13", "4/13", "12/13", "11/13"],
        answer: "12/13",
        explanation: "Aces = 4 → Not ace = 48/52 = 12/13"
      },
      {
        question: "A card is drawn from a well-shuffled pack of 52 cards. What is the probability of getting a black card?",
        options: ["1/2", "1/4", "1/13", "3/4"],
        answer: "1/2",
        explanation: "There are 26 black cards (13 spades + 13 clubs) out of 52 cards. So, 26/52 = 1/2."
      },
      {
        question: "What is the probability of getting a prime number on a single dice roll?",
        options: ["1/2", "1/3", "2/3", "1/6"],
        answer: "1/2",
        explanation: "Prime numbers on a dice: 2, 3, 5. So, 3/6 = 1/2."
      },
      {
        question: "If two coins are tossed, what is the probability of getting at least one head?",
        options: ["1/2", "1/4", "3/4", "2/3"],
        answer: "3/4",
        explanation: "Outcomes: HH, HT, TH, TT. At least one head in 3 outcomes. So, 3/4."
      },
      {
        question: "A box contains 3 red balls and 2 blue balls. One ball is drawn at random. What is the probability that it is red?",
        options: ["2/5", "3/5", "1/2", "1/5"],
        answer: "3/5",
        explanation: "Total = 5 balls. Red = 3. So, 3/5."
      },
      {
        question: "A number is chosen at random from 1 to 100. What is the probability that it is a multiple of 5?",
        options: ["1/10", "1/5", "1/4", "1/2"],
        answer: "1/5",
        explanation: "Multiples of 5: 5, 10, ..., 100 → 20 numbers. So, 20/100 = 1/5."
      },
      {
        question: "Two dice are thrown together. What is the probability that the sum is 7?",
        options: ["1/6", "1/12", "1/36", "1/18"],
        answer: "1/6",
        explanation: "Favorable outcomes: (1,6), (2,5), ..., (6,1) → 6 outcomes. Total = 36. So, 6/36 = 1/6."
      },
      {
        question: "In a class of 40 students, 25 are girls. What is the probability that a randomly selected student is a boy?",
        options: ["1/4", "3/4", "15/40", "25/40"],
        answer: "3/8",
        explanation: "Boys = 15, Total = 40. So, 15/40 = 3/8."
      },
      {
        question: "A card is drawn at random from a deck. What is the probability that it is a king or a queen?",
        options: ["1/13", "2/13", "1/26", "1/52"],
        answer: "2/13",
        explanation: "4 kings + 4 queens = 8 cards. So, 8/52 = 2/13."
      },
      {
        question: "A coin is tossed 3 times. What is the probability of getting exactly 2 heads?",
        options: ["3/8", "1/4", "1/8", "1/2"],
        answer: "3/8",
        explanation: "Favorable outcomes: HHT, HTH, THH → 3 outcomes out of 8. So, 3/8."
      },
      {
        question: "What is the probability of getting a leap year when a year is selected at random?",
        options: ["1/4", "1/2", "1/3", "3/4"],
        answer: "1/4",
        explanation: "1 out of every 4 years is a leap year. So, 1/4."
      },
      {
        question: "A number is selected at random from numbers 1 to 30. What is the probability that it is a prime number?",
        options: ["1/2", "2/5", "11/30", "10/30"],
        answer: "10/30",
        explanation: "There are 10 prime numbers between 1 and 30. So probability = 10/30."
      },
      {
        question: "What is the probability of getting a total of 7 on two dice?",
        options: ["1/6", "1/12", "1/9", "5/36"],
        answer: "1/6",
        explanation: "Favorable outcomes: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6 outcomes. Total = 36. So 6/36 = 1/6."
      },
      {
        question: "A bag has 3 red, 5 green, and 2 blue balls. One is drawn at random. Probability of red or blue?",
        options: ["3/5", "1/2", "1/4", "1/5"],
        answer: "1/2",
        explanation: "Red + Blue = 3+2 = 5; Total = 10 → 5/10 = 1/2."
      },
      {
        question: "A card is drawn from a pack. What is the probability it is a king or a heart?",
        options: ["4/13", "1/4", "17/52", "1/2"],
        answer: "17/52",
        explanation: "Kings = 4, Hearts = 13, overlap (King of hearts) = 1 ⇒ 4+13−1 = 16 ⇒ 16/52 = 4/13."
      },
      {
        question: "Two coins are tossed. What is the probability that at least one head appears?",
        options: ["1/4", "1/2", "3/4", "2/3"],
        answer: "3/4",
        explanation: "HH, HT, TH, TT → 3 out of 4 outcomes have at least 1 head → 3/4."
      },
      {
        question: "A dice is rolled. What is the probability of getting an odd number?",
        options: ["1/2", "1/3", "2/3", "5/6"],
        answer: "1/2",
        explanation: "Odd numbers = 1,3,5 → 3 outcomes out of 6 → 3/6 = 1/2."
      },
      {
        question: "A coin is tossed 3 times. What is the probability of getting exactly 2 heads?",
        options: ["3/8", "1/2", "1/4", "5/8"],
        answer: "3/8",
        explanation: "Outcomes with 2 heads: HHT, HTH, THH → 3 outcomes → 3/8."
      },
      {
        question: "If two cards are drawn from a deck without replacement, what's the probability both are aces?",
        options: ["1/221", "1/169", "1/26", "1/13"],
        answer: "1/221",
        explanation: "First ace = 4/52, second = 3/51 ⇒ 4/52 × 3/51 = 1/221."
      },
      {
        question: "What is the probability of selecting a leap year from the years 1900 to 2000?",
        options: ["1/4", "25/101", "24/101", "26/101"],
        answer: "25/101",
        explanation: "Leap years between 1900–2000 = 25. Total years = 101 → 25/101."
      },
      {
        question: "What is the probability of drawing a spade from a pack of cards?",
        options: ["1/4", "1/13", "1/2", "3/4"],
        answer: "1/4",
        explanation: "Spades = 13 out of 52 cards → 13/52 = 1/4."
      },
  ];
  
  export default probabilityQuestions;
  