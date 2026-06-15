const questions = [
    {
        question: "What is the capital of Cameroon?",
        answers: [
            { text: "Douala", correct: false },
            { text: "Yaounde", correct: true },
            { text: "Bamenda", correct: false },
            { text: "Ngoudere", correct: false },
        ]
    },

    {
        question: "Which is the fastest land animal?",
        answers: [
            { text: "Cheetah", correct: true },
            { text: "Hippo", correct: false },
            { text: "Lion", correct: false },
            { text: "Tiger", correct: false },
        ]
    },

    {
        question: "What year did Adolf Hitler die?",
        answers: [
            { text: "1946", correct: false },
            { text: "1943", correct: false },
            { text: "1965", correct: false },
            { text: "1945", correct: true },
        ]
    },

    {
        question: "What is the only mammal that lays eggs?",
        answers: [
            { text: "Dog", correct: false },
            { text: "Snake", correct: false },
            { text: "Platypus", correct: true },
            { text: "Human", correct: false },
        ]
    },

{
        question: "Who is the richest man in the world?",
        answers: [
            { text: "Jeff Bezzos", correct: false },
            { text: "Paul Biya", correct: false },
            { text: "Elon Musk", correct: true },
            { text: "Dangote", correct: false },
        ]
    },

{
        question: "Which is the closest galaxy to ours?",
        answers: [
            { text: "Milky way", correct: false },
            { text: "Andrometa", correct: true },
            { text: "Triangulum", correct: false },
            { text: "Pinwill", correct: false },
        ]
    },

{
        question: "Which is the only color that does not occur in nature?",
        answers: [
            { text: "Pink", correct: false },
            { text: "Magenta", correct: false },
            { text: "Neon Green", correct: true },
            { text: "Burgendy", correct: false },
        ]
    },


{
        question: "Kangaroos are native too",
        answers: [
            { text: "North America", correct: false },
            { text: "Africa", correct: false },
            { text: "Europe", correct: false },
            { text: "Australia", correct: true },
        ]
    },

{
        question: "Which is the most popular sport in South Africa?",
        answers: [
            { text: "Rugby", correct: false },
            { text: "Football", correct: true },
            { text: "Cricket", correct: false },
            { text: "Basketball", correct: false },
        ]
    },

    {
        question: "What is the widely accepted birth year of the internet?",
        answers: [
            { text: "1969", correct: true },
            { text: "1980", correct: false },
            { text: "1999", correct: false },
            { text: "2000", correct: false },
        ]
    },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
           button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}


function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}
function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});

startQuiz();