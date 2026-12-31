

const $ = (id) => document.getElementById(id);

const TOTAL = 10;
const KEY = "tableScores";

let table = 0;
let questions = [];
let current = 0;
let score = 0;

// Validate table number
function readTable() {
    const value = Number($("tableNumber").value);

    if (!Number.isInteger(value) || value < 1 || value > 20) {
        $("message").textContent =
            "Enter a whole number from 1 to 20.";
        return null;
    }

    $("message").textContent = "";
    return value;
}

// Add list items
function addItem(list, text) {
    const item = document.createElement("li");
    item.textContent = text;
    list.appendChild(item);
}

// Show multiplication table
function showTable() {
    const n = readTable();

    if (n === null) return;

    $("quiz").hidden = true;
    $("feedback").textContent = "";
    $("tableList").replaceChildren();

    for (let i = 1; i <= 10; i++) {
        addItem($("tableList"), `${n} × ${i} = ${n * i}`);
    }
}

// Shuffle questions
function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
    }

    return list;
}

// Start practice
function startPractice() {
    const n = readTable();

    if (n === null) return;

    table = n;

    questions = shuffle(
        Array.from({ length: TOTAL }, (_, i) => i + 1)
    );

    current = 0;
    score = 0;

    $("tableList").replaceChildren();
    $("feedback").textContent = "";
    $("quiz").hidden = false;

    askQuestion();
}

// Display question
function askQuestion() {
    $("progress").textContent =
        `Question ${current + 1} of ${TOTAL} | Score ${score}`;

    $("question").textContent =
        `${table} × ${questions[current]} = ?`;

    $("answer").value = "";
    $("answer").focus();
}

// Check answer
function checkAnswer(event) {
    event.preventDefault();

    if ($("answer").value.trim() === "") {
        $("feedback").textContent = "Type an answer first.";
        return;
    }

    const correct = table * questions[current];

    if (Number($("answer").value) === correct) {
        score++;
        $("feedback").textContent = "Correct!";
    } else {
        $("feedback").textContent =
            `Wrong. ${table} × ${questions[current]} = ${correct}`;
    }

    current++;

    if (current < TOTAL) {
        askQuestion();
    } else {
        finish();
    }
}

// Finish practice
function finish() {
    $("quiz").hidden = true;

    $("feedback").textContent +=
        ` You scored ${score} out of ${TOTAL}.`;

    const scores = loadScores();

    scores.unshift(`Table of ${table}: ${score}/${TOTAL}`);

    saveScores(scores.slice(0, 5));

    showHistory();
}

// Load scores
function loadScores() {
    try {
        const data = JSON.parse(localStorage.getItem(KEY));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

// Save scores
function saveScores(scores) {
    try {
        localStorage.setItem(KEY, JSON.stringify(scores));
    } catch (error) {
        console.error(error);
    }
}

// Display history
function showHistory() {
    $("history").replaceChildren();

    loadScores().forEach((entry) => {
        addItem($("history"), entry);
    });
}

// Button events
$("learnButton").addEventListener("click", showTable);

$("startButton").addEventListener("click", startPractice);

$("quiz").addEventListener("submit", checkAnswer);

$("clearButton").addEventListener("click", () => {
    saveScores([]);
    showHistory();
});

// Display saved history
showHistory();
