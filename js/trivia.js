const questions = [
  {
    question: "What is the name of our master chef?",
    answers: [
      { text: "Rachel Adi", correct: true },
      { text: "Yarden Medina", correct: false },
      { text: "Lior Cohen", correct: false },
      { text: "Maya Levi", correct: false },
    ],
  },
  {
    question: "In which year was the bakery founded?",
    answers: [
      { text: "2020", correct: false },
      { text: "2025", correct: true },
      { text: "2018", correct: false },
      { text: "2022", correct: false },
    ],
  },
  {
    question: "Which color represents our luxury theme?",
    answers: [
      { text: "Black & Gold", correct: true },
      { text: "Blue & White", correct: false },
      { text: "Red & Pink", correct: false },
      { text: "Green & Brown", correct: false },
    ],
  },
  {
    question: "What is one of our signature desserts?",
    answers: [
      {
        text: "Chocolate Croissant",
        correct: true,
      },
      { text: "Donut", correct: false },
      { text: "Bagel", correct: false },
      { text: "Cupcake", correct: false },
    ],
  },
  {
    question: "Which dessert is perfect for a luxurious gift?",
    answers: [
      { text: "Macarons", correct: true },
      { text: "Plain Bread", correct: false },
      { text: "Toast", correct: false },
      { text: "Pancakes", correct: false },
    ],
  },
  {
    question: "Which page can you visit to see our dessert photos?",
    answers: [
      { text: "Gallery", correct: true },
      { text: "Contact", correct: false },
      { text: "Menu", correct: false },
      { text: "Home", correct: false },
    ],
  },
  {
    question: "Where can you find the recommended desserts?",
    answers: [
      { text: "On the Home page", correct: true },
      { text: "About page", correct: false },
      { text: "Contact page", correct: false },
      { text: "Footer", correct: false },
    ],
  },
  {
    question: "What type of experience does our bakery offer?",
    answers: [
      {
        text: "Luxury and elegance",
        correct: true,
      },
      { text: "Fast food", correct: false },
      { text: "Casual dining", correct: false },
      { text: "Street food", correct: false },
    ],
  },
  {
    question: "Which social media can you find us on?",
    answers: [
      {
        text: "All icons in the footer link to the start of the page",
        correct: true,
      },
      {
        text: "LinkedIn only",
        correct: false,
      },
      {
        text: "Instagram only",
        correct: false,
      },
      { text: "Twitter only", correct: false },
    ],
  },
  {
    question: "What is our main goal for visitors?",
    answers: [
      {
        text: "Enjoy luxury desserts and learn about us",
        correct: true,
      },
      {
        text: "Sell coffee only",
        correct: false,
      },
      {
        text: "Offer discounts only",
        correct: false,
      },
      { text: "Display ads", correct: false },
    ],
  },
];

let currentQuestionIndex = 0;
let score = 0;

const startBtn = document.getElementById("start-btn");
const startScreen = document.getElementById("start-screen");
const questionContainer = document.getElementById("question-container");
const scoreContainer = document.getElementById("score-container");
const questionEl = document.getElementById("question");
const answersEl = document.querySelector(".answers");
const scoreEl = document.getElementById("score");
const finalMessageEl = document.getElementById("final-message");
const restartBtn = document.getElementById("restart-btn");

// function startGame() {
//   currentQuestionIndex = 0;
//   score = 0;
//   scoreContainer.style.display = "none";
//   document.getElementById("question-container").style.display = "block";
//   showQuestion();
// }
function startGame() {
  startScreen.style.display = "none"; // מסתיר את מסך הפתיחה
  questionContainer.style.display = "block"; // מציג את השאלות
  scoreContainer.style.display = "none"; // מסתיר ניקוד קודם
  currentQuestionIndex = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {
  resetAnswers();
  const currentQuestion = questions[currentQuestionIndex];
  questionEl.textContent = currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.classList.add("answer-btn");

    const span = document.createElement("span");
    span.textContent = answer.text;

    button.appendChild(span);

    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answersEl.appendChild(button);
  });
}

function resetAnswers() {
  while (answersEl.firstChild) {
    answersEl.removeChild(answersEl.firstChild);
  }
}

function selectAnswer(e) {
  const selectedButton = e.target.closest(".answer-btn");
  const correct = selectedButton.dataset.correct === "true";
  if (correct) score++;

  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

function showScore() {
  document.getElementById("question-container").style.display = "none";
  scoreContainer.style.display = "block";
  scoreEl.textContent = score;

  if (score === questions.length) {
    finalMessageEl.textContent = "Amazing! You're a luxury bakery expert! 🍰✨";
  } else if (score >= questions.length / 2) {
    finalMessageEl.textContent =
      "Good job! Keep learning our sweet secrets! 🍩";
  } else {
    finalMessageEl.textContent = "Oops! Try again and taste the luxury! 🍫";
  }
}

restartBtn.addEventListener("click", startGame);
// startGame();
startBtn.addEventListener("click", startGame);
