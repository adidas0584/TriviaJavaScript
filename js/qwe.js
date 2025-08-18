const questions = [
    {
        question: "מהו בית הכנסת העתיק ביותר בירושלים?",
        answers: ["בית כנסת האיסטנבול", "בית כנסת קהל ציון", "בית כנסת אליהו הנביא", "בית כנסת על שם רבן יוחנן בן זכאי"],
        correct: 0
    },
    {
        question: "מהי השכונה הראשונה שנבנתה מיחוץ לחומות?",      
        answers: ["נחלת שבעה", "משכנות שאננים", "שכונת הבוכרים", "מחנה ישראל"],
        correct: 1
    },
    {
        question: "מה מספר השכונות בירושלים?",
        answers: ["13", "34", "40", "10"],
        correct: 1
    },
    {
        question: "מהו הרחוב הארוך ביותר בירושלים?",
        answers: ["רחוב דויד המלך", "מנחם בגין", "מדרחוב בן יהודה", "רחוב הנביאים"],
        correct: 1
    },
    {
        question: "דרך איזה שער כבשו הצנחנים את ירושלים העתיקה במלחמת ששת הימים?",
        answers: ["שער האריות", "שער ציון", "שער שכם", "שער הרחמים"],
        correct: 0
    },
    {
        question: "מי טבע את האימרה-הר הבית בידינו?",
        answers: ["רפאל איתן", "מוטה גור", "יגאל ידין", "מאיר הר ציון"],
        correct: 1
    },
    {
        question: "מה היתה מטרת הצלבנים בכיבוש הארץ ובכלל זה בירושלים?",
        answers: ["לגאול את הקבר הקדוש מידי המוסלמים", "לבסס את התפשטות הנצרות בכל העולם", "לעזור לדלת העם בארץ", "להקים מבני ציבור לרווחת העם"],
        correct: 0
    },
    {
        question: "באיזו שנה הוכרזה על ירושלים העתיקה כאתר מורשת לאומי?",
        answers: ["בשנת 2001", "בשנת 1981", "בשנת 2024", "בשנת 1976"],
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

