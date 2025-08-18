document.body.style.backgroundImage = "url('../img/29.jpg')";
document.body.style.backgroundSize = "cover";     
document.body.style.backgroundPosition = "center";
document.body.style.backgroundRepeat = "no-repeat";

const questions = [
    {
        question: "מי היה הנביא שהלך אל פרעה במצרים?",
        answers: ["אליהו", " אהרון", "ירמיהו", " משה"],
        correct: 3
    },
    {
        question: "כמה ימים ירדו הגשמים בתיבת נוח?",      
        answers: ["30", "40", "50", "20"],
        correct: 1
    },
    {
        question: "מי היה אביו של דוד המלך?",
        answers: ["שאול", "ישי", "שמואל", "אהרון"],
        correct: 1
    },
    {
        question: "איזה נביא התחלק עם שמלתו לנהר הירדן?",
        answers: ["ירמיהו", "אליהו", "יחזקאל", "אלישע"],
        correct: 3
    },
    {
        question: "מי היה האישה שהפכה לנציב בעיר סדום ונצמדה למלחת כשהסתכלה אחורה?",
        answers: ["מרים", "רבקה", "אשת לוט", "אסתר"],
        correct: 2
    },
    {
        question: "מי היה הנביא שראה את הוויזיה של הגלגלים בתוך הגלגלים בחזון המפורסם שלו?",
        answers: ["ישעיהו", "אליהו", "יחזקאל", "ירמיהו"],
        correct: 2
    },
    {
        question: "איזה נביא חצה את ים סוף באמצעות רשותו של אלוהים?",
        answers: ["שמואל", "משה", "אליהו", "יהושוע"],
        correct: 1
    },
    {
        question: "מי היה המלך שבנה את בית המקדש הראשון בירושלים?",
        answers: ["דויד", "שלמה", "ירובעם", "חזקיהו"],
        correct: 1
    }
];
const timer=document.getElementById("timer");
let timee=10;
let currentQuestion = 0;
function loadQuestion() {
    const questionElement = document.getElementById('question');
    questionElement.style.color="#00cfff";
    questionElement.style.paddingLeft="50px";
    questionElement.style.fontSize="40px";
    questionElement.style.textAlign="center";
    const answersElement = document.getElementById('answers');
    questionElement.innerText = questions[currentQuestion].question;
    answersElement.innerHTML = '';

    questions[currentQuestion].answers.forEach((answer, index) => {
        const h = document.createElement('h1');
        h.style.color="#90ee90";
        h.style.fontSize="30px";
        h.style.marginRight="50px";
        h.style.marginTop="30px";
        h.innerText = answer;
        h.style.direction="rtl";
        h.onclick = () => checkAnswer(index);
        answersElement.appendChild(h);
    });
}
const point=document.getElementById("numOfScore");
let cnt=0;
function checkAnswer(selected) {
    timee=10;
    if (selected === questions[currentQuestion].correct) {
        cnt+=2;
        point.innerText=cnt;        
        WinOrLost();
    }
    currentQuestion++;    
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else  {
        if(cnt < 16) {
            window.location.href = "../html/lost.html"; // הפסד
        } else {
            window.location.href = "../html/win.html"; // ניצחון
        }
    }
}
const a=document.querySelector("a");
 function WinOrLost() { if(cnt<16) {a.href="../html/lost.html";}
  else {a.href="../html/win.html";} }
//טיימר
timer.style.color="greenyellow";
timer.style.fontSize="100px";
timer.style.textAlign="center";
let t=setInterval(() => {
    timer.innerText=timee;
    timee--; 
    if(timee<0){
        timee=10;
        currentQuestion++;
        loadQuestion();
    }  
    if(currentQuestion==questions.length-1)
    clearInterval(t);  
}, 1000);
loadQuestion();

