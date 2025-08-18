const from=document.querySelectorAll(".from");
const sub=document.getElementById("sub");
// sub.addEventListener("click",chacke);
// function chacke(e){
//     for(let i=0;i<from.length;i++){
//         if(from[i].value=='')
//         alert('oops,you forget somethin');
//         else
//         //שמירת נתונים בlocalstorage
//         {
//         let save=JSON.stringify(from[i].value);
//         localStorage.setItem("from[i]",save);
//     }
//     } 
//     //event 
//     e.stopPropagation();//עצרתי את הביעבוע של של הארוע 
// }
// document.getElementById("sub").addEventListener("click", function() {
//     window.location.href = "play.html";
// });  
sub.addEventListener("click", function(e) {
    let allFilled = true;
    for (let i = 0; i < from.length; i++) {
        if (from[i].value.trim() === '') {
            alert('Oops, you forgot something');
            allFilled = false;
            break; // עוצר את הלולאה אם יש שדה ריק
        } else {
            let save = JSON.stringify(from[i].value);
            localStorage.setItem("from" + i, save);
        }
    }
    if (allFilled) {
        window.location.href = "play.html";
    }
    e.preventDefault();
});
//בדיקה עם נשמר
for(let i=0;i<from.length;i++)
{console.log(localStorage.getItem("from[i]"));}




