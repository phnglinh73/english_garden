
const quizQuestions = [
    {
        question: 'What does "Environment" mean?',
        answers: ["Môi trường", "Giáo dục", "Sức khỏe", "Năng lượng"],
        correct: 0
    },
    {
        question: 'What is the noun of "grow"?',
        answers: ["Grew", "Growth", "Growing", "Grown"],
        correct: 1
    },
    {
        question: 'Which word means "bền vững"?',
        answers: ["Synthetic", "Practical", "Sustainable", "Durable"],
        correct: 2
    },
    {
        question: 'Flowers usually bloom in ____.',
        answers: ["Winter", "Spring", "Autumn", "Night"],
        correct: 1
    },
    {
        question: 'What does "harvest" mean?',
        answers: ["Thu hoạch", "Gieo hạt", "Tưới nước", "Chăm sóc"],
        correct: 0
    }
];

let questionIndex = 0;
let selectedAnswer = false;

function loadQuiz() {
    const question = quizQuestions[questionIndex];

    document.getElementById("quiz-progress").textContent =
        `Question ${questionIndex + 1} / ${quizQuestions.length}`;

    document.getElementById("question").textContent =
        question.question;

    document.getElementById("quiz-feedback").textContent = "";

    const answerList = document.getElementById("answer-list");
    answerList.innerHTML = "";

    document.getElementById("next-question").disabled = true;

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent =
            String.fromCharCode(65 + index) + ". " + answer;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answerList.appendChild(button);
    });

    selectedAnswer = false;
}

function checkAnswer(index) {
    if (selectedAnswer) return;

    selectedAnswer = true;

    const question = quizQuestions[questionIndex];
    const feedback = document.getElementById("quiz-feedback");

    if (!game.completed.includes(questionIndex)) {
        if (index === question.correct) {
            game.coins += 10;
            game.xp += 10;
            game.completed.push(questionIndex);

            feedback.textContent = "🎉 Correct! +10 coins!";
        } else {
            feedback.textContent =
                "🌱 Not quite! The answer is: " +
                question.answers[question.correct];
        }
    } else {
        feedback.textContent =
            index === question.correct
            ? "🌟 Correct! You have already earned this reward."
            : "🌱 Keep practicing!";
    }

    document.querySelectorAll(".answer-btn").forEach(button => {
        button.disabled = true;
    });

    document.getElementById("next-question").disabled = false;

    saveGame();
}

function nextQuizQuestion() {
    questionIndex++;

    if (questionIndex >= quizQuestions.length) {
        questionIndex = 0;

        document.getElementById("quiz-feedback").textContent =
            "🌻 You have reached the end! Great work!";
    }

    loadQuiz();
}

document.getElementById("next-question").addEventListener(
    "click",
    nextQuizQuestion
);

loadQuiz();
