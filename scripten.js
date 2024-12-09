const students = [
	{ id: 1, name: "Agda Apelsin", image: "https://randomuser.me/api/portraits/women/1.jpg" },
	{ id: 2, name: "Bert Banan", image: "https://randomuser.me/api/portraits/men/2.jpg" },
	{ id: 3, name: "Cecilia Citron", image: "https://randomuser.me/api/portraits/women/3.jpg" },
	{ id: 4, name: "David Dadel", image: "https://randomuser.me/api/portraits/men/4.jpg" },
	{ id: 5, name: "Emma Enbär", image: "https://randomuser.me/api/portraits/women/5.jpg" },
	{ id: 6, name: "Fredrik Fikon", image: "https://randomuser.me/api/portraits/men/6.jpg" },
	{ id: 7, name: "Greta Granatäpple", image: "https://randomuser.me/api/portraits/women/7.jpg" },
	{ id: 8, name: "Harald Hallon", image: "https://randomuser.me/api/portraits/men/8.jpg" },
	{ id: 9, name: "Isabella Ingefära", image: "https://randomuser.me/api/portraits/women/9.jpg" },
	{ id: 10, name: "Johan Jordgubbe", image: "https://randomuser.me/api/portraits/men/10.jpg" },
	{ id: 11, name: "Klara Krusbär", image: "https://randomuser.me/api/portraits/women/11.jpg" },
	{ id: 12, name: "Ludvig Lingon", image: "https://randomuser.me/api/portraits/men/12.jpg" },
	{ id: 13, name: "Mikael Melon", image: "https://randomuser.me/api/portraits/men/13.jpg" },
	{ id: 14, name: "Nicki Nypon", image: "https://randomuser.me/api/portraits/women/14.jpg" },
	{ id: 15, name: "Oskar Oliv", image: "https://randomuser.me/api/portraits/men/15.jpg" },
	{ id: 16, name: "Petra Päron", image: "https://randomuser.me/api/portraits/women/16.jpg" },
	{ id: 17, name: "Quentin Quince", image: "https://randomuser.me/api/portraits/men/17.jpg" },
	{ id: 18, name: "Rosa Rabarber", image: "https://randomuser.me/api/portraits/women/18.jpg" },
	{ id: 19, name: "Sven Stenfrukt", image: "https://randomuser.me/api/portraits/men/19.jpg" },
	{ id: 20, name: "Therese Tamarind", image: "https://randomuser.me/api/portraits/women/20.jpg" },
	{ id: 21, name: "Urban Ugli", image: "https://randomuser.me/api/portraits/men/21.jpg" },
	{ id: 22, name: "Vera Vattenmelon", image: "https://randomuser.me/api/portraits/women/22.jpg" },
	{ id: 23, name: "Wilhelm Wampee", image: "https://randomuser.me/api/portraits/men/23.jpg" },
	{ id: 24, name: "Yngve Yuzu", image: "https://randomuser.me/api/portraits/men/24.jpg" },
	{ id: 25, name: "Zara Zucchini", image: "https://randomuser.me/api/portraits/women/25.jpg" },
	{ id: 26, name: "Älva Äpple", image: "https://randomuser.me/api/portraits/women/26.jpg" },
];

const missing_students = [];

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

// Blandar array
function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
}

// Starta spelet
function startGame() {
    const selectedQuestions = parseInt(questionsInput.value, 10);

    if (isNaN(selectedQuestions) || selectedQuestions <= 0 || selectedQuestions > students.length) {
        alert(`Ange ett giltigt antal frågor mellan 1 och ${students.length}.`);
        return;
    }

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

    questionNumber.textContent = `Fråga ${currentQuestionIndex + 1} av ${totalQuestions}`;
    messageElement.textContent = "";

    const options = generateOptions(currentStudent);
    renderOptions(options, currentStudent);
}

// Generera svarsalternativ
function generateOptions(correctStudent) {
    const options = new Set();
    options.add(correctStudent.name);

    while (options.size < 4) {
        const randomName = students[Math.floor(Math.random() * students.length)].name;
        options.add(randomName);
    }

    return shuffleArray(Array.from(options));
}

// Rendera svarsalternativ
function renderOptions(options, correctStudent) {
    optionsContainer.innerHTML = "";
    options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.className = "btn btn-primary m-2";
        button.onclick = () => handleAnswer(option, correctStudent.name, button);
        optionsContainer.appendChild(button);
    });
}

function handleAnswer(selected, correct, button) {
    // Inaktivera alla knappar så att användaren inte kan välja fler alternativ
    Array.from(optionsContainer.children).forEach(btn => (btn.disabled = true));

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
        Array.from(optionsContainer.children).forEach(btn => {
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
        performanceMessage = "De måste vara Jojo da proffesahh!";
    } else if (percentage >= 80) {
        performanceMessage = "REEEAL bad man 😎";
    } else if (percentage >= 60) {
        performanceMessage = "Bra jobbat!";
    } else if (percentage >= 50) {
        performanceMessage = "sumtimes maybe good,sumtimes maybe shit.";
    } else if (percentage >= 25) {
        performanceMessage = "Har du gissat dig fram?";
    } else {
        performanceMessage = "LOOOL";
    }

    resultMessage.textContent = `Du hade ${correctAnswers} rätt av ${totalQuestions}. ${performanceMessage}`;
}

// Event Listeners
startGameButton.addEventListener("click", startGame);

restartGameButton.addEventListener("click", () => {
    results.classList.add("d-none");
    settings.classList.remove("d-none");
});