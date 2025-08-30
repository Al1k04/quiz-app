const questionStatus = document.querySelector(".question-status");
const answerQuestions = document.querySelector(".answer-questions");
const nextBtn = document.querySelector(".next-question-btn");
const timerDisplay = document.querySelector(".time-duration");
const configContainer = document.querySelector(".config-container");
const quizContainer = document.querySelector(".quiz-container");
const resultContainer = document.querySelector(".result-container");

const QUIZE_TIME_LIMIT = 5;
let currentTime = QUIZE_TIME_LIMIT;
let currentQuestion = null;
let quizCategory = "programming";
let numberOfQuestions = 5;
let questionsIndexHistory = [];
let correctAnswerCount = 0;

let timer;

const showQuizResult = () => {
  quizContainer.style.display = "none";
  resultContainer.style.display = "block";

  const resultMsg = `You have answered <b>${correctAnswerCount}</b> out of <b>${numberOfQuestions}</b> questions correctle.Great effort!`;
  document.querySelector(".result-message").innerHTML = resultMsg;
};

const startTimer = () => {
  timer = setInterval(() => {
    currentTime--;
    timerDisplay.innerHTML = `${currentTime}s`;
    if (currentTime <= 0) {
      clearInterval(timer);
      highlightCorrectAnswer();
      answerQuestions
        .querySelectorAll(".answer-question")
        .forEach((option) => (option.style.pointerEvents = "none"));
      nextBtn.style.visibility = "visible";
    }
  }, 1000);
};

const resetTimer = () => {
  clearInterval(timer);
  currentTime = QUIZE_TIME_LIMIT;
  timerDisplay.innerHTML = `${currentTime}`;
};

const getRandomQuestion = () => {
  const categoryQuestions =
    questions.find(
      (cat) => cat.category.toLowerCase() === quizCategory.toLowerCase()
    ).questions || [];
  if (
    questionsIndexHistory.length >=
    Math.min(categoryQuestions.length, numberOfQuestions)
  ) {
    return showQuizResult();
  }
  const availableQuestions = categoryQuestions.filter(
    (_, index) => !questionsIndexHistory.includes(index)
  );
  const randomQuestion =
    availableQuestions[Math.floor(Math.random() * availableQuestions.length)];

  questionsIndexHistory.push(categoryQuestions.indexOf(randomQuestion));
  return randomQuestion;
};

const highlightCorrectAnswer = () => {
  const correctOption =
    answerQuestions.querySelectorAll(".answer-question")[
      currentQuestion.correctAnswer
    ];

  correctOption.classList.add("correct");
  const iconHTML = `<span class="material-symbols-rounded">check_circle</span>`;

  correctOption.insertAdjacentHTML("beforeend", iconHTML);
};

const handleAnswer = (option, answerIndex) => {
  isCorrect = currentQuestion.correctAnswer === answerIndex;
  option.classList.add(isCorrect ? "correct" : "incorrect");

  clearInterval(timer);

  const iconHTML = `<span class="material-symbols-rounded">${
    isCorrect ? "check_circle" : "cancel"
  }</span>`;

  !isCorrect ? highlightCorrectAnswer() : correctAnswerCount++;

  option.insertAdjacentHTML("beforeend", iconHTML);

  answerQuestions
    .querySelectorAll(".answer-question")
    .forEach((option) => (option.style.pointerEvents = "none"));

  nextBtn.style.visibility = "visible";
};

const renderQuestion = () => {
  currentQuestion = getRandomQuestion();
  console.log(currentQuestion);

  resetTimer();
  startTimer();

  if (!currentQuestion) return;

  document.querySelector(".question-text").textContent =
    currentQuestion.question;

  questionStatus.innerHTML = `<b>${questionsIndexHistory.length}</b> of <b>${numberOfQuestions}</b> Questions`;

  answerQuestions.innerHTML = "";
  nextBtn.style.visibility = "hidden";

  currentQuestion.options.forEach((option, index) => {
    const li = document.createElement("li");
    li.classList.add("answer-question");
    li.textContent = option;
    answerQuestions.appendChild(li);
    li.addEventListener("click", () => handleAnswer(li, index));
  });
};

renderQuestion();

document
  .querySelectorAll(".category-option, .question-option")
  .forEach((option) => {
    option.addEventListener("click", () => {
      const activeEl = option.parentNode.querySelector(".active");
      if (activeEl) activeEl.classList.remove("active");
      option.classList.add("active");
    });
  });

const startQuiz = () => {
  configContainer.style.display = "none";
  quizContainer.style.display = "block";

  quizCategory = configContainer.querySelector(
    ".category-option.active"
  ).textContent;
  numberOfQuestions = parseInt(
    configContainer.querySelector(".question-option.active").textContent
  );
  renderQuestion();
};

const resetQuiz = () => {
  resetTimer();
  correctAnswerCount = 0;
  questionsIndexHistory.length = 0;
  configContainer.style.display = "block";
  resultContainer.style.display = "none";
};

nextBtn.addEventListener("click", renderQuestion);
document.querySelector(".start-quiz-btn").addEventListener("click", startQuiz);
document.querySelector(".try-again-btn").addEventListener("click", resetQuiz);
