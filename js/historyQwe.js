document.body.style.backgroundImage = "url('../img/34.jpg')";
document.body.style.backgroundSize = "cover";     
document.body.style.backgroundPosition = "center";
document.body.style.backgroundRepeat = "no-repeat";

const questions = [
    {
      question: "מי היה הקיסר הראשון של האימפריה הרומית?",
      answers: ["יוליוס קיסר", "אוגוסטוס", "נירון", "טראיאנוס"],
      correct: 1
    },
    {
      question: "באיזו שנה התחילה מלחמת העולם הראשונה?",
      answers: ["1912", "1914", "1916", "1918"],
      correct: 1
    },
    {
      question: "מהי העיר שהפכה לבירה של האימפריה האוסטרו-הונגרית?",
      answers: ["וינה", "בודפשט", "פראג", "זאגרב"],
      correct: 0
    },
    {
      question: "מי היה ראש ממשלת בריטניה בזמן מלחמת העולם השנייה?",
      answers: ["וינסטון צ'רצ'יל", "נוויל צ'מברלין", "קלמנט אטלי", "דייוויד לויד ג'ורג'"],
      correct: 0
    },
    {
      question: "איזה מהאירועים התרחש קודם?",
      answers: ["נפילת חומת ברלין", "סיום מלחמת העולם השנייה", "פרוץ מלחמת קוריאה", "קרב סטלינגרד"],
      correct: 1
    },
    {
      question: "מי המציא את הדפוס עם אותיות ניידות?",
      answers: ["יוהנס גוטנברג", "לאונרדו דה וינצ'י", "ניקולאוס קופרניקוס", "גלילאו גליליי"],
      correct: 0
    },
    {
      question: "מהו האירוע שגרם להתחלת המהפכה הצרפתית?",
      answers: ["נפילת הבסטיליה", "תבוסת נפוליאון", "חקיקת חוקי נאפוליאון", "ביטול המעמדות"],
      correct: 0
    },
    {
      question: "איזו ממלכה עתיקה הייתה מפורסמת בזכות צבאה החזק ופירמידותיה?",
      answers: ["רומא", "מצרים", "פרס", "יוון"],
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

