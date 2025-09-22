const questions =[
    {
        questions: "full form of HTML?",
        answers: [
            { Text: " HyperText Markdown Language" ,correct: false},
            { Text: " HyperText Markup Language" ,correct: true},
            { Text: " HighText Machine Language" ,correct: false},
            { Text: " Hyper Transfer Markup Language" ,correct: false},
        ]
    },
    {
        questions: "What does the z-index property in CSS control?",
        answers: [
            { Text: " The zoom level of an element" ,correct: false},
            { Text: " The stacking order of elements" ,correct: true},
            { Text: " The size of the element" ,correct: false},
            { Text: " The visibility of the element" ,correct: false},
        ]
    },
    {
        questions: "Which keyword is used to declare a variable in javaScript",
        answers: [
            { Text: "var" ,correct: false},
            { Text: "let" ,correct: false},
            { Text: "const" ,correct: false},
            { Text: "All of the above" ,correct: true},
        ]
    },
    {
        questions: "What is the purpose of the <head> tag in HTML",
        answers: [
            { Text: " To display the main content" ,correct: false},
            { Text: " To contain metadata and links to scripts/styles" ,correct: true},
            { Text: " To define the foote" ,correct: false},
            { Text: " To create headings" ,correct: false},
        ]
    },
    {
        questions: "Which CSS property is used to change the text color of an element?",
        answers: [
            { Text: "- font-color" ,correct: false},
            { Text: "text-color" ,correct: false},
            { Text: "color" ,correct: true},
            { Text: "foreground-color" ,correct: false},
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score =0;

function startQuiz(){
    currentQuestionIndex = 0;
    score =0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function  showQuestion(){
   resetstate();
    let currentQuestion = questions[currentQuestionIndex ];
    let questionNo = currentQuestionIndex  +1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.questions;
    
    currentQuestion.answers.forEach(answer =>{
        const button = document.createElement("button");
        button.innerHTML = answer.Text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click",selectAnswer);
    })
}

function resetstate(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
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
        button.disabled =true;
    })
    nextButton.style.display ="block";
}

function showScore(){
    resetstate();
    questionElement.innerHTML = 'you scored $(score) out of ${questions.length}!';
    nextButton.innerHTML = "play Again ";
    nextButton.style.display ="block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex <questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", () =>{
    if(currentQuestionIndex < questions.length){
       handleNextButton();
    }else{
        startQuiz();
    }
})

startQuiz();