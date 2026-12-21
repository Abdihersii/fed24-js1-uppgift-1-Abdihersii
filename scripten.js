let currentRound = [];
let currentQuestionIndex = 0;
let correctAnswers = 0;
let totalQuestions = 0;

const settings = document.getElementById("settings");
const game = document.getElementById("game");
const results = document.getElementById("results");
const startGameButton = document.getElementById("startGame");
const questionNumber = document.getElementById("questionNumber");
const studentImage = document.getElementById("studentImage");
const optionsContainer = document.getElementById("options");
const messageElement = document.getElementById("message");
const resultMessage = document.getElementById("resultMessage");
const restartGameButton = document.getElementById("restartGame");
const questionsInput = document.getElementById("questionsInput");
questionsInput.max = String(students.length);

// Blandar array
function shuffleArray(array) {
    // Loop genom arrayen baklänges
    for (let i = array.length - 1; i > 0; i--) {
        // Slumpa ett index
        const j = Math.floor(Math.random() * (i + 1));
        
        // Byt plats på element på index i och j
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
// Starta spelet
function startGame() {
  const selectedQuestions = parseInt(questionsInput.value, 10);

  if (
    isNaN(selectedQuestions) ||
    selectedQuestions <= 0 ||
    selectedQuestions > students.length
  ) {
    document.getElementById("settingsMessage").textContent =
      `Ange ett antal mellan 1 och ${students.length}.`;
    questionsInput.focus();
    return;
  }

  document.getElementById("settingsMessage").textContent = "";

  totalQuestions = selectedQuestions;
  currentRound = shuffleArray([...students]).slice(0, totalQuestions);
  currentQuestionIndex = 0;
  correctAnswers = 0;
  settings.classList.add("d-none");
  game.classList.remove("d-none");
  showQuestion();
}

// Visa fråga
function showQuestion() {
  if (currentQuestionIndex >= currentRound.length) {
    showResults();
    return;
  }

  const currentStudent = currentRound[currentQuestionIndex];
  studentImage.src = currentStudent.image;

  questionNumber.textContent = `Fråga ${
    currentQuestionIndex + 1
  } av ${totalQuestions}`;
  messageElement.textContent = "";

  const options = generateOptions(currentStudent);
  renderOptions(options, currentStudent);
}

// Generera svarsalternativ
function generateOptions(correctStudent) {
  const options = new Set();
  options.add(correctStudent.name);

  while (options.size < 4) {
    const randomName =
      students[Math.floor(Math.random() * students.length)].name;
    options.add(randomName);
  }

  return shuffleArray(Array.from(options));
}

// Rendera svarsalternativ
function renderOptions(options, correctStudent) {
  optionsContainer.innerHTML = "";
  options.forEach((option) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.className = "btn btn-primary m-2";
    button.onclick = () => handleAnswer(option, correctStudent.name, button);
    optionsContainer.appendChild(button);
  });
}

function handleAnswer(selected, correct, button) {
  // Inaktivera alla knappar så att användaren inte kan välja fler alternativ
  Array.from(optionsContainer.children).forEach((btn) => (btn.disabled = true));

  // Om användaren valde rätt svar
  if (selected === correct) {
    correctAnswers++;
    messageElement.textContent = "Rätt svar! Bra jobbat!";
    messageElement.className = "text-success";

    // Markera rätt svar som grön
    button.classList.add("btn-success");
  } else {
    messageElement.textContent = `Fel svar! Rätt svar är: ${correct}`;
    messageElement.className = "text-danger";

    // Markera fel svar som röd
    button.classList.add("btn-danger");

    // Markera rätt svar som grön
    Array.from(optionsContainer.children).forEach((btn) => {
      if (btn.textContent === correct) {
        btn.classList.add("btn-success");
      }
    });
  }

  // Gå vidare till nästa fråga efter en kort paus
  setTimeout(() => {
    currentQuestionIndex++;
    showQuestion();
  }, 1500);
}

// Visa resultat
function showResults() {
  game.classList.add("d-none");
  results.classList.remove("d-none");

  const percentage = (correctAnswers / totalQuestions) * 100;
  let performanceMessage = "";

  if (percentage === 100) {
    performanceMessage = "Alla rätt. Stark insats!";
  } else if (percentage >= 80) {
    performanceMessage = "Mycket bra resultat.";
  } else if (percentage >= 60) {
    performanceMessage = "Bra jobbat!";
  } else if (percentage >= 50) {
    performanceMessage = "Fortsätt öva så blir det fler rätt.";
  } else if (percentage >= 25) {
    performanceMessage = "Har du gissat dig fram?";
  } else {
    performanceMessage = "Gör ett nytt försök när du vill.";
  }

  resultMessage.textContent = `Du hade ${correctAnswers} rätt av ${totalQuestions}. ${performanceMessage}`;
}

// Event Listseners
// Event Listener för Enter-tangent
questionsInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    startGame();
  }
});

questionsInput.addEventListener("input", () => {
  document.getElementById("settingsMessage").textContent = "";
});

// Starta spelet när knappen klickas
startGameButton.addEventListener("click", startGame);

restartGameButton.addEventListener("click", () => {
  results.classList.add("d-none");
  settings.classList.remove("d-none");
});
