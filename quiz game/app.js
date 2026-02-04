
const questions = [
  { question: "Which is used for data analysis?", options: ["Flask", "NumPy","Pandas",  "Django"], ans: "Pandas" },
  { question: "Which is for machine learning?", options: [ "Flask","TensorFlow", "SQL", "Bootstrap"], ans: "TensorFlow" },
  { question: "React is a library for?", options: [ "Python", "Java", "C++","JavaScript"], ans: "JavaScript" },
  { question: "Which is a plotting library?", options: [ "Requests","Matplotlib", "OpenCV", "Keras"], ans: "Matplotlib" },
  {
      question: "Who created Python?",
      options: [
        "Linus Torvalds",
        "Bill Gates",
        "Guido van Rossum",
        "Steve Jobs",
      ],
      ans: "Guido van Rossum",
    },
    {
      question: "What keyword defines a function?",
      options: [ "func", "function", "define","def"],
      ans: "def",
    },
    {
      question: "Which is a mutable type?",
      options: [ "Tuple", "String", "Int","List"],
      ans: "List",
    },
    {
      question: "What is // this used for in JavaScript?",
      options: ["Blocks", "Style", "Comments", "None"],
      ans: "Comments",
    },
     {
      question: "Which uses LIFO?",
      options: ["Stack", "Queue", "Tree", "Graph"],
      ans: "Stack",
    },
    {
      question: "Binary search complexity?",
      options: ["O(log n)", "O(n)", "O(n^2)", "O(1)"],
      ans: "O(log n)",
    },
    {
      question: "Which uses FIFO?",
      options: [ "Stack","Queue", "Heap", "Tree"],
      ans: "Queue",
    },
    {
      question: "DFS uses?",
      options: [ "Queue", "Stack", "Array", "Heap"],
      ans: "Stack",
    },
     {
      question: "What does HTML stand for?",
      options: [ "JavaScript", "C++","HyperText Markup Language", "Python"],
      ans: "HyperText Markup Language",
    },
    {
      question: "What does CSS do?",
      options: ["Styling", "Logic", "Database", "Server"],
      ans: "Styling",
    },
    {
      question: "Which tag is used for JavaScript?",
      options: ["<script>", "<style>", "<div>", "<js>"],
      ans: "<script>",
    },
    {
      question: "Which company created JavaScript?",
      options: [ "Microsoft", "Apple", "Google","Netscape"],
      ans: "Netscape",
    },

];

let score = 0;
let randomQuestion = null;
let btn = document.querySelector("#start");

btn.addEventListener("click", function(){
    document.querySelector(".container1").style.display = "none";
     next.style.display = "block";
     document.querySelector(".div").style.display = "block";
     document.querySelector("#instruct").style.display = "none";
     msg.style.display = "none";
    });
  
let next = document.querySelector("#btnNext");

next.addEventListener("click", ()=>{
    document.querySelector(".div").style.display = "none";
    next.style.display = "none";
 selectRandom();
 document.querySelector(".container2").style.display = "block";
 document.querySelector("#countdown").style.display = "block";
  document.querySelector("#countdown").style.display = "block";

 startCountdown();
});

let countdownSeconds = 10;
let countdownEl = document.getElementById("countdown");
let countdownTimer; // declare globally so restart can access it

function startCountdown() {
  // clear any old timer
  clearInterval(countdownTimer);

  countdownSeconds = 10; // reset
  countdownEl.style.display = "block";

  countdownTimer = setInterval(() => {
    let mins = Math.floor(countdownSeconds / 60);
    let secs = countdownSeconds % 60;
    countdownEl.innerText = `Remaining Time : ${mins}:${secs < 10 ? "0" + secs : secs}`;

    if (countdownSeconds <= 0) {
      clearInterval(countdownTimer); // stop timer
     selectRandom();
     countdownSeconds = 10;
     startCountdown();
    }
    countdownSeconds--;
  }, 1000);
}

document.querySelector("#restart").addEventListener("click", ()=>{
  document.querySelector(".timeout").style.display = "none";
  count = 0;
  score = 0;
  worngAns = [];
  document.querySelector("#attend").innerHTML = "Attended Questions are:- "+ count;
  document.querySelector("#result").innerHTML = "Your Score Is:- "+score+"/"+count;
  document.querySelector(".container1").style.display = "flex";
   document.querySelector("#countdown").style.display = "none";
   document.querySelector("#instruct").style.display = "block";
});
let count = 0;
let worngAns = [];

function selectRandom(){

if(count >= 10){
  clearInterval(countdownTimer);
  document.querySelector(".container2").style.display = "none";
  document.querySelector(".timeout").style.display = "block";
    document.querySelector("#countdown").style.display = "none";
    return;
}
     
         const randomIndex = Math.floor(Math.random() * questions.length);
     randomQuestion = questions[randomIndex];

    document.querySelector("#ques").textContent = (count+1)+ ". " + randomQuestion.question;
    document.querySelector("#option1").textContent = randomQuestion.options[0];
    document.querySelector("#option2").textContent = randomQuestion.options[1];
    document.querySelector("#option3").textContent = randomQuestion.options[2];
    document.querySelector("#option4").textContent = randomQuestion.options[3];
   
}    



document.querySelectorAll(".option").forEach(optionBtn => {
     optionBtn.addEventListener("click",()=>{
     
        if(optionBtn.textContent === randomQuestion.ans){
            score++;
       
        }else{
          worngAns.push({question: randomQuestion.question,
            Answer: randomQuestion.ans
          });
          document.querySelector("#worng").innerHTML = worngAns.map(item => `<p> Q: ${item.question} <br>
             Correct: ${item.Answer} </p>`).join("");
        }
       
      count++;
           document.querySelector("#result").innerHTML = "Your Score Is:- "+score+"/"+count;
            document.querySelector("#attend").innerHTML = `Attended Questions are:- ${count}`;
      next.style.display = "none";
        startCountdown();
      selectRandom();
     });
});

let instruct = document.querySelector("#instruct");
let msg = document.querySelector("#msg");
msg.style.display = "none";

instruct.addEventListener("click", () =>{
  if(msg.style.display === "none"){
    msg.style.display = "block";
  }else{
    msg.style.display = "none";
  }
})