
// ======================================
// 1. HOMEPAGE NAVIGATION
// ======================================

const startButton = document.getElementById("startButton");
const exploreSection = document.getElementById("explore");

startButton.addEventListener("click", function () {

    exploreSection.scrollIntoView({
        behavior: "smooth"
    });

});


// ======================================
// 2. CHECK THAT THE DATA LOADED
// ======================================

console.log("Malayalam Script Explorer loaded!");

console.log("Vowels:", alphabetData.vowels);

console.log("Consonants:", alphabetData.consonants);

console.log("Vowel signs:", vowelSigns);

const moduleCards = document.querySelectorAll(".module-card");

console.log("Exploration modules:", moduleCards.length);


// ======================================
// 3. SYLLABLE BUILDER ELEMENTS
// ======================================

const consonantGrid = document.getElementById("consonantGrid");

const vowelSignGrid = document.getElementById("vowelSignGrid");

const syllableOutput = document.getElementById("syllableOutput");

const syllableExplanation = document.getElementById("syllableExplanation");

const componentBreakdown = document.getElementById("componentBreakdown");

const resetBuilder = document.getElementById("resetBuilder");


// ======================================
// 4. CURRENT SELECTIONS
// ======================================

let selectedConsonant = alphabetData.consonants[0];

let selectedVowelSign = vowelSigns[0];


// ======================================
// 5. CREATE CONSONANT BUTTONS
// ======================================

alphabetData.consonants.forEach(function (consonant) {

    const button = document.createElement("button");

    button.textContent = consonant;

    button.className = "letter-button";

    button.type = "button";

    button.addEventListener("click", function () {

        selectedConsonant = consonant;

        updateBuilder();

    });

    consonantGrid.appendChild(button);

});


// ======================================
// 6. CREATE VOWEL SIGN BUTTONS
// ======================================

vowelSigns.forEach(function (vowel, index) {

    const button = document.createElement("button");

    button.textContent = vowel.name;

    button.className = "sign-button";

    button.type = "button";

    button.title = vowel.description;

    button.addEventListener("click", function () {

        selectedVowelSign = vowel;

        updateBuilder();

    });

    vowelSignGrid.appendChild(button);

});


// ======================================
// 7. UPDATE THE SYLLABLE
// ======================================

function updateBuilder() {

    // Combine the selected consonant and vowel sign

    const syllable = selectedConsonant + selectedVowelSign.sign;

    // Display the result

    syllableOutput.textContent = syllable;

    // Display an explanation

    syllableExplanation.textContent =
        selectedConsonant + " + " +
        selectedVowelSign.name + " = " +
        syllable;

    // Get the Unicode components

    const characters = Array.from(syllable);

    const details = characters.map(function (character) {

        const code = character
            .codePointAt(0)
            .toString(16)
            .toUpperCase()
            .padStart(4, "0");

        return character + " — U+" + code;

    });

    componentBreakdown.textContent = details.join(" | ");


    // Highlight the selected consonant

    document.querySelectorAll(".letter-button").forEach(function (button) {

        button.classList.toggle(
            "selected",
            button.textContent === selectedConsonant
        );

    });


    // Highlight the selected vowel sign

    document.querySelectorAll(".sign-button").forEach(function (button, index) {

        button.classList.toggle(
            "selected",
            vowelSigns[index] === selectedVowelSign
        );

    });

}


// ======================================
// 8. RESET THE BUILDER
// ======================================

resetBuilder.addEventListener("click", function () {

    selectedConsonant = alphabetData.consonants[0];

    selectedVowelSign = vowelSigns[0];

    updateBuilder();

});


// ======================================
// 9. SHOW THE INITIAL RESULT
// ======================================

updateBuilder();

// ======================================
// 10. LETTER LAB
// ======================================

// Find the Letter Lab elements

const vowelGrid = document.getElementById("vowelGrid");

const alphabetConsonantGrid = document.getElementById(
    "alphabetConsonantGrid"
);

const selectedLetter = document.getElementById("selectedLetter");

const selectedLetterType = document.getElementById(
    "selectedLetterType"
);

const selectedLetterCode = document.getElementById(
    "selectedLetterCode"
);


// Display information about the selected letter

function showLetter(letter, type) {

    selectedLetter.textContent = letter;

    selectedLetterType.textContent = type;

    const code = letter
        .codePointAt(0)
        .toString(16)
        .toUpperCase()
        .padStart(4, "0");

    selectedLetterCode.textContent = "Unicode: U+" + code;

    // Highlight the selected button

    document.querySelectorAll(".alphabet-letter-button").forEach(
        function (button) {

            button.classList.toggle(
                "selected",
                button.textContent === letter
            );

        }
    );

}


// Create a button for each letter

function createAlphabetButton(letter, type, container) {

    const button = document.createElement("button");

    button.textContent = letter;

    button.className = "alphabet-letter-button";

    button.type = "button";

    button.addEventListener("click", function () {

        showLetter(letter, type);

    });

    container.appendChild(button);

}


// Add all vowels

alphabetData.vowels.forEach(function (vowel) {

    createAlphabetButton(vowel, "Vowel", vowelGrid);

});


// Add all consonants

alphabetData.consonants.forEach(function (consonant) {

    createAlphabetButton(
        consonant,
        "Consonant",
        alphabetConsonantGrid
    );

});


// Show the first vowel when the page loads

showLetter(alphabetData.vowels[0], "Vowel");

// ======================================
// 11. CONJUNCT LAB
// ======================================

// Find the page elements

const firstConsonantGrid = document.getElementById("firstConsonantGrid");
const secondConsonantGrid = document.getElementById("secondConsonantGrid");

const conjunctOutput = document.getElementById("conjunctOutput");
const conjunctExplanation = document.getElementById("conjunctExplanation");
const conjunctBreakdown = document.getElementById("conjunctBreakdown");
const resetConjunct = document.getElementById("resetConjunct");

// The virama (chandrakkala) character

const virama = "്";

// Starting selections

let firstConsonant = "ക";
let secondConsonant = "ക";

// Create buttons for choosing consonants

function createConjunctButtons(container, selectionNumber) {

    alphabetData.consonants.forEach(function (consonant) {

        const button = document.createElement("button");

        button.textContent = consonant;
        button.className = "conjunct-letter-button";
        button.type = "button";

        button.addEventListener("click", function () {

            if (selectionNumber === 1) {
                firstConsonant = consonant;
            } else {
                secondConsonant = consonant;
            }

            updateConjunct();

        });

        container.appendChild(button);

    });

}

// Display the combined consonants

function updateConjunct() {

    const conjunct = firstConsonant + virama + secondConsonant;

    conjunctOutput.textContent = conjunct;

    conjunctExplanation.textContent =
        firstConsonant + " + " + virama + " + " +
        secondConsonant + " = " + conjunct;

    conjunctBreakdown.textContent =
        "First consonant + virama (U+0D4D) + second consonant";

    // Highlight the selected buttons

    document.querySelectorAll(".conjunct-letter-button").forEach(
        function (button, index) {

            const consonantIndex = index % alphabetData.consonants.length;

            const consonant = alphabetData.consonants[consonantIndex];

            const isFirstGrid = index < alphabetData.consonants.length;

            const selected = isFirstGrid
                ? consonant === firstConsonant
                : consonant === secondConsonant;

            button.classList.toggle("selected", selected);

        }
    );

}

// Create both consonant grids

createConjunctButtons(firstConsonantGrid, 1);
createConjunctButtons(secondConsonantGrid, 2);

// Reset the conjunct builder

resetConjunct.addEventListener("click", function () {

    firstConsonant = "ക";
    secondConsonant = "ക";

    updateConjunct();

});

// Show the starting conjunct

updateConjunct();

// ======================================
// 12. CHILLU CORNER
// ======================================

const chilluGrid = document.getElementById("chilluGrid");

const chilluOutput = document.getElementById("chilluOutput");
const chilluName = document.getElementById("chilluName");
const chilluUnicode = document.getElementById("chilluUnicode");
const chilluDescription = document.getElementById("chilluDescription");

// Six modern Malayalam chillu characters

const chilluData = [

    {
        character: "ൺ",
        name: "Chillu Nn",
        description: "A special final form of the retroflex nasal."
    },

    {
        character: "ൻ",
        name: "Chillu N",
        description: "A special final form of the n sound."
    },

    {
        character: "ർ",
        name: "Chillu R",
        description: "A special final form of the r sound."
    },

    {
        character: "ൽ",
        name: "Chillu L",
        description: "A special final form of the l sound."
    },

    {
        character: "ൾ",
        name: "Chillu Ll",
        description: "A special final form of the retroflex l sound."
    },

    
];

// Display the selected chillu

function showChillu(item) {

    chilluOutput.textContent = item.character;

    chilluName.textContent = item.name;

    const code = item.character
        .codePointAt(0)
        .toString(16)
        .toUpperCase()
        .padStart(4, "0");

    chilluUnicode.textContent = "Unicode: U+" + code;

    chilluDescription.textContent = item.description;

    // Highlight the selected chillu

    document.querySelectorAll(".chillu-button").forEach(
        function (button) {

            button.classList.toggle(
                "selected",
                button.dataset.character === item.character
            );

        }
    );

}

// Create a button for each chillu

chilluData.forEach(function (item) {

    const button = document.createElement("button");

    button.className = "chillu-button";
    button.type = "button";
    button.dataset.character = item.character;

    const character = document.createElement("span");
    character.className = "chillu-character";
    character.textContent = item.character;

    const label = document.createElement("span");
    label.className = "chillu-label";
    label.textContent = item.name;

    button.appendChild(character);
    button.appendChild(label);

    button.addEventListener("click", function () {

        showChillu(item);

    });

    chilluGrid.appendChild(button);

});

// Show the first chillu when the page loads

showChillu(chilluData[0]);

// ======================================
// 13. SPEED READING QUIZ
// ======================================

// QUIZ QUESTIONS

const quizQuestions = [

    // LEVEL 1: LETTERS

    {
        level: "LEVEL 1 — LETTERS",
        type: "letter",
        question: 'Which Malayalam letter makes the sound "ka"?',
        options: ["ക", "മ", "പ", "ന"],
        answer: "ക",
        explanation: "ക is the Malayalam consonant ka."
    },

    {
        level: "LEVEL 1 — LETTERS",
        type: "letter",
        question: 'Which Malayalam letter makes the sound "ma"?',
        options: ["ര", "മ", "ത", "ല"],
        answer: "മ",
        explanation: "മ is the Malayalam consonant ma."
    },

    {
        level: "LEVEL 1 — LETTERS",
        type: "letter",
        question: 'Which Malayalam letter makes the sound "pa"?',
        options: ["വ", "ച", "പ", "സ"],
        answer: "പ",
        explanation: "പ is the Malayalam consonant pa."
    },

    // LEVEL 2: SYLLABLES

    {
        level: "LEVEL 2 — SYLLABLES",
        type: "syllable",
        question: 'Which syllable makes the sound "kee"?',
        options: ["കി", "കീ", "കു", "കാ"],
        answer: "കീ",
        explanation: "ക + ീ = കീ. The vowel sign ീ gives the long ee sound."
    },

    {
        level: "LEVEL 2 — SYLLABLES",
        type: "syllable",
        question: 'Which syllable makes the sound "maa"?',
        options: ["മി", "മു", "മാ", "മേ"],
        answer: "മാ",
        explanation: "മ + ാ = മാ. The vowel sign ാ gives the long aa sound."
    },

    {
        level: "LEVEL 2 — SYLLABLES",
        type: "syllable",
        question: 'Which syllable makes the sound "poo"?',
        options: ["പു", "പൂ", "പെ", "പാ"],
        answer: "പൂ",
        explanation: "പ + ൂ = പൂ. The vowel sign ൂ gives the long oo sound."
    },

    // LEVEL 3: WORDS

    {
        level: "LEVEL 3 — WORDS",
        type: "word",
        question: "What does the Malayalam word അമ്മ mean?",
        options: ["Father", "Mother", "House", "Water"],
        answer: "Mother",
        explanation: "അമ്മ means mother."
    },

    {
        level: "LEVEL 3 — WORDS",
        type: "word",
        question: "What does the Malayalam word മരം mean?",
        options: ["Tree", "Flower", "Book", "School"],
        answer: "Tree",
        explanation: "മരം means tree."
    },

    {
        level: "LEVEL 3 — WORDS",
        type: "word",
        question: "What does the Malayalam word വീട് mean?",
        options: ["Road", "Food", "House", "Water"],
        answer: "House",
        explanation: "വീട് means house."
    },

    {
        level: "LEVEL 3 — WORDS",
        type: "word",
        question: "What does the Malayalam word പൂവ് mean?",
        options: ["Flower", "Tree", "Book", "Mother"],
        answer: "Flower",
        explanation: "പൂവ് means flower."
    }

];


// QUIZ ELEMENTS

const quizIntro = document.getElementById("quizIntro");
const quizGame = document.getElementById("quizGame");
const quizResults = document.getElementById("quizResults");

const startQuiz = document.getElementById("startQuiz");
const nextQuestion = document.getElementById("nextQuestion");
const playAgain = document.getElementById("playAgain");

const questionNumber = document.getElementById("questionNumber");
const quizTimer = document.getElementById("quizTimer");
const quizProgressBar = document.getElementById("quizProgressBar");

const quizLevel = document.getElementById("quizLevel");
const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");

const quizScore = document.getElementById("quizScore");
const quizStreak = document.getElementById("quizStreak");

const resultHeading = document.getElementById("resultHeading");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");


// QUIZ VARIABLES

let currentQuestion = 0;
let score = 0;
let streak = 0;
let timeLeft = 60;
let timerInterval = null;
let questionAnswered = false;


// START THE QUIZ

function beginQuiz() {

    currentQuestion = 0;
    score = 0;
    streak = 0;
    timeLeft = 60;
    questionAnswered = false;

    clearInterval(timerInterval);

    quizIntro.hidden = true;
    quizResults.hidden = true;
    quizGame.hidden = false;

    quizScore.textContent = score;
    quizStreak.textContent = streak;

    showQuestion();

    updateTimer();

    timerInterval = setInterval(function () {

        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {
            finishQuiz();
        }

    }, 1000);

}


// DISPLAY A QUESTION

function showQuestion() {

    if (currentQuestion >= quizQuestions.length) {
        finishQuiz();
        return;
    }

    questionAnswered = false;

    const question = quizQuestions[currentQuestion];

    questionNumber.textContent =
        "Question " + (currentQuestion + 1) +
        " / " + quizQuestions.length;

    quizProgressBar.style.width =
        (currentQuestion / quizQuestions.length * 100) + "%";

    quizLevel.textContent = question.level;

    quizQuestion.textContent = question.question;

    quizFeedback.textContent = "";

    nextQuestion.hidden = true;

    quizOptions.innerHTML = "";


    // Create answer buttons

    question.options.forEach(function (option) {

        const button = document.createElement("button");

        button.textContent = option;

        button.className = "quiz-option";

        if (question.type === "letter" ||
            question.type === "syllable") {

            button.classList.add("malayalam-option");

        }

        button.type = "button";

        button.addEventListener("click", function () {

            checkAnswer(option, button);

        });

        quizOptions.appendChild(button);

    });

}


// CHECK THE ANSWER

function checkAnswer(selectedAnswer, selectedButton) {

    if (questionAnswered) {
        return;
    }

    questionAnswered = true;

    const question = quizQuestions[currentQuestion];

    const isCorrect = selectedAnswer === question.answer;

    const allButtons = quizOptions.querySelectorAll("button");


    // Disable all answer buttons

    allButtons.forEach(function (button) {

        button.disabled = true;

        if (button.textContent === question.answer) {
            button.classList.add("correct-answer");
        }

    });


    // Update score and streak

    if (isCorrect) {

        score++;

        streak++;

        quizFeedback.textContent = "Correct! " + question.explanation;

    } else {

        streak = 0;

        selectedButton.classList.add("wrong-answer");

        quizFeedback.textContent =
            "Not quite. " + question.explanation;

    }


    quizScore.textContent = score;

    quizStreak.textContent = streak;


    // Show the next button

    nextQuestion.hidden = false;

    if (currentQuestion === quizQuestions.length - 1) {
        nextQuestion.textContent = "See results →";
    } else {
        nextQuestion.textContent = "Next question →";
    }

}


// MOVE TO THE NEXT QUESTION

function goToNextQuestion() {

    if (!questionAnswered) {
        return;
    }

    currentQuestion++;

    showQuestion();

}


// UPDATE THE TIMER

function updateTimer() {

    quizTimer.textContent = timeLeft + " seconds";

    if (timeLeft <= 10) {
        quizTimer.style.color = "#b3261e";
    } else {
        quizTimer.style.color = "";
    }

}


// FINISH THE QUIZ

function finishQuiz() {

    clearInterval(timerInterval);

    quizGame.hidden = true;
    quizIntro.hidden = true;
    quizResults.hidden = false;

    quizProgressBar.style.width = "100%";

    finalScore.textContent = score + " / " + quizQuestions.length;

    if (score >= 8) {

        resultHeading.textContent = "Excellent reading!";

        resultMessage.textContent =
            "You have a strong understanding of these Malayalam letters and words.";

    } else if (score >= 5) {

        resultHeading.textContent = "Good progress!";

        resultMessage.textContent =
            "You are learning well. Keep practising to improve your reading.";

    } else {

        resultHeading.textContent = "Keep practising!";

        resultMessage.textContent =
            "Try the Letter Lab and Syllable Builder before playing again.";

    }

}


// BUTTON EVENTS

startQuiz.addEventListener("click", beginQuiz);

nextQuestion.addEventListener("click", goToNextQuestion);

playAgain.addEventListener("click", beginQuiz);
