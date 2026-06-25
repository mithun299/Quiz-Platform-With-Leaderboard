// Quiz Questions

const quiz = [

    {
    question:"What does HTML stand for?",
    options:[
    "Hyper Text Markup Language",
    "Home Tool Markup Language",
    "Hyperlinks Text Markup Language",
    "Hyper Tool Markup Language"
    ],
    answer:"Hyper Text Markup Language"
    },
    
    {
    question:"Which language is used for styling web pages?",
    options:[
    "HTML",
    "CSS",
    "Java",
    "Python"
    ],
    answer:"CSS"
    },
    
    {
    question:"Which language is used for web interactivity?",
    options:[
    "C",
    "Java",
    "JavaScript",
    "PHP"
    ],
    answer:"JavaScript"
    },
    
    {
    question:"Which company developed JavaScript?",
    options:[
    "Google",
    "Microsoft",
    "Netscape",
    "Apple"
    ],
    answer:"Netscape"
    },
    
    {
    question:"Which tag creates a hyperlink?",
    options:[
    "<a>",
    "<link>",
    "<url>",
    "<href>"
    ],
    answer:"<a>"
    }
    
    ];
    
    // Variables
    
    let currentQuestion = 0;
    let score = 0;
    let selectedAnswer = "";
    let playerName = "";
    
    // DOM
    
    const startBtn = document.getElementById("startBtn");
    const nextBtn = document.getElementById("nextBtn");
    
    // Start Quiz
    
    startBtn.addEventListener("click",()=>{
    
    playerName =
    document.getElementById("playerName").value;
    
    if(playerName === ""){
    alert("Please enter your name");
    return;
    }
    
    document.getElementById("startScreen").style.display="none";
    document.getElementById("quizScreen").style.display="block";
    
    loadQuestion();
    
    });
    
    // Load Question
    
    function loadQuestion(){
    
    let q = quiz[currentQuestion];
    
    document.getElementById("question").innerText =
    q.question;
    
    const optionsDiv =
    document.getElementById("options");
    
    optionsDiv.innerHTML="";
    
    q.options.forEach(option => {
    
    let btn =
    document.createElement("button");
    
    btn.classList.add("option");
    
    btn.innerText = option;
    
    btn.addEventListener("click",()=>{
    
    selectedAnswer = option;
    
    document
    .querySelectorAll(".option")
    .forEach(opt =>
    opt.classList.remove("selected"));
    
    btn.classList.add("selected");
    
    });
    
    optionsDiv.appendChild(btn);
    
    });
    
    }
    
    // Next Question
    
    nextBtn.addEventListener("click",()=>{
    
    if(selectedAnswer === ""){
    alert("Select an answer");
    return;
    }
    
    if(
    selectedAnswer ===
    quiz[currentQuestion].answer
    ){
    score++;
    }
    
    selectedAnswer="";
    
    currentQuestion++;
    
    if(currentQuestion < quiz.length){
    
    loadQuestion();
    
    }else{
    
    showResult();
    
    }
    
    });
    
    // Result
    
    function showResult(){
    
    document.getElementById("quizScreen").style.display="none";
    document.getElementById("resultScreen").style.display="block";
    
    document.getElementById("scoreText").innerHTML =
    `${playerName}, Your Score: ${score}/${quiz.length}`;
    
    saveLeaderboard();
    
    displayLeaderboard();
    
    }
    
    // Save Leaderboard
    
    function saveLeaderboard(){
    
    let leaderboard =
    JSON.parse(
    localStorage.getItem("leaderboard")
    ) || [];
    
    leaderboard.push({
    name:playerName,
    score:score
    });
    
    leaderboard.sort(
    (a,b)=> b.score-a.score
    );
    
    localStorage.setItem(
    "leaderboard",
    JSON.stringify(leaderboard)
    );
    
    }
    
    // Display Leaderboard
    
    function displayLeaderboard(){
    
    let leaderboard =
    JSON.parse(
    localStorage.getItem("leaderboard")
    ) || [];
    
    const board =
    document.getElementById("leaderboard");
    
    board.innerHTML="";
    
    leaderboard.forEach((player,index)=>{
    
    board.innerHTML += `
    <div class="player">
    ${index+1}. ${player.name}
    - ${player.score} Points
    </div>
    `;
    
    });
    
    }